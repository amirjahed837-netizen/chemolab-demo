import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import Breadcrumbs from "@/components/Breadcrumbs";
import { AlertIcon, CertIcon, SupportIcon, TruckIcon } from "@/components/Icons";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { creditFor } from "@/data/credits";
import ProductCard from "@/components/ProductCard";
import { getCategory, getProduct, getRelated, minPrice, productImage, products } from "@/data/products";
import { site } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.name}${p.cas ? ` (CAS ${p.cas})` : ""}`;
  const description = `${p.shortDescription}. ${p.description.slice(0, 120)}…`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${site.url}/products/${p.slug}`,
      locale: "fa_IR",
      images: [{ url: `${site.url}${productImage(p)}`, width: 800, height: 800, alt: p.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelated(product);
  const prices = product.sizes.map((s) => s.price);
  const credit = creditFor(product.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    alternateName: product.nameEn,
    description: product.description,
    sku: product.slug,
    image: [`${site.url}${productImage(product)}`],
    category: category.name,
    brand: { "@type": "Brand", name: product.brand },
    ...(product.cas ? { additionalProperty: [{ "@type": "PropertyValue", name: "CAS Number", value: product.cas }] } : {}),
    url: `${site.url}/products/${product.slug}`,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IRR",
      // schema.org expects ISO currency; toman → rial (×10)
      lowPrice: minPrice(product) * 10,
      highPrice: Math.max(...prices) * 10,
      offerCount: product.sizes.length,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  const specRows = [
    ...(product.cas ? [{ label: "شماره CAS", value: product.cas, ltr: true }] : []),
    ...(product.formula ? [{ label: "فرمول شیمیایی", value: product.formula, ltr: true }] : []),
    ...(product.purity ? [{ label: "خلوص", value: product.purity }] : []),
    ...(product.grade ? [{ label: "گرید", value: product.grade }] : []),
    { label: "برند / سازنده", value: product.brand },
    ...product.specs,
  ];

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs
        items={[
          { label: "خانه", href: "/" },
          { label: "محصولات", href: "/products" },
          { label: category.name, href: `/products?category=${category.id}` },
          { label: product.name },
        ]}
      />

      <article className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="card relative overflow-hidden p-2 lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-[1.25rem]">
            <ProductImage product={product} priority sizes="(min-width: 1024px) 40vw, 92vw" />
          </div>
          {credit && (
            <Link
              href={`/credits#${product.slug}`}
              className="absolute bottom-3 start-3 rounded-full border border-white/70 bg-white/70 px-2.5 py-1 text-[11px] text-slate-600 backdrop-blur-md hover:text-brand-700"
            >
              عکس نمونه · {credit.license}
            </Link>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-brand-700">{category.name}</p>
          <h1 className="mt-2 text-2xl font-black leading-[1.6] text-slate-900 sm:text-3xl">{product.name}</h1>
          <p className="mt-1 text-sm text-slate-500" dir="ltr" lang="en">{product.nameEn}</p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            {product.purity && <span className="rounded-full bg-brand-50 px-3 py-1.5 font-semibold text-brand-800">خلوص {product.purity}</span>}
            {product.cas && <span className="rounded-full bg-slate-900/5 px-3 py-1.5 font-semibold text-slate-700">CAS <span dir="ltr">{product.cas}</span></span>}
            {product.grade && <span className="rounded-full bg-sky-50 px-3 py-1.5 font-semibold text-sky-800">گرید {product.grade}</span>}
            <span className={`rounded-full px-3 py-1.5 font-semibold ${product.inStock ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              {product.inStock ? "موجود در انبار" : "ناموجود"}
            </span>
          </div>

          <p className="mt-5 leading-8 text-slate-600">{product.description}</p>

          {product.hazard && (
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <AlertIcon className="h-5 w-5 shrink-0" /> {product.hazard}
            </p>
          )}

          <div className="mt-6"><AddToCart product={product} /></div>

          <ul className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
            <li className="flex items-center gap-2"><TruckIcon className="h-5 w-5 text-brand-600" /> ارسال ۲۴ تا ۷۲ ساعته</li>
            {product.category === "chemicals" && <li className="flex items-center gap-2"><CertIcon className="h-5 w-5 text-brand-600" /> همراه با COA و MSDS</li>}
            <li className="flex items-center gap-2"><SupportIcon className="h-5 w-5 text-brand-600" /> مشاوره تخصصی رایگان</li>
          </ul>
        </div>
      </article>

      <section className="mt-12" aria-labelledby="specs-title">
        <h2 id="specs-title" className="text-xl font-extrabold text-slate-900">مشخصات فنی</h2>
        <div className="card mt-4 overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {specRows.map((r, i) => (
                <tr key={r.label} className={i % 2 ? "bg-white/40" : ""}>
                  <th scope="row" className="w-1/3 px-5 py-3.5 text-start font-medium text-slate-500">{r.label}</th>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">
                    {"ltr" in r && r.ltr ? <span dir="ltr">{r.value}</span> : r.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-title">
          <h2 id="related-title" className="text-xl font-extrabold text-slate-900">محصولات مرتبط</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
