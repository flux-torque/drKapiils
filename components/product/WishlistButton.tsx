"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useStore } from "@/components/providers/StoreProvider";

export function WishlistButton({ id, name, className = "" }: { id: string; name: string; className?: string }) {
  const { isWished, toggleWish, ready } = useStore();
  const on = ready && isWished(id);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.82 }}
      onClick={() => toggleWish(id)}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      className={`grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ivory/80 ${className}`}
    >
      <motion.span
        key={on ? "on" : "off"}
        initial={{ scale: on ? 0.5 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        className="grid place-items-center"
      >
        <Heart size={20} strokeWidth={1.6} className={on ? "fill-olive text-olive" : ""} />
      </motion.span>
    </motion.button>
  );
}
