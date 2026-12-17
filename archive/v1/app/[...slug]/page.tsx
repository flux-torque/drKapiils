import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Coming soon", robots: { index: false } };

/** Every route except the landing page is a demo placeholder. */
export default function Placeholder() {
  return <ComingSoon />;
}
