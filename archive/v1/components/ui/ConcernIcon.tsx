import { Droplet, Feather, Leaf, Sparkles, Sun, Waves, type LucideProps } from "lucide-react";

const map: Record<string, React.ComponentType<LucideProps>> = {
  "acne-blemishes": Droplet,
  "dullness-uneven-tone": Sparkles,
  "dryness-dehydration": Waves,
  "fine-lines-ageing": Feather,
  "sun-protection": Sun,
  "sensitive-skin": Leaf,
};

export function ConcernIcon({ slug, ...props }: { slug: string } & LucideProps) {
  const Icon = map[slug] ?? Leaf;
  return <Icon strokeWidth={1.3} aria-hidden {...props} />;
}
