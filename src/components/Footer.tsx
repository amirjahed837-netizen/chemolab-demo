import Link from "next/link";
import { categories } from "@/data/products";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/70 bg-white/40 text-slate-500 backdrop-blur-xl">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-7">
            کمولب یک فروشگاه نمایشی برای مواد شیمیایی و تجهیزات آزمایشگاهی است. محصولات، قیمت‌ها و سفارش‌ها در این
            وب‌سایت ساختگی هستند و هیچ خرید واقعی انجام نمی‌شود.
          </p>
        </div>
        <nav aria-label="دسته‌بندی‌ها">
          <h2 className="mb-3 text-sm font-bold text-slate-900">دسته‌بندی‌ها</h2>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link className="rounded-sm transition hover:text-brand-700" href={`/products?category=${c.id}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="دسترسی سریع">
          <h2 className="mb-3 text-sm font-bold text-slate-900">دسترسی سریع</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="rounded-sm transition hover:text-brand-700" href="/products">همه محصولات</Link></li>
            <li><Link className="rounded-sm transition hover:text-brand-700" href="/cart">سبد خرید</Link></li>
            <li><Link className="rounded-sm transition hover:text-brand-700" href="/admin">پنل مدیریت (دمو)</Link></li>
            <li><Link className="rounded-sm transition hover:text-brand-700" href="/credits">منابع و مجوز تصاویر</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-slate-900/5">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© ۱۴۰۵ کمولب — پروژه نمونه‌کار (Demo)</p>
          <p>
            طراحی و توسعه:{" "}
            <a href={site.authorUrl} target="_blank" rel="noopener" className="font-semibold text-brand-700 hover:text-brand-800">
              {site.author}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
