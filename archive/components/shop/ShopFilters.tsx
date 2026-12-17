import Link from "next/link";
import { Search, X } from "lucide-react";
import { collections } from "@/lib/products";
import { concerns } from "@/lib/concerns";

type Params = { collection?: string; concern?: string; q?: string; sort?: string; filter?: string };

function href(base: Params, patch: Partial<Params>) {
  const merged = { ...base, ...patch };
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(merged)) if (v) sp.set(k, v);
  const s = sp.toString();
  return s ? `/shop?${s}` : "/shop";
}

function Chip({ active, to, children }: { active: boolean; to: string; children: React.ReactNode }) {
  return (
    <Link
      href={to}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors ${
        active ? "border-olive bg-olive text-white" : "border-line bg-ivory text-ink hover:border-olive/60 hover:bg-ivory-2"
      }`}
    >
      {children}
    </Link>
  );
}

export function ShopFilters({ params }: { params: Params }) {
  const { collection, concern, q, sort, filter } = params;
  return (
    <div className="space-y-5">
      <form action="/shop" role="search" className="flex max-w-xl items-center gap-2 rounded-full border border-line bg-ivory pl-4 pr-1.5 focus-within:border-olive">
        <Search size={18} strokeWidth={1.6} className="shrink-0 text-ink-2" aria-hidden />
        <label htmlFor="shop-q" className="sr-only">Search products</label>
        <input id="shop-q" name="q" type="search" defaultValue={q} placeholder="Search products" className="h-12 w-full bg-transparent focus:outline-none" />
        {collection && <input type="hidden" name="collection" value={collection} />}
        {concern && <input type="hidden" name="concern" value={concern} />}
        {sort && <input type="hidden" name="sort" value={sort} />}
        <button type="submit" className="btn-olive min-h-10 rounded-full px-5 py-2 text-[14px]">Search</button>
      </form>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filter by collection">
            <Chip active={!collection} to={href(params, { collection: undefined })}>All Collections</Chip>
            {collections.map((c) => (
              <Chip key={c.slug} active={collection === c.slug} to={href(params, { collection: c.slug })}>
                {c.fullName}
              </Chip>
            ))}
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filter by skin concern">
            <Chip active={!concern} to={href(params, { concern: undefined })}>All Concerns</Chip>
            {concerns.map((c) => (
              <Chip key={c.slug} active={concern === c.slug} to={href(params, { concern: c.slug })}>
                {c.label}
              </Chip>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-[14px]" aria-label="Sort products">
          <span className="text-ink-2">Sort:</span>
          {[
            { v: undefined, l: "Featured" },
            { v: "price-asc", l: "Price ↑" },
            { v: "price-desc", l: "Price ↓" },
          ].map((s) => (
            <Link
              key={s.l}
              href={href(params, { sort: s.v })}
              scroll={false}
              aria-current={sort === s.v ? "true" : undefined}
              className={`rounded-full px-3 py-2 ${sort === s.v ? "bg-ivory-2 font-semibold text-olive-dark" : "text-ink hover:text-olive"}`}
            >
              {s.l}
            </Link>
          ))}
        </div>
      </div>

      {(q || filter) && (
        <div className="flex flex-wrap gap-2 text-[14px]">
          {q && (
            <Link href={href(params, { q: undefined })} className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-olive-dark">
              “{q}” <X size={14} aria-label="Clear search" />
            </Link>
          )}
          {filter && (
            <Link href={href(params, { filter: undefined })} className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-olive-dark">
              {filter === "new" ? "New Arrivals" : "Bestsellers"} <X size={14} aria-label="Clear filter" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
