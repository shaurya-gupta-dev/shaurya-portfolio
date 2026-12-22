import { useState, type ReactNode } from "react";
import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Layers,
  MessageSquare,
  Sparkles,
  Terminal,
} from "lucide-react";
import { getProjectBySlug, projects, type Project } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/lab/ArchitectureDiagram";
import { ProjectPlayground } from "@/components/lab/ProjectPlayground";
import { MagneticButton, SpotlightCard } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface ProjectDetailProps {
  onOpenContact?: (presetTopic?: string) => void;
}

const formatTier = (tier: Project["tier"]) => {
  switch (tier) {
    case "flagship":
      return "Flagship System";
    case "supporting":
      return "Supporting Build";
    case "roadmap":
      return "R&D Pipeline";
  }
};

const statusBadgeClass = (status: Project["status"]) => {
  switch (status) {
    case "Flagship":
      return "bg-primary/15 text-primary border-primary/35";
    case "Active Architecture":
      return "bg-amber-400/10 text-amber-300 border-amber-400/30";
    case "Supporting Build":
      return "bg-white/[0.04] text-foreground/80 border-white/15";
    case "R&D Next":
      return "bg-transparent text-muted-foreground border-dashed border-white/20";
  }
};

const InlineCodeBlock = ({ language, code }: { language: string; code: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  return (
    <div className="my-6 rounded-xl border border-white/10 bg-[#0b0c10] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.08] bg-white/[0.02]">
        <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 mono text-[11px] text-muted-foreground hover:text-primary transition-colors"
        >
          {copied ? <Check size={12} className="text-primary" /> : <Copy size={12} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
        <code className="mono text-foreground/90">{code}</code>
      </pre>
    </div>
  );
};

const renderInline = (text: string): ReactNode[] => {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, idx) => {
    if (!token) return null;
    if (token.startsWith("`") && token.endsWith("`") && token.length >= 2) {
      return (
        <code
          key={idx}
          className="mono text-[0.875em] bg-white/[0.06] border border-white/10 px-1.5 py-0.5 rounded text-primary"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("**") && token.endsWith("**") && token.length >= 4) {
      return (
        <strong key={idx} className="text-foreground font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <em key={idx} className="italic text-foreground/90">
          {token.slice(1, -1)}
        </em>
      );
    }
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = href.startsWith("http");
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-primary underline underline-offset-4 hover:text-amber-300 transition-colors"
        >
          {label}
        </a>
      );
    }
    return token;
  });
};

const renderMarkdown = (content: string) => {
  const segments = content.split(/(```[\s\S]*?```)/g);
  const elements: ReactNode[] = [];
  let keyCounter = 0;

  for (const segment of segments) {
    if (!segment.trim()) continue;

    if (segment.startsWith("```") && segment.endsWith("```")) {
      const lines = segment.split("\n");
      const language = lines[0].replace(/^```/, "").trim();
      const code = lines.slice(1, -1).join("\n");
      elements.push(
        <InlineCodeBlock key={`code-${keyCounter++}`} language={language} code={code} />
      );
      continue;
    }

    const lines = segment.split("\n");
    let paraLines: string[] = [];
    let ulItems: string[] = [];
    let olItems: string[] = [];
    let bqLines: string[] = [];

    const flushPara = () => {
      if (paraLines.length === 0) return;
      elements.push(
        <p key={`p-${keyCounter++}`} className="text-muted-foreground leading-relaxed my-4">
          {renderInline(paraLines.join(" "))}
        </p>
      );
      paraLines = [];
    };

    const flushUl = () => {
      if (ulItems.length === 0) return;
      elements.push(
        <ul key={`ul-${keyCounter++}`} className="space-y-2.5 my-4 text-muted-foreground">
          {ulItems.map((item, j) => (
            <li key={j} className="flex items-start gap-2.5 leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      ulItems = [];
    };

    const flushOl = () => {
      if (olItems.length === 0) return;
      elements.push(
        <ol
          key={`ol-${keyCounter++}`}
          className="list-decimal list-inside space-y-2.5 my-4 text-muted-foreground"
        >
          {olItems.map((item, j) => (
            <li key={j} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      olItems = [];
    };

    const flushBq = () => {
      if (bqLines.length === 0) return;
      elements.push(
        <blockquote
          key={`bq-${keyCounter++}`}
          className="border-l-2 border-primary/60 pl-4 py-1 my-5 text-muted-foreground italic"
        >
          {renderInline(bqLines.join(" "))}
        </blockquote>
      );
      bqLines = [];
    };

    const flushAll = () => {
      flushPara();
      flushUl();
      flushOl();
      flushBq();
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();

      if (!line) {
        flushAll();
        continue;
      }

      if (line === "---") {
        flushAll();
        elements.push(<hr key={`hr-${keyCounter++}`} className="border-white/10 my-8" />);
        continue;
      }

      if (line.startsWith("## ")) {
        flushAll();
        elements.push(
          <h2
            key={`h2-${keyCounter++}`}
            className="text-2xl font-bold tracking-tight mt-10 mb-4 text-foreground flex items-center gap-2.5"
          >
            <span className="inline-block w-1.5 h-5 rounded-full bg-primary/80" />
            <span>{line.replace(/^##\s+/, "")}</span>
          </h2>
        );
        continue;
      }

      if (line.startsWith("### ")) {
        flushAll();
        elements.push(
          <h3 key={`h3-${keyCounter++}`} className="text-lg font-semibold mt-7 mb-3 text-foreground">
            {line.replace(/^###\s+/, "")}
          </h3>
        );
        continue;
      }

      if (
        line.startsWith("**") &&
        line.endsWith("**") &&
        !line.slice(2, -2).includes("**")
      ) {
        flushAll();
        elements.push(
          <h3 key={`bhead-${keyCounter++}`} className="text-lg font-semibold mt-8 mb-3 text-foreground">
            {line.slice(2, -2)}
          </h3>
        );
        continue;
      }

      if (/^[-*]\s+/.test(line)) {
        flushPara();
        flushOl();
        flushBq();
        ulItems.push(line.replace(/^[-*]\s+/, ""));
        continue;
      }

      if (/^\d+\.\s+/.test(line)) {
        flushPara();
        flushUl();
        flushBq();
        olItems.push(line.replace(/^\d+\.\s+/, ""));
        continue;
      }

      if (line.startsWith("> ")) {
        flushPara();
        flushUl();
        flushOl();
        bqLines.push(line.replace(/^>\s+/, ""));
        continue;
      }

      flushUl();
      flushOl();
      flushBq();
      paraLines.push(line);
    }

    flushAll();
  }

  return elements;
};

const ProjectDetail = ({ onOpenContact }: ProjectDetailProps) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const handleDiscuss = () => {
    if (onOpenContact) {
      onOpenContact(project.title);
    } else {
      navigate("/#contact");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <main className="flex-1 pt-28 md:pt-32 pb-24">
        <article className="container-custom">
          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={14} />
              All projects
            </Link>
            <span className="mono text-xs text-muted-foreground">
              ~/projects/{project.slug}
            </span>
          </div>

          {/* Case Study Header */}
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 pb-10 border-b border-white/[0.08]"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="mono text-xs text-primary">{project.id}</span>
              <span className="mono text-xs text-muted-foreground">·</span>
              <span className="mono text-xs text-muted-foreground">{project.year}</span>
              <span
                className={`mono text-[11px] px-2.5 py-0.5 rounded-full border ${statusBadgeClass(
                  project.status
                )}`}
              >
                {project.status}
              </span>
              {project.priority && (
                <span className="mono text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 inline-flex items-center gap-1">
                  <Sparkles size={11} />
                  {project.priority}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3">
              {project.title}
            </h1>
            <p className="mono text-sm text-primary/90 mb-4">{project.subtitle}</p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </motion.header>

          {/* 2-Column Case Study Layout */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left Metadata Rail */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-4 lg:sticky lg:top-28 space-y-5"
            >
              <div className="lab-surface rounded-2xl p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4 pb-5 border-b border-white/[0.08]">
                  <div>
                    <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground block mb-1">
                      Year
                    </span>
                    <span className="text-sm font-medium text-foreground">{project.year}</span>
                  </div>
                  <div>
                    <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground block mb-1">
                      Tier
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {formatTier(project.tier)}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground block mb-1">
                      Status
                    </span>
                    <span className="text-sm font-medium text-primary">{project.status}</span>
                  </div>
                </div>

                {/* Showcases */}
                {project.showcases.length > 0 && (
                  <div className="pb-5 border-b border-white/[0.08]">
                    <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground block mb-3">
                      Core Capabilities
                    </span>
                    <ul className="space-y-2">
                      {project.showcases.map((item) => (
                        <li
                          key={item}
                          className="text-xs sm:text-sm text-foreground/85 flex items-start gap-2"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground block mb-3">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="mono text-[11px] text-foreground/90 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-2 space-y-2.5">
                  <MagneticButton className="w-full">
                    <button
                      type="button"
                      onClick={handleDiscuss}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <MessageSquare size={15} />
                      Discuss this project
                    </button>
                  </MagneticButton>

                  <div className="flex flex-wrap gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-white/[0.02] hover:border-primary/40 hover:text-primary transition-colors text-xs sm:text-sm"
                      >
                        <Github size={15} />
                        Source
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-white/[0.02] hover:border-primary/40 hover:text-primary transition-colors text-xs sm:text-sm"
                      >
                        Live Demo
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* Right Column: Playground + Architecture + Case Study */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="lg:col-span-8 space-y-10 min-w-0"
            >
              {project.playgroundType && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 mono text-xs uppercase tracking-widest text-primary">
                    <Terminal size={13} />
                    <span>Interactive Lab // Live Simulator</span>
                  </div>
                  <ProjectPlayground type={project.playgroundType} />
                </section>
              )}

              {project.architecture && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 mono text-xs uppercase tracking-widest text-primary">
                    <Layers size={13} />
                    <span>System Topology // Architecture</span>
                  </div>
                  <ArchitectureDiagram
                    nodes={project.architecture.nodes}
                    edges={project.architecture.edges}
                    title={`${project.title} — Pipeline`}
                  />
                </section>
              )}

              <section className="lab-surface rounded-2xl p-6 md:p-8">
                <div className="mono text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
                  Engineering Case Study
                </div>
                <div className="max-w-none">{renderMarkdown(project.longDescription)}</div>
              </section>
            </motion.div>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-16 pt-10 border-t border-white/[0.08] grid md:grid-cols-2 gap-4">
            <Link to={`/projects/${prevProject.slug}`} className="group block">
              <SpotlightCard className="rounded-2xl p-5 h-full hover:border-primary/35 transition-colors">
                <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
                  <ArrowLeft size={12} />
                  Previous System
                </span>
                <div className="text-base sm:text-lg font-semibold group-hover:text-primary transition-colors">
                  {prevProject.title}
                </div>
                <div className="mono text-xs text-muted-foreground mt-1">
                  {prevProject.subtitle}
                </div>
              </SpotlightCard>
            </Link>

            <Link to={`/projects/${nextProject.slug}`} className="group block">
              <SpotlightCard className="rounded-2xl p-5 h-full hover:border-primary/35 transition-colors md:text-right">
                <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground flex items-center md:justify-end gap-1.5 mb-2">
                  Next System
                  <ArrowRight size={12} />
                </span>
                <div className="text-base sm:text-lg font-semibold group-hover:text-primary transition-colors">
                  {nextProject.title}
                </div>
                <div className="mono text-xs text-muted-foreground mt-1">
                  {nextProject.subtitle}
                </div>
              </SpotlightCard>
            </Link>
          </div>
        </article>
      </main>

      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default ProjectDetail;
