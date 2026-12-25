"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, minPrice, products, type CategoryId } from "@/data/products";
import { faNumber } from "@/lib/format";
import { SearchIcon } from "./Icons";
import ProductCard from "./ProductCard";

type Sort = "default" | "price-asc" | "price-desc";
const isCategory = (v: string | null): v is CategoryId => categories.some((c) => c.id === v);

export default function ProductBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawCat = params.get("category");
  const category: CategoryId | "all" = isCategory(rawCat) ? rawCat : "all";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) || "default");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const updateUrl = (next: { category?: string; q?: string; sort?: string }) => {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (!v || v === "all" || v === "default") sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let res = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (onlyInStock && !p.inStock) return false;
      if (!q) return true;
      return [p.name, p.nameEn, p.cas ?? "", p.brand, p.formula ?? ""].some((f) => f.toLowerCase().includes(q));
    });
    if (sort === "price-asc") res = [...res].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === "price-desc") res = [...res].sort((a, b) => minPrice(b) - minPrice(a));
    return res;
  }, [category, query, sort, onlyInStock]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div className="card p-3">
          <h2 className="mb-2 px-1 text-xs font-bold text-slate-500">دسته‌بندی</h2>
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" role="radiogroup" aria-label="فیلتر دسته‌بندی">
            {[{ id: "all" as const, name: "همه محصولات" }, ...categories].map((c) => {
              const active = category === c.id;
              const count = c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => updateUrl({ category: c.id })}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-sm liquid ${active ? "font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_8px_20px_-10px_rgba(5,150,115,.7)] [--fill:#059673] [--rim:0.6] hover:[--fill:rgba(16,185,140,0.85)] active:[--fill:rgba(16,185,140,0.85)]" : "text-slate-600 hover:text-brand-700"}`}
                >
                  <span>{c.name}</span>
                  <span className={`text-xs ${active ? "text-brand-100" : "text-slate-400"}`}>{faNumber(count)}</span>
                </button>
              );
            })}
          </div>
        </div>
        <label className="card flex cursor-pointer items-center justify-between p-4 text-sm">
          <span className="font-medium text-slate-700">فقط کالاهای موجود</span>
          <input type="checkbox" className="h-4 w-4 rounded accent-brand-600" checked={onlyInStock} onChange={(e) => setOnlyInStock(e.target.checked)} />
        </label>
      </aside>

      <section aria-label="فهرست محصولات" className="min-w-0">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="search" className="sr-only">جستجو</label>
            <SearchIcon className="pointer-events-none absolute top-1/2 start-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              id="search"
              type="search"
              className="input ps-11"
              placeholder="جستجو در نام، برند، فرمول یا شماره CAS…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                updateUrl({ q: e.target.value });
              }}
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <span className="shrink-0 text-slate-500">مرتب‌سازی:</span>
            <select
              className="input py-3 sm:w-48"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as Sort);
                updateUrl({ sort: e.target.value });
              }}
            >
              <option value="default">پیش‌فرض</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
            </select>
          </label>
        </div>
        <p className="mt-4 text-sm text-slate-500" aria-live="polite">{faNumber(list.length)} محصول یافت شد</p>
        {list.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
            {list.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 3} />
            ))}
          </div>
        ) : (
          <div className="card mt-4 p-10 text-center">
            <p className="font-bold text-slate-800">محصولی با این مشخصات پیدا نشد.</p>
            <p className="mt-2 text-sm text-slate-500">عبارت دیگری را امتحان کنید یا فیلترها را بردارید.</p>
          </div>
        )}
      </section>
    </div>
  );
}
