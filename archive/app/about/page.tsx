import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "The House of Dr. Kapiil’s brings together two collections — Dr. Kapiil’s and Satyaa’s — united by one philosophy.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="The House of Dr. Kapiil’s" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <div className="container-x grid items-center gap-10 pb-20 md:grid-cols-[1fr_1.2fr]">
        <div className="relative aspect-[340/314] overflow-hidden rounded-[16px]">
          <Image src="/images/our-story.webp" alt="A fresh green sprig beside a glass dish of clear serum droplets" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-12">
          <section id="our-story" aria-labelledby="about-story">
            <p className="eyebrow">Our Story</p>
            <h2 id="about-story" className="mt-3 text-[clamp(32px,1.3rem+1.6vw,44px)]">Two collections. One philosophy.</h2>
            <p className="mt-4 text-ink-2">
              We believe skincare is more than a routine. It&rsquo;s a moment of care, a little time for yourself.
            </p>
            <p className="mt-4 text-[19px] font-semibold text-olive-dark">
              We bring together two collections — Dr. Kapiil&rsquo;s and Satyaa&rsquo;s.
            </p>
          </section>
          <section id="our-philosophy" aria-labelledby="about-philosophy">
            <p className="eyebrow">Our Philosophy</p>
            <h2 id="about-philosophy" className="mt-3 text-[clamp(32px,1.3rem+1.6vw,44px)]">Thoughtful skincare</h2>
            <p className="mt-4 text-ink-2">
              United by a shared philosophy of thoughtful skincare, both collections celebrate the beauty of healthy, naturally
              confident skin.
            </p>
            <Link href="/collections" className="btn-olive group mt-7">
              Explore Collections <ArrowRight size={17} className="cta-arrow" aria-hidden />
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
