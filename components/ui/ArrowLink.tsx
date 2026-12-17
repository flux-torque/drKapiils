import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Small underlined text link with an animated arrow, e.g. "View All Products →" */
export function ArrowLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b border-ink/70 pb-1 text-[13.5px] sm:text-[14.5px] font-medium text-ink transition-colors hover:border-olive hover:text-olive ${className}`}
    >
      {children}
      <ArrowRight size={16} strokeWidth={1.8} className="cta-arrow" aria-hidden />
    </Link>
  );
}
