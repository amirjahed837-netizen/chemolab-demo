"use client";

import { SHIPPING_FREE_THRESHOLD, shippingFor, useCart } from "@/lib/cart";
import { toman } from "@/lib/format";

export default function OrderSummary({ children }: { children?: React.ReactNode }) {
  const { subtotal } = useCart();
  const shipping = shippingFor(subtotal);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + shipping + tax;
  return (
    <div className="card p-5">
      <h2 className="font-bold text-slate-900">خلاصه سفارش</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between"><dt className="text-slate-500">جمع کالاها</dt><dd className="font-semibold">{toman(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-slate-500">مالیات بر ارزش افزوده (۱۰٪)</dt><dd className="font-semibold">{toman(tax)}</dd></div>
        <div className="flex justify-between">
          <dt className="text-slate-500">هزینه ارسال</dt>
          <dd className="font-semibold">{shipping === 0 ? <span className="text-brand-700">رایگان</span> : toman(shipping)}</dd>
        </div>
        {shipping > 0 && (
          <p className="rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-800">
            برای سفارش‌های بالای {toman(SHIPPING_FREE_THRESHOLD)} ارسال رایگان است.
          </p>
        )}
        <div className="flex justify-between border-t border-dashed border-slate-900/10 pt-3 text-base">
          <dt className="font-bold text-slate-900">مبلغ قابل پرداخت</dt>
          <dd className="font-black text-slate-900">{toman(total)}</dd>
        </div>
      </dl>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function orderTotal(subtotal: number): number {
  return subtotal + shippingFor(subtotal) + Math.round(subtotal * 0.1);
}
