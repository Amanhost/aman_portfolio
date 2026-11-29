import ExperiencePreview from "@/components/home/ExperiencePreview";
import FeaturedWork from "@/components/home/FeaturedWork";
import Hero from "@/components/home/Hero";
import IntroSection from "@/components/home/IntroSection";
import SkillsPreview from "@/components/home/SkillsPreview";
import TechStrip from "@/components/home/TechStrip";
import ContactCTA from "@/components/sections/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import { homeGraph } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeGraph} />
      <Hero />
      <TechStrip />
      <FeaturedWork />
      <IntroSection />
      <SkillsPreview />
      <ExperiencePreview />
      <ContactCTA />
    </>
    
  );
}
