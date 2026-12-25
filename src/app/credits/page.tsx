import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { imageCredits } from "@/data/credits";
import { getProduct, productImage } from "@/data/products";

export const metadata: Metadata = {
  title: "منابع و مجوز تصاویر",
  description: "فهرست منبع، عکاس و مجوز همه عکس‌های محصولات فروشگاه نمایشی کمولب (ویکی‌مدیا کامنز).",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "منابع تصاویر" }]} />
      <h1 className="mt-6 text-2xl font-black text-slate-900 sm:text-3xl">منابع و مجوز تصاویر</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
        همه عکس‌های محصولات از <span lang="en">Wikimedia Commons</span> با مجوزهای آزاد (مالکیت عمومی، CC0، CC BY و CC BY-SA) برداشته شده‌اند،
        برای وب به‌اندازه ۸۰۰×۸۰۰ برش و به WebP تبدیل شده‌اند و روی همین سایت میزبانی می‌شوند. عکس‌ها نمونه‌ای از نوع کالا هستند و
        لزوماً همان برند فهرست‌شده نیستند. نسخه‌های تغییریافته آثار CC BY-SA با همان مجوز منتشر می‌شوند.
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {imageCredits.map((c) => {
          const product = getProduct(c.slug);
          return (
            <li key={c.slug} id={c.slug} className="card flex scroll-mt-28 gap-4 p-3">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                <Image src={productImage(c)} alt={product ? `عکس محصول ${product.name}` : c.file} fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0 text-sm">
                {product && (
                  <Link href={`/products/${c.slug}`} className="font-bold text-slate-900 hover:text-brand-700">
                    {product.name}
                  </Link>
                )}
                <p className="mt-1 text-xs leading-6 text-slate-500" dir="ltr" lang="en">
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="break-all text-brand-700 hover:underline">
                    {c.file}
                  </a>
                  <br />
                  by {c.author} ·{" "}
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="license noopener noreferrer" className="hover:underline">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}{" "}
                  · via Wikimedia Commons · cropped &amp; resized
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
