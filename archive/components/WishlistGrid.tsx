"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById, type Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function WishlistGrid() {
  const { wishlist, ready } = useStore();
  if (!ready) return <div className="h-64 animate-pulse rounded-[16px] bg-ivory-2" />;
  const items = wishlist.map(getProductById).filter(Boolean) as Product[];
  if (!items.length)
    return (
      <div className="rounded-[16px] bg-ivory-2 px-6 py-14 text-center">
        <Heart className="mx-auto text-olive" size={30} strokeWidth={1.4} aria-hidden />
        <p className="mt-3 font-serif text-[26px]">Nothing saved yet</p>
        <p className="mt-2 text-ink-2">Tap the heart on any product to save it here.</p>
        <Link href="/shop" className="btn-olive group mt-6">
          Shop Now <ArrowRight size={17} className="cta-arrow" aria-hidden />
        </Link>
      </div>
    );
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {items.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
