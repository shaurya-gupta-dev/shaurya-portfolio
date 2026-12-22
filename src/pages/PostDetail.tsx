import { useRef, useState, type ReactNode } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Copy } from "lucide-react";
import { toast } from "sonner";
import { getPostBySlug, posts } from "@/data/posts";
import { SpotlightCard } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface PostDetailProps {
  onOpenContact?: (presetTopic?: string) => void;
}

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
    <div className="my-7 rounded-xl border border-white/10 bg-[#0b0c10] overflow-hidden shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <span className="mono text-[11px] uppercase tracking-wider text-primary/90">
          {language || "snippet"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 mono text-[11px] px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} className="text-primary" />
              <span className="text-primary">Copied</span>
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
        <code className="mono text-foreground/95">{code}</code>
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

const renderContent = (content: string) => {
  const segments = content.split(/(```[\s\S]*?```)/g);
  const elements: ReactNode[] = [];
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
          className="text-muted-foreground leading-[1.8] my-5 text-base sm:text-[17px]"
        >
          {renderInline(paraLines.join(" "))}
        </p>
      );
      paraLines = [];
    };

    const flushUl = () => {
      if (ulItems.length === 0) return;
      elements.push(
        <ul key={`ul-${keyCounter++}`} className="space-y-2.5 my-5 text-muted-foreground">
          {ulItems.map((item, j) => (
            <li key={j} className="flex items-start gap-3 leading-relaxed">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0" />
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
          className="list-decimal list-inside space-y-2.5 my-5 text-muted-foreground"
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
          className="border-l-2 border-primary/60 pl-5 py-1.5 my-6 text-foreground/85 italic"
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
        elements.push(
          <h2
            key={`h2-${keyCounter++}`}
            className="text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-foreground"
          >
            {line.replace(/^##\s+/, "")}
          </h2>
        );
        continue;
      }

      if (line.startsWith("### ")) {
        flushAll();
        elements.push(
          <h3
            key={`h3-${keyCounter++}`}
            className="text-xl font-semibold mt-8 mb-3 text-foreground"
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
            className="border-l-2 border-primary/60 pl-5 py-1.5 my-6 text-foreground/85 italic"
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
  const nextPost = posts[(currentIndex + 1) % posts.length];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Article Reading Progress Top Bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-500 via-primary to-amber-300 origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(245,158,11,0.5)]"
      />

      <main className="flex-1 pt-28 md:pt-32 pb-24">
        <article ref={articleRef} className="container-custom">
          {/* Breadcrumb */}
          <div className="max-w-3xl mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={14} />
              All writing
            </Link>
            <span className="mono text-xs text-muted-foreground">~/blog/{post.slug}</span>
          </div>

          {/* Post Header */}
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mb-12 pb-10 border-b border-white/[0.08]"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="mono text-xs px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 mono text-xs text-muted-foreground">
                <Calendar size={12} />
                {post.date}
              </span>
              <span className="mono text-xs text-muted-foreground/50">·</span>
              <span className="inline-flex items-center gap-1.5 mono text-xs text-muted-foreground">
                <Clock size={12} className="text-primary/80" />
                {post.readTime} read
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight tracking-tight">
              {post.title}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
          </motion.header>

          {/* Post Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="max-w-3xl"
          >
            {renderContent(post.content)}
          </motion.div>

          {/* Next Post */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="max-w-3xl mt-16 pt-10 border-t border-white/[0.08]"
          >
            <Link to={`/blog/${nextPost.slug}`} className="group block">
              <SpotlightCard className="rounded-2xl p-6 hover:border-primary/35 transition-colors">
                <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
                  Next Essay
                  <ArrowRight size={12} />
                </span>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-semibold group-hover:text-primary transition-colors mb-1.5">
                      {nextPost.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">{nextPost.excerpt}</p>
                  </div>
                  <span className="mono text-xs text-primary shrink-0 mt-1">
                    {nextPost.readTime}
                  </span>
                </div>
              </SpotlightCard>
            </Link>
          </motion.div>
        </article>
      </main>

      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default PostDetail;
