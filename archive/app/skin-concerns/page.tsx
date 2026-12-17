import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { concerns } from "@/lib/concerns";
import { ConcernIcon } from "@/components/ui/ConcernIcon";

export const metadata: Metadata = { title: "Shop by Skin Concern" };

export default function SkinConcernsPage() {
  return (
    <>
      <PageHeader title="Shop by Skin Concern" crumbs={[{ label: "Home", href: "/" }, { label: "Skin Concerns" }]} />
      <ul className="container-x grid grid-cols-2 gap-4 pb-20 sm:grid-cols-3">
        {concerns.map((c) => (
          <li key={c.slug}>
            <Link href={`/shop?concern=${c.slug}`} className="group flex min-h-[150px] flex-col items-center justify-center gap-3 rounded-[12px] bg-ivory-2 p-6 text-center transition-colors hover:bg-sage">
              <ConcernIcon slug={c.slug} size={34} className="text-olive" />
              <span className="text-[16px]">{c.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
