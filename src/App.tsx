import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ScrollProgressRail } from "@/components/lab/MotionPrimitives";
import { FloatingDock } from "@/components/FloatingDock";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactDrawer } from "@/components/ContactDrawer";
import Index from "./pages/Index";
import AllProjects from "./pages/AllProjects";
import ProjectDetail from "./pages/ProjectDetail";
import AllPosts from "./pages/AllPosts";
import PostDetail from "./pages/PostDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, "");
      const attemptScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return true;
        }
        return false;
      };
      if (!attemptScroll()) {
        const timer = window.setTimeout(attemptScroll, 80);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
};

const App = () => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [shaderPaused, setShaderPaused] = useState(false);

  const handleOpenContact = (presetTopic?: string) => {
    if (presetTopic !== undefined) {
      setContactTopic(presetTopic);
    } else {
      setContactTopic(undefined);
    }
    setContactOpen(true);
  };

  const handleOpenCommand = () => {
    setCommandOpen(true);
  };

  const handleToggleShader = () => {
    setShaderPaused((prev) => !prev);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <ScrollProgressRail />
          <div
            aria-hidden="true"
            className="noise-overlay opacity-[0.025] pointer-events-none fixed inset-0 z-50"
          />

          <FloatingDock
            onOpenCommand={handleOpenCommand}
            onOpenContact={handleOpenContact}
          />

          <CommandPalette
            open={commandOpen}
            onOpenChange={setCommandOpen}
            onOpenContact={handleOpenContact}
            shaderPaused={shaderPaused}
            onToggleShader={handleToggleShader}
          />

          <ContactDrawer
            open={contactOpen}
            onOpenChange={setContactOpen}
            initialTopic={contactTopic}
          />

          <Routes>
            <Route
              path="/"
              element={
                <Index
                  onOpenContact={handleOpenContact}
                  onOpenCommand={handleOpenCommand}
                  shaderPaused={shaderPaused}
                  onToggleShader={handleToggleShader}
                />
              }
            />
            <Route
              path="/projects"
              element={<AllProjects onOpenContact={handleOpenContact} />}
            />
            <Route
              path="/projects/:slug"
              element={<ProjectDetail onOpenContact={handleOpenContact} />}
            />
            <Route
              path="/blog"
              element={<AllPosts onOpenContact={handleOpenContact} />}
            />
            <Route
              path="/blog/:slug"
              element={<PostDetail onOpenContact={handleOpenContact} />}
            />
            <Route
              path="*"
              element={<NotFound onOpenCommand={handleOpenCommand} />}
            />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
