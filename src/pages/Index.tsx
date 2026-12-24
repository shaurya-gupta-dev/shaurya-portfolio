import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import AboutBento from "@/components/AboutBento";
import SupportingAndRoadmap from "@/components/SupportingAndRoadmap";
import Journey from "@/components/Journey";
import Blog from "@/components/Blog";
import { Footer } from "@/components/Footer";
import { useSectionSnap } from "@/hooks/useSectionSnap";

interface IndexProps {
  onOpenContact: (topic?: string) => void;
  onOpenCommand: () => void;
  shaderPaused?: boolean;
  onToggleShader?: () => void;
}

const Index = ({ onOpenContact, onOpenCommand }: IndexProps) => {
  useSectionSnap();

  return (
    <div className="min-h-screen bg-black text-foreground">
      <main>
        <Hero onOpenContact={onOpenContact} onOpenCommand={onOpenCommand} />
        <FeaturedProjects />
        <AboutBento />
        <SupportingAndRoadmap />
        <Journey />
        <Blog />
      </main>
      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default Index;
