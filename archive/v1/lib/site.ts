/**
 * Central site configuration. Replace placeholder values with confirmed
 * business details — components read from here, never hard-code them.
 */
export const site = {
  name: "Dr. Kapiil’s",
  tagline: "Thoughtfully crafted skincare for everyday care.",
  description:
    "The House of Dr. Kapiil’s — thoughtfully crafted skincare across two collections: Dr. Kapiil’s and Satyaa’s by Dr. Kapiil’s.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200",
  /** Social profiles: set `href` once the channel is confirmed. `null` renders a non-link placeholder. */
  social: [
    { name: "Instagram", href: null as string | null },
    { name: "Facebook", href: null as string | null },
  ],
  /** Contact details: fill in once confirmed. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
  },
  currency: "INR",
};
