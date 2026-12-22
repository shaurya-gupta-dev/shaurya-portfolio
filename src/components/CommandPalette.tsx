import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Cpu,
  Layers,
  FolderGit2,
  Compass,
  BookOpen,
  Copy,
  Mail,
  Sparkles,
  Pause,
  Play,
  Github,
  Linkedin,
  MessageCircle,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { contactLinks } from "@/data/profile";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenContact: (presetTopic?: string) => void;
  shaderPaused: boolean;
  onToggleShader: () => void;
}

export const CommandPalette = ({
  open,
  onOpenChange,
  onOpenContact,
  shaderPaused,
  onToggleShader,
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
      toast.success("Email copied to clipboard", {
        description: contactLinks.email,
      });
    } catch {
      toast.error("Could not copy email", {
        description: contactLinks.email,
      });
    }
  };

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const tierLabel = (tier: string, status: string) => {
    if (status === "Active Architecture") return "Active Arch";
    if (tier === "flagship") return "Flagship";
    if (tier === "supporting") return "Supporting";
    return "R&D Next";
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <div className="bg-[#0b0c10] text-[#f3efe6] border border-white/[0.1] rounded-lg overflow-hidden">
        <CommandInput
          placeholder="Search projects, writing, sections, or actions..."
          className="text-[#f3efe6] placeholder:text-muted-foreground"
        />
        <CommandList className="max-h-[420px] [&_[cmdk-item][data-selected=true]]:bg-primary/15 [&_[cmdk-item][data-selected=true]]:text-[#f3efe6]">
          <CommandEmpty className="py-8 text-center text-sm text-muted-foreground">
            No matching commands, projects, or articles.
          </CommandEmpty>

          <CommandGroup heading="Navigation">
            <CommandItem value="home index top" onSelect={() => goToTarget("/")}>
              <Home className="mr-2.5 h-4 w-4 text-primary" />
              <span>Home</span>
              <CommandShortcut className="mono">/</CommandShortcut>
            </CommandItem>
            <CommandItem value="about skills stack matrix" onSelect={() => goToTarget("/#skills")}>
              <Cpu className="mr-2.5 h-4 w-4 text-primary" />
              <span>About &amp; Skills</span>
              <CommandShortcut className="mono">#skills</CommandShortcut>
            </CommandItem>
            <CommandItem value="flagship projects spotlight" onSelect={() => goToTarget("/#projects")}>
              <Layers className="mr-2.5 h-4 w-4 text-primary" />
              <span>Flagship Projects</span>
              <CommandShortcut className="mono">#projects</CommandShortcut>
            </CommandItem>
            <CommandItem value="all projects archive explorer" onSelect={() => goToTarget("/projects")}>
              <FolderGit2 className="mr-2.5 h-4 w-4 text-primary" />
              <span>All Projects</span>
              <CommandShortcut className="mono">/projects</CommandShortcut>
            </CommandItem>
            <CommandItem value="journey timeline milestones" onSelect={() => goToTarget("/#journey")}>
              <Compass className="mr-2.5 h-4 w-4 text-primary" />
              <span>Journey</span>
              <CommandShortcut className="mono">#journey</CommandShortcut>
            </CommandItem>
            <CommandItem value="writing blog articles essays" onSelect={() => goToTarget("/blog")}>
              <BookOpen className="mr-2.5 h-4 w-4 text-primary" />
              <span>Writing</span>
              <CommandShortcut className="mono">/blog</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="bg-white/[0.08]" />

          <CommandGroup heading="Flagship &amp; Supporting Projects">
            {projects.map((project) => (
              <CommandItem
                key={project.slug}
                value={`${project.title} ${project.tier} ${project.status} ${project.description}`}
                onSelect={() => goToTarget(`/projects/${project.slug}`)}
                className="gap-2"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5 shrink-0 text-primary/80" />
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="truncate text-sm font-medium">{project.title}</span>
                  <span className="truncate text-xs text-muted-foreground">{project.description}</span>
                </div>
                <span className="mono shrink-0 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  {tierLabel(project.tier, project.status)}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator className="bg-white/[0.08]" />

          <CommandGroup heading="Writing">
            {posts.map((post) => (
              <CommandItem
                key={post.slug}
                value={`${post.title} ${post.category} ${post.readTime}`}
                onSelect={() => goToTarget(`/blog/${post.slug}`)}
              >
                <BookOpen className="mr-2.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{post.title}</span>
                <CommandShortcut className="mono text-[11px]">
                  {post.category} · {post.readTime}
                </CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator className="bg-white/[0.08]" />

          <CommandGroup heading="Quick Actions">
            <CommandItem
              value={`copy email ${contactLinks.email}`}
              onSelect={() => runAndClose(() => void copyEmail())}
            >
              <Copy className="mr-2.5 h-4 w-4 text-primary" />
              <span>Copy Email: {contactLinks.email}</span>
            </CommandItem>
            <CommandItem
              value="open contact form hire message"
              onSelect={() => runAndClose(() => onOpenContact())}
            >
              <Mail className="mr-2.5 h-4 w-4 text-primary" />
              <span>Open Contact Form</span>
              <CommandShortcut className="mono">Drawer</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="toggle shader field webgl pause play"
              onSelect={() =>
                runAndClose(() => {
                  onToggleShader();
                  toast.info(shaderPaused ? "Shader field resumed" : "Shader field paused");
                })
              }
            >
              {shaderPaused ? (
                <Play className="mr-2.5 h-4 w-4 text-primary" />
              ) : (
                <Pause className="mr-2.5 h-4 w-4 text-primary" />
              )}
              <span>Toggle Shader Field</span>
              <CommandShortcut className="mono">
                {shaderPaused ? "Paused" : "Active"}
              </CommandShortcut>
            </CommandItem>
            <CommandItem
              value="open github repository profile"
              onSelect={() => runAndClose(() => openExternal(contactLinks.github))}
            >
              <Github className="mr-2.5 h-4 w-4 text-muted-foreground" />
              <span>Open GitHub</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
            </CommandItem>
            <CommandItem
              value="open linkedin profile"
              onSelect={() => runAndClose(() => openExternal(contactLinks.linkedin))}
            >
              <Linkedin className="mr-2.5 h-4 w-4 text-muted-foreground" />
              <span>Open LinkedIn</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
            </CommandItem>
            <CommandItem
              value="message on whatsapp chat"
              onSelect={() => runAndClose(() => openExternal(contactLinks.whatsappUrl))}
            >
              <MessageCircle className="mr-2.5 h-4 w-4 text-muted-foreground" />
              <span>Message on WhatsApp</span>
              <CommandShortcut className="mono">{contactLinks.whatsappDisplay}</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="open instagram profile"
              onSelect={() => runAndClose(() => openExternal(contactLinks.instagram))}
            >
              <Instagram className="mr-2.5 h-4 w-4 text-muted-foreground" />
              <span>Open Instagram</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </div>
    </CommandDialog>
  );
};
