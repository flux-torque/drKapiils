import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection } from "@/lib/products";

const tones = {
  sage: "bg-[linear-gradient(100deg,#e6e5d3_0%,#dedcc5_55%,#d7d4ba_100%)]",
  beige: "bg-[linear-gradient(100deg,#f5e8dc_0%,#f3e2d3_55%,#f1decd_100%)]",
};

export function CollectionCard({ collection, headingLevel = "h3" }: { collection: Collection; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className={`group relative flex min-h-[clamp(210px,19vw,280px)] overflow-hidden rounded-[16px] ${tones[collection.tone]} transition-shadow duration-500 hover:shadow-[0_24px_48px_-32px_rgb(37_34_29/0.5)]`}
    >
      <div className="absolute inset-y-0 right-0 w-[40%] sm:w-[46%] overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_28%)]">
        <Image
          src={collection.image}
          alt={`${collection.fullName} collection — demonstration product photography`}
          fill
          sizes="(min-width: 768px) 22vw, 46vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      </div>
      <div className="relative z-10 flex max-w-[66%] sm:max-w-[60%] flex-col p-[clamp(22px,3vw,40px)]">
        <H className="text-[clamp(32px,1.4rem+1.5vw,46px)] leading-none tracking-[-0.02em]">{collection.name}</H>
        {collection.byline && (
          <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.18em] text-ink-2">{collection.byline}</p>
        )}
        <p className="mt-4 max-w-[26ch] text-[14.5px] sm:text-[15px] leading-relaxed text-ink-2">{collection.description}</p>
        <span className="mt-auto inline-flex items-center gap-2 self-start whitespace-nowrap border-b border-ink/70 pb-1 pt-6 text-[15px] font-medium transition-colors group-hover:border-olive group-hover:text-olive">
          Explore Collection <ArrowRight size={17} strokeWidth={1.8} className="cta-arrow" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
