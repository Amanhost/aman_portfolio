import Footer from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/SiteHeader";
import AboutJourney from "@/components/sections/AboutJourney";
import BlogInsights from "@/components/sections/BlogInsights";
import ContactSection from "@/components/sections/ContactSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import GitHubActivity from "@/components/sections/GitHubActivity";
import Hero from "@/components/sections/Hero";
import SkillsExpertise from "@/components/sections/SkillsExpertise";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import WorkExperience from "@/components/sections/WorkExperience";

/**
 * The full homepage: fixed header, every portfolio section, and the footer.
 * Stays a Server Component; each interactive piece opts into the client itself.
 */
export default function Nav() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <TechStack />
        <FeaturedProjects />
        <AboutJourney />
        <SkillsExpertise />
        <WorkExperience />
        <Testimonials />
        <GitHubActivity />
        <BlogInsights />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
