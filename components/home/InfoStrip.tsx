import Link from "next/link";
import { Headphones, ShoppingBag, Truck } from "lucide-react";

/**
 * Compact shopping information. Only list promises the business supports —
 * no shipping thresholds, return windows or certification claims until confirmed.
 */
const items = [
  { icon: Headphones, title: "Customer Support", text: "Here to help with your questions", href: "/help/contact" },
  { icon: Truck, title: "Shipping Information", text: "Delivery details & policies", href: "/help/shipping-returns" },
  { icon: ShoppingBag, title: "Easy Shopping", text: "Simple bag & saved wishlist", href: "/shop" },
];

export function InfoStrip() {
  return (
    <section aria-label="Shopping information" className="bg-ivory-2/80">
      <ul className="container-x grid divide-line sm:grid-cols-3 sm:divide-x">
        {items.map(({ icon: Icon, title, text, href }) => (
          <li key={title}>
            <Link href={href} className="group flex items-center gap-4 py-4 sm:justify-center sm:py-6">
              <Icon size={26} strokeWidth={1.3} className="shrink-0 text-ink transition-colors group-hover:text-olive" aria-hidden />
              <span>
                <span className="block text-[14.5px] font-semibold text-ink">{title}</span>
                <span className="block text-[13px] text-ink-2">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
