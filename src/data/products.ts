export type CategoryId = "chemicals" | "glassware" | "equipment" | "consumables";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export type Illustration = "bottle" | "flask" | "beaker" | "cylinder" | "pipette" | "device" | "paper" | "box";

export interface PackSize {
  label: string;
  price: number; // toman
}

export interface Product {
  slug: string;
  name: string;
  nameEn: string;
  category: CategoryId;
  brand: string;
  cas?: string;
  formula?: string;
  purity?: string;
  grade?: string;
  sizes: PackSize[];
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
  inStock: boolean;
  featured?: boolean;
  hazard?: string;
  illustration: Illustration;
  /** accent color for the generated illustration */
  tint: string;
}

export const categories: Category[] = [
  { id: "chemicals", name: "مواد شیمیایی", description: "اسیدها، بازها، حلال‌ها و نمک‌های آزمایشگاهی با گرید تحلیلی" },
  { id: "glassware", name: "شیشه‌آلات", description: "بشر، ارلن، بالن و استوانه مدرج از شیشه بوروسیلیکات" },
  { id: "equipment", name: "تجهیزات آزمایشگاهی", description: "همزن مغناطیسی، pH متر، ترازو و دستگاه‌های پرکاربرد" },
  { id: "consumables", name: "مصرفی", description: "کاغذ صافی، دستکش، سرسمپلر و اقلام مصرفی روزانه" },
];

export const products: Product[] = [
  {
    slug: "sodium-hydroxide-pellets",
    name: "سدیم هیدروکسید پرک (سود سوزآور)",
    nameEn: "Sodium hydroxide pellets",
    category: "chemicals",
    brand: "Merck",
    cas: "1310-73-2",
    formula: "NaOH",
    purity: "≥ ۹۹٪",
    grade: "آزمایشگاهی (EMSURE)",
    sizes: [
      { label: "۵۰۰ گرم", price: 1_450_000 },
      { label: "۱ کیلوگرم", price: 2_590_000 },
      { label: "۵ کیلوگرم", price: 11_900_000 },
    ],
    shortDescription: "باز قوی برای تیتراسیون، سنتز و تنظیم pH",
    description:
      "سدیم هیدروکسید به شکل پرک با خلوص بالا، مناسب برای تهیه محلول‌های استاندارد، واکنش‌های صابونی‌شدن و خنثی‌سازی. به‌شدت جاذب رطوبت است و باید در ظرف دربسته نگهداری شود.",
    specs: [
      { label: "جرم مولی", value: "۴۰٫۰۰ g/mol" },
      { label: "شکل ظاهری", value: "پرک سفید" },
      { label: "نقطه ذوب", value: "۳۱۸ °C" },
      { label: "کربنات (Na₂CO₃)", value: "≤ ۱٪" },
    ],
    inStock: true,
    featured: true,
    hazard: "خورنده — استفاده از دستکش و عینک الزامی است",
    illustration: "bottle",
    tint: "#94a3b8",
  },
  {
    slug: "sulfuric-acid-98",
    name: "اسید سولفوریک ۹۸٪",
    nameEn: "Sulfuric acid 98%",
    category: "chemicals",
    brand: "Merck",
    cas: "7664-93-9",
    formula: "H₂SO₄",
    purity: "۹۸٪",
    grade: "تحلیلی (ACS, ISO)",
    sizes: [
      { label: "۱ لیتر", price: 3_200_000 },
      { label: "۲٫۵ لیتر", price: 7_350_000 },
    ],
    shortDescription: "اسید قوی دی‌پروتیک برای هضم نمونه و سنتز",
    description:
      "اسید سولفوریک غلیظ با گرید تحلیلی، مناسب برای روش کجلدال، هضم نمونه، آب‌گیری و کاتالیز واکنش‌های استری‌شدن. همیشه اسید را به آب اضافه کنید، نه برعکس.",
    specs: [
      { label: "جرم مولی", value: "۹۸٫۰۸ g/mol" },
      { label: "چگالی", value: "۱٫۸۴ g/cm³" },
      { label: "فلزات سنگین (Pb)", value: "≤ ۰٫۰۰۰۵٪" },
      { label: "بسته‌بندی", value: "بطری شیشه‌ای کهربایی" },
    ],
    inStock: true,
    featured: true,
    hazard: "بسیار خورنده",
    illustration: "bottle",
    tint: "#f59e0b",
  },
  {
    slug: "ethanol-96",
    name: "اتانول ۹۶٪",
    nameEn: "Ethanol 96%",
    category: "chemicals",
    brand: "داروپخش (تولید داخل)",
    cas: "64-17-5",
    formula: "C₂H₅OH",
    purity: "۹۶٪ (v/v)",
    grade: "آزمایشگاهی",
    sizes: [
      { label: "۱ لیتر", price: 690_000 },
      { label: "۴ لیتر", price: 2_450_000 },
      { label: "۲۰ لیتر", price: 10_800_000 },
    ],
    shortDescription: "حلال قطبی پرکاربرد برای استخراج و ضدعفونی",
    description:
      "اتانول ۹۶ درصد مناسب برای استخراج، تبلور مجدد، شست‌وشوی شیشه‌آلات و ضدعفونی سطوح. قابل اشتعال؛ دور از شعله نگهداری شود.",
    specs: [
      { label: "جرم مولی", value: "۴۶٫۰۷ g/mol" },
      { label: "نقطه جوش", value: "۷۸٫۳ °C" },
      { label: "باقی‌مانده تبخیر", value: "≤ ۰٫۰۰۱٪" },
    ],
    inStock: true,
    featured: true,
    hazard: "قابل اشتعال",
    illustration: "bottle",
    tint: "#38bdf8",
  },
  {
    slug: "acetone",
    name: "استون",
    nameEn: "Acetone",
    category: "chemicals",
    brand: "Duksan",
    cas: "67-64-1",
    formula: "C₃H₆O",
    purity: "≥ ۹۹٫۵٪",
    grade: "تحلیلی",
    sizes: [
      { label: "۱ لیتر", price: 980_000 },
      { label: "۲٫۵ لیتر", price: 2_150_000 },
    ],
    shortDescription: "حلال آپروتیک فرّار برای شست‌وشو و سنتز",
    description:
      "استون با گرید تحلیلی، حلالی سریع‌التبخیر برای شست‌وشو و خشک‌کردن شیشه‌آلات، حل‌کردن ترکیبات آلی و استفاده در واکنش‌های آلدول.",
    specs: [
      { label: "جرم مولی", value: "۵۸٫۰۸ g/mol" },
      { label: "نقطه جوش", value: "۵۶ °C" },
      { label: "آب (کارل فیشر)", value: "≤ ۰٫۵٪" },
    ],
    inStock: true,
    hazard: "بسیار قابل اشتعال",
    illustration: "bottle",
    tint: "#a78bfa",
  },
  {
    slug: "copper-sulfate-pentahydrate",
    name: "مس (II) سولفات پنج‌آبه",
    nameEn: "Copper(II) sulfate pentahydrate",
    category: "chemicals",
    brand: "Merck",
    cas: "7758-99-8",
    formula: "CuSO₄·5H₂O",
    purity: "≥ ۹۹٪",
    grade: "تحلیلی",
    sizes: [
      { label: "۲۵۰ گرم", price: 1_180_000 },
      { label: "۱ کیلوگرم", price: 3_900_000 },
    ],
    shortDescription: "بلورهای آبی برای آزمون‌های کیفی و آبکاری",
    description:
      "مس سولفات پنج‌آبه با بلورهای آبی درخشان؛ مناسب برای معرف فهلینگ و بیوره، آزمایش‌های آموزشی تبلور و الکتروشیمی.",
    specs: [
      { label: "جرم مولی", value: "۲۴۹٫۶۹ g/mol" },
      { label: "شکل ظاهری", value: "بلور آبی" },
      { label: "آهن (Fe)", value: "≤ ۰٫۰۰۳٪" },
    ],
    inStock: true,
    featured: true,
    hazard: "مضر در صورت بلع — خطرناک برای محیط آبزیان",
    illustration: "bottle",
    tint: "#2563eb",
  },
  {
    slug: "potassium-permanganate",
    name: "پتاسیم پرمنگنات",
    nameEn: "Potassium permanganate",
    category: "chemicals",
    brand: "Sigma-Aldrich",
    cas: "7722-64-7",
    formula: "KMnO₄",
    purity: "≥ ۹۹٪",
    grade: "ACS reagent",
    sizes: [
      { label: "۱۰۰ گرم", price: 1_350_000 },
      { label: "۵۰۰ گرم", price: 5_400_000 },
    ],
    shortDescription: "اکسنده قوی برای تیتراسیون ردوکس",
    description:
      "پتاسیم پرمنگنات اکسنده‌ای قوی برای تیتراسیون‌های اکسایش‌کاهش (منگنومتری)، آزمون بایر برای پیوند دوگانه و اکسایش الکل‌ها.",
    specs: [
      { label: "جرم مولی", value: "۱۵۸٫۰۳ g/mol" },
      { label: "شکل ظاهری", value: "بلور بنفش تیره" },
      { label: "مواد نامحلول", value: "≤ ۰٫۲٪" },
    ],
    inStock: true,
    hazard: "اکسنده — دور از مواد آلی نگهداری شود",
    illustration: "bottle",
    tint: "#9333ea",
  },
  {
    slug: "hydrochloric-acid-37",
    name: "اسید کلریدریک ۳۷٪",
    nameEn: "Hydrochloric acid 37%",
    category: "chemicals",
    brand: "Merck",
    cas: "7647-01-0",
    formula: "HCl",
    purity: "۳۷٪",
    grade: "تحلیلی (EMSURE)",
    sizes: [
      { label: "۱ لیتر", price: 2_350_000 },
      { label: "۲٫۵ لیتر", price: 5_200_000 },
    ],
    shortDescription: "اسید معدنی قوی برای تیتراسیون و هضم",
    description:
      "اسید کلریدریک دودکننده با غلظت ۳۷ درصد برای تهیه محلول‌های استاندارد، انحلال فلزات و تنظیم pH. در زیر هود استفاده شود.",
    specs: [
      { label: "جرم مولی", value: "۳۶٫۴۶ g/mol" },
      { label: "چگالی", value: "۱٫۱۹ g/cm³" },
      { label: "آهن (Fe)", value: "≤ ۰٫۰۰۰۰۲٪" },
    ],
    inStock: false,
    hazard: "خورنده — بخارات محرک",
    illustration: "bottle",
    tint: "#facc15",
  },
  {
    slug: "borosilicate-beaker-set",
    name: "بشر شیشه‌ای بوروسیلیکات (فرم کوتاه)",
    nameEn: "Borosilicate glass beaker, low form",
    category: "glassware",
    brand: "Duran",
    sizes: [
      { label: "۱۰۰ میلی‌لیتر", price: 285_000 },
      { label: "۲۵۰ میلی‌لیتر", price: 345_000 },
      { label: "۵۰۰ میلی‌لیتر", price: 460_000 },
      { label: "۱۰۰۰ میلی‌لیتر", price: 690_000 },
    ],
    shortDescription: "مقاوم در برابر شوک حرارتی، مدرج با لبه ریزش",
    description:
      "بشر فرم کوتاه از شیشه بوروسیلیکات ۳٫۳ با درجه‌بندی سفید و لبه ریزش. مقاوم در برابر حرارت مستقیم و اغلب مواد شیمیایی.",
    specs: [
      { label: "جنس", value: "بوروسیلیکات ۳٫۳" },
      { label: "حداکثر دما", value: "۵۰۰ °C" },
      { label: "استاندارد", value: "ISO 3819" },
    ],
    inStock: true,
    featured: true,
    illustration: "beaker",
    tint: "#14b8a6",
  },
  {
    slug: "erlenmeyer-flask",
    name: "ارلن مایر دهانه باریک",
    nameEn: "Erlenmeyer flask, narrow neck",
    category: "glassware",
    brand: "Duran",
    sizes: [
      { label: "۱۰۰ میلی‌لیتر", price: 320_000 },
      { label: "۲۵۰ میلی‌لیتر", price: 395_000 },
      { label: "۵۰۰ میلی‌لیتر", price: 540_000 },
    ],
    shortDescription: "مناسب تیتراسیون و هم‌زدن بدون پاشش",
    description:
      "ارلن مایر دهانه باریک از شیشه بوروسیلیکات با بدنه مخروطی برای تیتراسیون، کشت و هم‌زدن محلول بدون پاشش.",
    specs: [
      { label: "جنس", value: "بوروسیلیکات ۳٫۳" },
      { label: "درجه‌بندی", value: "تقریبی ±۵٪" },
      { label: "استاندارد", value: "ISO 1773" },
    ],
    inStock: true,
    featured: true,
    illustration: "flask",
    tint: "#10b981",
  },
  {
    slug: "graduated-cylinder-class-a",
    name: "استوانه مدرج کلاس A",
    nameEn: "Graduated cylinder, class A",
    category: "glassware",
    brand: "Isolab",
    sizes: [
      { label: "۱۰ میلی‌لیتر", price: 410_000 },
      { label: "۵۰ میلی‌لیتر", price: 520_000 },
      { label: "۱۰۰ میلی‌لیتر", price: 640_000 },
    ],
    shortDescription: "دقت بالا با گواهی کالیبراسیون بچ",
    description:
      "استوانه مدرج کلاس A با پایه شش‌ضلعی و درجه‌بندی آبی، همراه با گواهی انطباق بچ برای اندازه‌گیری دقیق حجم.",
    specs: [
      { label: "کلاس دقت", value: "A" },
      { label: "تلرانس (۱۰۰ mL)", value: "±۰٫۵ mL" },
      { label: "پایه", value: "شش‌ضلعی شیشه‌ای" },
    ],
    inStock: true,
    illustration: "cylinder",
    tint: "#0ea5e9",
  },
  {
    slug: "volumetric-pipette",
    name: "پیپت حبابدار (ژوژه) کلاس AS",
    nameEn: "Volumetric pipette, class AS",
    category: "glassware",
    brand: "Hirschmann",
    sizes: [
      { label: "۵ میلی‌لیتر", price: 260_000 },
      { label: "۱۰ میلی‌لیتر", price: 290_000 },
      { label: "۲۵ میلی‌لیتر", price: 340_000 },
    ],
    shortDescription: "برداشت حجم مشخص با دقت آنالیتیکال",
    description:
      "پیپت حبابدار یک‌خطی کلاس AS برای انتقال دقیق حجم ثابت در تیتراسیون و تهیه محلول‌های استاندارد.",
    specs: [
      { label: "کلاس دقت", value: "AS" },
      { label: "تلرانس (۱۰ mL)", value: "±۰٫۰۲ mL" },
      { label: "رنگ‌بندی", value: "کد رنگی DIN" },
    ],
    inStock: true,
    illustration: "pipette",
    tint: "#06b6d4",
  },
  {
    slug: "magnetic-stirrer-hotplate",
    name: "همزن مغناطیسی هیتردار",
    nameEn: "Magnetic stirrer with hotplate",
    category: "equipment",
    brand: "IKA C-MAG HS 7",
    sizes: [{ label: "دستگاه + مگنت", price: 38_500_000 }],
    shortDescription: "تا ۵۰۰ درجه، سرعت ۱۵۰۰ دور در دقیقه",
    description:
      "همزن مغناطیسی با صفحه سرامیکی ۱۸×۱۸ سانتی‌متر، قابلیت گرمایش تا ۵۰۰ درجه و کنترل سرعت تا ۱۵۰۰ rpm؛ همراه با یک مگنت PTFE.",
    specs: [
      { label: "حداکثر دما", value: "۵۰۰ °C" },
      { label: "سرعت", value: "۱۰۰ تا ۱۵۰۰ rpm" },
      { label: "حجم هم‌زدن", value: "تا ۱۰ لیتر (آب)" },
      { label: "گارانتی", value: "۱۲ ماه" },
    ],
    inStock: true,
    featured: true,
    illustration: "device",
    tint: "#059669",
  },
  {
    slug: "digital-ph-meter",
    name: "pH متر رومیزی دیجیتال",
    nameEn: "Benchtop digital pH meter",
    category: "equipment",
    brand: "Hanna HI2211",
    sizes: [{ label: "دستگاه + الکترود", price: 24_900_000 }],
    shortDescription: "دقت ±۰٫۰۱ با جبران دمایی خودکار",
    description:
      "pH متر رومیزی با الکترود ترکیبی، کالیبراسیون دو نقطه‌ای و جبران خودکار دما (ATC)؛ مناسب آزمایشگاه‌های آموزشی و کنترل کیفیت.",
    specs: [
      { label: "محدوده", value: "pH ۲- تا ۱۶" },
      { label: "دقت", value: "±۰٫۰۱ pH" },
      { label: "کالیبراسیون", value: "تا ۵ نقطه" },
      { label: "گارانتی", value: "۱۸ ماه" },
    ],
    inStock: true,
    featured: true,
    illustration: "device",
    tint: "#0d9488",
  },
  {
    slug: "analytical-balance",
    name: "ترازوی آنالیتیکال ۰٫۰۰۰۱ گرم",
    nameEn: "Analytical balance 0.1 mg",
    category: "equipment",
    brand: "Sartorius Quintix",
    sizes: [{ label: "ظرفیت ۲۲۰ گرم", price: 96_000_000 }],
    shortDescription: "دقت ۰٫۱ میلی‌گرم با کالیبراسیون داخلی",
    description:
      "ترازوی آنالیتیکال با محفظه ضدباد، کالیبراسیون داخلی خودکار و صفحه لمسی؛ برای توزین دقیق استانداردها و نمونه‌ها.",
    specs: [
      { label: "ظرفیت", value: "۲۲۰ g" },
      { label: "خوانایی", value: "۰٫۱ mg" },
      { label: "کالیبراسیون", value: "داخلی (isoCAL)" },
    ],
    inStock: true,
    illustration: "device",
    tint: "#334155",
  },
  {
    slug: "whatman-filter-paper-grade-1",
    name: "کاغذ صافی واتمن گرید ۱",
    nameEn: "Whatman filter paper, grade 1",
    category: "consumables",
    brand: "Whatman",
    sizes: [
      { label: "قطر ۹۰ mm — ۱۰۰ عدد", price: 1_250_000 },
      { label: "قطر ۱۲۵ mm — ۱۰۰ عدد", price: 1_690_000 },
    ],
    shortDescription: "صافی کیفی با سرعت متوسط، ذرات ۱۱ میکرون",
    description:
      "کاغذ صافی کیفی گرید ۱، پرمصرف‌ترین صافی آزمایشگاهی برای جداسازی رسوب‌های معمولی با نگه‌داشت ذرات ۱۱ میکرون.",
    specs: [
      { label: "نگه‌داشت ذرات", value: "۱۱ µm" },
      { label: "سرعت صاف‌شدن", value: "متوسط" },
      { label: "خاکستر", value: "≤ ۰٫۰۶٪" },
    ],
    inStock: true,
    illustration: "paper",
    tint: "#e2e8f0",
  },
  {
    slug: "nitrile-gloves",
    name: "دستکش نیتریل بدون پودر",
    nameEn: "Nitrile gloves, powder-free",
    category: "consumables",
    brand: "Top Glove",
    sizes: [
      { label: "سایز M — ۱۰۰ عدد", price: 620_000 },
      { label: "سایز L — ۱۰۰ عدد", price: 620_000 },
    ],
    shortDescription: "مقاوم در برابر حلال‌ها و اسیدهای رقیق",
    description:
      "دستکش نیتریل یک‌بار مصرف بدون پودر با سرانگشت بافت‌دار؛ مقاومت شیمیایی مناسب و بدون حساسیت‌زایی لاتکس.",
    specs: [
      { label: "ضخامت", value: "۰٫۱ mm" },
      { label: "رنگ", value: "آبی" },
      { label: "استاندارد", value: "EN 374, EN 455" },
    ],
    inStock: true,
    illustration: "box",
    tint: "#3b82f6",
  },
  {
    slug: "micropipette-tips",
    name: "سرسمپلر زرد ۲۰۰ میکرولیتر",
    nameEn: "Micropipette tips 200 µL",
    category: "consumables",
    brand: "Isolab",
    sizes: [
      { label: "بسته ۱۰۰۰ عددی", price: 480_000 },
      { label: "رک ۹۶ عددی استریل", price: 290_000 },
    ],
    shortDescription: "پلی‌پروپیلن، سازگار با اغلب سمپلرها",
    description:
      "سرسمپلر یک‌بار مصرف از پلی‌پروپیلن شفاف، عاری از DNase/RNase، سازگار با سمپلرهای رایج بازار.",
    specs: [
      { label: "حجم", value: "۲ تا ۲۰۰ µL" },
      { label: "جنس", value: "پلی‌پروپیلن" },
      { label: "اتوکلاوپذیر", value: "بله (۱۲۱ °C)" },
    ],
    inStock: true,
    illustration: "box",
    tint: "#eab308",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  return categories.find((c) => c.id === id)!;
}

export function minPrice(p: Product): number {
  return Math.min(...p.sizes.map((s) => s.price));
}

export function getRelated(p: Product, count = 4): Product[] {
  return products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, count);
}
