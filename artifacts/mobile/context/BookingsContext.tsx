import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface Booking {
  id: string;
  serviceName: string;
  serviceNameAr: string;
  artistName: string;
  artistNameAr: string;
  salonName: string;
  salonNameAr: string;
  date: string;
  time: string;
  price: number;
  status: "upcoming" | "completed" | "cancelled";
  imageUrl?: string;
}

interface BookingsContextType {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, "id">) => void;
  cancelBooking: (id: string) => void;
  walletBalance: number;
  addFunds: (amount: number) => void;
}

const BookingsContext = createContext<BookingsContextType | undefined>(undefined);

const BOOKINGS_KEY = "@manakir_bookings";
const WALLET_KEY = "@manakir_wallet";

export function BookingsProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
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

  const addBooking = useCallback((booking: Omit<Booking, "id">) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    setBookings((prev) => [{ ...booking, id }, ...prev]);
  }, []);

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b))
    );
  }, []);

  const addFunds = useCallback((amount: number) => {
    setWalletBalance((prev) => prev + amount);
  }, []);

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking, walletBalance, addFunds }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used within BookingsProvider");
  return ctx;
}
