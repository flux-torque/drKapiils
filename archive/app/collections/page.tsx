import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CollectionCard } from "@/components/home/CollectionCard";
import { collections } from "@/lib/products";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Collections",
  description: "Two collections, one philosophy — Dr. Kapiil’s and Satyaa’s by Dr. Kapiil’s.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The House of Dr. Kapiil’s"
        title="Our Collections"
        intro="Two collections, united by a shared philosophy of thoughtful skincare."
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections" }]}
      />
      <div className="container-x grid gap-5 pb-20 md:grid-cols-2">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.1}>
            <CollectionCard collection={c} headingLevel="h2" />
          </Reveal>
        ))}
      </div>
    </>
  );
}
