import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DirectionalReveal,
  SectionIndex,
} from "@/components/lab/MotionPrimitives";
import { posts } from "@/data/posts";

const Blog = () => {
  return (
    <section id="blog" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <SectionIndex
          index="05"
          label="WRITING"
          title="Notes & essays."
          subtitle="Reflections on memory systems, computer science fundamentals, clean code, and building in public."
          rightSlot={
            <Link
              to="/blog"
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 hover:border-white/40 text-xs font-medium text-white transition-colors"
            >
              <span>All Writing</span>
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          }
        />

        <div className="mt-6 border-t border-white/[0.09]">
          {posts.map((post, index) => (
            <DirectionalReveal
              key={post.slug}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={Math.min(index * 0.05, 0.2)}
              className="border-b border-white/[0.09]"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-7 hover:px-3 transition-all duration-300"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2 mono text-[11px] text-zinc-500">
                    <span className="text-zinc-300 uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span>·</span>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime} read</span>
                  </div>

                  <h3 className="text-lg sm:text-2xl font-medium tracking-tight text-white group-hover:text-zinc-300 transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-1">
                    {post.excerpt}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-zinc-400 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0"
                />
              </Link>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
