import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Command as CommandPrimitive } from "cmdk";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Copy,
  Cpu,
  FlaskConical,
  FolderGit2,
  Github,
  Home,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { contactLinks, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenContact: (presetTopic?: string) => void;
  shaderPaused?: boolean;
  onToggleShader?: () => void;
}

const NAVIGATION_ITEMS = [
  {
    label: "Home",
    href: "/",
    shortcut: "/",
    keywords: "home index top hero",
    icon: Home,
  },
  {
    label: "Selected Work",
    href: "/#projects",
    shortcut: "#projects",
    keywords: "flagship projects spotlight selected work",
    icon: Layers,
  },
  {
    label: "About & Capabilities",
    href: "/#skills",
    shortcut: "#skills",
    keywords: "about skills stack matrix capabilities",
    icon: Cpu,
  },
  {
    label: "Prototypes & R&D",
    href: "/#lab",
    shortcut: "#lab",
    keywords: "lab prototypes r&d supporting builds roadmap",
    icon: FlaskConical,
  },
  {
    label: "All Projects",
    href: "/projects",
    shortcut: "/projects",
    keywords: "all projects archive explorer catalog",
    icon: FolderGit2,
  },
  {
    label: "Journey",
    href: "/#journey",
    shortcut: "#journey",
    keywords: "journey timeline milestones experience",
    icon: Compass,
  },
  {
    label: "Writing",
    href: "/#blog",
    shortcut: "#blog",
    keywords: "writing blog articles essays notes",
    icon: BookOpen,
  },
] as const;

const QUICK_ACTION_COUNT = 6;

export const CommandPalette = ({
  open,
  onOpenChange,
  onOpenContact,
}: CommandPaletteProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const runAndClose = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  const goToTarget = (href: string) => {
    runAndClose(() => {
      if (href === "/") {
        if (location.pathname === "/") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          navigate("/");
        }
        return;
      }

      if (href.startsWith("/#")) {
        const hashId = href.slice(2);
        if (location.pathname === "/") {
          const el = document.getElementById(hashId);
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
          navigate(href, { replace: true });
        } else {
          navigate(href);
        }
        return;
      }

      navigate(href);
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      toast.success("Email copied", { description: contactLinks.email });
    } catch {
      toast.error("Could not copy email", { description: contactLinks.email });
    }
  };

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const tierLabel = (tier: string, status: string) => {
    if (status === "Active Architecture") return "In Dev";
    if (tier === "flagship") return "Flagship";
    if (tier === "supporting") return "Demo Build";
    return "R&D Next";
  };

  const totalIndexed =
    NAVIGATION_ITEMS.length + projects.length + posts.length + QUICK_ACTION_COUNT;

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Command Search</DialogTitle>
      <DialogDescription className="sr-only">
        Search sections, projects, essays, and quick actions
      </DialogDescription>
      <div className="relative bg-black text-white border border-white/[0.14] rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Subtle monochrome top horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-28 w-full opacity-35"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.16), transparent 72%)",
          }}
        />

        {/* Architectural Header Strip */}
        <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 pr-11 border-b border-white/[0.08] bg-[#060607]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 truncate">
              COMMAND INDEX // <span className="text-white">{profile.brandMark}</span>
            </span>
          </div>
          <span className="mono shrink-0 rounded-full border border-white/[0.12] bg-black px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-zinc-300">
            {totalIndexed} Indexed
          </span>
        </div>

        {/* Search Bar */}
        <div
          className="relative z-10 flex items-center gap-2.5 border-b border-white/[0.09] bg-black px-4"
          cmdk-input-wrapper=""
        >
          <span
            aria-hidden="true"
            className="mono inline-flex items-center gap-0.5 rounded border border-white/[0.12] bg-[#060607] px-1.5 py-0.5 text-[11px] font-medium text-zinc-300 select-none shrink-0"
          >
            <span className="text-white">&gt;</span>
            <span className="text-zinc-500">/</span>
          </span>
          <CommandPrimitive.Input
            placeholder="Search systems, essays, stack, or actions..."
            className="flex h-12 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command palette"
            className="mono shrink-0 rounded border border-white/[0.12] bg-[#060607] hover:border-white/30 px-1.5 py-0.5 text-[10px] text-zinc-400 hover:text-white transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Scrollable Command List */}
        <CommandList className="relative z-10 max-h-[390px] bg-black px-1.5 py-2 [&_[cmdk-group-heading]]:mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-zinc-500 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-item]]:rounded-xl [&_[cmdk-item]]:px-2.5 [&_[cmdk-item]]:py-2.5 [&_[cmdk-item]]:cursor-pointer [&_[cmdk-item]]:transition-colors [&_[cmdk-item][data-selected=true]]:bg-white/[0.08] [&_[cmdk-item][data-selected=true]]:text-white">
          <CommandEmpty className="py-10 text-center">
            <p className="text-sm text-zinc-400">No matching systems, essays, or actions.</p>
            <p className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 mt-1">
              Try FAISS · Flask · JWT · #lab
            </p>
          </CommandEmpty>

          <CommandGroup heading="Navigation">
            {NAVIGATION_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <CommandItem
                  key={item.href}
                  value={`${item.label} ${item.shortcut} ${item.keywords}`}
                  onSelect={() => goToTarget(item.href)}
                  className="gap-2.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium text-zinc-100">{item.label}</span>
                  <CommandShortcut className="mono rounded border border-white/[0.1] bg-[#060607] px-1.5 py-0.5 text-[10px] tracking-normal text-zinc-400">
                    {item.shortcut}
                  </CommandShortcut>
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandSeparator className="my-1.5 bg-white/[0.08]" />

          <CommandGroup heading="Projects">
            {projects.map((project) => {
              const badge = tierLabel(project.tier, project.status);
              return (
                <CommandItem
                  key={project.slug}
                  value={`${project.id} ${project.title} ${project.subtitle} ${project.tech.join(" ")} ${project.showcases.join(" ")} ${badge} ${project.description}`}
                  onSelect={() => goToTarget(`/projects/${project.slug}`)}
                  className="gap-3 items-start"
                >
                  <span className="mono mt-0.5 flex h-6 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.1] bg-[#060607] text-[10px] font-medium text-zinc-400">
                    {project.id}
                  </span>
                  <div className="flex flex-col min-w-0 flex-1 gap-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="truncate text-sm font-medium text-white">
                        {project.title}
                      </span>
                      <span className="hidden sm:inline truncate text-xs text-zinc-500">
                        · {project.subtitle}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="mono rounded border border-white/[0.08] bg-[#060607] px-1.5 py-0.5 text-[10px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span
                    className={`mono mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[10px] ${
                      badge === "Flagship"
                        ? "border-white/25 bg-white text-black font-medium"
                        : badge === "In Dev"
                          ? "border-white/25 bg-white/[0.07] text-white"
                          : "border-white/[0.1] bg-[#060607] text-zinc-400"
                    }`}
                  >
                    {badge}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandSeparator className="my-1.5 bg-white/[0.08]" />

          <CommandGroup heading="Writing">
            {posts.map((post, index) => {
              const issueIndex = String(index + 1).padStart(2, "0");
              return (
                <CommandItem
                  key={post.slug}
                  value={`${issueIndex} ${post.title} ${post.category} ${post.readTime} ${post.excerpt}`}
                  onSelect={() => goToTarget(`/blog/${post.slug}`)}
                  className="gap-3"
                >
                  <span className="mono flex h-6 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.1] bg-[#060607] text-[10px] font-medium text-zinc-400">
                    {issueIndex}
                  </span>
                  <span className="truncate text-sm font-medium text-zinc-100 flex-1">
                    {post.title}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="mono rounded-full border border-white/[0.1] bg-[#060607] px-2 py-0.5 text-[10px] text-zinc-300">
                      {post.category}
                    </span>
                    <span className="mono text-[10px] text-zinc-500">{post.readTime}</span>
                  </div>
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandSeparator className="my-1.5 bg-white/[0.08]" />

          <CommandGroup heading="Quick Actions">
            <CommandItem
              value={`copy email ${contactLinks.email}`}
              onSelect={() => runAndClose(() => void copyEmail())}
              className="gap-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-300">
                <Copy className="h-3.5 w-3.5" />
              </span>
              <span className="truncate text-sm text-zinc-100">
                Copy Email: <span className="mono text-xs text-zinc-400">{contactLinks.email}</span>
              </span>
              <CommandShortcut className="mono rounded border border-white/[0.1] bg-[#060607] px-1.5 py-0.5 text-[10px] tracking-normal text-zinc-400">
                Copy
              </CommandShortcut>
            </CommandItem>
            <CommandItem
              value="open contact form hire message drawer"
              onSelect={() => runAndClose(() => onOpenContact())}
              className="gap-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-300">
                <Mail className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-zinc-100">Open Contact Form</span>
              <CommandShortcut className="mono rounded border border-white/[0.1] bg-[#060607] px-1.5 py-0.5 text-[10px] tracking-normal text-zinc-400">
                Drawer
              </CommandShortcut>
            </CommandItem>
            <CommandItem
              value="open github repository profile"
              onSelect={() => runAndClose(() => openExternal(contactLinks.github))}
              className="gap-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-400">
                <Github className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-zinc-100">Open GitHub</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-zinc-500" />
            </CommandItem>
            <CommandItem
              value="open linkedin profile"
              onSelect={() => runAndClose(() => openExternal(contactLinks.linkedin))}
              className="gap-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-400">
                <Linkedin className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-zinc-100">Open LinkedIn</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-zinc-500" />
            </CommandItem>
            <CommandItem
              value="message on whatsapp chat"
              onSelect={() => runAndClose(() => openExternal(contactLinks.whatsappUrl))}
              className="gap-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-400">
                <MessageCircle className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-zinc-100">Message on WhatsApp</span>
              <CommandShortcut className="mono rounded border border-white/[0.1] bg-[#060607] px-1.5 py-0.5 text-[10px] tracking-normal text-zinc-400">
                {contactLinks.whatsappDisplay}
              </CommandShortcut>
            </CommandItem>
            <CommandItem
              value="open instagram profile"
              onSelect={() => runAndClose(() => openExternal(contactLinks.instagram))}
              className="gap-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-[#060607] text-zinc-400">
                <Instagram className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-zinc-100">Open Instagram</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-zinc-500" />
            </CommandItem>
          </CommandGroup>
        </CommandList>

        {/* Bottom Keyboard Telemetry Legend Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#060607] px-4 py-2.5">
          <span className="mono text-[10px] tracking-[0.12em] text-zinc-500">
            ↑↓ Navigate · ↵ Jump · ⌘K Toggle · Esc Close
          </span>
          <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
            ~/dev index
          </span>
        </div>
      </div>
    </CommandDialog>
  );
};
