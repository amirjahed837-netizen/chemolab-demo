import type { Metadata } from "next";
import CheckoutFlow from "@/components/CheckoutFlow";

export const metadata: Metadata = {
  title: "تکمیل خرید",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-x py-10">
      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">تکمیل خرید</h1>
      <p className="mt-2 text-sm text-slate-500">نسخه نمایشی — پرداخت واقعی انجام نمی‌شود.</p>
      <div className="mt-6"><CheckoutFlow /></div>
    </div>
  );
}
