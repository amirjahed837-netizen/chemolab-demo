import type { Metadata } from "next";
import Link from "next/link";
import DemoNotice from "@/components/DemoNotice";
import { BoxIcon, CartIcon, ChartIcon, UsersIcon } from "@/components/Icons";
import { mockOrders, statusLabel, statusStyle } from "@/data/orders";
import { getCategory, minPrice, products } from "@/data/products";
import { faNumber, toman } from "@/lib/format";

export const metadata: Metadata = {
  title: "پنل مدیریت (دمو)",
  robots: { index: false, follow: false },
};

const weekly = [
  { day: "شنبه", value: 38 },
  { day: "یکشنبه", value: 52 },
  { day: "دوشنبه", value: 47 },
  { day: "سه‌شنبه", value: 66 },
  { day: "چهارشنبه", value: 58 },
  { day: "پنجشنبه", value: 31 },
  { day: "جمعه", value: 12 },
];

export default function AdminPage() {
  const revenue = mockOrders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const max = Math.max(...weekly.map((w) => w.value));
  const stats = [
    { label: "فروش این هفته", value: toman(revenue), delta: "+۱۲٫۴٪", icon: ChartIcon },
    { label: "سفارش‌ها", value: faNumber(mockOrders.length), delta: "+۸٪", icon: CartIcon },
    { label: "محصولات فعال", value: faNumber(products.length), delta: `${faNumber(products.filter((p) => !p.inStock).length)} ناموجود`, icon: BoxIcon },
    { label: "مشتریان جدید", value: faNumber(23), delta: "+۵", icon: UsersIcon },
  ];

  return (
    <div className="container-x py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">پنل مدیریت</h1>
          <p className="mt-1 text-sm text-slate-500">نمای کلی فروشگاه — داده‌ها ساختگی هستند</p>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">DEMO · بدون احراز هویت</span>
      </div>
      <div className="mt-5">
        <DemoNotice>این پنل صرفاً برای نمایش طراحی است. در نسخه واقعی، ورود مدیر، مدیریت موجودی و اتصال به پایگاه داده اضافه می‌شود.</DemoNotice>
      </div>

      <section aria-label="آمار کلی" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500 sm:text-sm">{s.label}</p>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700"><s.icon className="h-5 w-5" /></span>
            </div>
            <p className="mt-3 text-lg font-black text-slate-900 sm:text-xl">{s.value}</p>
            <p className="mt-1 text-xs font-semibold text-brand-700">{s.delta}</p>
          </div>
        ))}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card p-5 lg:col-span-1" aria-labelledby="chart-title">
          <h2 id="chart-title" className="font-bold text-slate-900">سفارش‌های هفته</h2>
          <div className="mt-6 flex h-48 items-end justify-between gap-2" role="img" aria-label="نمودار ستونی تعداد سفارش‌ها در روزهای هفته">
            {weekly.map((w) => (
              <div key={w.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] text-slate-500">{faNumber(w.value)}</span>
                <div className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-teal-400" style={{ height: `${(w.value / max) * 140}px` }} />
                <span className="text-[10px] text-slate-500">{w.day.slice(0, 3)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card overflow-hidden lg:col-span-2" aria-labelledby="orders-title">
          <div className="flex items-center justify-between p-5 pb-3">
            <h2 id="orders-title" className="font-bold text-slate-900">آخرین سفارش‌ها</h2>
            <span className="text-xs text-slate-400">{faNumber(mockOrders.length)} سفارش</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-white/40 text-xs text-slate-500">
                <tr>
                  <th scope="col" className="px-5 py-3 text-start font-medium">کد</th>
                  <th scope="col" className="px-5 py-3 text-start font-medium">مشتری</th>
                  <th scope="col" className="px-5 py-3 text-start font-medium">تاریخ</th>
                  <th scope="col" className="px-5 py-3 text-start font-medium">مبلغ</th>
                  <th scope="col" className="px-5 py-3 text-start font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockOrders.map((o) => (
                  <tr key={o.code} className="transition hover:bg-white/60">
                    <td className="px-5 py-3 font-mono text-xs text-slate-600" dir="ltr">{o.code}</td>
                    <td className="px-5 py-3">
                      <p className="font-semibold text-slate-800">{o.customer}</p>
                      <p className="text-xs text-slate-400">{o.organization} · {o.city}</p>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{o.date}</td>
                    <td className="px-5 py-3 font-semibold text-slate-800">{toman(o.total)}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle[o.status]}`}>{statusLabel[o.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="card mt-6 overflow-hidden" aria-labelledby="products-title">
        <div className="flex items-center justify-between p-5 pb-3">
          <h2 id="products-title" className="font-bold text-slate-900">محصولات</h2>
          <span className="text-xs text-slate-400">{faNumber(products.length)} کالا</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-white/40 text-xs text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3 text-start font-medium">نام کالا</th>
                <th scope="col" className="px-5 py-3 text-start font-medium">دسته</th>
                <th scope="col" className="px-5 py-3 text-start font-medium">CAS</th>
                <th scope="col" className="px-5 py-3 text-start font-medium">بسته‌بندی‌ها</th>
                <th scope="col" className="px-5 py-3 text-start font-medium">شروع قیمت</th>
                <th scope="col" className="px-5 py-3 text-start font-medium">موجودی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.slug} className="transition hover:bg-white/60">
                  <td className="px-5 py-3">
                    <Link href={`/products/${p.slug}`} className="font-semibold text-slate-800 hover:text-brand-700">{p.name}</Link>
                    <p className="text-xs text-slate-400">{p.brand}</p>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{getCategory(p.category).name}</td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-600" dir="ltr">{p.cas ?? "—"}</td>
                  <td className="px-5 py-3 text-slate-600">{faNumber(p.sizes.length)}</td>
                  <td className="px-5 py-3 font-semibold text-slate-800">{toman(minPrice(p))}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${p.inStock ? "bg-emerald-50 text-emerald-800 ring-emerald-200" : "bg-rose-50 text-rose-800 ring-rose-200"}`}>
                      {p.inStock ? "موجود" : "ناموجود"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
