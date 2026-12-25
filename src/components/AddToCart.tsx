"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { faNumber, toman } from "@/lib/format";
import { CartIcon, CheckIcon, MinusIcon, PlusIcon } from "./Icons";

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes[0].label);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const selected = product.sizes.find((s) => s.label === size) ?? product.sizes[0];

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-bold text-slate-900">بسته‌بندی</legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const active = s.label === size;
            return (
              <label
                key={s.label}
                className={`cursor-pointer rounded-xl border px-4 py-2.5 text-sm transition ${active ? "border-brand-500/60 bg-brand-50/70 font-bold text-brand-800 shadow-glass ring-2 ring-brand-500/15 backdrop-blur-xl" : "border-slate-900/10 bg-white/40 text-slate-700 backdrop-blur-md hover:-translate-y-0.5 hover:border-white hover:bg-white/65 hover:shadow-glass"} has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500/60`}
              >
                <input type="radio" name="size" value={s.label} checked={active} onChange={() => setSize(s.label)} className="sr-only" />
                {s.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex items-end justify-between gap-4 rounded-3xl border border-white/70 bg-white/45 p-4 backdrop-blur-xl">
        <div>
          <p className="text-xs text-slate-500">قیمت</p>
          <p className="mt-1 text-2xl font-black text-slate-900">{toman(selected.price)}</p>
        </div>
        <div className="flex items-center rounded-2xl border border-white/80 bg-white/70 shadow-glass" role="group" aria-label="تعداد">
          <button type="button" className="p-3 text-slate-600 hover:text-brand-700 disabled:opacity-40" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="افزایش تعداد">
            <PlusIcon className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-bold" aria-live="polite">{faNumber(qty)}</span>
          <button type="button" className="p-3 text-slate-600 hover:text-brand-700 disabled:opacity-40" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="کاهش تعداد">
            <MinusIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          className="btn-primary flex-1 py-3.5 text-base"
          disabled={!product.inStock}
          onClick={() => {
            add(product.slug, selected.label, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
        >
          {added ? <CheckIcon className="h-5 w-5" /> : <CartIcon className="h-5 w-5" />}
          {!product.inStock ? "ناموجود" : added ? "به سبد اضافه شد" : "افزودن به سبد خرید"}
        </button>
        {added && (
          <Link href="/cart" className="btn-ghost py-3.5">مشاهده سبد</Link>
        )}
      </div>
    </div>
  );
}
