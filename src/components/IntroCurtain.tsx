import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Monitor, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

export interface IntroCurtainProps {
  onComplete: () => void;
}

interface PlumeSpec {
  angle: number;
  orbitFactor: number;
  radiusScale: number;
  spin: number;
  speedPhase: number;
}

interface WispSpec {
  angle: number;
  arcSpan: number;
  bandOffset: number;
  thickness: number;
  alpha: number;
  spin: number;
}

const createPlumes = (): PlumeSpec[] =>
  Array.from({ length: 12 }, (_, i) => ({
    angle: (i / 12) * Math.PI * 2 + (i % 2 === 0 ? 0.12 : -0.14),
    orbitFactor: 0.12 + (i % 4) * 0.055,
    radiusScale: 0.72 + (i % 3) * 0.12,
    spin: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 3) * 0.14),
    speedPhase: i * 1.15,
  }));

const createWisps = (): WispSpec[] =>
  Array.from({ length: 20 }, (_, i) => ({
    angle: (i / 20) * Math.PI * 2,
    arcSpan: 0.35 + (i % 5) * 0.14,
    bandOffset: 0.88 + (i % 4) * 0.08,
    thickness: 18 + (i % 4) * 14,
    alpha: 0.035 + (i % 3) * 0.018,
    spin: (i % 2 === 0 ? 1 : -1) * (0.35 + (i % 3) * 0.18),
  }));

const CuteSmileFace = ({ reducedMotion }: { reducedMotion: boolean | null }) => (
  <motion.span
    className="inline-flex items-center justify-center text-white"
    initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: 5 }}
    animate={
      reducedMotion
        ? { opacity: 1, scale: 1, y: 0 }
        : {
            opacity: 1,
            scale: [0.78, 1.14, 1],
            y: 0,
            rotate: [0, -6, 5, 0],
          }
    }
    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.75, y: -4 }}
    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
  >
    <motion.svg
      width="26"
      height="22"
      viewBox="0 0 26 22"
      fill="none"
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { y: [0, -1.5, 0], rotate: [-2, 2, -2] }
      }
      transition={{
        duration: 1.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="shrink-0"
    >
      {/* Cute happy arch eyes (^ ^) */}
      <path
        d="M5.5 9.2Q8.2 6.2 10.9 9.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15.1 9.2Q17.8 6.2 20.5 9.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Rosy monochrome cheek blush dots */}
      <circle cx="5.4" cy="12.6" r="1.45" fill="currentColor" fillOpacity="0.32" />
      <circle cx="20.6" cy="12.6" r="1.45" fill="currentColor" fillOpacity="0.32" />
      {/* Warm happy smile */}
      <path
        d="M8.6 13.6Q13 18.2 17.4 13.6"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      {/* Tiny joyful twinkle dot */}
      <circle cx="23.5" cy="4.2" r="1" fill="currentColor" fillOpacity="0.75" />
    </motion.svg>
  </motion.span>
);

export const IntroCurtain = ({ onComplete }: IntroCurtainProps) => {
  const prefersReducedMotion = useReducedMotion();
  const popControls = useAnimationControls();
  const arrowControls = useAnimationControls();
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 767px)").matches;
  });

  const [phase, setPhase] = useState<"idle" | "washing" | "done">("idle");
  const [popTick, setPopTick] = useState(0);
  const [isGetInHovered, setIsGetInHovered] = useState(false);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const originRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const completedRef = useRef(false);

  // Stay responsive to viewport changes before dismissal
  useEffect(() => {
    if (typeof window === "undefined" || phase !== "idle") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [phase]);

  // Lock background scroll while curtain is closed
  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  const finishCurtain = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = "";
    setPhase("done");
    onComplete();
  }, [onComplete]);

  // Trigger "Get in" pop-up impulse every 3 seconds on desktop trailer (matches Back to top)
  useEffect(() => {
    if (isMobile || phase !== "idle" || prefersReducedMotion) return;

    const triggerPop = () => {
      setPopTick((prev) => prev + 1);
      void popControls.start({
        y: [0, -12, 0, -5, 0],
        scale: [1, 1.13, 0.98, 1.05, 1],
        borderColor: [
          "rgba(255,255,255,0.24)",
          "rgba(255,255,255,0.98)",
          "rgba(255,255,255,0.5)",
          "rgba(255,255,255,0.85)",
          "rgba(255,255,255,0.24)",
        ],
        boxShadow: [
          "0 0 0 rgba(255,255,255,0)",
          "0 10px 30px rgba(255,255,255,0.32)",
          "0 2px 10px rgba(255,255,255,0.12)",
          "0 6px 20px rgba(255,255,255,0.2)",
          "0 0 0 rgba(255,255,255,0)",
        ],
        transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
      });
      void arrowControls.start({
        x: [0, 4, 0, 2, 0],
        transition: { duration: 0.58, ease: "easeOut" },
      });
    };

    const initialTimer = window.setTimeout(triggerPop, 450);
    const interval = window.setInterval(triggerPop, 3000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [isMobile, phase, prefersReducedMotion, popControls, arrowControls]);

  // Pre-paint solid ink canvas on desktop so transition from CSS backdrop -> canvas wipe has 0 flicker
  useEffect(() => {
    if (isMobile || phase !== "idle") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#030305";
    ctx.fillRect(0, 0, w, h);
  }, [isMobile, phase]);

  // Desktop organic ink-in-water dissolve & edge wash animation loop
  useEffect(() => {
    if (phase !== "washing") return;

    // Mobile or reduced motion: silky lightweight GPU fade
    if (isMobile || prefersReducedMotion) {
      const timer = window.setTimeout(finishCurtain, isMobile ? 480 : 340);
      return () => window.clearTimeout(timer);
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      finishCurtain();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      finishCurtain();
      return;
    }

    const { x: cx, y: cy } = originRef.current;
    const maxR =
      Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.24;

    const plumes = createPlumes();
    const wisps = createWisps();

    const duration = 1480;
    let startTime = 0;
    let rafId = 0;
    let unlockedScroll = false;

    const drawFrame = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);

      // Unlock scroll cleanly once the center portal opens up
      if (!unlockedScroll && t > 0.65) {
        unlockedScroll = true;
        document.body.style.overflow = "";
      }

      // Silky fluid water spread curve: buoyant bloom + smooth edge washout
      const spreadEase = 1 - Math.pow(1 - t, 2.55);
      const baseRadius = Math.max(12, spreadEase * maxR);

      // Gently wash remaining perimeter ink opacity to 0 in the final 28%
      const perimeterAlpha =
        t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1. Deep dark ink backdrop
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(3, 3, 5, ${perimeterAlpha})`;
      ctx.fillRect(0, 0, w, h);

      // 2. Carve organic watery clearing wave (ink diluted and pushed outward)
      ctx.globalCompositeOperation = "destination-out";

      // Primary soft feathered central wash
      const coreR = baseRadius * 0.96;
      const coreGrad = ctx.createRadialGradient(
        cx,
        cy,
        coreR * 0.36,
        cx,
        cy,
        coreR
      );
      coreGrad.addColorStop(0, "rgba(0,0,0,1)");
      coreGrad.addColorStop(0.58, "rgba(0,0,0,0.94)");
      coreGrad.addColorStop(0.84, "rgba(0,0,0,0.45)");
      coreGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Secondary asymmetric watercolor wash lobes for non-circular fluid coastline
      for (let i = 0; i < plumes.length; i++) {
        const p = plumes[i];
        const theta = p.angle + p.spin * t;
        const dist =
          baseRadius *
          (p.orbitFactor + 0.045 * Math.sin(t * Math.PI * 2 + p.speedPhase));
        const px = cx + Math.cos(theta) * dist;
        const py = cy + Math.sin(theta) * dist;
        const pr = Math.max(16, baseRadius * p.radiusScale * (0.55 + 0.35 * spreadEase));

        const g = ctx.createRadialGradient(px, py, pr * 0.18, px, py, pr);
        g.addColorStop(0, "rgba(0,0,0,0.95)");
        g.addColorStop(0.55, "rgba(0,0,0,0.72)");
        g.addColorStop(0.82, "rgba(0,0,0,0.24)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Translucent ink-in-water sheen & currents sweeping toward viewport edges
      ctx.globalCompositeOperation = "source-over";
      const rimStrength =
        t < 0.12
          ? t / 0.12
          : t > 0.72
            ? Math.max(0, 1 - (t - 0.72) / 0.28)
            : 1;

      if (rimStrength > 0.01) {
        // Subtle water surface ring
        const waterRingR = baseRadius * 0.94;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.09 * rimStrength})`;
        ctx.lineWidth = 2.5 + 8 * (1 - t);
        ctx.beginPath();
        ctx.arc(cx, cy, waterRingR, 0, Math.PI * 2);
        ctx.stroke();

        // Diluted silver-charcoal ink plumes swirling along the expanding shoreline
        for (let i = 0; i < wisps.length; i++) {
          const wisp = wisps[i];
          const aStart = wisp.angle + wisp.spin * t;
          const aEnd = aStart + wisp.arcSpan;
          const r = baseRadius * wisp.bandOffset;

          ctx.strokeStyle =
            i % 2 === 0
              ? `rgba(215, 220, 230, ${wisp.alpha * rimStrength})`
              : `rgba(18, 19, 24, ${0.42 * rimStrength})`;
          ctx.lineWidth = wisp.thickness * (0.65 + 0.55 * (1 - t));
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.arc(cx, cy, r, aStart, aEnd);
          ctx.stroke();
        }
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        finishCurtain();
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [phase, isMobile, prefersReducedMotion, finishCurtain]);

  const handleDesktopMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || phase !== "idle" || !curtainRef.current) return;
    const rect = curtainRef.current.getBoundingClientRect();
    curtainRef.current.style.setProperty("--cx", `${e.clientX - rect.left}px`);
    curtainRef.current.style.setProperty("--cy", `${e.clientY - rect.top}px`);
  };

  const handleGetIn = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (phase !== "idle") return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (e.clientX > 0 || e.clientY > 0) {
      originRef.current = { x: e.clientX, y: e.clientY };
    } else if (rect) {
      originRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    } else {
      originRef.current = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      };
    }
    setPhase("washing");
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          ref={curtainRef}
          data-curtain-variant={isMobile ? "mobile" : "desktop"}
          onMouseMove={handleDesktopMouseMove}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          animate={
            isMobile && phase === "washing"
              ? { opacity: 0, scale: 1.04 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: isMobile ? 0.46 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[120] overflow-hidden select-none ${
            phase === "washing" ? "pointer-events-none" : ""
          } ${isMobile || phase === "idle" ? "bg-[#030305]" : "bg-transparent"}`}
          aria-modal="true"
          role="dialog"
          aria-label={isMobile ? "Mobile notice" : "Portfolio entrance curtain"}
        >
          {/* Desktop Ink-Wash Canvas Layer */}
          {!isMobile && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full z-10"
            />
          )}

          {/* Subtle Cursor-Reactive Water Halo (Desktop Idle Only) */}
          {!isMobile && phase === "idle" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 opacity-80 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(520px circle at var(--cx, 50%) var(--cy, 50%), rgba(255,255,255,0.065), transparent 65%)",
              }}
            />
          )}

          {/* Subtle Ambient Architectural Grain / Crosshairs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-[0.18]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Foreground Content Layer (dissolves cleanly as the water wave begins) */}
          <motion.div
            animate={
              phase === "washing"
                ? prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 1.045,
                      y: -10,
                      filter: "blur(10px)",
                    }
                : { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
            }
            transition={{
              duration: isMobile ? 0.36 : 0.42,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-30 flex h-full w-full flex-col justify-between px-6 py-7 sm:px-10 sm:py-9 lg:px-14"
          >
            {/* Top Telemetry Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5 mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!prefersReducedMotion && (
                    <motion.span
                      animate={{ scale: [1, 2.2], opacity: [0.65, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                <span>
                  {isMobile
                    ? "MOBILE NOTICE // CURTAIN"
                    : "TRAILER // INK CURTAIN"}
                </span>
              </div>

              <span className="mono text-xs text-zinc-400">
                {profile.brandMark} · {profile.handle}
              </span>
            </div>

            {/* Centerpiece: Desktop vs Mobile Trailer */}
            {isMobile ? (
              <div className="mx-auto flex w-full max-w-md flex-col items-center text-center space-y-6 py-6">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#0a0a0d] text-white"
                >
                  <Monitor className="h-5 w-5" />
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-3"
                >
                  <p className="mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    Viewport Advisory
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-[1.18] text-white">
                    Sorry to say, but my website sucks on mobile devices.
                  </h1>
                  <p className="serif-italic text-xl text-zinc-300 leading-snug">
                    So please access it by desktop.
                  </p>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full max-w-xs border-t border-white/[0.08] pt-5 flex flex-col items-center gap-3.5"
                >
                  <p className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Still want to check it out anyway?
                  </p>
                  <button
                    ref={buttonRef}
                    type="button"
                    onClick={handleGetIn}
                    className="group relative inline-flex items-center gap-3 rounded-full bg-white text-black hover:bg-zinc-200 active:scale-[0.97] pl-6 pr-2.5 py-2.5 text-sm font-semibold tracking-tight transition-all shadow-[0_0_32px_rgba(255,255,255,0.18)]"
                  >
                    <span>Get in</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </motion.div>
              </div>
            ) : (
              <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center space-y-8">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#08080b] px-4 py-1.5 mono text-[11px] uppercase tracking-[0.22em] text-zinc-300"
                >
                  <Sparkles className="h-3 w-3 text-white" />
                  <span>{profile.roleTitle}</span>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-3"
                >
                  <h1 className="text-[clamp(3.25rem,8.5vw,6.75rem)] font-semibold tracking-[-0.045em] leading-[0.94] text-white">
                    {profile.name.split(" ")[0]}{" "}
                    <span className="serif-italic font-normal text-zinc-200 tracking-[-0.02em]">
                      {profile.name.split(" ")[1]}
                    </span>
                  </h1>
                  <p className="mx-auto max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Practical LLM engineering, semantic vector search engines,
                    and minimal interactive systems crafted in{" "}
                    <span className="text-zinc-200">
                      Python, React &amp; Next.js
                    </span>
                    .
                  </p>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pt-2 inline-flex items-center justify-center"
                >
                  <div className="relative inline-flex items-center">
                    {/* Expanding halo ring on each 3-second pop */}
                    {popTick > 0 && !prefersReducedMotion && (
                      <motion.span
                        key={`getin-ring-${popTick}`}
                        aria-hidden="true"
                        initial={{ scale: 0.95, opacity: 0.7 }}
                        animate={{ scale: 1.55, opacity: 0 }}
                        transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-white/75"
                      />
                    )}

                    <motion.div
                      whileHover={
                        prefersReducedMotion ? undefined : { scale: 1.05 }
                      }
                      className="inline-flex"
                    >
                      <motion.button
                        ref={buttonRef}
                        type="button"
                        aria-label="Get in"
                        onClick={handleGetIn}
                        onMouseEnter={() => setIsGetInHovered(true)}
                        onMouseLeave={() => setIsGetInHovered(false)}
                        animate={popControls}
                        whileTap={{ scale: 0.96 }}
                        className="group relative grid place-items-center rounded-full border border-white/25 bg-[#0b0b0e] hover:border-white/60 hover:bg-[#111115] hover:shadow-[0_0_24px_rgba(255,255,255,0.16)] pl-7 pr-3 py-2.5 text-sm sm:text-base font-semibold tracking-tight text-zinc-100 transition-colors"
                      >
                        {/* Invisible spacer keeps exact pill width on hover swap */}
                        <span
                          aria-hidden="true"
                          className="col-start-1 row-start-1 inline-flex items-center gap-3.5 opacity-0 pointer-events-none select-none"
                        >
                          <span>Get in</span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </span>

                        <AnimatePresence mode="wait" initial={false}>
                          {isGetInHovered ? (
                            <span
                              key="smile"
                              className="col-start-1 row-start-1 inline-flex items-center justify-center pr-4"
                            >
                              <CuteSmileFace
                                reducedMotion={prefersReducedMotion}
                              />
                            </span>
                          ) : (
                            <motion.span
                              key="label"
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, y: 4 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              exit={
                                prefersReducedMotion
                                  ? undefined
                                  : { opacity: 0, y: -4 }
                              }
                              transition={{ duration: 0.16 }}
                              className="col-start-1 row-start-1 inline-flex items-center gap-3.5"
                            >
                              <span>Get in</span>
                              <motion.span
                                animate={arrowControls}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black"
                              >
                                <ArrowRight className="h-3.5 w-3.5" />
                              </motion.span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/[0.09] bg-[#07070a]/90 px-4 py-1.5 text-xs text-zinc-400"
                >
                  <span>Please view this in fullscreen mode by pressing</span>
                  <kbd className="mono rounded border border-white/25 bg-black px-2 py-0.5 text-[11px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                    F11
                  </kbd>
                </motion.div>
              </div>
            )}

            {/* Bottom Curtain Coordinates */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              <span>17 Systems · 04 Essays · {profile.availability}</span>
              <span>
                {isMobile
                  ? "Recommended >= 1024px Desktop"
                  : "Click Get in to dissolve curtain"}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroCurtain;
