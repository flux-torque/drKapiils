export type Concern = { slug: string; label: string; lines: [string, string] };

export const concerns: Concern[] = [
  { slug: "acne-blemishes", label: "Acne & Blemishes", lines: ["Acne &", "Blemishes"] },
  { slug: "dullness-uneven-tone", label: "Dullness & Uneven Tone", lines: ["Dullness &", "Uneven Tone"] },
  { slug: "dryness-dehydration", label: "Dryness & Dehydration", lines: ["Dryness &", "Dehydration"] },
  { slug: "fine-lines-ageing", label: "Fine Lines & Ageing", lines: ["Fine Lines", "& Ageing"] },
  { slug: "sun-protection", label: "Sun Protection", lines: ["Sun", "Protection"] },
  { slug: "sensitive-skin", label: "Sensitive Skin", lines: ["Sensitive", "Skin"] },
];

export function getConcern(slug: string) {
  return concerns.find((c) => c.slug === slug);
}
