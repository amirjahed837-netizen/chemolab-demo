import Link from "next/link";
import { getCategory, minPrice, type Product } from "@/data/products";
import { toman } from "@/lib/format";
import ProductImage from "./ProductImage";
import Tilt from "./Tilt";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const multi = product.sizes.length > 1;
  return (
    <Tilt
      as="article"
      className="group flex flex-col rounded-3xl p-2"
    >
      <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-white/40 ring-1 ring-white/70">
        <ProductImage
          product={product}
          priority={priority}
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 48vw"
          className="transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        {product.purity && (
          <span className="absolute top-2.5 start-2.5 z-10 rounded-full border border-white/70 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-brand-800 backdrop-blur-md">
            خلوص {product.purity}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-2.5 end-2.5 z-10 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">ناموجود</span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-3">
        <p className="text-[11px] text-slate-500">{getCategory(product.category).name} · {product.brand}</p>
        <h3 className="mt-1 line-clamp-2 text-[15px] font-bold leading-7 text-slate-900">
          <Link href={`/products/${product.slug}`} className="rounded-sm after:absolute after:inset-0 after:z-20 after:rounded-3xl focus-visible:ring-0">
            {product.name}
          </Link>
        </h3>
        {product.cas && <p className="mt-0.5 text-[11px] text-slate-400" dir="ltr">CAS {product.cas}</p>}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <p className="text-sm">
            {multi && <span className="block text-[11px] text-slate-500">شروع قیمت از</span>}
            <span className="whitespace-nowrap text-[15px] font-extrabold text-slate-900 sm:text-base">{toman(minPrice(product))}</span>
          </p>
          <span aria-hidden className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-900/5 bg-white/60 text-brand-700 transition duration-300 group-hover:border-white group-hover:bg-brand-600 group-hover:text-white sm:grid">
            ←
          </span>
        </div>
      </div>
    </Tilt>
  );
}
