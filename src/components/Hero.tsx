import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import heroStudioImg from "@/assets/hero-studio.webp";
import {
  MagneticButton,
  MaskReveal,
  VelocityMarquee,
} from "@/components/lab/MotionPrimitives";
import { practicalEvidence, profile } from "@/data/profile";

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
          <div className="w-full lg:w-[46%] xl:w-[44%]">
            <h1 className="text-5xl sm:text-7xl lg:text-[4.75rem] xl:text-[5.75rem] font-semibold tracking-[-0.04em] leading-[0.95] text-white mb-5 sm:mb-6">
              <MaskReveal delay={0.05}>
                <span className="block">Shaurya</span>
              </MaskReveal>
              <MaskReveal delay={0.12}>
                <span className="block mt-1">
                  <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em] pr-1">
                    Gupta
                  </span>
                </span>
              </MaskReveal>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-md xl:max-w-lg leading-relaxed mb-7 sm:mb-8"
            >
              {profile.subheadline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-white text-black font-semibold text-sm tracking-tight hover:bg-zinc-200 transition-colors"
              >
                <span>Selected Work</span>
                <ArrowDownRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </MagneticButton>

              <MagneticButton
                onClick={() => onOpenContact("AI & LLM Engineering")}
                className="group inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-white/15 text-white hover:border-white/40 hover:bg-white/[0.04] font-medium text-sm transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 mono text-xs transition-colors"
                aria-label="Open Command Palette"
              >
                <Command size={13} />
                <span>⌘K</span>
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
