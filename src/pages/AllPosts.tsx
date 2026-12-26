import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock, FolderGit2 } from "lucide-react";
import { posts, type Post } from "@/data/posts";
import { MagneticButton, SpotlightCard } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface AllPostsProps {
  onOpenContact?: (presetTopic?: string) => void;
}

const DEFAULT_CATEGORIES = ["All", "Programming", "Personal", "Thoughts"];

const getLeadThesis = (post: Post): string => {
  const firstParagraph = post.content
    .split("\n\n")
    .find(
      (block) =>
        block.trim() &&
        !block.trim().startsWith("#") &&
        !block.trim().startsWith("```") &&
        !block.trim().startsWith("-")
    );
  if (!firstParagraph) return post.excerpt;
  return firstParagraph.replace(/\*\*/g, "").replace(/\*/g, "").trim();
};

const AllPosts = ({ onOpenContact }: AllPostsProps) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const broadsheetRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const categories = useMemo(() => {
    const extra = posts
      .map((p) => p.category)
      .filter((c) => !DEFAULT_CATEGORIES.includes(c));
    return [...DEFAULT_CATEGORIES, ...Array.from(new Set(extra))];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: posts.length };
    for (const post of posts) {
      counts[post.category] = (counts[post.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const totalMinutes = useMemo(
    () =>
      posts.reduce((acc, post) => {
        const mins = parseInt(post.readTime, 10);
        return acc + (Number.isNaN(mins) ? 0 : mins);
      }, 0),
    []
  );

  const { scrollYProgress: railProgress } = useScroll({
    target: broadsheetRef,
    offset: ["start 20%", "end 85%"],
  });

  const { scrollYProgress: streamProgress } = useScroll({
    target: streamRef,
    offset: ["start 65%", "end 75%"],
  });

  const beaconTop = useTransform(streamProgress, [0, 1], ["0%", "100%"]);

  const featuredThought = filteredPosts[0] ?? posts[0];
  const formattedVisibleCount = String(filteredPosts.length).padStart(2, "0");
  const formattedTotalCount = String(posts.length).padStart(2, "0");

  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <main className="flex-1 pt-24 md:pt-28 pb-24">
        <div className="container-custom">
          {/* Top Bar */}
          <div className="mb-10 sm:mb-12 pb-5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 mono text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back home</span>
            </Link>

            <div className="flex items-center gap-4 mono text-xs">
              <span className="text-zinc-500">~/blog</span>
              <span className="text-white/20">·</span>
              <span className="uppercase tracking-[0.18em] text-zinc-300">
                {formattedVisibleCount} / {formattedTotalCount} ESSAYS
              </span>
            </div>
          </div>

          {/* 2-Column Sticky Editorial Broadsheet (no overflow-hidden on ancestor of lg:sticky) */}
          <div
            ref={broadsheetRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Left Sticky Column */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 z-10">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div>
                  <div className="mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 mb-3">
                    WRITING // FIELD NOTES
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.035em] leading-[1.02] text-white mb-4">
                    Notes &amp;{" "}
                    <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                      essays.
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
                    Reflections on memory systems, computer science fundamentals, clean code, and building in public.
                  </p>
                </div>

                {/* Vertical Scroll-Depth Laser Spine + Telemetry + Category Tabs */}
                <div className="relative pl-4 border-l border-white/[0.12] space-y-5">
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      style={{ scaleY: railProgress }}
                      className="absolute -left-[1px] top-0 bottom-0 w-[1.5px] bg-white origin-top will-change-transform"
                    />
                  )}

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 text-zinc-200">
                      <BookOpen size={12} />
                      <span>{formattedTotalCount} Essays</span>
                    </span>
                    <span className="text-white/20">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={12} />
                      <span>{totalMinutes} Min Total</span>
                    </span>
                  </div>

                  {/* Category Tabs with Framer layoutId="blog-cat" */}
                  <div
                    role="tablist"
                    aria-label="Filter posts by category"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {categories.map((cat) => {
                      const isActive = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveCategory(cat)}
                          className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 ${
                            isActive
                              ? "text-black"
                              : "text-zinc-400 hover:text-white border border-white/10 bg-[#060607]"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="blog-cat"
                              transition={{ type: "spring", stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-white"
                            />
                          )}
                          <span className="relative z-10">{cat}</span>
                          <span
                            className={`relative z-10 mono text-[10px] px-1.5 py-0.5 rounded-full ${
                              isActive
                                ? "bg-black/10 text-black"
                                : "bg-white/[0.06] text-zinc-400"
                            }`}
                          >
                            {categoryCounts[cat] ?? 0}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Compact Featured Thought */}
                {featuredThought && (
                  <div className="rounded-2xl border border-white/[0.09] bg-[#060607] p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      <span>Featured Thought</span>
                      <span className="text-zinc-400">{featuredThought.category}</span>
                    </div>
                    <p className="serif-italic text-lg sm:text-xl leading-snug text-zinc-200">
                      &ldquo;{featuredThought.excerpt}&rdquo;
                    </p>
                  </div>
                )}

                {/* Quick Navigation Pills */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link to="/" className="inline-block">
                    <MagneticButton
                      as="div"
                      className="group inline-flex items-center gap-2.5 pl-4 pr-2 py-2 rounded-full bg-white text-black font-semibold text-xs tracking-tight hover:bg-zinc-200 transition-colors"
                    >
                      <span>Back to Home</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:-translate-x-0.5">
                        <ArrowLeft size={11} />
                      </span>
                    </MagneticButton>
                  </Link>

                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-[#060607] hover:border-white/35 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                  >
                    <FolderGit2 size={13} className="text-zinc-400 group-hover:text-white transition-colors" />
                    <span>Projects Archive</span>
                    <ArrowUpRight
                      size={13}
                      className="text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </Link>
                </div>
              </motion.div>
            </aside>

            {/* Right Scrolling Stream */}
            <div className="lg:col-span-7">
              <div ref={streamRef} className="relative">
                {/* Timeline Hairline Track */}
                <div
                  aria-hidden="true"
                  className="absolute left-3 sm:left-4 top-6 bottom-6 w-px bg-white/[0.1]"
                />

                {/* GPU White Laser Spine */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReducedMotion ? undefined : { scaleY: streamProgress }}
                  className="absolute left-3 sm:left-4 top-6 bottom-6 w-px bg-gradient-to-b from-white via-white to-white/50 origin-top will-change-transform"
                />

                {/* Traveling Beacon Dot */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ top: beaconTop }}
                    className="pointer-events-none absolute left-3 sm:left-4 -translate-x-1/2 -translate-y-1/2 z-20 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)]"
                  />
                )}

                <div className="space-y-6">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filteredPosts.map((post, index) => {
                      const originalIndex = posts.findIndex((p) => p.slug === post.slug);
                      const issueNum = String(originalIndex + 1).padStart(2, "0");
                      const leadThesis = getLeadThesis(post);
                      const isLead = index === 0;

                      return (
                        <motion.div
                          key={post.slug}
                          layout
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                          transition={{
                            duration: 0.3,
                            delay: Math.min(index * 0.04, 0.16),
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="group/essay relative pl-9 sm:pl-12"
                        >
                          {/* Spine Node */}
                          <div
                            aria-hidden="true"
                            className="absolute left-3 sm:left-4 top-8 -translate-x-1/2 z-10 flex items-center"
                          >
                            <div
                              className={`h-[20px] w-[20px] rounded-full border flex items-center justify-center bg-black transition-colors duration-200 ${
                                isLead
                                  ? "border-white shadow-[0_0_14px_rgba(255,255,255,0.25)]"
                                  : "border-white/25 group-hover/essay:border-white/75"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                                  isLead
                                    ? "bg-white"
                                    : "bg-zinc-500 group-hover/essay:bg-white"
                                }`}
                              />
                            </div>
                          </div>

                          {/* Horizontal Tap-Line Connector */}
                          <span
                            aria-hidden="true"
                            className={`hidden sm:block absolute left-5 top-[41px] h-px w-7 transition-colors duration-200 ${
                              isLead
                                ? "bg-white/40"
                                : "bg-white/15 group-hover/essay:bg-white/45"
                            }`}
                          />

                          <Link to={`/blog/${post.slug}`} className="block group">
                            <SpotlightCard className="p-6 sm:p-7 bg-[#060607] hover:border-white/25 transition-colors duration-300">
                              {/* Top Meta & Issue Header */}
                              <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-white/[0.08]">
                                <div className="flex items-center gap-3.5">
                                  <span className="serif-italic text-3xl sm:text-4xl leading-none text-zinc-600 group-hover:text-zinc-200 transition-colors select-none">
                                    {issueNum}
                                  </span>
                                  <div className="flex flex-wrap items-center gap-2 mono text-[10px] uppercase tracking-[0.2em]">
                                    <span className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-zinc-200">
                                      {post.category}
                                    </span>
                                    <span className="text-zinc-500">{post.date}</span>
                                  </div>
                                </div>

                                <span className="inline-flex items-center gap-1 mono text-[11px] text-zinc-400 shrink-0 pt-1">
                                  <Clock size={11} />
                                  <span>{post.readTime} read</span>
                                </span>
                              </div>

                              {/* Title + Excerpt */}
                              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors mb-2">
                                {post.title}
                              </h2>
                              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                                {post.excerpt}
                              </p>

                              {/* 2-Line Opening Thesis Preview Snippet */}
                              <div className="rounded-xl border border-white/[0.07] bg-black/70 px-4 py-3 mb-5">
                                <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed line-clamp-2">
                                  {leadThesis}
                                </p>
                              </div>

                              {/* Read Essay Footer */}
                              <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
                                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                                  <span>Read Essay</span>
                                  <ArrowUpRight
                                    size={15}
                                    className="text-zinc-400 group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  />
                                </span>

                                <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                                  Issue #{issueNum}
                                </span>
                              </div>
                            </SpotlightCard>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default AllPosts;
