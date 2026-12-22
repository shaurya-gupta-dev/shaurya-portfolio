import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Cpu,
  Layers,
  FlaskConical,
  BookOpen,
  Send,
  Search,
  ArrowUpRight,
} from "lucide-react";
import { profile } from "@/data/profile";
import { MagneticButton } from "@/components/lab/MotionPrimitives";

export interface FloatingDockProps {
  onOpenCommand: () => void;
  onOpenContact: (presetTopic?: string) => void;
}

interface DockItem {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  hash?: string;
  icon: typeof Home;
}

const dockItems: DockItem[] = [
  { id: "home", label: "Home", shortLabel: "Home", href: "/", icon: Home },
  { id: "skills", label: "Skills", shortLabel: "Skills", href: "/#skills", hash: "skills", icon: Cpu },
  { id: "projects", label: "Projects", shortLabel: "Work", href: "/#projects", hash: "projects", icon: Layers },
  { id: "lab", label: "Lab / R&D", shortLabel: "Lab", href: "/#lab", hash: "lab", icon: FlaskConical },
  { id: "writing", label: "Writing", shortLabel: "Blog", href: "/#blog", hash: "blog", icon: BookOpen },
  { id: "contact", label: "Contact", shortLabel: "Hire", href: "#contact", icon: Send },
];

const scrollToElementById = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }
  return false;
};

export const FloatingDock = ({ onOpenCommand, onOpenContact }: FloatingDockProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  // Scroll smoothly to hash target after cross-route navigation to "/"
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const targetId = location.hash.replace(/^#/, "");
    if (!targetId) return;

    let attempts = 0;
    let frameId = 0;
    const tryScroll = () => {
      if (scrollToElementById(targetId) || attempts >= 18) return;
      attempts += 1;
      frameId = window.requestAnimationFrame(tryScroll);
    };

    const timer = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(tryScroll);
    }, 60);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frameId);
    };
  }, [location.pathname, location.hash]);

  // Track top bar glass state + active home section
  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY;
      setIsScrolled(y > 28);

      if (location.pathname.startsWith("/projects")) {
        setActiveSection("projects");
        return;
      }
      if (location.pathname.startsWith("/blog")) {
        setActiveSection("writing");
        return;
      }
      if (location.pathname !== "/") {
        setActiveSection("home");
        return;
      }

      const probeY = window.innerHeight * 0.36;
      const sections: Array<{ id: string; dockId: string }> = [
        { id: "blog", dockId: "writing" },
        { id: "journey", dockId: "lab" },
        { id: "lab", dockId: "lab" },
        { id: "projects", dockId: "projects" },
        { id: "skills", dockId: "skills" },
        { id: "about", dockId: "skills" },
      ];

      if (y < 140) {
        setActiveSection("home");
        return;
      }

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          setActiveSection(sec.dockId);
          return;
        }
      }
      setActiveSection("home");
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const handleItemClick = useCallback(
    (item: DockItem) => {
      if (item.id === "contact") {
        onOpenContact();
        return;
      }

      if (item.id === "home") {
        if (location.pathname === "/") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (location.hash) {
            navigate("/", { replace: true });
          }
        } else {
          navigate("/");
        }
        return;
      }

      if (item.hash) {
        if (location.pathname === "/") {
          scrollToElementById(item.hash);
          navigate(item.href, { replace: true });
        } else {
          navigate(item.href);
        }
        return;
      }

      navigate(item.href);
    },
    [location.hash, location.pathname, navigate, onOpenContact],
  );

  return (
    <>
      {/* Top Minimal Header Bar (solid translucent on mobile, blur only on desktop) */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? "bg-[#0a0b10]/95 md:bg-[#070709]/80 md:backdrop-blur-md border-b border-white/[0.08] py-3"
            : "bg-gradient-to-b from-[#070709]/85 via-[#070709]/40 to-transparent py-4 sm:py-5"
        }`}
      >
        <div className="container-custom flex items-center justify-between gap-3">
          {/* Left: Brand & Static Availability */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              onClick={() => {
                if (location.pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="group flex items-center gap-2 text-sm font-medium tracking-tight text-foreground hover:text-primary transition-colors truncate"
            >
              <span className="mono font-semibold text-primary">{profile.brandMark}</span>
              <span className="text-white/25 select-none">·</span>
              <span className="truncate text-[#f3efe6]/90 group-hover:text-[#f3efe6] transition-colors">
                {profile.handle}
              </span>
            </Link>

            <span
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 mono text-[11px] text-[#f3efe6]/75"
              title="Current availability"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>{profile.availability}</span>
            </span>
          </div>

          {/* Right: Command Trigger + Hire/Contact CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette (Command+K)"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.07] hover:border-primary/40 px-3 py-1.5 text-xs text-[#f3efe6]/80 hover:text-[#f3efe6] transition-all"
            >
              <Search className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="mono rounded border border-white/[0.1] bg-[#070709]/80 px-1.5 py-0.5 text-[10px] leading-none text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-colors">
                ⌘K
              </kbd>
            </button>

            <MagneticButton
              onClick={() => onOpenContact()}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary hover:bg-accent text-primary-foreground px-3.5 py-1.5 text-xs font-semibold tracking-tight transition-colors shadow-[0_0_24px_-6px_rgba(245,158,11,0.55)]"
            >
              <span>Hire / Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Bottom Floating Glass Dock */}
      <nav
        aria-label="Primary dock navigation"
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1.25rem)]"
      >
        <div className="glass-surface rounded-full p-1.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.92)] border border-white/[0.1] flex items-center gap-0.5 sm:gap-1">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const isContact = item.id === "contact";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item)}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap select-none ${
                  isActive
                    ? "text-[#070709]"
                    : isContact
                      ? "text-primary hover:text-accent hover:bg-primary/10"
                      : "text-[#f3efe6]/70 hover:text-[#f3efe6] hover:bg-white/[0.04]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary shadow-[0_4px_20px_-4px_rgba(245,158,11,0.55)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className={`relative z-10 ${isActive ? "inline" : "hidden sm:inline"}`}>
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
