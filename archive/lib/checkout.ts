import type { CartLine } from "@/components/providers/StoreProvider";

/**
 * Checkout integration seam. Wire a payment gateway (Razorpay, Stripe, etc.)
 * here. While the catalogue contains demonstration products, payment is
 * intentionally disabled.
 */
export type CheckoutResult =
  | { ok: true; redirectUrl: string }
  | { ok: false; reason: "demo-catalogue" | "empty-cart" | "not-configured" };

export const PAYMENTS_ENABLED = false;

export async function beginCheckout(lines: CartLine[], hasDemoItems: boolean): Promise<CheckoutResult> {
  if (lines.length === 0) return { ok: false, reason: "empty-cart" };
  if (hasDemoItems) return { ok: false, reason: "demo-catalogue" };
  if (!PAYMENTS_ENABLED) return { ok: false, reason: "not-configured" };
  // e.g. const res = await fetch("/api/checkout", { method: "POST", body: JSON.stringify(lines) });
  return { ok: false, reason: "not-configured" };
}
