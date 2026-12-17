import { collections } from "@/lib/products";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { CollectionCard } from "./CollectionCard";

export function Collections() {
  return (
    <section id="collections" aria-labelledby="collections-title" className="container-x pt-[clamp(48px,6vw,80px)]">
      <div className="flex items-end justify-between gap-4">
        <h2 id="collections-title" className="h-section">Our Collections</h2>
        <div className="hidden sm:block"><ArrowLink href="/collections">Explore All Collections</ArrowLink></div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.1}>
            <CollectionCard collection={c} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
