import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Bestsellers", href: "/shop?filter=bestsellers" },
      { label: "New Arrivals", href: "/shop?filter=new" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "Dr. Kapiil’s", href: "/collections/dr-kapils" },
      { label: "Satyaa’s by Dr. Kapiil’s", href: "/collections/satyaas" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQs", href: "/help/faqs" },
      { label: "Shipping & Returns", href: "/help/shipping-returns" },
      { label: "Contact Us", href: "/help/contact" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about#our-story" },
      { label: "Our Philosophy", href: "/about#our-philosophy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-olive-dark text-ivory">
      <div className="container-x grid gap-10 py-14 md:py-16 lg:grid-cols-[1.15fr_2.6fr_auto] lg:gap-0">
        <div className="lg:border-r lg:border-ivory/20 lg:pr-10">
          <Link href="/" aria-label="Dr. Kapiil’s — home">
            <Wordmark tone="ivory" className="text-[30px]" />
          </Link>
          <p className="mt-4 max-w-[26ch] text-[14.5px] leading-relaxed text-ivory/80">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4 lg:px-10">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-[14px] font-semibold tracking-wide text-ivory">{col.title}</h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[14px] text-ivory/75 transition-colors hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex items-start gap-2 lg:border-l lg:border-ivory/20 lg:pl-10">
          {site.social.map((s) =>
            s.href ? (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on ${s.name}`}
                className="grid h-11 w-11 place-items-center rounded-full text-ivory/85 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <SocialIcon name={s.name} />
              </a>
            ) : (
              <span
                key={s.name}
                title={`${s.name} — link coming soon`}
                aria-label={`${s.name} (link coming soon)`}
                role="img"
                className="grid h-11 w-11 place-items-center rounded-full text-ivory/60"
              >
                <SocialIcon name={s.name} />
              </span>
            ),
          )}
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="container-x flex flex-col gap-3 py-5 text-[13px] text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/help/privacy" className="hover:text-ivory">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/help/terms" className="hover:text-ivory">Terms &amp; Conditions</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
