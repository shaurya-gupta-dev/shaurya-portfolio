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

  // Combined vertical + horizontal scroll-linked parallax on the framed studio photo
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const photoX = useTransform(scrollYProgress, [0, 1], [0, 20]);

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
      className="relative bg-black min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 pb-20 sm:pb-24 overflow-hidden"
    >
      <div className="container-custom my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5 sm:mb-6 mono text-[11px] tracking-[0.2em] uppercase text-zinc-400"
            >
              <span className="text-white font-medium">{profile.name}</span>
              <span className="text-white/20">/</span>
              <span>AI &amp; LLM Engineer</span>
              <span className="text-white/20">/</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-200">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {profile.availability}
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[5.25rem] font-semibold tracking-[-0.04em] leading-[0.95] text-white mb-5 sm:mb-6">
              <MaskReveal delay={0.05}>
                <span className="block">Intelligent</span>
              </MaskReveal>
              <MaskReveal delay={0.12}>
                <span className="block mt-1">
                  systems that{" "}
                  <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em] pr-1">
                    ship.
                  </span>
                </span>
              </MaskReveal>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-xl leading-relaxed mb-7 sm:mb-8"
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

          {/* Right Framed Studio Visual constrained to fit within 100svh */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={prefersReducedMotion ? undefined : { y: photoY, x: photoX }}
            className="lg:col-span-5 will-change-transform"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-md xl:max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#050506]">
              <div className="aspect-[4/3] lg:aspect-[5/5] max-h-[42svh] lg:max-h-[54svh] w-full overflow-hidden">
                <img
                  src={heroStudioImg}
                  alt="Minimalist monochrome workstation hardware"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.08] bg-black/90 mono text-[11px] text-zinc-400">
                <span>{profile.location} · IST</span>
                <span className="text-zinc-200">Python · LLMs · Next.js</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Velocity Stack Marquee */}
      <VelocityMarquee items={practicalEvidence} durationSec={30} />
    </section>
  );
};

export default Hero;
