"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { collectionLabel, formatPrice } from "@/lib/products";

const ease = [0.22, 1, 0.36, 1] as const;

export function CartDrawer() {
  const { cartOpen, closeCart, lines, subtotal, count, setQty, remove, hasDemoItems } = useStore();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus?.();
    };
  }, [cartOpen, closeCart]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <motion.div
            className="absolute inset-0 bg-ink/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />
          <motion.div
            ref={panelRef}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-ivory shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease }}
          >
            <div className="flex items-center justify-between border-b border-line/70 px-6 py-5">
              <h2 id="cart-title" className="text-[26px]">
                Your Bag <span className="font-sans text-[15px] text-ink-2">({count})</span>
              </h2>
              <button ref={closeRef} type="button" onClick={closeCart} aria-label="Close bag" className="-mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-ivory-2">
                <X size={22} strokeWidth={1.6} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-sage text-olive">
                  <ShoppingBag size={26} strokeWidth={1.5} />
                </div>
                <p className="font-serif text-[24px]">Your bag is empty</p>
                <p className="text-ink-2">Explore our collections to find something you love.</p>
                <Link href="/shop" onClick={closeCart} className="btn-olive group mt-2">
                  Shop Now <ArrowRight size={17} className="cta-arrow" aria-hidden />
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line/70 overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.3, ease }}
                        className="flex gap-4 py-5"
                      >
                        <Link href={`/products/${l.product.slug}`} onClick={closeCart} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[12px] bg-cream">
                          <Image src={l.product.image} alt={l.product.name} fill sizes="96px" className="object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <p className="text-[12px] uppercase tracking-[0.14em] text-ink-2">{collectionLabel(l.product.collection)}</p>
                          <Link href={`/products/${l.product.slug}`} onClick={closeCart} className="truncate font-medium hover:text-olive">
                            {l.product.name}
                          </Link>
                          {l.product.isDemo && <p className="text-[12px] text-ink-2">Demo product</p>}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <QuantityStepper value={l.qty} onChange={(q) => setQty(l.id, q)} label={l.product.name} size="sm" />
                            <div className="flex items-center gap-1">
                              <span className="font-semibold">{formatPrice(l.lineTotal)}</span>
                              <button
                                type="button"
                                onClick={() => remove(l.id)}
                                aria-label={`Remove ${l.product.name}`}
                                className="grid h-9 w-9 place-items-center rounded-full text-ink-2 hover:bg-ivory-2 hover:text-ink"
                              >
                                <Trash2 size={16} strokeWidth={1.6} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-line/70 bg-ivory-2/60 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-ink-2">Subtotal</span>
                    <span className="text-[19px] font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-ink-2">Shipping and taxes calculated at checkout.</p>
                  {hasDemoItems && (
                    <p className="mt-3 rounded-[10px] bg-sage/70 px-3 py-2 text-[13px] text-olive-dark">
                      Your bag contains demonstration products. Payments are not enabled.
                    </p>
                  )}
                  <Link href="/checkout" onClick={closeCart} className="btn-olive group mt-4 w-full">
                    Checkout <ArrowRight size={17} className="cta-arrow" aria-hidden />
                  </Link>
                  <button type="button" onClick={closeCart} className="mt-2 w-full py-2 text-[14px] text-ink-2 underline-offset-4 hover:underline">
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
