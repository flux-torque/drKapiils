"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProductById, type Product } from "@/lib/products";

export type CartLine = { id: string; qty: number };
export type ResolvedLine = CartLine & { product: Product; lineTotal: number };

type Store = {
  ready: boolean;
  lines: ResolvedLine[];
  count: number;
  subtotal: number;
  hasDemoItems: boolean;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  wishlist: string[];
  toggleWish: (id: string) => void;
  isWished: (id: string) => boolean;
};

const StoreContext = createContext<Store | null>(null);

const CART_KEY = "dk.cart.v1";
const WISH_KEY = "dk.wishlist.v1";
const MAX_QTY = 10;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Hydrate from storage after mount (avoids SSR mismatch)
  useEffect(() => {
    const stored = read<CartLine[]>(CART_KEY, []);
    setCart(stored.filter((l) => getProductById(l.id) && l.qty > 0));
    setWishlist(read<string[]>(WISH_KEY, []).filter((id) => getProductById(id)));
    setReady(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) setCart(read<CartLine[]>(CART_KEY, []));
      if (e.key === WISH_KEY) setWishlist(read<string[]>(WISH_KEY, []));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) window.localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const add = useCallback((id: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
      return [...prev, { id, qty: Math.min(MAX_QTY, qty) }];
    });
    setCartOpen(true);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => setCart((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setCart([]), []);
  const toggleWish = useCallback(
    (id: string) => setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [],
  );

  const value = useMemo<Store>(() => {
    const lines: ResolvedLine[] = cart.flatMap((l) => {
      const product = getProductById(l.id);
      return product ? [{ ...l, product, lineTotal: product.price * l.qty }] : [];
    });
    return {
      ready,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      hasDemoItems: lines.some((l) => l.product.isDemo),
      add,
      setQty,
      remove,
      clear,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      wishlist,
      toggleWish,
      isWished: (id: string) => wishlist.includes(id),
    };
  }, [cart, wishlist, ready, cartOpen, add, setQty, remove, clear, toggleWish]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
