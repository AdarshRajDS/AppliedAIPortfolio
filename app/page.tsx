import AboutSection from "@/app/components/AboutSection";
import ExperienceSection from "@/app/components/ExperienceSection";
import Footer from "@/app/components/Footer";
import HomeStatements from "@/app/components/HomeStatements";
import ProjectsSection from "@/app/components/ProjectsSection";
import ResearchSection from "@/app/components/ResearchSection";
import SkillsSection from "@/app/components/SkillsSection";

export default function Home() {
  return (
    <main className="flex flex-col">
      <HomeStatements />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ResearchSection />
      <SkillsSection />
      <Footer />
    </main>
  );
}
