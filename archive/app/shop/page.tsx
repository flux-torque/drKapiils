import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopFilters } from "@/components/shop/ShopFilters";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyResults } from "@/components/shop/EmptyResults";
import { getCollection, queryProducts } from "@/lib/products";
import { getConcern } from "@/lib/concerns";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Shop skincare from both Dr. Kapiil’s collections — Dr. Kapiil’s and Satyaa’s by Dr. Kapiil’s.",
};

type SP = { collection?: string; concern?: string; q?: string; sort?: string; filter?: string };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const params: SP = {
    collection: getCollection(one(raw.collection) ?? "") ? one(raw.collection) : undefined,
    concern: getConcern(one(raw.concern) ?? "") ? one(raw.concern) : undefined,
    q: one(raw.q)?.slice(0, 80),
    sort: one(raw.sort),
    filter: ["new", "bestsellers"].includes(one(raw.filter) ?? "") ? one(raw.filter) : undefined,
  };
  const list = queryProducts({ ...params, bestseller: params.filter === "bestsellers", isNew: params.filter === "new" });
  const concern = params.concern ? getConcern(params.concern) : undefined;
  const coll = params.collection ? getCollection(params.collection) : undefined;
  const title = concern?.label ?? (params.filter === "new" ? "New Arrivals" : params.filter === "bestsellers" ? "Bestsellers" : coll?.fullName ?? "All Products");

  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title={title}
        intro="Explore skincare from both of our collections — Dr. Kapiil’s and Satyaa’s by Dr. Kapiil’s."
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: params.collection || params.concern || params.q || params.filter ? "/shop" : undefined }, ...(title !== "All Products" ? [{ label: title }] : [])]}
      />
      <div className="container-x pb-20">
        <ShopFilters params={params} />
        <p className="mb-4 mt-8 text-[14px] text-ink-2" aria-live="polite">
          {list.length} {list.length === 1 ? "product" : "products"}
          {params.q ? ` for “${params.q}”` : ""}
        </p>
        {list.length ? <ProductGrid products={list} /> : <EmptyResults concern={Boolean(params.concern)} />}
        <p className="mt-10 text-[13px] text-ink-2">
          All products shown are illustrative demonstration products. Prices are for demonstration only.
        </p>
      </div>
    </>
  );
}
