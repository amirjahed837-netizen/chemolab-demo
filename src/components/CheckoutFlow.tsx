"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { faNumber, toLatinDigits, toman } from "@/lib/format";
import DemoNotice from "./DemoNotice";
import { CheckIcon, ShieldIcon } from "./Icons";
import OrderSummary, { orderTotal } from "./OrderSummary";

interface FormData {
  fullName: string;
  mobile: string;
  email: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  organization: string;
  notes: string;
}

type Errors = Partial<Record<keyof FormData, string>>;

const provinces = ["تهران", "آذربایجان شرقی", "اصفهان", "خراسان رضوی", "فارس", "البرز", "خوزستان", "مازندران", "گیلان", "کرمان", "سایر استان‌ها"];

const empty: FormData = { fullName: "", mobile: "", email: "", province: "", city: "", address: "", postalCode: "", organization: "", notes: "" };

function validate(d: FormData): Errors {
  const e: Errors = {};
  if (d.fullName.trim().length < 3) e.fullName = "نام و نام خانوادگی را کامل وارد کنید.";
  if (!/^09\d{9}$/.test(toLatinDigits(d.mobile.trim()))) e.mobile = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
  if (d.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "ایمیل معتبر نیست.";
  if (!d.province) e.province = "استان را انتخاب کنید.";
  if (d.city.trim().length < 2) e.city = "نام شهر را وارد کنید.";
  if (d.address.trim().length < 10) e.address = "نشانی باید دست‌کم ۱۰ کاراکتر باشد.";
  if (!/^\d{10}$/.test(toLatinDigits(d.postalCode.trim()))) e.postalCode = "کد پستی باید ۱۰ رقم باشد.";
  return e;
}

function makeOrderCode(): string {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `CL-${n}`;
}

export default function CheckoutFlow() {
  const { lines, ready, subtotal, clear } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [data, setData] = useState<FormData>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [gateway, setGateway] = useState("demo-a");
  const [paying, setPaying] = useState(false);

  if (!ready) return <div className="card h-64 animate-pulse" aria-busy="true" />;

  if (lines.length === 0 && !paying) {
    return (
      <div className="card p-10 text-center">
        <p className="font-bold text-slate-900">سبد خرید شما خالی است.</p>
        <Link href="/products" className="btn-primary mt-5">رفتن به فروشگاه</Link>
      </div>
    );
  }

  const field = (name: keyof FormData) => ({
    id: name,
    name,
    value: data[name],
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setData((d) => ({ ...d, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    },
    className: `input ${errors[name] ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15" : ""}`,
  });

  const Err = ({ name }: { name: keyof FormData }) =>
    errors[name] ? <p id={`${name}-error`} className="mt-1.5 text-xs text-rose-600">{errors[name]}</p> : null;

  const submitInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(Object.keys(errs)[0])?.focus();
    }
  };

  const pay = () => {
    setPaying(true);
    const order = {
      code: makeOrderCode(),
      name: data.fullName.trim(),
      city: data.city.trim(),
      total: orderTotal(subtotal),
      items: lines.reduce((s, l) => s + l.qty, 0),
      date: new Date().toISOString(),
    };
    setTimeout(() => {
      sessionStorage.setItem("chemolab-last-order", JSON.stringify(order));
      clear();
      router.push("/checkout/success");
    }, 1400);
  };

  return (
    <div className="space-y-6">
      <ol className="flex items-center gap-3 text-sm" aria-label="مراحل خرید">
        {["اطلاعات ارسال", "پرداخت (آزمایشی)", "تأیید سفارش"].map((label, i) => {
          const idx = i + 1;
          const done = idx < step;
          const active = idx === step;
          return (
            <li key={label} className="flex items-center gap-2">
              <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${done ? "bg-brand-600 text-white" : active ? "bg-brand-100 text-brand-800 ring-2 ring-brand-500" : "bg-slate-200 text-slate-500"}`}>
                {done ? <CheckIcon className="h-4 w-4" /> : faNumber(idx)}
              </span>
              <span className={`hidden sm:inline ${active ? "font-bold text-slate-900" : "text-slate-500"}`}>{label}</span>
              {i < 2 && <span className="h-px w-6 bg-slate-300 sm:w-10" aria-hidden />}
            </li>
          );
        })}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        {step === 1 ? (
          <form noValidate onSubmit={submitInfo} className="card space-y-5 p-5 sm:p-6" aria-label="فرم اطلاعات ارسال">
            <h2 className="text-lg font-bold text-slate-900">اطلاعات گیرنده و ارسال</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-slate-700">نام و نام خانوادگی *</label>
                <input {...field("fullName")} autoComplete="name" placeholder="مثلاً: سارا محمدی" />
                <Err name="fullName" />
              </div>
              <div>
                <label htmlFor="mobile" className="mb-1.5 block text-sm font-medium text-slate-700">شماره موبایل *</label>
                <input {...field("mobile")} inputMode="numeric" autoComplete="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" dir="ltr" />
                <Err name="mobile" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">ایمیل (اختیاری)</label>
                <input {...field("email")} type="email" autoComplete="email" placeholder="name@example.com" dir="ltr" />
                <Err name="email" />
              </div>
              <div>
                <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-slate-700">دانشگاه / سازمان (اختیاری)</label>
                <input {...field("organization")} placeholder="برای صدور فاکتور رسمی" />
              </div>
              <div>
                <label htmlFor="province" className="mb-1.5 block text-sm font-medium text-slate-700">استان *</label>
                <select {...field("province")}>
                  <option value="">انتخاب کنید</option>
                  {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
                <Err name="province" />
              </div>
              <div>
                <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-slate-700">شهر *</label>
                <input {...field("city")} autoComplete="address-level2" />
                <Err name="city" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-slate-700">نشانی کامل *</label>
                <textarea {...field("address")} rows={3} autoComplete="street-address" placeholder="خیابان، کوچه، پلاک، واحد" />
                <Err name="address" />
              </div>
              <div>
                <label htmlFor="postalCode" className="mb-1.5 block text-sm font-medium text-slate-700">کد پستی *</label>
                <input {...field("postalCode")} inputMode="numeric" autoComplete="postal-code" placeholder="۱۰ رقم بدون خط تیره" dir="ltr" />
                <Err name="postalCode" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-slate-700">توضیحات سفارش (اختیاری)</label>
                <textarea {...field("notes")} rows={2} placeholder="مثلاً: ساعت تحویل یا نیاز به COA" />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full py-3.5 sm:w-auto">ادامه به پرداخت</button>
          </form>
        ) : (
          <section className="card space-y-5 p-5 sm:p-6" aria-labelledby="pay-title">
            <h2 id="pay-title" className="text-lg font-bold text-slate-900">پرداخت آزمایشی</h2>
            <DemoNotice>
              این مرحله <strong>شبیه‌سازی</strong> است و به هیچ درگاه بانکی واقعی متصل نیست. هیچ مبلغی کسر نمی‌شود و اطلاعات
              کارت دریافت نمی‌شود.
            </DemoNotice>
            <fieldset className="space-y-3">
              <legend className="mb-2 text-sm font-bold text-slate-900">انتخاب درگاه (نمایشی)</legend>
              {[
                { id: "demo-a", title: "درگاه پرداخت نمایشی الف", desc: "شبیه‌سازی پرداخت موفق" },
                { id: "demo-b", title: "درگاه پرداخت نمایشی ب", desc: "شبیه‌سازی پرداخت موفق" },
              ].map((g) => (
                <label key={g.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 backdrop-blur-xl transition duration-300 ${gateway === g.id ? "border-brand-500/60 bg-brand-50/70 shadow-glass" : "border-slate-900/10 bg-white/40 hover:border-white hover:bg-white/65 hover:shadow-glass"}`}>
                  <input type="radio" name="gateway" value={g.id} checked={gateway === g.id} onChange={() => setGateway(g.id)} className="h-4 w-4 accent-brand-600" />
                  <ShieldIcon className="h-6 w-6 text-brand-600" />
                  <span>
                    <span className="block text-sm font-bold text-slate-900">{g.title}</span>
                    <span className="block text-xs text-slate-500">{g.desc}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            <div className="rounded-2xl border border-white/70 bg-white/45 p-4 text-sm leading-7 text-slate-600">
              <p><span className="text-slate-400">گیرنده:</span> {data.fullName} — <span dir="ltr">{data.mobile}</span></p>
              <p><span className="text-slate-400">نشانی:</span> {data.province}، {data.city}، {data.address}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn-primary flex-1 py-3.5" onClick={pay} disabled={paying}>
                {paying ? "در حال شبیه‌سازی پرداخت…" : `پرداخت آزمایشی ${toman(orderTotal(subtotal))}`}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setStep(1)} disabled={paying}>ویرایش اطلاعات</button>
            </div>
          </section>
        )}
        <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
          <OrderSummary />
          <div className="card p-4 text-sm">
            <p className="mb-2 font-bold text-slate-900">اقلام ({faNumber(lines.length)})</p>
            <ul className="space-y-1.5 text-slate-600">
              {lines.map((l) => (
                <li key={l.key} className="flex justify-between gap-3">
                  <span className="truncate">{l.name} <span className="text-slate-400">× {faNumber(l.qty)}</span></span>
                  <span className="shrink-0 font-medium">{toman(l.lineTotal)}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
