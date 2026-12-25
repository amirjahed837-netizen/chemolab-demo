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
      <section className="relative">
        <div className="container-x grid items-center gap-14 pb-16 pt-12 md:grid-cols-2 md:pb-24 md:pt-20">
          <div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              تأمین‌کننده تخصصی آزمایشگاه‌های دانشگاهی و صنعتی
            </span>
            <h1 className="mt-6 text-3xl font-black leading-[1.5] tracking-tight text-slate-900 sm:text-4xl lg:text-[3.1rem] lg:leading-[1.35]">
              مواد شیمیایی و تجهیزات آزمایشگاهی،
              <span className="bg-gradient-to-l from-brand-600 to-teal-500 bg-clip-text text-transparent"> با خلوص تضمین‌شده</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-500">
              از اسید سولفوریک تحلیلی تا همزن مغناطیسی هیتردار؛ هرچه آزمایشگاه شما نیاز دارد با گواهی آنالیز، شماره CAS
              و مشخصات فنی کامل در کمولب پیدا می‌شود.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                مشاهده محصولات <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <Link href="/products?category=equipment" className="btn-ghost">تجهیزات آزمایشگاهی</Link>
            </div>
            <dl className="mt-12 flex max-w-md divide-x divide-x-reverse divide-slate-900/10">
              {[
                { k: "کالای فعال", v: `+${faNumber(1200)}` },
                { k: "آزمایشگاه همکار", v: `+${faNumber(350)}` },
                { k: "رضایت مشتری", v: `${faNumber(98)}٪` },
              ].map((s) => (
                <div key={s.k} className="flex-1 px-4 first:ps-0">
                  <dt className="text-xs text-slate-500">{s.k}</dt>
                  <dd className="mt-1 text-xl font-extrabold text-slate-900">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* CSS-only 3D glass scene */}
          <div className="scene relative mx-auto aspect-square w-full max-w-[26rem]" aria-hidden>
            <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-brand-300/60 via-teal-200/40 to-sky-300/50 blur-3xl" />
            <div className="scene-inner relative h-full w-full">
              <div className="glass absolute start-[6%] top-[4%] w-[50%] animate-float rounded-[2rem] bg-white/35 p-2 shadow-glass-lg">
                <ProductArt kind="flask" tint="#10b981" label="ارلن مایر" className="block w-full rounded-[1.5rem]" />
              </div>
              <div className="glass absolute end-[4%] top-[20%] w-[44%] animate-float-slow rounded-[2rem] bg-white/35 p-2 shadow-glass-lg [animation-delay:-3s]">
                <ProductArt kind="bottle" tint="#2563eb" label="بطری معرف" className="block w-full rounded-[1.5rem]" />
              </div>
              <div className="glass absolute bottom-[6%] start-[20%] w-[46%] animate-float rounded-[2rem] bg-white/35 p-2 shadow-glass-lg [animation-delay:-5s]">
                <ProductArt kind="beaker" tint="#14b8a6" label="بشر" className="block w-full rounded-[1.5rem]" />
              </div>
              {/* glass "atoms" */}
              <span className="absolute end-[14%] top-[2%] h-14 w-14 animate-float-slow rounded-full border border-white/80 bg-gradient-to-br from-white/80 to-brand-200/40 shadow-glass-lg backdrop-blur-md [animation-delay:-2s]" />
              <span className="absolute bottom-[18%] end-[8%] h-9 w-9 animate-float rounded-full border border-white/80 bg-gradient-to-br from-white/80 to-sky-200/50 shadow-glass-lg backdrop-blur-md [animation-delay:-6s]" />
              <span className="absolute start-[2%] top-[58%] h-6 w-6 animate-float-slow rounded-full border border-white/80 bg-gradient-to-br from-white/90 to-teal-200/50 shadow-glass backdrop-blur-md" />
            </div>
            <div className="glass absolute -bottom-4 end-1/2 flex translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl px-4 py-3">
              <CertIcon className="h-7 w-7 text-brand-600" />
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
        <div>
          <h2 id="cat-title" className="text-2xl font-extrabold text-slate-900">دسته‌بندی محصولات</h2>
          <p className="mt-2 text-sm text-slate-500">هر آنچه برای یک آزمایشگاه کامل لازم است</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const Icon = categoryIcons[c.id];
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/products?category=${c.id}`}
                className="glass-hover group rounded-3xl border-slate-900/[0.06] p-5 hover:-translate-y-1 hover:shadow-glass-lg"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/80 bg-white/60 text-brand-700 shadow-glass transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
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
          <Link href="/products" className="glass-hover shrink-0 rounded-xl px-3 py-1.5 text-sm font-semibold text-brand-700">همه محصولات ←</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="container-x py-14" aria-labelledby="trust-title">
        <h2 id="trust-title" className="sr-only">چرا کمولب؟</h2>
        <div className="card grid gap-6 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {trust.map((t) => (
            <div key={t.title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/80 bg-white/60 text-brand-700 shadow-glass">
                <t.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">{t.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
