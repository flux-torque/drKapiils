import Image from "next/image";
import Link from "next/link";
import { collectionLabel, formatPrice, type Product } from "@/lib/products";
import { WishlistButton } from "./WishlistButton";
import { AddToCartIcon } from "./AddToCartButton";

export function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[12px] bg-cream transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_22px_40px_-28px_rgb(37_34_29/0.45)]">
      <div className="relative aspect-[7/5] overflow-hidden">
        <Image
          src={product.image}
          alt=""
          fill
          sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
      <WishlistButton id={product.id} name={product.name} className="absolute right-2 top-2 z-10" />
      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-1 sm:px-4 sm:pb-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-olive/90 sm:text-[11.5px]">
          {collectionLabel(product.collection)}
          {product.isDemo && <span className="sr-only"> — demonstration product</span>}
        </p>
        <h3 className="mt-1 font-sans text-[14px] font-medium leading-snug text-ink sm:text-[15px]">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <div className="relative z-10 mt-auto flex items-end justify-between gap-2 pt-2.5">
          <p className="text-[16px] font-semibold sm:text-[17px]">{formatPrice(product.price)}</p>
          <AddToCartIcon id={product.id} name={product.name} />
        </div>
      </div>
    </article>
  );
}
