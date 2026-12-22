import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { posts } from "@/data/posts";
import { SectionIndex } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface AllPostsProps {
  onOpenContact?: (presetTopic?: string) => void;
}

const DEFAULT_CATEGORIES = ["All", "Programming", "Personal", "Thoughts"];

const AllPosts = ({ onOpenContact }: AllPostsProps) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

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

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <main className="flex-1 pt-28 md:pt-32 pb-24">
        <div className="container-custom">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={14} />
              Back home
            </Link>
            <span className="mono text-xs text-muted-foreground">
              {filteredPosts.length} / {posts.length} essays
            </span>
          </div>

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <SectionIndex
              index="WRITING // FIELD NOTES"
              title="Notes on systems, learning & craft"
              subtitle="Thoughts on code, engineering fundamentals, and building in public."
            />
          </motion.div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter posts by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl lab-surface mb-10"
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
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="blog-cat"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-primary shadow-[0_0_24px_rgba(245,158,11,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span
                    className={`relative z-10 mono text-[11px] px-1.5 py-0.5 rounded ${
                      isActive
                        ? "bg-black/20 text-primary-foreground"
                        : "bg-white/[0.06] text-muted-foreground"
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Editorial Posts List */}
          <motion.div layout className="max-w-4xl border-t border-white/[0.08]">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group relative block py-7 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl border-b border-white/[0.08] hover:bg-white/[0.025] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-2.5">
                          <span className="mono text-[11px] px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                            {post.category}
                          </span>
                          <span className="mono text-xs text-muted-foreground">
                            {post.date}
                          </span>
                          <span className="mono text-xs text-muted-foreground/50">·</span>
                          <span className="inline-flex items-center gap-1 mono text-xs text-muted-foreground">
                            <Clock size={12} className="text-primary/80" />
                            {post.readTime} read
                          </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mono text-xs text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                        <span className="hidden sm:inline">Read</span>
                        <ArrowUpRight
                          size={18}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default AllPosts;
