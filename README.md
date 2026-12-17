# Dr. Kapiil's — storefront

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide.

```bash
npm install
npm run dev     # http://localhost:3200
npm run build && npm start
```

## Where things live
- `lib/products.ts` — collections + **demonstration catalogue** (swap for the real catalogue / backend here).
  `concerns: []` on each product is intentional: only assign skin concerns once suitability is confirmed.
- `lib/site.ts` — social links, contact details (null = placeholder), site URL (`NEXT_PUBLIC_SITE_URL`).
- `lib/help.ts` — FAQ / shipping / policy copy (placeholder text until confirmed).
- `lib/checkout.ts` — payment-gateway seam. `PAYMENTS_ENABLED = false`; demo items always block payment.
- `components/providers/StoreProvider.tsx` — cart + wishlist, persisted to localStorage.

## Images (temporary)
Everything in `public/images/` is a **low-resolution crop of the design reference** (`website_image.png`),
upscaled 2×. They are placeholders, not production photography. Replace files with the same names
(`hero.webp`, `our-story.webp`, `our-story-texture.webp`, `collection-*.webp`, `products/*.webp`) — no layout changes needed.
Demo packaging carries the "(DEMO PRODUCT)" label; keep it until real product photography arrives.
