import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { TechTicker } from "@/components/tech-ticker";
import { About } from "@/components/about";
import { ProjectsSection } from "@/components/projects-section";
import { Journey } from "@/components/journey";
import { Education } from "@/components/education";
import { StackSection } from "@/components/stack-section";
import { GitHubSection } from "@/components/github-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/three/spatial-background";

export default function Home() {
  return (
    <>
      <SpatialBackground />
      <Header />
      <main id="main" className="relative">
        <Hero />
        <div className="relative z-10">
          <TechTicker />
          <About />
        </div>
        <ProjectsSection />
        <div className="relative z-10">
          <Journey />
          <Education />
          <StackSection />
          <GitHubSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
