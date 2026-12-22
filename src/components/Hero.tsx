import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Command,
  Pause,
  Play,
  Terminal,
} from "lucide-react";
import { ShaderCanvas } from "@/components/lab/ShaderCanvas";
import { MagneticButton, MaskReveal } from "@/components/lab/MotionPrimitives";
import { practicalEvidence, profile } from "@/data/profile";

interface HeroProps {
  onOpenContact: (topic?: string) => void;
  onOpenCommand: () => void;
  shaderPaused: boolean;
  onToggleShader: () => void;
}

const Hero = ({
  onOpenContact,
  onOpenCommand,
  shaderPaused,
  onToggleShader,
}: HeroProps) => {
  const [telemetry, setTelemetry] = useState<{
    fps: number;
    mode: "webgl" | "canvas2d";
    pointer: [number, number];
  }>({
    fps: 60,
    mode: "webgl",
    pointer: [0.5, 0.5],
  });

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden pt-28 pb-8 md:pt-32 md:pb-10"
    >
      {/* Spatial Shader Field */}
      <ShaderCanvas
        interactive={!shaderPaused}
        intensity={1}
        paused={shaderPaused}
        className="absolute inset-0 w-full h-full pointer-events-none"
        onTelemetry={setTelemetry}
      />

      {/* Radial Vignette + Bottom Horizon Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 32% 45%, rgba(7,7,9,0.22) 0%, rgba(7,7,9,0.68) 62%, rgba(7,7,9,0.94) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/70 to-transparent pointer-events-none"
      />

      {/* Main Content */}
      <div className="container-custom relative z-10 my-auto py-8 md:py-12">
        <div className="max-w-5xl">
          {/* Editorial Identity Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-8 mono text-xs tracking-[0.18em] uppercase text-muted-foreground"
          >
            <span className="w-8 h-px bg-primary/80" />
            <span className="text-foreground/90 font-medium">{profile.name}</span>
            <span className="text-white/20">·</span>
            <span>AI &amp; LLM Engineer</span>
            <span className="text-white/20">·</span>
            <span className="inline-flex items-center gap-1.5 text-amber-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {profile.availability}
            </span>
          </motion.div>

          {/* Kinetic Masked Display Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-[-0.035em] leading-[0.96] text-foreground mb-7">
            <MaskReveal delay={0.06}>
              <span className="block">Engineering intelligence</span>
            </MaskReveal>
            <MaskReveal delay={0.14}>
              <span className="block mt-1 md:mt-2">
                that actually{" "}
                <span className="serif-italic font-normal text-primary tracking-[-0.01em] pr-1">
                  ships.
                </span>
              </span>
            </MaskReveal>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg md:text-xl text-foreground/75 max-w-2xl leading-relaxed mb-10"
          >
            {profile.subheadline}
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm tracking-tight shadow-[0_0_32px_-6px_rgba(245,158,11,0.55)] hover:bg-amber-400 transition-colors"
            >
              <span>Explore Flagship Work</span>
              <ArrowDownRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton
              onClick={() => onOpenContact("AI & LLM Engineering")}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg glass-surface text-foreground hover:border-primary/45 hover:text-primary font-medium text-sm transition-colors"
            >
              <span>Let&apos;s build</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 text-muted-foreground hover:text-foreground mono text-xs transition-colors"
              aria-label="Open Command Palette"
            >
              <Command size={13} className="text-primary" />
              <span>⌘K Palette</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Lab Telemetry Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="container-custom relative z-10 mt-6"
      >
        <div className="glass-surface rounded-xl px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Left: Practical Evidence Stack */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 mono text-[11px] uppercase tracking-wider text-muted-foreground mr-1">
              <Terminal size={12} className="text-primary" />
              <span>Verified Stack</span>
            </span>
            {practicalEvidence.map((item) => (
              <span
                key={item}
                className="mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-foreground/85 hover:border-primary/35 hover:text-primary transition-colors"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Right: Live Shader Telemetry & Toggle */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/[0.06]">
            <div className="flex items-center gap-3 mono text-[11px] text-muted-foreground">
              <span className="uppercase tracking-wider">
                MODE:{" "}
                <span className="text-foreground/90">
                  {telemetry.mode === "webgl" ? "WebGL2" : "2D"}
                </span>
              </span>
              <span className="text-white/15">|</span>
              <span>
                WARP:{" "}
                <span className="text-primary tabular-nums">
                  {telemetry.pointer[0].toFixed(2)},{telemetry.pointer[1].toFixed(2)}
                </span>
              </span>
              <span className="text-white/15 hidden sm:inline">|</span>
              <span className="hidden sm:inline tabular-nums">
                {shaderPaused ? "0" : telemetry.fps} FPS
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleShader}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] hover:border-primary/40 hover:text-primary text-foreground/85 mono text-[11px] transition-colors"
              aria-label={shaderPaused ? "Play shader field" : "Pause shader field"}
            >
              {shaderPaused ? (
                <>
                  <Play size={11} className="text-primary" />
                  <span>Play Field</span>
                </>
              ) : (
                <>
                  <Pause size={11} className="text-primary" />
                  <span>Pause Field</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
