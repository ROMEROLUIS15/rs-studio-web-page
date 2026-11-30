import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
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
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Navbar */}
      <Navbar onOpenStyleAdvisor={handleOpenAdvisor} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onOpenStyleAdvisor={handleOpenAdvisor} />
        <Services onOpenStyleAdvisor={handleOpenAdvisor} />
        <Gallery />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenStyleAdvisor={handleOpenAdvisor} />

      {/* Multimodal AI Style Advisor Modal */}
      <StyleAdvisorModal
        open={styleAdvisorOpen}
        onOpenChange={setStyleAdvisorOpen}
      />
    </div>
  );
};

export default Index;
