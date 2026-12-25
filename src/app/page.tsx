import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import { ArrowLeftIcon, BeakerIcon, BoxIcon, CertIcon, DeviceIcon, FlaskIcon, ShieldIcon, SupportIcon, TruckIcon } from "@/components/Icons";
import { categories, products, type CategoryId } from "@/data/products";
import { faNumber } from "@/lib/format";
import { site } from "@/lib/site";

const categoryIcons: Record<CategoryId, typeof FlaskIcon> = {
  chemicals: FlaskIcon,
  glassware: BeakerIcon,
  equipment: DeviceIcon,
  consumables: BoxIcon,
};

const trust = [
  { icon: TruckIcon, title: "ارسال سریع", text: "ارسال به سراسر کشور در ۲۴ تا ۷۲ ساعت با بسته‌بندی ایمن مواد خطرناک" },
  { icon: CertIcon, title: "گواهی آنالیز COA", text: "همراه هر بچ مواد شیمیایی، برگه آنالیز و MSDS ارائه می‌شود" },
  { icon: SupportIcon, title: "پشتیبانی تخصصی", text: "مشاوره انتخاب گرید و تجهیزات توسط کارشناس شیمی" },
  { icon: ShieldIcon, title: "اصالت کالا", text: "تأمین مستقیم از برندهای معتبر و نمایندگی‌های رسمی" },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.nameEn,
    url: site.url,
    description: site.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_100%_-10%,#ccfbf1_0%,transparent_60%),radial-gradient(40rem_24rem_at_0%_110%,#e0f2fe_0%,transparent_60%)]" />
        <div className="container-x relative grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              تأمین‌کننده تخصصی آزمایشگاه‌های دانشگاهی و صنعتی
            </span>
            <h1 className="mt-5 text-3xl font-black leading-[1.5] text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.4]">
              مواد شیمیایی و تجهیزات آزمایشگاهی،
              <span className="bg-gradient-to-l from-brand-600 to-teal-500 bg-clip-text text-transparent"> با خلوص تضمین‌شده</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              از اسید سولفوریک تحلیلی تا همزن مغناطیسی هیتردار؛ هرچه آزمایشگاه شما نیاز دارد با گواهی آنالیز، شماره CAS
              و مشخصات فنی کامل در کمولب پیدا می‌شود.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                مشاهده محصولات <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <Link href="/products?category=equipment" className="btn-ghost">تجهیزات آزمایشگاهی</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                { k: "کالای فعال", v: `+${faNumber(1200)}` },
                { k: "آزمایشگاه همکار", v: `+${faNumber(350)}` },
                { k: "رضایت مشتری", v: `${faNumber(98)}٪` },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-xs text-slate-500">{s.k}</dt>
                  <dd className="mt-1 text-xl font-extrabold text-slate-900">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto mb-10 w-full max-w-md">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-200/60 to-sky-200/50 blur-2xl" aria-hidden />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="card overflow-hidden"><ProductArt kind="flask" tint="#10b981" label="ارلن مایر" className="block w-full" /></div>
              <div className="card translate-y-8 overflow-hidden"><ProductArt kind="bottle" tint="#2563eb" label="بطری معرف" className="block w-full" /></div>
              <div className="card overflow-hidden"><ProductArt kind="device" tint="#0d9488" label="pH متر" className="block w-full" /></div>
              <div className="card translate-y-8 overflow-hidden"><ProductArt kind="beaker" tint="#14b8a6" label="بشر" className="block w-full" /></div>
            </div>
            <div className="card absolute -bottom-10 start-1/2 flex translate-x-1/2 whitespace-nowrap items-center gap-3 px-4 py-3">
              <CertIcon className="h-8 w-8 text-brand-600" />
              <div>
                <p className="text-sm font-bold text-slate-900">COA برای هر بچ</p>
                <p className="text-xs text-slate-500">گرید ACS / ISO / EMSURE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-14" aria-labelledby="cat-title">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="cat-title" className="text-2xl font-extrabold text-slate-900">دسته‌بندی محصولات</h2>
            <p className="mt-2 text-sm text-slate-500">هر آنچه برای یک آزمایشگاه کامل لازم است</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const Icon = categoryIcons[c.id];
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/products?category=${c.id}`}
                className="card group p-5 transition hover:-translate-y-0.5 hover:border-brand-300"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{c.name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">{c.description}</p>
                <p className="mt-3 text-xs font-semibold text-brand-700">{faNumber(count)} محصول ←</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="container-x py-6" aria-labelledby="featured-title">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="featured-title" className="text-2xl font-extrabold text-slate-900">محصولات منتخب</h2>
            <p className="mt-2 text-sm text-slate-500">پرفروش‌ترین اقلام آزمایشگاه‌های دانشگاهی</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-brand-700 hover:text-brand-800">همه محصولات ←</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="container-x py-14" aria-labelledby="trust-title">
        <h2 id="trust-title" className="sr-only">چرا کمولب؟</h2>
        <div className="grid gap-4 rounded-3xl bg-gradient-to-br from-brand-700 to-teal-800 p-6 text-white sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {trust.map((t) => (
            <div key={t.title} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <t.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-bold">{t.title}</h3>
                <p className="mt-1 text-sm leading-6 text-brand-100">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
