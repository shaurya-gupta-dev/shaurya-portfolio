import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import {
  DirectionalReveal,
  SectionIndex,
} from "@/components/lab/MotionPrimitives";
import { journeyMilestones } from "@/data/profile";

const Journey = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });

  return (
    <section id="journey" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIndex
                index="04"
                label="TRAJECTORY"
                title="Timeline."
                subtitle="From Python scripts in 2021 to semantic memory, LLM routing, and SIH 2026 GIS architecture."
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div ref={timelineRef} className="relative pl-8 sm:pl-10">
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-3 bottom-3 w-px bg-white/[0.1]"
              />

              {/* GPU-composited scaleY scroll spine */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: scrollYProgress }}
                className="absolute left-[11px] top-3 bottom-3 w-px bg-white origin-top will-change-transform"
              />

              <div className="space-y-10">
                {journeyMilestones.map((item, idx) => (
                  <DirectionalReveal
                    key={`${item.year}-${item.title}`}
                    direction={idx % 2 === 0 ? "left" : "right"}
                    delay={Math.min(idx * 0.05, 0.2)}
                    className="relative"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute -left-8 sm:-left-10 top-1.5 w-[23px] h-[23px] rounded-full flex items-center justify-center border bg-black ${
                        item.current ? "border-white" : "border-white/20"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.current ? "bg-white" : "bg-zinc-500"
                        }`}
                      />
                    </div>

                    <div className="pb-8 border-b border-white/[0.08]">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="mono text-xs uppercase tracking-wider text-zinc-400">
                          {item.year}
                        </span>
                        {item.current && (
                          <span className="mono text-[10px] uppercase tracking-widest text-white">
                            Active
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-medium tracking-tight text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </DirectionalReveal>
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
