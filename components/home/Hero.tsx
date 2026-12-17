import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(100deg,#fbf2ea_0%,#f8ebdf_45%,#f2e0cd_100%)] lg:h-[min(34.2vw,660px)] lg:min-h-[340px]"
    >
      <div className="relative z-10 flex h-full flex-col justify-center px-[clamp(20px,5vw,88px)] pb-6 pt-12 sm:pt-16 lg:max-w-[48%] lg:py-0 xl:max-w-[46%]">
        <p className="eyebrow rise-in" style={{ animationDelay: "0.05s" }}>
          The House of Dr. Kapiil&rsquo;s
        </p>
        <h1
          id="hero-title"
          style={{ animationDelay: "0.15s" }}
          className="rise-in mt-4 text-[clamp(44px,0.6rem+4.1vw,76px)] leading-[1.02] tracking-[-0.02em] text-ink"
        >
          Thoughtfully
          <br />
          crafted skincare
        </h1>
        <p style={{ animationDelay: "0.25s" }} className="rise-in mt-5 text-[clamp(15.5px,0.85rem+0.3vw,18px)] text-ink-2">
          Thoughtful care for healthy, balanced skin.
        </p>
        <div style={{ animationDelay: "0.35s" }} className="rise-in mt-8">
          <Link href="/shop" className="btn-olive group">
            Shop Now <ArrowRight size={18} strokeWidth={1.8} className="cta-arrow" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Product composition — Dr. Kapiil’s and Satyaa’s together */}
      <div
        className="settle-in relative aspect-[624/334] w-full [mask-image:linear-gradient(to_bottom,transparent,#000_14%)] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%] lg:[mask-image:linear-gradient(to_right,transparent,#000_16%)]"
      >
        <Image
          src="/images/hero.webp"
          alt="Dr. Kapiil’s Vitamin C Face Serum and Ceramide Moisturiser beside Satyaa’s SPF 50 Sunscreen and Hydrating Gel Moisturiser, arranged on stone with fresh leaves and white flowers — demonstration products"
          fill
          preload
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover object-[70%_bottom]"
        />
      </div>
    </section>
  );
}
