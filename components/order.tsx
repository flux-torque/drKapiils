"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { BRANDS, PRODUCTS, byId, type Product } from "@/lib/catalog";

/** The order itself: { productId: quantity }. Kept in localStorage so a refresh doesn't lose it. */
type Order = Record<string, number>;
type Ctx = { order: Order; setQty: (id: string, qty: number) => void; clear: () => void; count: number; total: number };

const KEY = "dk4-order";
const OrderContext = createContext<Ctx | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [order, setOrder] = useState<Order>({});
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}") as Order;
      const clean: Order = {};
      for (const id in saved) if (PRODUCTS.some((p) => p.id === id) && saved[id] > 0) clean[id] = saved[id];
      setOrder(clean);
    } catch { /* private mode: keep in memory */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(order)); } catch { /* as above */ }
  }, [order]);

  const setQty = useCallback((id: string, qty: number) => {
    setOrder((o) => {
      const next = { ...o };
      if (qty > 0) next[id] = Math.min(qty, 20); else delete next[id];
      return next;
    });
  }, []);
  const clear = useCallback(() => setOrder({}), []);

  const value = useMemo(() => {
    const entries = Object.entries(order);
    return {
      order, setQty, clear,
      count: entries.reduce((a, [, q]) => a + q, 0),
      total: entries.reduce((a, [id, q]) => a + byId(id).price * q, 0),
    };
  }, [order, setQty, clear]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}

export function ProductPic({ p, className }: { p: Product; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={`/assets/${p.id}.webp`} width={p.w} height={p.h} alt={`${BRANDS[p.brand].name} ${p.name}`} loading="lazy" />
  );
}

/** "Add" turns into a − 1 + stepper in the same spot, keeping keyboard focus in place. */
export function Stepper({ p }: { p: Product }) {
  const { order, setQty } = useOrder();
  const qty = order[p.id] || 0;
  const box = useRef<HTMLDivElement>(null);
  const lastPressed = useRef<"1" | "-1" | null>(null);

  useEffect(() => {
    const want = lastPressed.current;
    if (!want || !box.current) return;
    lastPressed.current = null;
    const el = box.current.querySelector<HTMLButtonElement>(`[data-q="${want}"]`) || box.current.querySelector<HTMLButtonElement>("button");
    el?.focus({ preventScroll: true });
  }, [qty]);

  const press = (d: 1 | -1) => { lastPressed.current = d === 1 ? "1" : "-1"; setQty(p.id, qty + d); };

  return (
    <div ref={box}>
      {qty ? (
        <div className="step" role="group" aria-label={`Quantity of ${p.name}`}>
          <button type="button" data-q="-1" aria-label="One less" onClick={() => press(-1)}>−</button>
          <output>{qty}</output>
          <button type="button" data-q="1" aria-label="One more" onClick={() => press(1)}>+</button>
        </div>
      ) : (
        <button type="button" className="btn add" data-q="1" aria-label={`Add ${p.name}`} onClick={() => press(1)}>Add</button>
      )}
    </div>
  );
}
