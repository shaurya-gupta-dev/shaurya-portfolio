import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DirectionalReveal,
  MagneticButton,
  SpotlightCard,
} from "@/components/lab/MotionPrimitives";
import { posts, type Post } from "@/data/posts";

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

const Blog = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = useMemo(
    () =>
      activeCategory === "All"
        ? posts
        : posts.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const totalMinutes = useMemo(
    () =>
      posts.reduce((acc, post) => {
        const mins = parseInt(post.readTime, 10);
        return acc + (Number.isNaN(mins) ? 0 : mins);
      }, 0),
    []
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 20%", "end 85%"],
  });

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="section-padding relative bg-black scroll-mt-20"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Anchor (stays pinned while notes scroll upward) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 z-10">
            <DirectionalReveal direction="left" className="space-y-6">
              <div>
                <h2 className="text-4xl sm:text-5xl lg:text-[3.1rem] font-semibold tracking-[-0.035em] leading-[1.02] text-white mb-4">
                  Notes &amp;{" "}
                  <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                    essays.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
                  Reflections on memory systems, computer science fundamentals, clean code, and building in public.
                </p>
              </div>

              {/* Vertical Reading Depth Spine + Archive Telemetry */}
              <div className="relative pl-4 border-l border-white/[0.12] space-y-4">
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    style={{ scaleY: scrollYProgress }}
                    className="absolute -left-[1px] top-0 bottom-0 w-[1.5px] bg-white origin-top will-change-transform"
                  />
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-200">
                    <BookOpen size={12} />
                    <span>{String(posts.length).padStart(2, "0")} Essays</span>
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} />
                    <span>{totalMinutes} Min Total</span>
                  </span>
                </div>

                {/* Interactive Topic Filter */}
                <div
                  role="tablist"
                  aria-label="Filter essays by topic"
                  className="flex flex-wrap gap-1.5 pt-1"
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
                        className={`relative px-3 py-1 rounded-full mono text-[11px] transition-colors ${
                          isActive
                            ? "text-black font-medium"
                            : "text-zinc-400 hover:text-white border border-white/10"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="blog-category-pill"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-white"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-1">
                <Link to="/blog" className="inline-block">
                  <MagneticButton
                    as="div"
                    className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-black font-semibold text-xs sm:text-sm tracking-tight hover:bg-zinc-200 transition-colors"
                  >
                    <span>All Writing</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={13} />
                    </span>
                  </MagneticButton>
                </Link>
              </div>
            </DirectionalReveal>
          </div>

          {/* Right Scrolling Essay Broadsheet Stream */}
          <div className="lg:col-span-7">
            <div className="space-y-5 sm:space-y-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredPosts.map((post, index) => {
                  const issueNum = String(
                    posts.findIndex((p) => p.slug === post.slug) + 1
                  ).padStart(2, "0");
                  const leadThesis = getLeadThesis(post);

                  return (
                    <motion.div
                      key={post.slug}
                      layout
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 18 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -12 }
                      }
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(index * 0.06, 0.2),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link to={`/blog/${post.slug}`} className="block group">
                        <SpotlightCard className="p-6 sm:p-7 bg-[#060607] hover:border-white/25 transition-colors duration-300">
                          {/* Top Meta & Issue Header */}
                          <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-white/[0.08]">
                            <div className="flex items-center gap-3.5">
                              <span className="serif-italic text-2xl sm:text-3xl leading-none text-zinc-600 group-hover:text-zinc-200 transition-colors select-none">
                                {issueNum}
                              </span>
                              <div className="flex flex-wrap items-center gap-2 mono text-[10px] uppercase tracking-[0.2em]">
                                <span className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-zinc-200">
                                  {post.category}
                                </span>
                                <span className="text-zinc-500">
                                  {post.date}
                                </span>
                              </div>
                            </div>

                            <span className="mono text-[11px] text-zinc-500 shrink-0 pt-1">
                              {post.readTime} read
                            </span>
                          </div>

                          {/* Title + Subtitle Excerpt */}
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors mb-2">
                            {post.title}
                          </h3>
                          <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                            {post.excerpt}
                          </p>

                          {/* Verified Opening Thesis Snippet */}
                          <div className="rounded-xl border border-white/[0.07] bg-black/70 px-4 py-3 mb-5">
                            <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed line-clamp-2">
                              {leadThesis}
                            </p>
                          </div>

                          {/* Bottom Interactive Read Bar */}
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
    </section>
  );
};

export default Blog;
