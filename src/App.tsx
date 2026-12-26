import { lazy, Suspense, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ScrollProgressRail } from "@/components/lab/MotionPrimitives";
import { FloatingDock } from "@/components/FloatingDock";
import { IntroCurtain } from "@/components/IntroCurtain";
import Index from "./pages/Index";

const AllProjects = lazy(() => import("./pages/AllProjects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const AllPosts = lazy(() => import("./pages/AllPosts"));
const PostDetail = lazy(() => import("./pages/PostDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

const CommandPalette = lazy(() =>
  import("@/components/CommandPalette").then((m) => ({
    default: m.CommandPalette,
  }))
);
const ContactDrawer = lazy(() =>
  import("@/components/ContactDrawer").then((m) => ({
    default: m.ContactDrawer,
  }))
);

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground mono text-xs">
    Loading...
  </div>
);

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

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const App = () => {
  const [curtainOpen, setCurtainOpen] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandMounted, setCommandMounted] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMounted, setContactMounted] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [shaderPaused, setShaderPaused] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut so CommandPalette chunk stays lazy until needed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (curtainOpen) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandMounted(true);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [curtainOpen]);

  const handleOpenContact = (presetTopic?: string) => {
    setContactTopic(presetTopic);
    setContactMounted(true);
    setContactOpen(true);
  };

  const handleOpenCommand = () => {
    setCommandMounted(true);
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
        {curtainOpen && <IntroCurtain onComplete={() => setCurtainOpen(false)} />}
        <BrowserRouter>
          <ScrollToTop />
          <ScrollProgressRail />

          <FloatingDock
            onOpenCommand={handleOpenCommand}
            onOpenContact={handleOpenContact}
          />

          {commandMounted && (
            <Suspense fallback={null}>
              <CommandPalette
                open={commandOpen}
                onOpenChange={setCommandOpen}
                onOpenContact={handleOpenContact}
                shaderPaused={shaderPaused}
                onToggleShader={handleToggleShader}
              />
            </Suspense>
          )}

          {contactMounted && (
            <Suspense fallback={null}>
              <ContactDrawer
                open={contactOpen}
                onOpenChange={setContactOpen}
                initialTopic={contactTopic}
              />
            </Suspense>
          )}

          <Suspense fallback={<RouteFallback />}>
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
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
