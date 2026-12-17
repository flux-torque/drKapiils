import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

/** Responsive product grid with staggered entrance: 2 cols mobile, 3 tablet, 4 desktop. */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {products.map((p, i) => (
        <Reveal as="li" key={p.id} delay={(i % 4) * 0.08}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </ul>
  );
}
