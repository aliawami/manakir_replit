import React, { createContext, useCallback, useContext, useState } from "react";

export interface ProviderSpecialist {
  id: string;
  nameAr: string;
  initial: string;
  servicesCount: number;
  active: boolean;
  services: string[];
  workingHours: Record<string, { from: string; to: string; off: boolean }>;
}

export interface ProviderBookingSlot {
  personLabel: string;
  serviceNameAr: string;
  specialistNameAr: string;
  timeRange: string;
  price: number;
  duration: number;
}

export interface ProviderBooking {
  id: string;
  customerNameAr: string;
  slotsCount: number;
  totalDuration: number;
  startTime: string;
  date: string;
  isHomeVisit: boolean;
  status: "scheduled" | "new_request" | "checked_in" | "completed" | "cancelled";
  totalPrice: number;
  slots: ProviderBookingSlot[];
  otpCode: string;
  referenceNumber: string;
}

export interface ProviderService {
  id: string;
  nameAr: string;
  categoryAr: string;
  price: number;
  duration: number;
  durationAr: string;
}

export interface SalonSettings {
  nameAr: string;
  descriptionAr: string;
  bookingMode: "instant" | "manual";
  homeVisitEnabled: boolean;
  baseAddress: string;
  workingHours: Record<string, { from: string; to: string; off: boolean }>;
}

interface ProviderContextType {
  salonName: string;
  todayBookingsCount: number;
  monthRevenue: number;
  rating: number;
  bookings: ProviderBooking[];
  specialists: ProviderSpecialist[];
  services: ProviderService[];
  settings: SalonSettings;
  approveBooking: (id: string) => void;
  rejectBooking: (id: string) => void;
  checkInBooking: (id: string, otp: string) => boolean;
  completeBooking: (id: string) => void;
  toggleSpecialist: (id: string) => void;
  updateSettings: (patch: Partial<SalonSettings>) => void;
}

const ProviderContext = createContext<ProviderContextType | undefined>(undefined);

const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

const defaultWorkingHours: Record<string, { from: string; to: string; off: boolean }> = {
  "الأحد": { from: "٩:٠٠ ص", to: "٩:٠٠ م", off: false },
  "الاثنين": { from: "٩:٠٠ ص", to: "٩:٠٠ م", off: false },
  "الثلاثاء": { from: "٩:٠٠ ص", to: "٩:٠٠ م", off: false },
  "الأربعاء": { from: "٩:٠٠ ص", to: "٩:٠٠ م", off: false },
  "الخميس": { from: "٩:٠٠ ص", to: "١٠:٠٠ م", off: false },
  "الجمعة": { from: "٢:٠٠ م", to: "١٠:٠٠ م", off: false },
  "السبت": { from: "٩:٠٠ ص", to: "٩:٠٠ م", off: true },
};

const initialSpecialists: ProviderSpecialist[] = [
  {
    id: "ps1", nameAr: "نورة", initial: "ن", servicesCount: 5, active: true,
    services: ["قص شعر", "صبغة شعر", "مناكير جل", "باديكير", "تسريحة"],
    workingHours: { ...defaultWorkingHours },
  },
  {
    id: "ps2", nameAr: "سارة", initial: "س", servicesCount: 4, active: true,
    services: ["مناكير جل", "باديكير", "تنظيف بشرة", "مكياج"],
    workingHours: { ...defaultWorkingHours },
  },
  {
    id: "ps3", nameAr: "لمى", initial: "ل", servicesCount: 3, active: false,
    services: ["مكياج", "تسريحة", "صبغة شعر"],
    workingHours: { ...defaultWorkingHours },
  },
  {
    id: "ps4", nameAr: "هند", initial: "ه", servicesCount: 6, active: true,
    services: ["قص شعر", "صبغة شعر", "مناكير جل", "باديكير", "تنظيف بشرة", "مكياج"],
    workingHours: { ...defaultWorkingHours },
  },
];

const initialBookings: ProviderBooking[] = [
  {
    id: "pb1",
    customerNameAr: "فاطمة",
    slotsCount: 2,
    totalDuration: 75,
    startTime: "١٠:٠٠ ص",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: false,
    status: "scheduled",
    totalPrice: 245,
    otpCode: "4821",
    referenceNumber: "#MNK-20260415-0012",
    slots: [
      { personLabel: "لي", serviceNameAr: "قص شعر", specialistNameAr: "نورة", timeRange: "١٠:٠٠ - ١٠:٤٥ ص", price: 120, duration: 45 },
      { personLabel: "لي", serviceNameAr: "مناكير جل", specialistNameAr: "سارة", timeRange: "١٠:٤٥ - ١١:١٥ ص", price: 125, duration: 30 },
    ],
  },
  {
    id: "pb2",
    customerNameAr: "منيرة",
    slotsCount: 3,
    totalDuration: 120,
    startTime: "١١:٣٠ ص",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: true,
    status: "new_request",
    totalPrice: 415,
    otpCode: "7359",
    referenceNumber: "#MNK-20260415-0018",
    slots: [
      { personLabel: "لي", serviceNameAr: "مكياج", specialistNameAr: "هند", timeRange: "١١:٣٠ - ١٢:٣٠ م", price: 200, duration: 60 },
      { personLabel: "أختي", serviceNameAr: "تسريحة", specialistNameAr: "نورة", timeRange: "١٢:٣٠ - ١:٠٠ م", price: 100, duration: 30 },
      { personLabel: "أختي", serviceNameAr: "مناكير جل", specialistNameAr: "سارة", timeRange: "١:٠٠ - ١:٣٠ م", price: 115, duration: 30 },
    ],
  },
  {
    id: "pb3",
    customerNameAr: "ريم",
    slotsCount: 1,
    totalDuration: 45,
    startTime: "٢:٠٠ م",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: false,
    status: "scheduled",
    totalPrice: 150,
    otpCode: "1064",
    referenceNumber: "#MNK-20260415-0025",
    slots: [
      { personLabel: "لي", serviceNameAr: "تنظيف بشرة", specialistNameAr: "سارة", timeRange: "٢:٠٠ - ٢:٤٥ م", price: 150, duration: 45 },
    ],
  },
  {
    id: "pb4",
    customerNameAr: "نوف",
    slotsCount: 2,
    totalDuration: 90,
    startTime: "٣:٠٠ م",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: false,
    status: "scheduled",
    totalPrice: 280,
    otpCode: "5237",
    referenceNumber: "#MNK-20260415-0031",
    slots: [
      { personLabel: "لي", serviceNameAr: "صبغة شعر", specialistNameAr: "نورة", timeRange: "٣:٠٠ - ٤:٠٠ م", price: 180, duration: 60 },
      { personLabel: "لي", serviceNameAr: "قص شعر", specialistNameAr: "نورة", timeRange: "٤:٠٠ - ٤:٣٠ م", price: 100, duration: 30 },
    ],
  },
  {
    id: "pb5",
    customerNameAr: "عبير",
    slotsCount: 1,
    totalDuration: 30,
    startTime: "٤:٣٠ م",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: true,
    status: "new_request",
    totalPrice: 155,
    otpCode: "8912",
    referenceNumber: "#MNK-20260415-0038",
    slots: [
      { personLabel: "لي", serviceNameAr: "مناكير جل", specialistNameAr: "هند", timeRange: "٤:٣٠ - ٥:٠٠ م", price: 125, duration: 30 },
    ],
  },
  {
    id: "pb6",
    customerNameAr: "لينا",
    slotsCount: 2,
    totalDuration: 60,
    startTime: "٥:٣٠ م",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: false,
    status: "scheduled",
    totalPrice: 230,
    otpCode: "3476",
    referenceNumber: "#MNK-20260415-0042",
    slots: [
      { personLabel: "لي", serviceNameAr: "باديكير", specialistNameAr: "سارة", timeRange: "٥:٣٠ - ٦:٠٠ م", price: 95, duration: 30 },
      { personLabel: "لي", serviceNameAr: "مناكير جل", specialistNameAr: "سارة", timeRange: "٦:٠٠ - ٦:٣٠ م", price: 135, duration: 30 },
    ],
  },
  {
    id: "pb7",
    customerNameAr: "جوري",
    slotsCount: 1,
    totalDuration: 60,
    startTime: "٧:٠٠ م",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: false,
    status: "scheduled",
    totalPrice: 200,
    otpCode: "6198",
    referenceNumber: "#MNK-20260415-0049",
    slots: [
      { personLabel: "لي", serviceNameAr: "مكياج", specialistNameAr: "هند", timeRange: "٧:٠٠ - ٨:٠٠ م", price: 200, duration: 60 },
    ],
  },
  {
    id: "pb8",
    customerNameAr: "سما",
    slotsCount: 2,
    totalDuration: 75,
    startTime: "٨:٠٠ م",
    date: "١٥ أبريل ٢٠٢٦",
    isHomeVisit: false,
    status: "scheduled",
    totalPrice: 250,
    otpCode: "2745",
    referenceNumber: "#MNK-20260415-0055",
    slots: [
      { personLabel: "لي", serviceNameAr: "تسريحة", specialistNameAr: "لمى", timeRange: "٨:٠٠ - ٨:٣٠ م", price: 100, duration: 30 },
      { personLabel: "صديقتي", serviceNameAr: "تنظيف بشرة", specialistNameAr: "سارة", timeRange: "٨:٣٠ - ٩:١٥ م", price: 150, duration: 45 },
    ],
  },
];

const initialServices: ProviderService[] = [
  { id: "psv1", nameAr: "قص شعر", categoryAr: "شعر", price: 120, duration: 45, durationAr: "٤٥ د" },
  { id: "psv2", nameAr: "صبغة شعر", categoryAr: "شعر", price: 180, duration: 60, durationAr: "٦٠ د" },
  { id: "psv3", nameAr: "تسريحة", categoryAr: "شعر", price: 100, duration: 30, durationAr: "٣٠ د" },
  { id: "psv4", nameAr: "مناكير جل", categoryAr: "أظافر", price: 125, duration: 30, durationAr: "٣٠ د" },
  { id: "psv5", nameAr: "باديكير", categoryAr: "أظافر", price: 95, duration: 30, durationAr: "٣٠ د" },
  { id: "psv6", nameAr: "تنظيف بشرة", categoryAr: "بشرة", price: 150, duration: 45, durationAr: "٤٥ د" },
  { id: "psv7", nameAr: "مكياج", categoryAr: "مكياج", price: 200, duration: 60, durationAr: "٦٠ د" },
];

const initialSettings: SalonSettings = {
  nameAr: "صالون الجمال",
  descriptionAr: "صالون متخصص في خدمات التجميل والعناية بالجمال. نقدم أفضل الخدمات بأيدي مختصات محترفات.",
  bookingMode: "instant",
  homeVisitEnabled: true,
  baseAddress: "القطيف، المنطقة الشرقية",
  workingHours: { ...defaultWorkingHours },
};

export function ProviderProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<ProviderBooking[]>(initialBookings);
  const [specialists, setSpecialists] = useState<ProviderSpecialist[]>(initialSpecialists);
  const [services] = useState<ProviderService[]>(initialServices);
  const [settings, setSettings] = useState<SalonSettings>(initialSettings);

  const todayBookingsCount = bookings.filter((b) => b.status !== "cancelled").length;
  const monthRevenue = 4200;
  const rating = 4.7;

  const approveBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "scheduled" as const } : b)));
  }, []);

  const rejectBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b)));
  }, []);

  const checkInBooking = useCallback((id: string, otp: string): boolean => {
    const booking = bookings.find((b) => b.id === id);
    if (!booking || booking.otpCode !== otp) return false;
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "checked_in" as const } : b)));
    return true;
  }, [bookings]);

  const completeBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "completed" as const } : b)));
  }, []);

  const toggleSpecialist = useCallback((id: string) => {
    setSpecialists((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  }, []);

  const updateSettings = useCallback((patch: Partial<SalonSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  return (
    <ProviderContext.Provider
      value={{
        salonName: settings.nameAr,
        todayBookingsCount,
        monthRevenue,
        rating,
        bookings,
        specialists,
        services,
        settings,
        approveBooking,
        rejectBooking,
        checkInBooking,
        completeBooking,
        toggleSpecialist,
        updateSettings,
      }}
    >
      {children}
    </ProviderContext.Provider>
  );
}

export function useProvider() {
  const ctx = useContext(ProviderContext);
  if (!ctx) throw new Error("useProvider must be used within ProviderProvider");
  return ctx;
}
