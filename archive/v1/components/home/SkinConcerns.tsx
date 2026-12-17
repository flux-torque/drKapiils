import Link from "next/link";
import { concerns } from "@/lib/concerns";
import { ConcernIcon } from "@/components/ui/ConcernIcon";
import { Reveal } from "@/components/ui/Reveal";

export function SkinConcerns() {
  return (
    <section aria-labelledby="concerns-title" className="container-x py-[clamp(48px,6vw,80px)]">
      <h2 id="concerns-title" className="h-section">Shop by Skin Concern</h2>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {concerns.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={i * 0.05}>
            <Link
              href={`/shop?concern=${c.slug}`}
              className="group flex h-full min-h-[118px] flex-col items-center justify-center gap-2.5 rounded-[12px] bg-ivory-2 px-3 py-5 text-center transition-[background-color,transform] duration-400 hover:-translate-y-0.5 hover:bg-sage"
            >
              <ConcernIcon slug={c.slug} size={30} className="text-olive transition-transform duration-500 group-hover:scale-110" />
              <span className="text-[14.5px] leading-snug text-ink">
                {c.lines[0]}
                <br />
                {c.lines[1]}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
