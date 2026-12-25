import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductBrowser from "@/components/ProductBrowser";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "محصولات",
  description: "فهرست کامل مواد شیمیایی، شیشه‌آلات، تجهیزات آزمایشگاهی و اقلام مصرفی کمولب با امکان جستجو و فیلتر.",
  alternates: { canonical: "/products" },
};

function StaticFallback() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "محصولات" }]} />
      <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">محصولات آزمایشگاهی</h1>
      <p className="mt-2 text-sm text-slate-500">مواد شیمیایی با گرید تحلیلی، شیشه‌آلات بوروسیلیکات و تجهیزات برند</p>
      <div className="mt-8">
        <Suspense fallback={<StaticFallback />}>
          <ProductBrowser />
        </Suspense>
      </div>
    </div>
  );
}
