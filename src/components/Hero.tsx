import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import heroStudioImg from "@/assets/hero-studio.webp";
import {
  MagneticButton,
  MaskReveal,
  VelocityMarquee,
} from "@/components/lab/MotionPrimitives";
import { practicalEvidence } from "@/data/profile";

interface HeroProps {
  onOpenContact: (topic?: string) => void;
  onOpenCommand: () => void;
}

const Hero = ({ onOpenContact, onOpenCommand }: HeroProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Vertical scroll-linked parallax on the right-edge studio visual
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-black min-h-[100dvh] flex flex-col justify-between pt-16 sm:pt-20 pb-0 overflow-hidden"
    >
      <div className="relative flex-1 flex flex-col lg:flex-row lg:items-center justify-center py-3 sm:py-6 gap-5 lg:gap-0">
        {/* Left Editorial Column aligned to container-custom */}
        <div className="container-custom relative z-10 w-full">
          <div className="w-full lg:w-[49%] xl:w-[48%]">
            <h1 className="text-[3.5rem] sm:text-[5.25rem] lg:text-[5.75rem] xl:text-[7rem] 2xl:text-[7.5rem] font-semibold tracking-[-0.045em] leading-[0.9] text-white mb-5 sm:mb-7 select-none">
              <MaskReveal delay={0.05}>
                <span className="block">Shaurya</span>
              </MaskReveal>
              <MaskReveal delay={0.14}>
                <span className="flex items-center gap-3.5 sm:gap-5 mt-1 sm:mt-1.5 pl-4 sm:pl-10">
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="h-px w-8 sm:w-14 origin-left bg-gradient-to-r from-white/70 to-white/20 shrink-0"
                  />
                  <span className="serif-italic font-normal text-zinc-200 tracking-[-0.015em] pr-2">
                    Gupta
                  </span>
                </span>
              </MaskReveal>
            </h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl mb-7 sm:mb-8 pt-4 sm:pt-5 border-t border-white/[0.1]"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 -top-px h-px w-20 origin-left bg-white/85"
              />
              <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5">
                <span className="shrink-0 inline-flex items-center gap-2 pt-1.5 mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 select-none">
                  <span className="h-1 w-1 rounded-full bg-white/80" />
                  Brief
                </span>
                <p className="text-sm sm:text-base lg:text-[1.0625rem] text-zinc-400 leading-[1.7]">
                  I design and engineer practical{" "}
                  <span className="text-white font-medium border-b border-white/25 pb-[1px]">
                    LLM applications
                  </span>
                  ,{" "}
                  <span className="text-white font-medium border-b border-white/25 pb-[1px]">
                    semantic vector search engines
                  </span>
                  ,{" "}
                  <span className="text-white font-medium border-b border-white/25 pb-[1px]">
                    modern web products
                  </span>{" "}
                  in{" "}
                  <span className="text-zinc-100 font-medium">
                    Python, React, Next.js
                  </span>{" "}
                  <span className="serif-italic text-zinc-200 text-[1.15em] tracking-wide">
                    and much more.
                  </span>
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 sm:gap-3.5"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-3 pl-5 sm:pl-6 pr-2 py-2 rounded-full bg-white text-black font-semibold text-sm tracking-tight hover:bg-zinc-200 transition-colors"
              >
                <span>Selected Work</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowDownRight size={14} />
                </span>
              </MagneticButton>

              <MagneticButton
                onClick={() => onOpenContact("AI & LLM Engineering")}
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.02] text-zinc-200 hover:text-white hover:border-white/40 hover:bg-white/[0.05] font-medium text-sm transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/80 group-hover:bg-white transition-colors" />
                <span>Get in Touch</span>
                <ArrowUpRight
                  size={14}
                  className="text-zinc-400 group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenCommand}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/15 bg-white/[0.03] shadow-[inset_0_-2px_0_rgba(255,255,255,0.12)] text-zinc-300 hover:text-white hover:border-white/35 hover:bg-white/[0.06] active:translate-y-[1px] mono text-xs transition-all"
                aria-label="Open Command Palette"
                title="Quick Command Palette"
              >
                <Command size={12} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span>K</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Right Borderless Camouflaged Studio Visual flush to the right viewport edge */}
        <div className="self-end lg:self-auto lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 w-[88%] sm:w-[78%] lg:w-[50vw] xl:w-[49vw] max-w-[740px]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={prefersReducedMotion ? undefined : { y: photoY }}
            className="w-full flex flex-col will-change-transform"
          >
            <div className="relative w-full h-[20svh] sm:h-[30svh] lg:h-[53dvh] xl:h-[58dvh] max-h-[624px] bg-black overflow-hidden select-none pointer-events-none">
              <img
                src={heroStudioImg}
                alt="Minimalist monochrome workstation hardware"
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-[100%_62%] mix-blend-lighten brightness-110 contrast-105"
              />
              {/* Feather top, bottom, and left edges into #000000 while keeping right edge flush */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black via-black/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black to-transparent"
              />
            </div>
            <div className="flex items-center justify-end pt-3 pr-5 sm:pr-8 lg:pr-14 border-t border-white/[0.08] mono text-[11px] text-zinc-200">
              <span>Python · LLMs · Next.js</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Velocity Stack Marquee anchored at very bottom */}
      <VelocityMarquee
        items={practicalEvidence}
        durationSec={30}
        className="shrink-0 relative z-20 border-b-0 py-2.5 sm:py-3"
      />
    </section>
  );
};

export default Hero;
