import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "سبد خرید",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="container-x py-10">
      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">سبد خرید</h1>
      <div className="mt-8"><CartView /></div>
    </div>
  );
}
