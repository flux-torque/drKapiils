export type CollectionSlug = "dr-kapils" | "satyaas";

export type Collection = {
  slug: CollectionSlug;
  name: string;
  /** Shown beneath the name, e.g. "by Dr. Kapiil’s" */
  byline?: string;
  /** Full display name used in labels and navigation */
  fullName: string;
  description: string;
  image: string;
  /** Card background tint */
  tone: "sage" | "beige";
};

export const collections: Collection[] = [
  {
    slug: "dr-kapils",
    name: "Dr. Kapiil’s",
    fullName: "Dr. Kapiil’s",
    description: "Discover our signature skincare collection.",
    image: "/images/collection-dr-kapils.webp",
    tone: "sage",
  },
  {
    slug: "satyaas",
    name: "Satyaa’s",
    byline: "by Dr. Kapiil’s",
    fullName: "Satyaa’s by Dr. Kapiil’s",
    description: "Discover another expression of thoughtful skincare.",
    image: "/images/collection-satyaas.webp",
    tone: "beige",
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: CollectionSlug;
  /** Price in whole rupees */
  price: number;
  image: string;
  /** Demonstration record — not a real, purchasable product */
  isDemo: boolean;
  bestseller: boolean;
  isNew: boolean;
  /**
   * Skin-concern slugs. Leave empty until suitability is confirmed by the
   * business — filters read from this list only.
   */
  concerns: string[];
  description: string;
};

const DEMO_DESCRIPTION =
  "This is an illustrative demonstration product. Final product details, formulation and pricing will be published with the actual catalogue.";

/**
 * Demonstration catalogue. Replace with the real catalogue (or a backend
 * fetch) without touching any layout component.
 */
export const products: Product[] = [
  {
    id: "dk-serum",
    slug: "vitamin-c-face-serum",
    name: "Vitamin C Face Serum",
    collection: "dr-kapils",
    price: 448,
    image: "/images/products/dr-kapils-serum.webp",
    isDemo: true,
    bestseller: true,
    isNew: false,
    concerns: [],
    description: DEMO_DESCRIPTION,
  },
  {
    id: "dk-moisturiser",
    slug: "ceramide-moisturiser",
    name: "Ceramide Moisturiser",
    collection: "dr-kapils",
    price: 399,
    image: "/images/products/dr-kapils-moisturiser.webp",
    isDemo: true,
    bestseller: true,
    isNew: false,
    concerns: [],
    description: DEMO_DESCRIPTION,
  },
  {
    id: "sa-sunscreen",
    slug: "spf-50-sunscreen",
    name: "SPF 50 Sunscreen",
    collection: "satyaas",
    price: 349,
    image: "/images/products/satyaas-sunscreen.webp",
    isDemo: true,
    bestseller: true,
    isNew: true,
    concerns: [],
    description: DEMO_DESCRIPTION,
  },
  {
    id: "sa-moisturiser",
    slug: "hydrating-gel-moisturiser",
    name: "Hydrating Gel Moisturiser",
    collection: "satyaas",
    price: 329,
    image: "/images/products/satyaas-moisturiser.webp",
    isDemo: true,
    bestseller: true,
    isNew: true,
    concerns: [],
    description: DEMO_DESCRIPTION,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function collectionLabel(slug: CollectionSlug) {
  return getCollection(slug)?.name ?? slug;
}

export type ProductQuery = {
  collection?: string;
  concern?: string;
  q?: string;
  sort?: string;
  bestseller?: boolean;
  isNew?: boolean;
};

export function queryProducts({ collection, concern, q, sort, bestseller, isNew }: ProductQuery) {
  let list = products.slice();
  if (collection) list = list.filter((p) => p.collection === collection);
  if (concern) list = list.filter((p) => p.concerns.includes(concern));
  if (bestseller) list = list.filter((p) => p.bestseller);
  if (isNew) list = list.filter((p) => p.isNew);
  if (q) {
    const norm = (t: string) => t.toLowerCase().replace(/[’‘`]/g, "'");
    const needle = norm(q.trim());
    list = list.filter((p) =>
      [p.name, collectionLabel(p.collection), getCollection(p.collection)?.fullName ?? ""]
        .join(" ")
        .replace(/[’‘`]/g, "'")
        .toLowerCase()
        .includes(needle),
    );
  }
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
