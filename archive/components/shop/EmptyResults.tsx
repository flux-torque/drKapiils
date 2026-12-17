import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function EmptyResults({ concern }: { concern?: boolean }) {
  return (
    <div className="rounded-[16px] bg-ivory-2 px-6 py-14 text-center">
      <p className="font-serif text-[26px]">{concern ? "Coming soon for this concern" : "No products found"}</p>
      <p className="mx-auto mt-3 max-w-[48ch] text-ink-2">
        {concern
          ? "Products will be listed here once their suitability for this skin concern has been confirmed."
          : "Try a different search term or clear your filters."}
      </p>
      <Link href="/shop" className="btn-olive group mt-6">
        View All Products <ArrowRight size={17} className="cta-arrow" aria-hidden />
      </Link>
    </div>
  );
}
