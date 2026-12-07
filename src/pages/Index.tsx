import { useState } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StyleAdvisorModal from "@/components/StyleAdvisor/StyleAdvisorModal";

const Index = () => {
  const [styleAdvisorOpen, setStyleAdvisorOpen] = useState(false);

  const handleOpenAdvisor = () => {
    setStyleAdvisorOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-foreground flex flex-col selection:bg-gold/30 selection:text-foreground">
        <Navbar onOpenStyleAdvisor={handleOpenAdvisor} />

        <main className="flex-grow">
          <Hero onOpenStyleAdvisor={handleOpenAdvisor} />
          <Services onOpenStyleAdvisor={handleOpenAdvisor} />
          <About />
          <Gallery onOpenStyleAdvisor={handleOpenAdvisor} />
          <Contact />
        </main>

        <Footer onOpenStyleAdvisor={handleOpenAdvisor} />

        <StyleAdvisorModal
          open={styleAdvisorOpen}
          onOpenChange={setStyleAdvisorOpen}
        />
      </div>
    </MotionConfig>
  );
};

export default Index;
