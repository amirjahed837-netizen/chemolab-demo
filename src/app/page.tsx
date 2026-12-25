import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { ArrowLeftIcon, BeakerIcon, BoxIcon, CertIcon, DeviceIcon, FlaskIcon, ShieldIcon, SupportIcon, TruckIcon } from "@/components/Icons";
import { categories, productImage, products, type CategoryId } from "@/data/products";
import { faNumber } from "@/lib/format";
import { site } from "@/lib/site";

const categoryIcons: Record<CategoryId, typeof FlaskIcon> = {
  chemicals: FlaskIcon,
  glassware: BeakerIcon,
  equipment: DeviceIcon,
  consumables: BoxIcon,
};

const categoryPhoto: Record<CategoryId, string> = {
  chemicals: "copper-sulfate-pentahydrate",
  glassware: "borosilicate-beaker-set",
  equipment: "digital-ph-meter",
  consumables: "nitrile-gloves",
};

const heroShots = [
  { slug: "erlenmeyer-flask", alt: "عکس ارلن مایر شیشه‌ای بوروسیلیکات", pos: "start-[6%] top-[4%] w-[50%] animate-float" },
  { slug: "copper-sulfate-pentahydrate", alt: "عکس بلورهای آبی مس سولفات", pos: "end-[4%] top-[20%] w-[44%] animate-float-slow [animation-delay:-3s]" },
  { slug: "borosilicate-beaker-set", alt: "عکس بشرهای آزمایشگاهی", pos: "bottom-[6%] start-[20%] w-[46%] animate-float [animation-delay:-5s]" },
];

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
          <div className="scene relative mx-auto aspect-square w-full max-w-[26rem]">
            <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-brand-300/60 via-teal-200/40 to-sky-300/50 blur-3xl" />
            <div className="scene-inner relative h-full w-full">
              {heroShots.map((h) => (
                <div key={h.slug} className={`glass absolute rounded-[2rem] p-2 shadow-glass-lg [--fill:rgba(255,255,255,0.3)] ${h.pos}`}>
                  <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                    <Image src={productImage(h)} alt={h.alt} fill priority sizes="(min-width: 768px) 13rem, 45vw" className="object-cover" />
                  </div>
                </div>
              ))}
              {/* glass "atoms" */}
              <span className="absolute end-[14%] top-[2%] h-14 w-14 animate-float-slow rounded-full border border-white/80 bg-gradient-to-br from-white/80 to-brand-200/40 shadow-glass-lg backdrop-blur-md [animation-delay:-2s]" />
              <span className="absolute bottom-[18%] end-[8%] h-9 w-9 animate-float rounded-full border border-white/80 bg-gradient-to-br from-white/80 to-sky-200/50 shadow-glass-lg backdrop-blur-md [animation-delay:-6s]" />
              <span className="absolute start-[2%] top-[58%] h-6 w-6 animate-float-slow rounded-full border border-white/80 bg-gradient-to-br from-white/90 to-teal-200/50 shadow-glass backdrop-blur-md" />
            </div>
            <div className="glass absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl px-4 py-3">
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
                className="glass-hover group rounded-3xl p-2 pb-5 [--fill:rgba(255,255,255,0.3)] [--rim:0.35] hover:-translate-y-1"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem] ring-1 ring-white/70">
                  <Image
                    src={productImage({ slug: categoryPhoto[c.id] })}
                    alt={`عکس نمونه دسته ${c.name}`}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="px-3">
                  <span className="relative z-10 -mt-6 grid h-11 w-11 place-items-center rounded-2xl border border-white/80 bg-white/70 text-brand-700 shadow-glass backdrop-blur-md transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold text-slate-900">{c.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{c.description}</p>
                  <p className="mt-3 text-xs font-semibold text-brand-700">{faNumber(count)} محصول ←</p>
                </div>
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
