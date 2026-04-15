export interface Category {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
}

export interface Service {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  duration: string;
  durationAr: string;
  categoryId: string;
  artistId: string;
  rating: number;
  reviewCount: number;
  image?: string;
}

export interface Artist {
  id: string;
  name: string;
  nameAr: string;
  salonName: string;
  salonNameAr: string;
  specialty: string;
  specialtyAr: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  image?: string;
}

export const categories: Category[] = [
  { id: "1", name: "Nails", nameAr: "اظافر", icon: "heart" },
  { id: "2", name: "Makeup", nameAr: "مكياج", icon: "star" },
  { id: "3", name: "Hair", nameAr: "شعر", icon: "scissors" },
  { id: "4", name: "Skin Care", nameAr: "عناية بالبشرة", icon: "droplet" },
  { id: "5", name: "Lashes", nameAr: "رموش", icon: "eye" },
  { id: "6", name: "Henna", nameAr: "حناء", icon: "edit-3" },
];

export const artists: Artist[] = [
  {
    id: "1",
    name: "Nora Al-Salem",
    nameAr: "نورة السالم",
    salonName: "Luxe Beauty Lounge",
    salonNameAr: "لوكس بيوتي لاونج",
    specialty: "Nail Art",
    specialtyAr: "فن الاظافر",
    rating: 4.9,
    reviewCount: 234,
    verified: true,
  },
  {
    id: "2",
    name: "Sara Al-Rashid",
    nameAr: "سارة الراشد",
    salonName: "Glow Studio",
    salonNameAr: "جلو ستوديو",
    specialty: "Bridal Makeup",
    specialtyAr: "مكياج عرايس",
    rating: 4.8,
    reviewCount: 189,
    verified: true,
  },
  {
    id: "3",
    name: "Lama Al-Dosari",
    nameAr: "لمى الدوسري",
    salonName: "Freelance",
    salonNameAr: "مستقلة",
    specialty: "Hair Styling",
    specialtyAr: "تصفيف شعر",
    rating: 4.7,
    reviewCount: 156,
    verified: false,
  },
  {
    id: "4",
    name: "Hessa Al-Mutairi",
    nameAr: "حصة المطيري",
    salonName: "Rose Petal Salon",
    salonNameAr: "صالون بتلة الورد",
    specialty: "Skin Care",
    specialtyAr: "عناية بالبشرة",
    rating: 4.9,
    reviewCount: 312,
    verified: true,
  },
];

export const services: Service[] = [
  {
    id: "1",
    name: "Gel Manicure",
    nameAr: "مناكير جل",
    description: "Long-lasting gel polish with nail shaping and cuticle care",
    descriptionAr: "طلاء جل طويل الامد مع تشكيل الاظافر والعناية بالجلد",
    price: 150,
    duration: "45 min",
    durationAr: "٤٥ دقيقة",
    categoryId: "1",
    artistId: "1",
    rating: 4.9,
    reviewCount: 87,
  },
  {
    id: "2",
    name: "Bridal Makeup",
    nameAr: "مكياج عروس",
    description: "Full bridal makeup with premium products and lashes",
    descriptionAr: "مكياج عروس كامل بمنتجات فاخرة ورموش",
    price: 800,
    duration: "2 hours",
    durationAr: "ساعتين",
    categoryId: "2",
    artistId: "2",
    rating: 4.8,
    reviewCount: 64,
  },
  {
    id: "3",
    name: "Keratin Treatment",
    nameAr: "علاج كيراتين",
    description: "Premium keratin smoothing treatment for silky hair",
    descriptionAr: "علاج كيراتين فاخر لشعر ناعم وحريري",
    price: 500,
    duration: "3 hours",
    durationAr: "٣ ساعات",
    categoryId: "3",
    artistId: "3",
    rating: 4.7,
    reviewCount: 45,
  },
  {
    id: "4",
    name: "HydraFacial",
    nameAr: "هيدرا فيشل",
    description: "Deep cleansing facial with hydration and glow boost",
    descriptionAr: "تنظيف عميق للبشرة مع ترطيب واشراقة",
    price: 350,
    duration: "1 hour",
    durationAr: "ساعة",
    categoryId: "4",
    artistId: "4",
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: "5",
    name: "Classic Lash Extensions",
    nameAr: "رموش كلاسيك",
    description: "Natural-looking individual lash extensions",
    descriptionAr: "رموش فردية بمظهر طبيعي",
    price: 250,
    duration: "1.5 hours",
    durationAr: "ساعة ونصف",
    categoryId: "5",
    artistId: "1",
    rating: 4.8,
    reviewCount: 92,
  },
  {
    id: "6",
    name: "Bridal Henna",
    nameAr: "حناء عروس",
    description: "Intricate traditional henna designs for brides",
    descriptionAr: "نقوش حناء تقليدية مميزة للعرايس",
    price: 600,
    duration: "3 hours",
    durationAr: "٣ ساعات",
    categoryId: "6",
    artistId: "2",
    rating: 4.9,
    reviewCount: 76,
  },
  {
    id: "7",
    name: "Nail Art Design",
    nameAr: "تصميم اظافر",
    description: "Custom nail art with gems, foils and hand-painted designs",
    descriptionAr: "تصميم اظافر مخصص باحجار وورق ذهب ورسم يدوي",
    price: 200,
    duration: "1 hour",
    durationAr: "ساعة",
    categoryId: "1",
    artistId: "1",
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: "8",
    name: "Evening Makeup",
    nameAr: "مكياج سهرة",
    description: "Glamorous evening look with contouring and lashes",
    descriptionAr: "مكياج سهرة فخم مع كونتور ورموش",
    price: 400,
    duration: "1.5 hours",
    durationAr: "ساعة ونصف",
    categoryId: "2",
    artistId: "2",
    rating: 4.7,
    reviewCount: 98,
  },
];

export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
];
