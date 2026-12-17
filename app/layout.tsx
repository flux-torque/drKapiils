import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const display = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Dr. Kapiil’s skincare",
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Dr. Kapiil’s skincare",
    description: site.description,
    images: [{ url: "/assets/hero-wide.webp", width: 2400, height: 1110, alt: "Dr. Kapiil’s and Satyaa’s skincare" }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fcf4f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
