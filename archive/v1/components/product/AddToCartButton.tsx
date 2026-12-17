"use client";

import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";

/** Compact square olive add-to-cart button used on product cards. */
export function AddToCartIcon({ id, name }: { id: string; name: string }) {
  const { add } = useStore();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add(id);
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      aria-label={`Add ${name} to bag`}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-olive text-white transition-[background-color,transform] duration-300 hover:bg-olive-dark active:scale-95"
    >
      {done ? <Check size={18} strokeWidth={2} /> : <ShoppingCart size={18} strokeWidth={1.7} />}
    </button>
  );
}
