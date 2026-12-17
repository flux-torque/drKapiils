import { Hero } from "@/components/home/Hero";
import { OurStory } from "@/components/home/OurStory";
import { Collections } from "@/components/home/Collections";
import { Bestsellers } from "@/components/home/Bestsellers";
import { SkinConcerns } from "@/components/home/SkinConcerns";
import { InfoStrip } from "@/components/home/InfoStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <OurStory />
      <Collections />
      <Bestsellers />
      <SkinConcerns />
      <InfoStrip />
    </>
  );
}
