import type { Metadata } from "next";
import OrderSuccess from "@/components/OrderSuccess";

export const metadata: Metadata = {
  title: "سفارش ثبت شد",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <div className="container-x py-12">
      <OrderSuccess />
    </div>
  );
}
