import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { collectionLabel, formatPrice, getCollection, getProduct, products } from "@/lib/products";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductGrid } from "@/components/product/ProductGrid";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${collectionLabel(p.collection)}`,
    description: `${p.name} from the ${getCollection(p.collection)?.fullName} collection.${p.isDemo ? " Demonstration product." : ""}`,
    openGraph: { images: [p.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const c = getCollection(p.collection)!;
  const related = products.filter((x) => x.id !== p.id).slice(0, 4);

  return (
    <>
      <div className="container-x pb-16 pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-ink-2">
          <Link href="/" className="hover:text-olive">Home</Link> <span aria-hidden>/</span>{" "}
          <Link href={`/collections/${c.slug}`} className="hover:text-olive">{c.fullName}</Link> <span aria-hidden>/</span>{" "}
          <span aria-current="page" className="text-ink">{p.name}</span>
        </nav>
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="relative aspect-[7/5] overflow-hidden rounded-[16px] bg-cream md:aspect-[4/3.4]">
            <Image src={p.image} alt={`${p.name} by ${c.fullName}${p.isDemo ? " — demonstration product" : ""}`} fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <Link href={`/collections/${c.slug}`} className="eyebrow text-olive hover:text-olive-dark">
              {c.fullName}
            </Link>
            <h1 className="mt-3 text-[clamp(34px,1.4rem+2vw,52px)]">{p.name}</h1>
            <p className="mt-4 text-[24px] font-semibold">{formatPrice(p.price)}</p>
            {p.isDemo && (
              <p className="mt-5 flex gap-2.5 rounded-[12px] bg-sage/70 px-4 py-3 text-[14px] text-olive-dark">
                <Info size={18} strokeWidth={1.7} className="mt-0.5 shrink-0" aria-hidden />
                <span>
                  <strong className="font-semibold">Demonstration product.</strong> Shown for illustration; price is a demo value and
                  payments are not enabled.
                </span>
              </p>
            )}
            <p className="mt-5 max-w-[56ch] text-ink-2">{p.description}</p>
            <div className="mt-8">
              <ProductPurchase id={p.id} name={p.name} />
            </div>
          </div>
        </div>
      </div>
      <section aria-labelledby="related-title" className="container-x pb-20">
        <h2 id="related-title" className="h-section mb-6">You may also like</h2>
        <ProductGrid products={related} />
      </section>
    </>
  );
}
