import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckoutSummary } from "@/components/cart/CheckoutSummary";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />
      <div className="container-x pb-20">
        <CheckoutSummary />
      </div>
    </>
  );
}
