import Link from "next/link";
import { categories } from "@/data/products";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-400">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md text-sm leading-7">
            کمولب یک فروشگاه نمایشی برای مواد شیمیایی و تجهیزات آزمایشگاهی است. محصولات، قیمت‌ها و سفارش‌ها در این
            وب‌سایت ساختگی هستند و هیچ خرید واقعی انجام نمی‌شود.
          </p>
        </div>
        <nav aria-label="دسته‌بندی‌ها">
          <h2 className="mb-3 text-sm font-bold text-white">دسته‌بندی‌ها</h2>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link className="hover:text-brand-300" href={`/products?category=${c.id}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="دسترسی سریع">
          <h2 className="mb-3 text-sm font-bold text-white">دسترسی سریع</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-brand-300" href="/products">همه محصولات</Link></li>
            <li><Link className="hover:text-brand-300" href="/cart">سبد خرید</Link></li>
            <li><Link className="hover:text-brand-300" href="/admin">پنل مدیریت (دمو)</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© ۱۴۰۵ کمولب — پروژه نمونه‌کار (Demo)</p>
          <p>
            طراحی و توسعه:{" "}
            <a href={site.authorUrl} target="_blank" rel="noopener" className="font-medium text-brand-300 hover:text-brand-200">
              {site.author}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
