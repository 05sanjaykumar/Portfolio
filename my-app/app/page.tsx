// app/page.tsx
import { NavBar } from "@/components/sections/NavBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { StartupWorkSection } from "@/components/sections/StartupWorkSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProfilesSection } from "@/components/sections/ProfilesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <StartupWorkSection />
        <ProjectsSection />
        <SkillsSection />
        <ProfilesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
