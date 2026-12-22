import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionIndex } from "@/components/lab/MotionPrimitives";
import { posts } from "@/data/posts";

const Blog = () => {
  return (
    <section id="blog" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionIndex
            index="05"
            label="WRITING & NOTES"
            title="Engineering notes & building in public."
            subtitle="Reflections on memory systems, computer science fundamentals, clean architecture, and shipping openly."
          />

          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 bg-white/[0.02] hover:border-primary/45 hover:text-primary text-sm font-medium transition-colors self-start md:self-auto shrink-0"
          >
            <BookOpen size={15} className="text-primary" />
            <span>All Writing</span>
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Editorial Writing Strip */}
        <div className="lab-surface rounded-2xl overflow-hidden divide-y divide-white/[0.07]">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:px-8 hover:bg-white/[0.03] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-primary/10 border border-primary/25 text-amber-200">
                      {post.category}
                    </span>
                    <span className="mono text-xs text-muted-foreground">
                      {post.date}
                    </span>
                    <span className="text-white/15">·</span>
                    <span className="mono text-xs text-muted-foreground">
                      {post.readTime} read
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-foreground/70 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-2 mono text-xs text-muted-foreground group-hover:text-primary shrink-0">
                  <span className="hidden sm:inline">Read note</span>
                  <span className="w-9 h-9 rounded-lg border border-white/[0.08] group-hover:border-primary/40 bg-white/[0.02] flex items-center justify-center transition-colors">
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
