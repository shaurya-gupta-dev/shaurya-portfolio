import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Link2,
  MessageSquare,
} from "lucide-react";
import { toast } from "sonner";
import { getPostBySlug, posts } from "@/data/posts";
import { profile } from "@/data/profile";
import { MagneticButton, SpotlightCard } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface PostDetailProps {
  onOpenContact?: (presetTopic?: string) => void;
}

interface TocHeading {
  id: string;
  text: string;
}

const slugifyHeading = (text: string): string => {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
  return base || "section";
};

const extractHeadings = (content: string): TocHeading[] => {
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  const segments = content.split(/(```[\s\S]*?```)/g);

  for (const segment of segments) {
    if (segment.startsWith("```") && segment.endsWith("```")) continue;
    for (const rawLine of segment.split("\n")) {
      const line = rawLine.trim();
      if (!line.startsWith("## ")) continue;
      const text = line.replace(/^##\s+/, "").trim();
      const base = slugifyHeading(text);
      const count = (counts.get(base) ?? 0) + 1;
      counts.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      headings.push({ id, text });
    }
  }

  return headings;
};

const CodeBlock = ({ language, code }: { language: string; code: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Code snippet copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <div className="my-7 rounded-xl border border-white/10 bg-[#060607] overflow-hidden shadow-[0_16px_40px_-24px_rgba(0,0,0,0.95)]">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <span className="mono text-[11px] uppercase tracking-wider text-zinc-400">
          {language || "snippet"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 mono text-[11px] px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/30 transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} className="text-white" />
              <span className="text-white">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed">
        <code className="mono text-zinc-200">{code}</code>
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
          className="mono text-[0.875em] bg-white/[0.07] border border-white/10 px-1.5 py-0.5 rounded text-zinc-100"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("**") && token.endsWith("**") && token.length >= 4) {
      return (
        <strong key={idx} className="text-white font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <em key={idx} className="italic text-zinc-200">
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
          className="text-white underline underline-offset-4 hover:text-zinc-300 transition-colors"
        >
          {label}
        </a>
      );
    }
    return token;
  });
};

const renderContent = (content: string) => {
  const segments = content.split(/(```[\s\S]*?```)/g);
  const elements: ReactNode[] = [];
  const headingCounts = new Map<string, number>();
  let keyCounter = 0;

  for (const segment of segments) {
    if (!segment.trim()) continue;

    if (segment.startsWith("```") && segment.endsWith("```")) {
      const lines = segment.split("\n");
      const language = lines[0].replace(/^```/, "").trim();
      const code = lines.slice(1, -1).join("\n");
      elements.push(<CodeBlock key={`code-${keyCounter++}`} language={language} code={code} />);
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
        <p
          key={`p-${keyCounter++}`}
          className="text-zinc-300 leading-[1.82] my-5 text-base sm:text-[17px]"
        >
          {renderInline(paraLines.join(" "))}
        </p>
      );
      paraLines = [];
    };

    const flushUl = () => {
      if (ulItems.length === 0) return;
      elements.push(
        <ul key={`ul-${keyCounter++}`} className="space-y-2.5 my-5 text-zinc-300 leading-[1.82]">
          {ulItems.map((item, j) => (
            <li key={j} className="flex items-start gap-3">
              <span className="mt-3 w-1.5 h-1.5 rounded-full bg-white/70 shrink-0" />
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
          className="list-decimal list-inside space-y-2.5 my-5 text-zinc-300 leading-[1.82]"
        >
          {olItems.map((item, j) => (
            <li key={j}>{renderInline(item)}</li>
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
          className="border-l-2 border-white/60 pl-5 py-1.5 my-6 text-zinc-200 italic leading-[1.82]"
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
        elements.push(<hr key={`hr-${keyCounter++}`} className="border-white/10 my-10" />);
        continue;
      }

      if (line.startsWith("## ")) {
        flushAll();
        const headingText = line.replace(/^##\s+/, "").trim();
        const base = slugifyHeading(headingText);
        const count = (headingCounts.get(base) ?? 0) + 1;
        headingCounts.set(base, count);
        const headingId = count === 1 ? base : `${base}-${count}`;

        elements.push(
          <h2
            key={`h2-${keyCounter++}`}
            id={headingId}
            className="scroll-mt-28 text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-white"
          >
            {headingText}
          </h2>
        );
        continue;
      }

      if (line.startsWith("### ")) {
        flushAll();
        elements.push(
          <h3
            key={`h3-${keyCounter++}`}
            className="text-xl font-semibold mt-8 mb-3 text-white"
          >
            {line.replace(/^###\s+/, "")}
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

      if (
        line.startsWith("*") &&
        line.endsWith("*") &&
        !line.startsWith("**") &&
        line.length >= 2
      ) {
        flushAll();
        elements.push(
          <blockquote
            key={`quote-${keyCounter++}`}
            className="border-l-2 border-white/60 pl-5 py-1.5 my-6 text-zinc-200 italic leading-[1.82]"
          >
            {renderInline(line.slice(1, -1))}
          </blockquote>
        );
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

const PostDetail = ({ onOpenContact }: PostDetailProps) => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const articleRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [linkCopied, setLinkCopied] = useState(false);

  const headings = useMemo(
    () => (post ? extractHeadings(post.content) : []),
    [post]
  );

  const [activeHeadingId, setActiveHeadingId] = useState<string>(
    headings[0]?.id ?? ""
  );

  useEffect(() => {
    setActiveHeadingId(headings[0]?.id ?? "");
  }, [headings]);

  useEffect(() => {
    if (headings.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]?.target?.id) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: 0.1,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start start", "end end"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const currentIndex = posts.findIndex((p) => p.slug === slug);
  const issueNum = String(currentIndex + 1).padStart(2, "0");
  const prevIndex = (currentIndex - 1 + posts.length) % posts.length;
  const nextIndex = (currentIndex + 1) % posts.length;
  const prevPost = posts[prevIndex];
  const nextPost = posts[nextIndex];
  const prevIssueNum = String(prevIndex + 1).padStart(2, "0");
  const nextIssueNum = String(nextIndex + 1).padStart(2, "0");

  const handleCopyEssayLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      toast.success("Essay link copied to clipboard");
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      toast.error("Could not copy essay link");
    }
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveHeadingId(id);
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      {/* Top GPU Progress Bar */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[60] pointer-events-none"
      />

      <main className="flex-1 pt-24 md:pt-28 pb-24">
        <article ref={articleRef} className="container-custom">
          {/* Top Breadcrumb */}
          <div className="mb-10 pb-5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 mono text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>All writing</span>
            </Link>
            <span className="mono text-xs text-zinc-500">~/blog/{post.slug}</span>
          </div>

          {/* Editorial Masthead */}
          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 pb-10 border-b border-white/[0.09]"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="serif-italic text-2xl sm:text-3xl leading-none text-zinc-300 pr-1">
                Issue #{issueNum}
              </span>
              <span className="mono text-xs text-zinc-600">·</span>
              <span className="mono text-[11px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-white/[0.05] text-zinc-200 border border-white/15">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 mono text-xs text-zinc-400">
                <Calendar size={12} />
                <span>{post.date}</span>
              </span>
              <span className="mono text-xs text-zinc-600">·</span>
              <span className="inline-flex items-center gap-1.5 mono text-xs text-zinc-400">
                <Clock size={12} />
                <span>{post.readTime} read</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold mb-5 leading-[1.08] tracking-[-0.03em] text-white max-w-4xl">
              {post.title}
            </h1>
            <p className="serif-italic text-xl sm:text-2xl text-zinc-300 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          </motion.header>

          {/* 2-Column Editorial Reader (no overflow-hidden on ancestor of lg:sticky) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Reader Telemetry & Dynamic Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              {/* Dynamic Table of Contents */}
              <div className="rounded-2xl border border-white/[0.09] bg-[#060607] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                  <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                    Table of Contents
                  </span>
                  <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    {String(headings.length).padStart(2, "0")} Sections
                  </span>
                </div>

                {headings.length > 0 ? (
                  <nav
                    aria-label="Essay sections"
                    className="relative pl-4 border-l border-white/[0.1] space-y-1.5"
                  >
                    {!prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        style={{ scaleY: scrollYProgress }}
                        className="absolute -left-[1px] top-0 bottom-0 w-[1.5px] bg-white origin-top will-change-transform"
                      />
                    )}
                    {headings.map((item, idx) => {
                      const isActive = activeHeadingId === item.id;
                      const num = String(idx + 1).padStart(2, "0");
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleScrollToSection(item.id)}
                          className={`group w-full text-left py-1.5 px-2.5 rounded-lg flex items-center gap-2.5 text-xs sm:text-[13px] transition-colors ${
                            isActive
                              ? "bg-white/[0.06] text-white font-medium"
                              : "text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                          }`}
                        >
                          <span
                            className={`mono text-[10px] shrink-0 ${
                              isActive ? "text-zinc-200" : "text-zinc-600 group-hover:text-zinc-400"
                            }`}
                          >
                            {num}
                          </span>
                          <span className="truncate">{item.text}</span>
                        </button>
                      );
                    })}
                  </nav>
                ) : (
                  <p className="mono text-xs text-zinc-500">Single-section essay</p>
                )}
              </div>

              {/* Author / Telemetry & Actions Card */}
              <div className="rounded-2xl border border-white/[0.09] bg-[#060607] p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {profile.name}
                    </div>
                    <div className="mono text-[11px] text-zinc-400 mt-0.5">
                      {profile.brandMark} · {post.readTime} read
                    </div>
                  </div>
                  <span className="mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-white/15 bg-black text-zinc-300">
                    #{issueNum}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEssayLink}
                    className="w-full inline-flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-black/70 hover:bg-white/[0.04] hover:border-white/30 px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      {linkCopied ? (
                        <Check size={13} className="text-white" />
                      ) : (
                        <Link2 size={13} className="text-zinc-400" />
                      )}
                      <span>{linkCopied ? "Link Copied" : "Copy Essay Link"}</span>
                    </span>
                    <span className="mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {linkCopied ? "Done" : "URL"}
                    </span>
                  </button>

                  {onOpenContact ? (
                    <MagneticButton
                      onClick={() => onOpenContact(post.title)}
                      className="w-full group inline-flex items-center justify-between gap-2 rounded-xl bg-white hover:bg-zinc-200 text-black px-3.5 py-2.5 text-xs font-semibold tracking-tight transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageSquare size={13} />
                        <span>Discuss Idea</span>
                      </span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </MagneticButton>
                  ) : (
                    <Link
                      to="/#connect"
                      className="w-full inline-flex items-center justify-between gap-2 rounded-xl bg-white hover:bg-zinc-200 text-black px-3.5 py-2.5 text-xs font-semibold tracking-tight transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageSquare size={13} />
                        <span>Discuss Idea</span>
                      </span>
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </div>
              </div>
            </aside>

            {/* Right Essay Body */}
            <div className="lg:col-span-8 min-w-0">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="max-w-3xl"
              >
                {renderContent(post.content)}
              </motion.div>

              {/* Previous & Next Essay Navigation */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mt-16 pt-10 border-t border-white/[0.09] grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <Link to={`/blog/${prevPost.slug}`} className="group block h-full">
                  <SpotlightCard className="h-full rounded-2xl p-6 bg-[#060607]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="mono text-[11px] uppercase tracking-wider text-zinc-500 inline-flex items-center gap-1.5">
                        <ArrowLeft size={12} />
                        <span>Previous Essay</span>
                      </span>
                      <span className="serif-italic text-lg leading-none text-zinc-500 group-hover:text-zinc-200 transition-colors">
                        #{prevIssueNum}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold text-white group-hover:text-zinc-200 transition-colors mb-1.5">
                      {prevPost.title}
                    </h2>
                    <p className="text-sm text-zinc-400 line-clamp-2 mb-3">
                      {prevPost.excerpt}
                    </p>
                    <span className="mono text-[11px] text-zinc-500">
                      {prevPost.readTime} read
                    </span>
                  </SpotlightCard>
                </Link>

                <Link to={`/blog/${nextPost.slug}`} className="group block h-full">
                  <SpotlightCard className="h-full rounded-2xl p-6 bg-[#060607]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="serif-italic text-lg leading-none text-zinc-500 group-hover:text-zinc-200 transition-colors">
                        #{nextIssueNum}
                      </span>
                      <span className="mono text-[11px] uppercase tracking-wider text-zinc-500 inline-flex items-center gap-1.5">
                        <span>Next Essay</span>
                        <ArrowRight size={12} />
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold text-white group-hover:text-zinc-200 transition-colors mb-1.5">
                      {nextPost.title}
                    </h2>
                    <p className="text-sm text-zinc-400 line-clamp-2 mb-3">
                      {nextPost.excerpt}
                    </p>
                    <span className="mono text-[11px] text-zinc-500">
                      {nextPost.readTime} read
                    </span>
                  </SpotlightCard>
                </Link>
              </motion.div>
            </div>
          </div>
        </article>
      </main>

      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default PostDetail;
