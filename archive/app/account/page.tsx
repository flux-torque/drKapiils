import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function AccountPage() {
  return (
    <>
      <PageHeader title="Your Account" crumbs={[{ label: "Home", href: "/" }, { label: "Account" }]} />
      <div className="container-x pb-20">
        <div className="max-w-xl rounded-[16px] bg-ivory-2 p-7">
          <p className="text-ink-2">
            Customer accounts will be available when the store launches. Your bag and wishlist are saved on this device in the meantime.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/wishlist" className="btn-outline">View Wishlist</Link>
            <Link href="/shop" className="btn-olive">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </>
  );
}
