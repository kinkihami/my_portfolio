import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/chrome/Footer";
import { HeroIntro } from "@/components/hero/HeroIntro";
import { AboutBio } from "@/components/about/AboutBio";
import { ProductBands } from "@/components/projects/ProductBands";
import { SecondaryProjects } from "@/components/projects/SecondaryProjects";
import { SkillsGrid } from "@/components/skills/SkillsGrid";
import { Timeline } from "@/components/experience/Timeline";
import { ContactSection } from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <HeroIntro />
        <AboutBio />
        <ProductBands />
        <SecondaryProjects />
        <SkillsGrid />
        <Timeline />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
