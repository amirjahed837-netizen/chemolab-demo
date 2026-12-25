"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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

  const activeIndex = nav.findIndex((n) =>
    n.href === "/" ? pathname === "/" : pathname.startsWith(n.href.split("?")[0]) && !n.href.includes("?"),
  );

  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillBodyRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const current = useRef(-1);

  const movePill = useCallback((index: number) => {
    const pill = pillRef.current;
    const item = itemRefs.current[index];
    if (!pill) return;
    if (!item) {
      pill.style.opacity = "0";
      current.current = -1;
      return;
    }
    const wasHidden = current.current === -1;
    if (wasHidden) pill.style.transition = "none"; // appear in place, then glide from there
    pill.style.setProperty("--px", `${item.offsetLeft}px`);
    pill.style.setProperty("--pw", `${item.offsetWidth}px`);
    pill.style.opacity = "1";
    if (wasHidden) {
      void pill.offsetWidth;
      pill.style.transition = "";
    } else if (current.current !== index && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // liquid "squish" while it travels
      pillBodyRef.current?.animate(
        [
          { transform: "scale(1, 1)" },
          { transform: "scale(1.14, 0.86)", offset: 0.35 },
          { transform: "scale(0.97, 1.04)", offset: 0.7 },
          { transform: "scale(1, 1)" },
        ],
        { duration: 560, easing: "ease-out" },
      );
    }
    current.current = index;
  }, []);

  const onNavPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const body = pillBodyRef.current;
    if (!body || e.pointerType === "touch") return;
    const r = body.getBoundingClientRect();
    body.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
    body.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
  };

  useLayoutEffect(() => {
    movePill(activeIndex);
    const onResize = () => {
      current.current = -1;
      movePill(activeIndex);
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize).catch(() => {});
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex, movePill]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="glass mx-auto max-w-7xl rounded-[1.4rem] [--fill:rgba(255,255,255,0.34)]">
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
          <nav
            ref={navRef}
            className="relative ms-4 hidden items-center gap-1 md:flex"
            aria-label="منوی اصلی"
            onPointerMove={onNavPointerMove}
            onPointerLeave={() => movePill(activeIndex)}
          >
            {/* sliding liquid-glass pill that follows the hovered item */}
            <span ref={pillRef} aria-hidden className="nav-pill" style={{ opacity: 0 }}>
              <span ref={pillBodyRef} className="nav-pill-body" />
            </span>
            {nav.map((n, i) => {
              const active = i === activeIndex;
              return (
                <Link
                  key={n.href}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  onPointerEnter={() => movePill(i)}
                  onFocus={() => movePill(i)}
                  onBlur={() => movePill(activeIndex)}
                  className={`relative z-10 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-300 active:scale-95 ${active ? "text-brand-700" : "text-slate-600 hover:text-slate-900"}`}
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
