import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  DirectionalReveal,
  SpotlightCard,
} from "@/components/lab/MotionPrimitives";
import { journeyMilestones } from "@/data/profile";

const Journey = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const beaconTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="journey"
      className="section-padding relative bg-black scroll-mt-20"
    >
      <div className="container-custom">
        {/* Clean Editorial Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-white/[0.09] pb-6 mb-10 sm:mb-14">
          <DirectionalReveal direction="left" className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.05] text-white">
              Timeline
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              From curiosity in 2023 to autonomous AI systems, unified routing gateways, and browser security architecture.
            </p>
          </DirectionalReveal>

          <DirectionalReveal
            direction="right"
            className="flex items-center gap-3 shrink-0"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#060607] px-3.5 py-1.5 mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>2023 — Present</span>
            </span>
          </DirectionalReveal>
        </div>

        {/* Sculptural Scroll-Driven Vertical Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Spine Track (left on mobile, offset after Year column on md+) */}
          <div
            aria-hidden="true"
            className="absolute left-3 md:left-[152px] lg:left-[184px] top-3 bottom-3 w-px bg-white/[0.1]"
          />

          {/* GPU-composited White Progress Laser */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY: scrollYProgress }}
            className="absolute left-3 md:left-[152px] lg:left-[184px] top-3 bottom-3 w-px bg-gradient-to-b from-white via-white to-white/60 origin-top will-change-transform"
          />

          {/* Traveling Beacon Tip */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ top: beaconTop }}
              className="pointer-events-none absolute left-3 md:left-[152px] lg:left-[184px] -translate-x-1/2 -translate-y-1/2 z-10 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)]"
            />
          )}

          <div className="space-y-6 sm:space-y-8">
            {journeyMilestones.map((item, idx) => {
              const stepNumber = String(idx + 1).padStart(2, "0");
              const totalCount = String(journeyMilestones.length).padStart(2, "0");

              return (
                <DirectionalReveal
                  key={`${item.year}-${item.title}`}
                  direction="up"
                  delay={Math.min(idx * 0.05, 0.2)}
                  className="group/milestone relative grid grid-cols-1 md:grid-cols-[152px_1fr] lg:grid-cols-[184px_1fr] items-start"
                >
                  {/* Desktop Sculptural Year Numeral Column */}
                  <div className="hidden md:flex flex-col items-end pr-9 pt-5 text-right select-none">
                    <span
                      className={`text-2xl lg:text-[1.85rem] leading-none tracking-tight transition-colors duration-200 ${
                        item.current
                          ? "serif-italic text-white font-normal"
                          : "font-semibold text-zinc-500 group-hover/milestone:text-zinc-200"
                      }`}
                    >
                      {item.year}
                    </span>
                    <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 group-hover/milestone:text-zinc-400 transition-colors mt-1.5">
                      {item.phaseLabel ?? `Phase ${stepNumber}`}
                    </span>
                  </div>

                  {/* Spine Node + Horizontal Tap Connector */}
                  <div
                    aria-hidden="true"
                    className="absolute left-3 md:left-[152px] lg:left-[184px] top-6 -translate-x-1/2 z-10 flex items-center"
                  >
                    <div
                      className={`h-[22px] w-[22px] rounded-full border flex items-center justify-center bg-black transition-colors duration-200 ${
                        item.current
                          ? "border-white shadow-[0_0_16px_rgba(255,255,255,0.28)]"
                          : "border-white/25 group-hover/milestone:border-white/75"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                          item.current
                            ? "bg-white"
                            : "bg-zinc-500 group-hover/milestone:bg-white"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Milestone Spotlight Card Column */}
                  <div className="relative pl-9 md:pl-10">
                    {/* Horizontal tap-line bridge from node to card */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute left-2.5 top-[34px] h-px w-7 transition-colors duration-200 ${
                        item.current
                          ? "bg-white/45"
                          : "bg-white/15 group-hover/milestone:bg-white/45"
                      }`}
                    />

                    <SpotlightCard
                      className={`p-5 sm:p-6 bg-[#060607] transition-colors duration-200 ${
                        item.current ? "border-white/25" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="md:hidden mono text-xs font-medium text-white">
                            {item.year}
                          </span>
                          {item.current ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-2.5 py-0.5 mono text-[10px] font-semibold uppercase tracking-wider">
                              <span className="h-1.5 w-1.5 rounded-full bg-black" />
                              {item.phaseLabel ?? "Current chapter"}
                            </span>
                          ) : (
                            item.phaseLabel && (
                              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 mono text-[10px] uppercase tracking-wider text-zinc-300">
                                {item.phaseLabel}
                              </span>
                            )
                          )}
                          <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                            {stepNumber} // {totalCount}
                          </span>
                        </div>

                        {item.tags && item.tags.length > 0 && (
                          <div className="hidden sm:flex flex-wrap items-center gap-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="mono text-[10px] px-2.5 py-0.5 rounded-full border border-white/10 bg-black/60 text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-3xl">
                        {item.description}
                      </p>

                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-zinc-300">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 rounded-full bg-white/60 shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.quote && (
                        <p className="mt-3.5 pt-3 border-t border-white/[0.07] serif-italic text-sm sm:text-base text-zinc-300">
                          {item.quote}
                        </p>
                      )}

                      {item.tags && item.tags.length > 0 && (
                        <div className="flex sm:hidden flex-wrap gap-1.5 mt-3.5 pt-3 border-t border-white/[0.07]">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="mono text-[10px] px-2.5 py-0.5 rounded-full border border-white/10 bg-black/60 text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </SpotlightCard>
                  </div>
                </DirectionalReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
