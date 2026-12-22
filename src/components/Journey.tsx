import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionIndex, SpotlightCard } from "@/components/lab/MotionPrimitives";
import { journeyMilestones } from "@/data/profile";

const Journey = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 68%"],
  });

  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIndex
                index="04"
                label="TRAJECTORY"
                title="How the systems stack evolved."
                subtitle="From Python automation scripts in 2021 to semantic retrieval, multi-provider LLM orchestration, and SIH 2026 geospatial platforms."
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div ref={timelineRef} className="relative pl-8 sm:pl-10">
              {/* Hairline Base Track */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-3 bottom-3 w-px bg-white/[0.1]"
              />

              {/* Scroll-Linked Molten Amber Spine */}
              <motion.div
                aria-hidden="true"
                style={{ height: spineHeight }}
                className="absolute left-[11px] top-3 w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-primary via-amber-400 to-amber-500/40 shadow-[0_0_16px_rgba(245,158,11,0.6)] origin-top"
              />

              <div className="space-y-6">
                {journeyMilestones.map((item, idx) => (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    {/* Spine Node */}
                    <div
                      aria-hidden="true"
                      className={`absolute -left-8 sm:-left-10 top-6 w-[23px] h-[23px] rounded-full flex items-center justify-center border ${
                        item.current
                          ? "bg-background border-primary shadow-[0_0_14px_rgba(245,158,11,0.55)]"
                          : "bg-background border-white/20"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.current ? "bg-primary" : "bg-white/40"
                        }`}
                      />
                    </div>

                    <SpotlightCard className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className={`mono text-xs uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
                            item.current
                              ? "bg-primary/15 border-primary/35 text-primary"
                              : "bg-white/[0.03] border-white/[0.08] text-muted-foreground"
                          }`}
                        >
                          {item.year}
                        </span>
                        {item.current && (
                          <span className="mono text-[10px] uppercase tracking-widest text-amber-300">
                            Active Focus
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-foreground/75 leading-relaxed">
                        {item.description}
                      </p>
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="mono text-[11px] px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.08] text-foreground/75"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
