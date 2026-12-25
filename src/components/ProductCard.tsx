import Link from "next/link";
import { getCategory, minPrice, type Product } from "@/data/products";
import { toman } from "@/lib/format";
import ProductArt from "./ProductArt";

export default function ProductCard({ product }: { product: Product }) {
  const multi = product.sizes.length > 1;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <ProductArt kind={product.illustration} tint={product.tint} label={product.name} className="h-full w-full transition duration-500 group-hover:scale-105" />
        {product.purity && (
          <span className="absolute top-3 start-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand-700 shadow-sm">
            خلوص {product.purity}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 end-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white">ناموجود</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-slate-500">{getCategory(product.category).name} · {product.brand}</p>
        <h3 className="mt-1 line-clamp-2 font-bold leading-7 text-slate-900">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        {product.cas && <p className="mt-1 text-xs text-slate-500" dir="ltr">CAS {product.cas}</p>}
        <div className="mt-auto flex items-end justify-between pt-4">
          <p className="text-sm">
            {multi && <span className="block text-xs text-slate-500">شروع قیمت از</span>}
            <span className="whitespace-nowrap text-[15px] font-extrabold text-slate-900 sm:text-base">{toman(minPrice(product))}</span>
          </p>
          <span className="hidden rounded-lg sm:inline bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
            مشاهده
          </span>
        </div>
      </div>
    </article>
  );
}
