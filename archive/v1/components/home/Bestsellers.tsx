import { products } from "@/lib/products";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProductGrid } from "@/components/product/ProductGrid";

export function Bestsellers() {
  const items = products.filter((p) => p.bestseller).slice(0, 4);
  return (
    <section aria-labelledby="bestsellers-title" className="container-x pt-[clamp(48px,6vw,80px)]">
      <div className="flex items-end justify-between gap-4">
        <h2 id="bestsellers-title" className="h-section">Our Bestsellers</h2>
        <ArrowLink href="/shop">View All Products</ArrowLink>
      </div>
      <div className="mt-6">
        <ProductGrid products={items} />
      </div>
    </section>
  );
}
