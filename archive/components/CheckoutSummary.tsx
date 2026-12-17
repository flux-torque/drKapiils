"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { beginCheckout, type CheckoutResult } from "@/lib/checkout";
import { collectionLabel, formatPrice } from "@/lib/products";

const messages: Record<Exclude<CheckoutResult, { ok: true }>["reason"], string> = {
  "demo-catalogue": "Payments are disabled because your bag contains demonstration products. Checkout will open once the real catalogue is live.",
  "empty-cart": "Your bag is empty.",
  "not-configured": "Online payment is not yet available.",
};

export function CheckoutSummary() {
  const { ready, lines, subtotal, setQty, hasDemoItems } = useStore();
  const [notice, setNotice] = useState<string | null>(null);

  if (!ready) return <div className="h-64 animate-pulse rounded-[16px] bg-ivory-2" aria-busy="true" />;

  if (!lines.length)
    return (
      <div className="rounded-[16px] bg-ivory-2 px-6 py-14 text-center">
        <p className="font-serif text-[26px]">Your bag is empty</p>
        <Link href="/shop" className="btn-olive group mt-6">
          Shop Now <ArrowRight size={17} className="cta-arrow" aria-hidden />
        </Link>
      </div>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-line/70 rounded-[16px] bg-cream px-5 md:px-7">
        {lines.map((l) => (
          <li key={l.id} className="flex items-center gap-4 py-5">
            <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[10px]">
              <Image src={l.product.image} alt={l.product.name} fill sizes="96px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] uppercase tracking-[0.14em] text-ink-2">{collectionLabel(l.product.collection)}</p>
              <p className="font-medium">{l.product.name}</p>
              {l.product.isDemo && <p className="text-[12px] text-ink-2">Demo product</p>}
            </div>
            <QuantityStepper value={l.qty} onChange={(q) => setQty(l.id, q)} label={l.product.name} size="sm" />
            <p className="hidden w-20 text-right font-semibold sm:block">{formatPrice(l.lineTotal)}</p>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-[16px] bg-ivory-2 p-6 md:p-7" aria-labelledby="summary-title">
        <h2 id="summary-title" className="text-[26px]">Order summary</h2>
        <dl className="mt-5 space-y-2 text-[15px]">
          <div className="flex justify-between"><dt className="text-ink-2">Subtotal</dt><dd className="font-semibold">{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-2">Shipping</dt><dd className="text-ink-2">Calculated at payment</dd></div>
        </dl>
        <button
          type="button"
          className="btn-olive mt-6 w-full"
          onClick={async () => {
            const r = await beginCheckout(lines, hasDemoItems);
            if (r.ok) window.location.href = r.redirectUrl;
            else setNotice(messages[r.reason]);
          }}
        >
          <Lock size={16} aria-hidden /> Proceed to Payment
        </button>
        <p role="status" className="mt-4 text-[14px] text-olive-dark empty:hidden">{notice}</p>
        {hasDemoItems && !notice && (
          <p className="mt-4 text-[13px] text-ink-2">This store is in demonstration mode — no payment will be taken.</p>
        )}
      </aside>
    </div>
  );
}
