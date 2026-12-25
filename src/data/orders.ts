export type OrderStatus = "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";

export interface MockOrder {
  code: string;
  customer: string;
  organization: string;
  city: string;
  date: string; // Jalali, display only
  items: number;
  total: number; // toman
  status: OrderStatus;
}

export const statusLabel: Record<OrderStatus, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت‌شده",
  processing: "در حال آماده‌سازی",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  cancelled: "لغوشده",
};

export const statusStyle: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  paid: "bg-sky-50 text-sky-800 ring-sky-200",
  processing: "bg-violet-50 text-violet-800 ring-violet-200",
  shipped: "bg-teal-50 text-teal-800 ring-teal-200",
  delivered: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  cancelled: "bg-rose-50 text-rose-800 ring-rose-200",
};

export const mockOrders: MockOrder[] = [
  { code: "CL-482913", customer: "سارا محمدی", organization: "دانشگاه تبریز", city: "تبریز", date: "۱۴۰۵/۱۰/۰۴", items: 6, total: 14_820_000, status: "processing" },
  { code: "CL-482877", customer: "علی رضایی", organization: "آزمایشگاه کنترل کیفیت پارس", city: "تهران", date: "۱۴۰۵/۱۰/۰۴", items: 2, total: 42_350_000, status: "paid" },
  { code: "CL-482801", customer: "مریم کاظمی", organization: "دانشگاه صنعتی اصفهان", city: "اصفهان", date: "۱۴۰۵/۱۰/۰۳", items: 11, total: 9_640_000, status: "shipped" },
  { code: "CL-482755", customer: "حسین نوروزی", organization: "شرکت داروسازی سینا", city: "کرج", date: "۱۴۰۵/۱۰/۰۳", items: 1, total: 105_600_000, status: "delivered" },
  { code: "CL-482690", customer: "نگار احمدی", organization: "دبیرستان علامه حلی", city: "مشهد", date: "۱۴۰۵/۱۰/۰۲", items: 8, total: 5_180_000, status: "pending" },
  { code: "CL-482644", customer: "رضا عباسی", organization: "دانشگاه شیراز", city: "شیراز", date: "۱۴۰۵/۱۰/۰۱", items: 4, total: 3_920_000, status: "cancelled" },
  { code: "CL-482598", customer: "زهرا حسینی", organization: "پژوهشگاه پلیمر", city: "تهران", date: "۱۴۰۵/۰۹/۳۰", items: 3, total: 27_400_000, status: "delivered" },
  { code: "CL-482532", customer: "امید فراهانی", organization: "آزمایشگاه آب و فاضلاب", city: "اهواز", date: "۱۴۰۵/۰۹/۲۹", items: 5, total: 11_270_000, status: "shipped" },
];
