/**
 * Root component: one scrollable CV page made of section components.
 * Content and copy live in `src/config/` and `src/i18n/` — not hard-coded here.
 */
import { AppLayout } from "@/components/layout/AppLayout";
import { AboutSection } from "@/sections/AboutSection";
import { ContactSection } from "@/sections/ContactSection";
import { EducationSection } from "@/sections/EducationSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { HeroSection } from "@/sections/HeroSection";
import { Marquee } from "@/sections/Marquee";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ReferencesSection } from "@/sections/ReferencesSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { SkillsSection } from "@/sections/SkillsSection";

function App() {
  return (
    <AppLayout>
      <HeroSection />
      <Marquee />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ServicesSection />
      <ReferencesSection />
      <EducationSection />
      <ContactSection />
    </AppLayout>
  );
}

export default App;