"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { faNumber } from "@/lib/format";
import { CartIcon, CloseIcon, MenuIcon } from "./Icons";
import Logo from "./Logo";

const nav = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/products?category=chemicals", label: "مواد شیمیایی" },
  { href: "/products?category=glassware", label: "شیشه‌آلات" },
  { href: "/admin", label: "پنل مدیریت (دمو)" },
];

export default function Header() {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="glass mx-auto max-w-7xl rounded-[1.4rem] bg-white/55">
        <div className="flex h-14 items-center gap-3 px-3 sm:h-16 sm:px-4">
          <button
            type="button"
            className="glass-hover rounded-xl p-2 text-slate-700 md:hidden"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
          <Link href="/" className="flex items-center gap-2 rounded-xl" aria-label="کمولب - صفحه اصلی">
            <Logo />
          </Link>
          <nav className="ms-4 hidden items-center gap-1 md:flex" aria-label="منوی اصلی">
            {nav.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href.split("?")[0]) && !n.href.includes("?");
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`glass-hover rounded-xl px-3 py-2 text-sm font-medium ${active ? "text-brand-700" : "text-slate-600 hover:text-slate-900"}`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <Link
              href="/cart"
              className="glass-hover relative flex items-center gap-2 rounded-xl border-slate-900/10 px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700"
              aria-label={`سبد خرید، ${faNumber(count)} کالا`}
            >
              <CartIcon className="h-5 w-5" />
              <span className="hidden sm:inline">سبد خرید</span>
              {ready && count > 0 && (
                <span className="absolute -top-2 -start-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white shadow-md shadow-brand-600/30 ring-2 ring-white/80">
                  {faNumber(count)}
                </span>
              )}
            </Link>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" className="border-t border-white/60 md:hidden" aria-label="منوی موبایل">
            <ul className="flex flex-col gap-1 p-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="glass-hover block rounded-xl px-3 py-3 text-slate-700 hover:text-brand-700">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
