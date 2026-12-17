import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { WishlistGrid } from "@/components/product/WishlistGrid";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <>
      <PageHeader title="Your Wishlist" crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <div className="container-x pb-20">
        <WishlistGrid />
      </div>
    </>
  );
}
