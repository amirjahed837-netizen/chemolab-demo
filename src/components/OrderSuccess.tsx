"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { faNumber, toman } from "@/lib/format";
import DemoNotice from "./DemoNotice";
import { CheckIcon } from "./Icons";

interface Order {
  code: string;
  name: string;
  city: string;
  total: number;
  items: number;
  date: string;
}

export default function OrderSuccess() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("chemolab-last-order");
      if (raw) setOrder(JSON.parse(raw) as Order);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  if (!loaded) return <div className="card mx-auto h-72 max-w-xl animate-pulse" />;

  if (!order) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <p className="font-bold text-slate-900">سفارشی برای نمایش وجود ندارد.</p>
        <Link href="/products" className="btn-primary mt-5">رفتن به فروشگاه</Link>
      </div>
    );
  }

  const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeStyle: "short" }).format(new Date(order.date));

  return (
    <div className="card mx-auto max-w-xl p-6 text-center sm:p-10">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-700 ring-8 ring-brand-50">
        <CheckIcon className="h-8 w-8" />
      </span>
      <h1 className="mt-6 text-2xl font-black text-slate-900">سفارش شما ثبت شد</h1>
      <p className="mt-2 text-sm text-slate-500">{order.name} عزیز، از خرید شما سپاسگزاریم.</p>
      <div className="mt-6 rounded-2xl border border-dashed border-brand-300 bg-brand-50/60 p-5">
        <p className="text-xs text-slate-500">کد پیگیری سفارش</p>
        <p className="mt-1 text-2xl font-black tracking-widest text-brand-800" dir="ltr">{order.code}</p>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl border border-white/70 bg-white/45 p-3"><dt className="text-xs text-slate-500">مبلغ</dt><dd className="mt-1 font-bold">{toman(order.total)}</dd></div>
        <div className="rounded-2xl border border-white/70 bg-white/45 p-3"><dt className="text-xs text-slate-500">تعداد اقلام</dt><dd className="mt-1 font-bold">{faNumber(order.items)}</dd></div>
        <div className="col-span-2 rounded-2xl border border-white/70 bg-white/45 p-3"><dt className="text-xs text-slate-500">زمان ثبت</dt><dd className="mt-1 font-bold">{date}</dd></div>
      </dl>
      <div className="mt-6 text-start">
        <DemoNotice>این سفارش آزمایشی است؛ هیچ پرداختی انجام نشده و کالایی ارسال نخواهد شد.</DemoNotice>
      </div>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/products" className="btn-primary">ادامه خرید</Link>
        <Link href="/admin" className="btn-ghost">مشاهده پنل مدیریت (دمو)</Link>
      </div>
    </div>
  );
}
