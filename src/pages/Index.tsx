import Hero from "@/components/Hero";
import AboutBento from "@/components/AboutBento";
import FeaturedProjects from "@/components/FeaturedProjects";
import SupportingAndRoadmap from "@/components/SupportingAndRoadmap";
import Journey from "@/components/Journey";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

interface IndexProps {
  onOpenContact: (topic?: string) => void;
  onOpenCommand: () => void;
  shaderPaused: boolean;
  onToggleShader: () => void;
}

const Index = ({
  onOpenContact,
  onOpenCommand,
  shaderPaused,
  onToggleShader,
}: IndexProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <main>
        <Hero
          onOpenContact={onOpenContact}
          onOpenCommand={onOpenCommand}
          shaderPaused={shaderPaused}
          onToggleShader={onToggleShader}
        />
        <AboutBento />
        <FeaturedProjects />
        <SupportingAndRoadmap />
        <Journey />
        <Blog />
      </main>
      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default Index;
