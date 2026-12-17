import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { collections, getCollection, queryProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return { title: c.fullName, description: `${c.description} Part of the House of Dr. Kapiil’s.`, openGraph: { images: [c.image] } };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const list = queryProducts({ collection: c.slug });
  const other = collections.find((x) => x.slug !== c.slug)!;
  const bg =
    c.tone === "sage"
      ? "bg-[linear-gradient(100deg,#eceadb_0%,#e0dec8_55%,#d7d4ba_100%)]"
      : "bg-[linear-gradient(100deg,#f8ede3_0%,#f4e5d7_55%,#f1decd_100%)]";

  return (
    <>
      <section className={`relative overflow-hidden ${bg}`}>
        <div className="absolute inset-y-0 right-0 w-[46%] [mask-image:linear-gradient(to_right,transparent,#000_30%)] md:w-[40%]">
          <Image src={c.image} alt={`${c.fullName} — demonstration product photography`} fill preload sizes="40vw" className="object-cover" />
        </div>
        <div className="container-x relative py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-ink-2">
            <Link href="/" className="hover:text-olive">Home</Link> <span aria-hidden>/</span>{" "}
            <Link href="/collections" className="hover:text-olive">Collections</Link> <span aria-hidden>/</span>{" "}
            <span aria-current="page" className="text-ink">{c.name}</span>
          </nav>
          <p className="eyebrow">A collection by the House of Dr. Kapiil&rsquo;s</p>
          <h1 className="mt-4 max-w-[60%] text-[clamp(44px,1.8rem+3vw,72px)] leading-none">{c.name}</h1>
          {c.byline && <p className="mt-3 text-[14px] font-medium uppercase tracking-[0.18em] text-ink-2">{c.byline}</p>}
          <p className="mt-5 max-w-[34ch] text-[17px] text-ink-2 md:max-w-[44ch]">{c.description}</p>
        </div>
      </section>

      <div className="container-x py-12 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="h-section">Shop {c.name}</h2>
          <p className="text-[14px] text-ink-2">{list.length} products</p>
        </div>
        <ProductGrid products={list} />

        <Link
          href={`/collections/${other.slug}`}
          className="group mt-14 flex items-center justify-between gap-4 rounded-[16px] bg-ivory-2 px-6 py-6 transition-colors hover:bg-sage md:px-10"
        >
          <span>
            <span className="block text-[13px] uppercase tracking-[0.16em] text-ink-2">Also from Dr. Kapiil&rsquo;s</span>
            <span className="mt-1 block font-serif text-[28px]">{other.fullName}</span>
          </span>
          <ArrowRight size={24} strokeWidth={1.5} className="cta-arrow shrink-0" aria-hidden />
        </Link>
      </div>
    </>
  );
}
