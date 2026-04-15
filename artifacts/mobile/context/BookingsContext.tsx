import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

import type { SalonService, Specialist } from "@/constants/data";

export interface BookingSlot {
  id: string;
  service: SalonService;
  specialist: Specialist | null;
  personLabel: string;
}

export interface CompletedBookingSlot {
  serviceNameAr: string;
  specialistNameAr: string;
  personLabel: string;
  price: number;
  duration: number;
  durationAr: string;
}

export interface CompletedBooking {
  id: string;
  referenceNumber: string;
  otpCode: string;
  salonNameAr: string;
  salonId: string;
  salonAddressAr: string;
  slots: CompletedBookingSlot[];
  date: string;
  time: string;
  endTime: string;
  totalPrice: number;
  servicesTotal: number;
  travelFee: number;
  isHomeVisit: boolean;
  status: "upcoming" | "completed" | "cancelled";
}

interface CartState {
  salonId: string | null;
  slots: BookingSlot[];
  isHomeVisit: boolean;
  homeAddress: string;
}

interface BookingsContextType {
  cart: CartState;
  bookings: CompletedBooking[];
  walletBalance: number;
  addToCart: (salonId: string, service: SalonService) => void;
  removeFromCart: (slotId: string) => void;
  updateSlotSpecialist: (slotId: string, specialist: Specialist | null) => void;
  updateSlotLabel: (slotId: string, label: string) => void;
  setHomeVisit: (value: boolean) => void;
  setHomeAddress: (address: string) => void;
  clearCart: () => void;
  confirmBooking: (date: string, time: string) => CompletedBooking | null;
  cancelBooking: (id: string) => void;
  addFunds: (amount: number) => void;
  cartTotal: number;
  cartDuration: number;
}

const BookingsContext = createContext<BookingsContextType | undefined>(undefined);

const BOOKINGS_KEY = "@manakir_bookings_v3";
const WALLET_KEY = "@manakir_wallet";

const emptyCart: CartState = { salonId: null, slots: [], isHomeVisit: false, homeAddress: "" };

function generateRefNumber(): string {
  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const seq = String(Math.floor(Math.random() * 9999) + 1).padStart(4, "0");
  return `#MNK-${dateStr}-${seq}`;
}

function generateOtp(): string {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 10)).join("");
}

function addMinutesToTime(time: string, minutes: number): string {
  const hourMatch = time.match(/(\d+)/);
  if (!hourMatch) return time;
  const isPM = time.includes("م");
  const isNoon = time.includes("١٢");
  let hour = parseInt(hourMatch[0].replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))), 10);
  if (isNaN(hour)) return time;

  const totalMins = hour * 60 + minutes;
  const newHour = Math.floor(totalMins / 60) % 12 || 12;
  const newMin = totalMins % 60;
  const newPeriod = totalMins >= 720 ? "م" : "ص";
  const toAr = (n: number) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]);
  return `${toAr(newHour)}:${toAr(newMin).padStart(2, "٠")} ${newPeriod}`;
}

export function BookingsProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>(emptyCart);
  const [bookings, setBookings] = useState<CompletedBooking[]>([]);
  const [walletBalance, setWalletBalance] = useState(500);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(BOOKINGS_KEY);
      if (stored) setBookings(JSON.parse(stored));
      const wallet = await AsyncStorage.getItem(WALLET_KEY);
      if (wallet) setWalletBalance(JSON.parse(wallet));
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    AsyncStorage.setItem(WALLET_KEY, JSON.stringify(walletBalance));
  }, [walletBalance]);

  const cartTotal = cart.slots.reduce((sum, s) => sum + s.service.price, 0);
  const cartDuration = cart.slots.reduce((sum, s) => sum + s.service.duration, 0);

  const addToCart = useCallback((salonId: string, service: SalonService) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    setCart((prev) => {
      if (prev.salonId && prev.salonId !== salonId) {
        return { salonId, slots: [{ id, service, specialist: null, personLabel: "" }], isHomeVisit: false, homeAddress: "" };
      }
      return { ...prev, salonId, slots: [...prev.slots, { id, service, specialist: null, personLabel: "" }] };
    });
  }, []);

  const removeFromCart = useCallback((slotId: string) => {
    setCart((prev) => {
      const newSlots = prev.slots.filter((s) => s.id !== slotId);
      if (newSlots.length === 0) return emptyCart;
      return { ...prev, slots: newSlots };
    });
  }, []);

  const updateSlotSpecialist = useCallback((slotId: string, specialist: Specialist | null) => {
    setCart((prev) => ({
      ...prev,
      slots: prev.slots.map((s) => (s.id === slotId ? { ...s, specialist } : s)),
    }));
  }, []);

  const updateSlotLabel = useCallback((slotId: string, label: string) => {
    setCart((prev) => ({
      ...prev,
      slots: prev.slots.map((s) => (s.id === slotId ? { ...s, personLabel: label } : s)),
    }));
  }, []);

  const setHomeVisit = useCallback((value: boolean) => {
    setCart((prev) => ({ ...prev, isHomeVisit: value }));
  }, []);

  const setHomeAddress = useCallback((address: string) => {
    setCart((prev) => ({ ...prev, homeAddress: address }));
  }, []);

  const clearCart = useCallback(() => setCart(emptyCart), []);

  const confirmBooking = useCallback((date: string, time: string): CompletedBooking | null => {
    let result: CompletedBooking | null = null;
    setCart((prev) => {
      if (!prev.salonId || prev.slots.length === 0) return prev;
      const { salons, TRAVEL_FEE } = require("@/constants/data");
      const salon = salons.find((s: any) => s.id === prev.salonId);
      const servicesTotal = prev.slots.reduce((sum: number, s: BookingSlot) => sum + s.service.price, 0);
      const travelFee = prev.isHomeVisit ? TRAVEL_FEE : 0;
      const total = servicesTotal + travelFee;
      const totalDuration = prev.slots.reduce((sum: number, s: BookingSlot) => sum + s.service.duration, 0);

      const booking: CompletedBooking = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        referenceNumber: generateRefNumber(),
        otpCode: generateOtp(),
        salonNameAr: salon?.nameAr || "",
        salonId: prev.salonId,
        salonAddressAr: salon?.addressAr || "",
        slots: prev.slots.map((s) => ({
          serviceNameAr: s.service.nameAr,
          specialistNameAr: s.specialist?.nameAr || "أي مختصة",
          personLabel: s.personLabel,
          price: s.service.price,
          duration: s.service.duration,
          durationAr: s.service.durationAr,
        })),
        date,
        time,
        endTime: addMinutesToTime(time, totalDuration),
        totalPrice: total,
        servicesTotal,
        travelFee,
        isHomeVisit: prev.isHomeVisit,
        status: "upcoming",
      };
      result = booking;
      setBookings((b) => [booking, ...b]);
      setWalletBalance((w) => Math.max(0, w - total));
      return emptyCart;
    });
    return result;
  }, []);

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b)));
  }, []);

  const addFunds = useCallback((amount: number) => {
    setWalletBalance((prev) => prev + amount);
  }, []);

  return (
    <BookingsContext.Provider
      value={{
        cart, bookings, walletBalance, addToCart, removeFromCart,
        updateSlotSpecialist, updateSlotLabel, setHomeVisit, setHomeAddress,
        clearCart, confirmBooking, cancelBooking, addFunds, cartTotal, cartDuration,
      }}
    >
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used within BookingsProvider");
  return ctx;
}
