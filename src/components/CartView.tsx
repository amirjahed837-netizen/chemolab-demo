"use client";

import Link from "next/link";
import { getProduct } from "@/data/products";
import { useCart } from "@/lib/cart";
import { faNumber, toman } from "@/lib/format";
import { CartIcon, MinusIcon, PlusIcon, TrashIcon } from "./Icons";
import OrderSummary from "./OrderSummary";
import ProductArt from "./ProductArt";

export default function CartView() {
  const { lines, ready, setQty, remove, clear } = useCart();

  if (!ready) {
    return <div className="card h-48 animate-pulse" aria-busy="true" />;
  }

  if (lines.length === 0) {
    return (
      <div className="card flex flex-col items-center p-12 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-600"><CartIcon className="h-8 w-8" /></span>
        <p className="mt-4 text-lg font-bold text-slate-900">سبد خرید شما خالی است</p>
        <p className="mt-2 text-sm text-slate-500">محصولات مورد نیاز آزمایشگاه خود را از فروشگاه انتخاب کنید.</p>
        <Link href="/products" className="btn-primary mt-6">رفتن به فروشگاه</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <section aria-label="اقلام سبد خرید" className="space-y-3">
        {lines.map((l) => {
          const p = getProduct(l.slug)!;
          return (
            <div key={l.key} className="card flex gap-4 p-3 sm:p-4">
              <Link href={`/products/${p.slug}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
                <ProductArt kind={p.illustration} tint={p.tint} label={p.name} className="h-full w-full" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link href={`/products/${p.slug}`} className="line-clamp-2 font-bold leading-7 text-slate-900 hover:text-brand-700">{p.name}</Link>
                    <p className="mt-0.5 text-xs text-slate-500">بسته‌بندی: {l.size}</p>
                  </div>
                  <button type="button" onClick={() => remove(l.slug, l.size)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label={`حذف ${p.name}`}>
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-2xl border border-white/80 bg-white/60 shadow-glass" role="group" aria-label="تعداد">
                    <button type="button" className="p-2.5 text-slate-600 hover:text-brand-700" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="افزایش تعداد">
                      <PlusIcon className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{faNumber(l.qty)}</span>
                    <button type="button" className="p-2.5 text-slate-600 hover:text-brand-700" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="کاهش تعداد">
                      <MinusIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-end">
                    {l.qty > 1 && <p className="text-xs text-slate-400">واحد: {toman(l.unitPrice)}</p>}
                    <p className="font-extrabold text-slate-900">{toman(l.lineTotal)}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <button type="button" onClick={clear} className="text-sm font-medium text-slate-500 hover:text-rose-600">خالی کردن سبد</button>
      </section>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary>
          <Link href="/checkout" className="btn-primary w-full py-3.5">ادامه و ثبت سفارش</Link>
          <Link href="/products" className="mt-2 block text-center text-sm text-slate-500 hover:text-brand-700">ادامه خرید</Link>
        </OrderSummary>
      </aside>
    </div>
  );
}
