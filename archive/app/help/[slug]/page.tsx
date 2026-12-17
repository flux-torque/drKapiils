import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { helpPages } from "@/lib/help";

export function generateStaticParams() {
  return Object.keys(helpPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = helpPages[(await params).slug];
  return page ? { title: page.title } : {};
}

export default async function HelpPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = helpPages[(await params).slug];
  if (!page) notFound();
  return (
    <>
      <PageHeader eyebrow="Help" title={page.title} crumbs={[{ label: "Home", href: "/" }, { label: page.title }]} />
      <div className="container-x pb-20">
        <div className="max-w-2xl rounded-[16px] bg-ivory-2 p-7 text-ink-2">
          <p>{page.body}</p>
          <Link href="/shop" className="btn-outline mt-6">Continue Shopping</Link>
        </div>
      </div>
    </>
  );
}
