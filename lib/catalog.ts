// Orders are sent to this WhatsApp number. Country code first, digits only.
// If it is left empty, WhatsApp opens and asks who to send the order to.
export const WHATSAPP_NUMBER = "918770297763";

export type BrandId = "dr-kapiils" | "satyaas";

export type Product = {
  id: string;
  name: string;
  brand: BrandId;
  size: string;
  price: number;
  /** Natural size of the product photo, used to scale bottles against each other. */
  w: number;
  h: number;
  concerns: string[];
  line: string;
  use: string;
};

// Product facts (names, sizes, prices, collections) come from the client's demo site.
// `concerns`, `line` and `use` are draft copy: the client must confirm them.
export const PRODUCTS: Product[] = [
  { id: "vitamin-c-face-serum", name: "Vitamin C Face Serum", brand: "dr-kapiils", size: "30 ml", price: 448, w: 449, h: 1270,
    concerns: ["dullness-uneven-tone", "fine-lines-ageing"],
    line: "A light serum for mornings when skin looks flat or uneven.",
    use: "Press a few drops into clean, dry skin. Follow with moisturiser, then sunscreen." },
  { id: "ceramide-moisturiser", name: "Ceramide Moisturiser", brand: "dr-kapiils", size: "50 g", price: 399, w: 813, h: 770,
    concerns: ["dryness-dehydration", "sensitive-skin", "fine-lines-ageing"],
    line: "A richer cream for skin that feels tight, dry or easily bothered.",
    use: "Smooth over face and neck after serum, morning or night." },
  { id: "spf-50-sunscreen", name: "SPF 50 Sunscreen", brand: "satyaas", size: "50 g", price: 349, w: 638, h: 1427,
    concerns: ["sun-protection", "dullness-uneven-tone", "fine-lines-ageing"],
    line: "SPF 50, PA++++. The last thing on before you leave the house.",
    use: "Apply generously as the final morning step. Reapply through the day when you are outdoors." },
  { id: "hydrating-gel-moisturiser", name: "Hydrating Gel Moisturiser", brand: "satyaas", size: "50 g", price: 329, w: 876, h: 932,
    concerns: ["dryness-dehydration", "acne-blemishes", "sensitive-skin"],
    line: "Water-light moisture for humid days and skin that dislikes heavy creams.",
    use: "Spread a thin layer over clean skin, morning or night." },
];

export const BRANDS: Record<BrandId, { name: string }> = {
  "dr-kapiils": { name: "Dr. Kapiil’s" },
  satyaas: { name: "Satyaa’s" },
};

export const CONCERNS: [string, string][] = [
  ["acne-blemishes", "Acne & Blemishes"],
  ["dullness-uneven-tone", "Dullness & Uneven Tone"],
  ["dryness-dehydration", "Dryness & Dehydration"],
  ["fine-lines-ageing", "Fine Lines & Ageing"],
  ["sun-protection", "Sun Protection"],
  ["sensitive-skin", "Sensitive Skin"],
];

// Each face: its concern, the product shown first, others that also suit, its backdrop colour, and the spot
// on the photo to move closer to. The product matches are draft: the client should approve them.
export const FACES = [
  { id: "acne-blemishes", alt: "A young woman with a few breakouts on her cheeks and chin", lead: "hydrating-gel-moisturiser", also: [], tone: "#e6d6c5", at: "28% 50%" },
  { id: "dullness-uneven-tone", alt: "A bearded man with uneven tone and tired under-eyes", lead: "vitamin-c-face-serum", also: ["spf-50-sunscreen"], tone: "#d6a26c", at: "68% 46%" },
  { id: "dryness-dehydration", alt: "A woman with dry, flaky skin on her cheeks", lead: "ceramide-moisturiser", also: ["hydrating-gel-moisturiser"], tone: "#e2c0b4", at: "28% 52%" },
  { id: "fine-lines-ageing", alt: "A grey-haired woman with fine lines around her eyes and forehead", lead: "vitamin-c-face-serum", also: ["ceramide-moisturiser", "spf-50-sunscreen"], tone: "#cf9a66", at: "76% 38%" },
  { id: "sun-protection", alt: "A man squinting slightly in bright sunlight", lead: "spf-50-sunscreen", also: [], tone: "#ecd3a6", at: "50% 36%" },
  { id: "sensitive-skin", alt: "A woman with redness across her cheeks and nose", lead: "ceramide-moisturiser", also: ["hydrating-gel-moisturiser"], tone: "#dcb3ac", at: "30% 50%" },
] as const;

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;
export const concernLabel = (id: string) => CONCERNS.find((c) => c[0] === id)![1];
export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
export const digits = (v: string) => v.replace(/\D/g, "");
