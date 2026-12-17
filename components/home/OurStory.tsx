import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function OurStory() {
  return (
    <section
      id="our-story"
      aria-labelledby="story-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f9efe7,#f7ede4)]"
    >
      {/* Botanical image — bleeds off the left edge and fades into the section */}
      <Reveal
        y={0}
        className="pointer-events-none relative mx-auto aspect-[340/314] w-[min(78%,360px)] [mask-image:radial-gradient(ellipse_at_center,#000_55%,transparent_78%)] md:absolute md:inset-y-0 md:left-0 md:mx-0 md:aspect-auto md:w-[36%] md:[mask-image:linear-gradient(to_right,#000_70%,transparent),linear-gradient(to_bottom,transparent,#000_8%,#000_92%,transparent)] md:[mask-composite:intersect] lg:w-[33%]"
      >
        <Image
          src="/images/our-story.webp"
          alt="A fresh green sprig resting beside a glass dish of clear serum droplets"
          fill
          sizes="(min-width: 768px) 36vw, 78vw"
          className="object-cover object-[right_center]"
        />
      </Reveal>

      {/* Cream texture accent on the right */}
      <div className="pointer-events-none absolute -right-6 bottom-0 hidden aspect-[216/234] w-[20%] max-w-[300px] [mask-image:linear-gradient(to_right,transparent,#000_35%)] lg:block">
        <Image src="/images/our-story-texture.webp" alt="" fill sizes="20vw" className="object-cover" />
      </div>

      <div className="relative px-[clamp(20px,5vw,56px)] pb-16 pt-6 md:ml-[36%] md:py-[clamp(56px,5.5vw,88px)] md:pl-[clamp(24px,3vw,48px)] lg:ml-[33%] lg:mr-[18%]">
        <Reveal className="max-w-[600px]">
          <p className="eyebrow">Our Story</p>
          <h2 id="story-title" className="mt-4 text-[clamp(36px,1.4rem+2.6vw,58px)] leading-[1.04]">
            Two collections.
            <br />
            One philosophy.
          </h2>
          <p className="mt-6 max-w-[52ch] text-ink-2">
            We believe skincare is more than a routine. It&rsquo;s a moment of care, a little time for yourself.
          </p>
          <p className="mt-5 text-[clamp(18px,0.9rem+0.6vw,22px)] font-semibold leading-snug text-olive-dark">
            We bring together two collections —<br className="hidden sm:inline" /> Dr. Kapiil&rsquo;s and Satyaa&rsquo;s.
          </p>
          <p className="mt-4 max-w-[56ch] text-ink-2">
            United by a shared philosophy of thoughtful skincare, both collections celebrate the beauty of healthy,
            naturally confident skin.
          </p>
          <a href="#collections" className="btn-olive group mt-8">
            Explore Collections <ArrowRight size={18} strokeWidth={1.8} className="cta-arrow" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
