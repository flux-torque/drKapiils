"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { QuantityStepper } from "./QuantityStepper";
import { WishlistButton } from "./WishlistButton";

export function ProductPurchase({ id, name }: { id: string; name: string }) {
  const { add } = useStore();
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} label={name} />
      <button type="button" onClick={() => add(id, qty)} className="btn-olive group min-w-[200px] flex-1 sm:flex-none">
        <ShoppingBag size={18} strokeWidth={1.7} aria-hidden /> Add to Bag
      </button>
      <WishlistButton id={id} name={name} className="h-12 w-12 border border-line" />
    </div>
  );
}
