import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function ComingSoon() {
  return (
    <section className="bg-[linear-gradient(180deg,#faf0e8,var(--color-ivory))]">
      <div className="container-x flex min-h-[62vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">Demo website</p>
        <h1 className="mt-4 text-[clamp(38px,1.6rem+2.4vw,60px)]">Page coming soon</h1>
        <p className="mt-4 max-w-[46ch] text-ink-2">
          This is a demo of the Dr. Kapiil&rsquo;s website. This page isn&rsquo;t available yet — please check back soon.
        </p>
        <Link href="/" className="btn-olive group mt-8">
          <ArrowLeft size={17} strokeWidth={1.8} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
