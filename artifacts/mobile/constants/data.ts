export interface Salon {
  id: string;
  name: string;
  nameAr: string;
  rating: number;
  reviewCount: number;
  distance: string;
  distanceAr: string;
  address: string;
  addressAr: string;
  homeVisit: boolean;
  startingPrice: number;
  specialists: Specialist[];
  serviceCategories: ServiceCategory[];
}

export interface Specialist {
  id: string;
  name: string;
  nameAr: string;
  initial: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  nameAr: string;
}

export interface SalonService {
  id: string;
  name: string;
  nameAr: string;
  categoryId: string;
  salonId: string;
  duration: number;
  durationAr: string;
  price: number;
  specialistIds: string[];
}

export const salons: Salon[] = [
  {
    id: "s1",
    name: "Luxe Beauty Lounge",
    nameAr: "لوكس بيوتي لاونج",
    rating: 4.9,
    reviewCount: 234,
    distance: "2.3 km",
    distanceAr: "٢.٣ كم",
    address: "Al-Qatif, Eastern Province",
    addressAr: "القطيف، المنطقة الشرقية",
    homeVisit: true,
    startingPrice: 80,
    specialists: [
      { id: "sp1", name: "Nora", nameAr: "نورة", initial: "ن" },
      { id: "sp2", name: "Sara", nameAr: "سارة", initial: "س" },
      { id: "sp3", name: "Lama", nameAr: "لمى", initial: "ل" },
    ],
    serviceCategories: [
      { id: "cat-hair", name: "Hair", nameAr: "شعر" },
      { id: "cat-nails", name: "Nails", nameAr: "أظافر" },
      { id: "cat-skin", name: "Skin", nameAr: "بشرة" },
    ],
  },
  {
    id: "s2",
    name: "Glow Studio",
    nameAr: "جلو ستوديو",
    rating: 4.8,
    reviewCount: 189,
    distance: "3.1 km",
    distanceAr: "٣.١ كم",
    address: "Dammam, Eastern Province",
    addressAr: "الدمام، المنطقة الشرقية",
    homeVisit: false,
    startingPrice: 100,
    specialists: [
      { id: "sp4", name: "Hessa", nameAr: "حصة", initial: "ح" },
      { id: "sp5", name: "Maha", nameAr: "مها", initial: "م" },
    ],
    serviceCategories: [
      { id: "cat-hair", name: "Hair", nameAr: "شعر" },
      { id: "cat-makeup", name: "Makeup", nameAr: "مكياج" },
      { id: "cat-skin", name: "Skin", nameAr: "بشرة" },
    ],
  },
  {
    id: "s3",
    name: "Rose Petal Salon",
    nameAr: "صالون بتلة الورد",
    rating: 4.7,
    reviewCount: 156,
    distance: "1.5 km",
    distanceAr: "١.٥ كم",
    address: "Al-Qatif, Eastern Province",
    addressAr: "القطيف، المنطقة الشرقية",
    homeVisit: true,
    startingPrice: 60,
    specialists: [
      { id: "sp6", name: "Dalal", nameAr: "دلال", initial: "د" },
      { id: "sp7", name: "Reem", nameAr: "ريم", initial: "ر" },
      { id: "sp8", name: "Abeer", nameAr: "عبير", initial: "ع" },
    ],
    serviceCategories: [
      { id: "cat-hair", name: "Hair", nameAr: "شعر" },
      { id: "cat-nails", name: "Nails", nameAr: "أظافر" },
      { id: "cat-lashes", name: "Lashes", nameAr: "رموش" },
    ],
  },
  {
    id: "s4",
    name: "Silk & Glow",
    nameAr: "سيلك آند جلو",
    rating: 4.9,
    reviewCount: 312,
    distance: "4.2 km",
    distanceAr: "٤.٢ كم",
    address: "Khobar, Eastern Province",
    addressAr: "الخبر، المنطقة الشرقية",
    homeVisit: true,
    startingPrice: 120,
    specialists: [
      { id: "sp9", name: "Fatima", nameAr: "فاطمة", initial: "ف" },
      { id: "sp10", name: "Amal", nameAr: "أمل", initial: "أ" },
    ],
    serviceCategories: [
      { id: "cat-hair", name: "Hair", nameAr: "شعر" },
      { id: "cat-nails", name: "Nails", nameAr: "أظافر" },
      { id: "cat-skin", name: "Skin", nameAr: "بشرة" },
      { id: "cat-makeup", name: "Makeup", nameAr: "مكياج" },
    ],
  },
];

export const salonServices: SalonService[] = [
  { id: "sv1", name: "Haircut", nameAr: "قص شعر", categoryId: "cat-hair", salonId: "s1", duration: 30, durationAr: "٣٠ دقيقة", price: 120, specialistIds: ["sp1", "sp2"] },
  { id: "sv2", name: "Hair Coloring", nameAr: "صبغ شعر", categoryId: "cat-hair", salonId: "s1", duration: 90, durationAr: "٩٠ دقيقة", price: 350, specialistIds: ["sp1"] },
  { id: "sv3", name: "Keratin Treatment", nameAr: "علاج كيراتين", categoryId: "cat-hair", salonId: "s1", duration: 180, durationAr: "٣ ساعات", price: 500, specialistIds: ["sp1", "sp3"] },
  { id: "sv4", name: "Gel Manicure", nameAr: "مناكير جل", categoryId: "cat-nails", salonId: "s1", duration: 45, durationAr: "٤٥ دقيقة", price: 80, specialistIds: ["sp2", "sp3"] },
  { id: "sv5", name: "Nail Art", nameAr: "تصميم أظافر", categoryId: "cat-nails", salonId: "s1", duration: 60, durationAr: "٦٠ دقيقة", price: 150, specialistIds: ["sp3"] },
  { id: "sv6", name: "HydraFacial", nameAr: "هيدرا فيشل", categoryId: "cat-skin", salonId: "s1", duration: 60, durationAr: "٦٠ دقيقة", price: 300, specialistIds: ["sp1", "sp2"] },
  { id: "sv7", name: "Deep Cleansing", nameAr: "تنظيف بشرة عميق", categoryId: "cat-skin", salonId: "s1", duration: 45, durationAr: "٤٥ دقيقة", price: 200, specialistIds: ["sp2"] },

  { id: "sv8", name: "Blowout", nameAr: "سشوار", categoryId: "cat-hair", salonId: "s2", duration: 30, durationAr: "٣٠ دقيقة", price: 100, specialistIds: ["sp4", "sp5"] },
  { id: "sv9", name: "Bridal Makeup", nameAr: "مكياج عروس", categoryId: "cat-makeup", salonId: "s2", duration: 120, durationAr: "ساعتين", price: 800, specialistIds: ["sp4"] },
  { id: "sv10", name: "Evening Makeup", nameAr: "مكياج سهرة", categoryId: "cat-makeup", salonId: "s2", duration: 90, durationAr: "٩٠ دقيقة", price: 400, specialistIds: ["sp4", "sp5"] },
  { id: "sv11", name: "Facial Glow", nameAr: "فيشل إشراقة", categoryId: "cat-skin", salonId: "s2", duration: 60, durationAr: "٦٠ دقيقة", price: 250, specialistIds: ["sp5"] },

  { id: "sv12", name: "Haircut & Style", nameAr: "قص وتسريحة", categoryId: "cat-hair", salonId: "s3", duration: 45, durationAr: "٤٥ دقيقة", price: 100, specialistIds: ["sp6", "sp7"] },
  { id: "sv13", name: "Pedicure", nameAr: "باديكير", categoryId: "cat-nails", salonId: "s3", duration: 40, durationAr: "٤٠ دقيقة", price: 60, specialistIds: ["sp7", "sp8"] },
  { id: "sv14", name: "Gel Manicure", nameAr: "مناكير جل", categoryId: "cat-nails", salonId: "s3", duration: 45, durationAr: "٤٥ دقيقة", price: 90, specialistIds: ["sp8"] },
  { id: "sv15", name: "Classic Lashes", nameAr: "رموش كلاسيك", categoryId: "cat-lashes", salonId: "s3", duration: 90, durationAr: "٩٠ دقيقة", price: 200, specialistIds: ["sp6"] },
  { id: "sv16", name: "Volume Lashes", nameAr: "رموش فوليوم", categoryId: "cat-lashes", salonId: "s3", duration: 120, durationAr: "ساعتين", price: 350, specialistIds: ["sp6", "sp8"] },

  { id: "sv17", name: "Brazilian Blowout", nameAr: "بروتين شعر", categoryId: "cat-hair", salonId: "s4", duration: 150, durationAr: "٢.٥ ساعة", price: 600, specialistIds: ["sp9"] },
  { id: "sv18", name: "Luxury Manicure", nameAr: "مناكير فاخر", categoryId: "cat-nails", salonId: "s4", duration: 60, durationAr: "٦٠ دقيقة", price: 120, specialistIds: ["sp10"] },
  { id: "sv19", name: "Diamond Facial", nameAr: "فيشل ألماسي", categoryId: "cat-skin", salonId: "s4", duration: 75, durationAr: "٧٥ دقيقة", price: 450, specialistIds: ["sp9", "sp10"] },
  { id: "sv20", name: "Bridal Makeup", nameAr: "مكياج عروس", categoryId: "cat-makeup", salonId: "s4", duration: 120, durationAr: "ساعتين", price: 900, specialistIds: ["sp9"] },
];

export type FilterChip = "all" | "salons" | "freelancers" | "home";

export const filterChips: { key: FilterChip; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "salons", label: "صالونات" },
  { key: "freelancers", label: "مستقلات" },
  { key: "home", label: "خدمة منزلية" },
];

export const upcomingDates = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  return {
    full: d.toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" }),
    day: dayNames[d.getDay()],
    date: d.getDate().toString(),
    iso: d.toISOString().split("T")[0],
    isToday: i === 0,
  };
});

export const timeSlots = [
  { time: "09:00", label: "٩:٠٠ ص", available: true },
  { time: "09:45", label: "٩:٤٥ ص", available: true },
  { time: "10:30", label: "١٠:٣٠ ص", available: true },
  { time: "11:15", label: "١١:١٥ ص", available: false },
  { time: "12:00", label: "١٢:٠٠ م", available: true },
  { time: "12:45", label: "١٢:٤٥ م", available: false },
  { time: "13:30", label: "١:٣٠ م", available: true },
  { time: "14:15", label: "٢:١٥ م", available: true },
  { time: "15:00", label: "٣:٠٠ م", available: true },
  { time: "15:45", label: "٣:٤٥ م", available: false },
  { time: "16:30", label: "٤:٣٠ م", available: true },
  { time: "17:15", label: "٥:١٥ م", available: true },
  { time: "18:00", label: "٦:٠٠ م", available: true },
  { time: "18:45", label: "٦:٤٥ م", available: true },
  { time: "19:30", label: "٧:٣٠ م", available: false },
  { time: "20:15", label: "٨:١٥ م", available: true },
];

export const TRAVEL_FEE = 30;
