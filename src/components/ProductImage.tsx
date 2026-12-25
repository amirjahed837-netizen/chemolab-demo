import Image from "next/image";
import { productImage, type Product } from "@/data/products";

/** Real product photograph, square, object-cover, optimised by next/image. */
export default function ProductImage({
  product,
  sizes,
  priority = false,
  className = "",
}: {
  product: Pick<Product, "slug" | "name">;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={productImage(product)}
      alt={`عکس محصول ${product.name}`}
      fill
      sizes={sizes}
      priority={priority}
      quality={78}
      className={`object-cover ${className}`}
    />
  );
}
