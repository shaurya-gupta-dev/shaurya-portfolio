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
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <main className="flex-1 pt-24 md:pt-28 pb-24">
        <div className="container-custom">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 mono text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              Back home
            </Link>
            <span className="mono text-xs text-zinc-400">
              {filteredPosts.length} / {posts.length} essays
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10"
          >
            <SectionIndex
              index="WRITING // FIELD NOTES"
              title="Notes on systems, learning & craft"
              subtitle="Thoughts on code, engineering fundamentals, and building in public."
            />
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter posts by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full border border-white/10 bg-[#060607] mb-10"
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
                  className={`relative px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive ? "text-black" : "text-zinc-400 hover:text-white"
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
                    className={`relative z-10 mono text-[11px] px-1.5 py-0.5 rounded-full ${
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

          <motion.div layout className="max-w-4xl border-t border-white/[0.09]">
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
                          <span className="mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white border border-white/15">
                            {post.category}
                          </span>
                          <span className="mono text-xs text-zinc-400">
                            {post.date}
                          </span>
                          <span className="mono text-xs text-zinc-600">·</span>
                          <span className="inline-flex items-center gap-1 mono text-xs text-zinc-400">
                            <Clock size={12} />
                            {post.readTime} read
                          </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-white group-hover:text-zinc-300 transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mono text-xs text-zinc-400 group-hover:text-white transition-colors shrink-0">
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
