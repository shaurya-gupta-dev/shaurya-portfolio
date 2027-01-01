import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Check, Maximize2, Monitor, X } from "lucide-react";
import { ParticleTitle } from "@/components/ParticleTitle";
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

const TRAILER_ACTS = [
  { code: "01", label: "Selected Work" },
  { code: "02", label: "Capabilities" },
  { code: "03", label: "Lab & R&D" },
  { code: "04", label: "Notes" },
] as const;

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
      <circle cx="5.4" cy="12.6" r="1.45" fill="currentColor" fillOpacity="0.32" />
      <circle cx="20.6" cy="12.6" r="1.45" fill="currentColor" fillOpacity="0.32" />
      <path
        d="M8.6 13.6Q13 18.2 17.4 13.6"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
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

  const [showFullscreenPrompt, setShowFullscreenPrompt] = useState<boolean>(
    () => {
      if (typeof window === "undefined" || typeof document === "undefined") {
        return false;
      }
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const alreadyFullscreen = Boolean(document.fullscreenElement);
      return !mobile && !alreadyFullscreen;
    }
  );

  const [phase, setPhase] = useState<"idle" | "washing" | "done">("idle");
  const [popTick, setPopTick] = useState(0);
  const [isGetInHovered, setIsGetInHovered] = useState(false);
  const [activeActIndex, setActiveActIndex] = useState(0);

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const originRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const completedRef = useRef(false);

  // Stay responsive to viewport changes before dismissal
  useEffect(() => {
    if (typeof window === "undefined" || phase !== "idle") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      if (e.matches) {
        setShowFullscreenPrompt(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [phase]);

  // Cycle subtle act highlight in the trailer reel
  useEffect(() => {
    if (isMobile || phase !== "idle" || prefersReducedMotion) return;
    const actTimer = window.setInterval(() => {
      setActiveActIndex((prev) => (prev + 1) % TRAILER_ACTS.length);
    }, 2200);
    return () => window.clearInterval(actTimer);
  }, [isMobile, phase, prefersReducedMotion]);

  // Allow Escape key to dismiss fullscreen prompt cleanly
  useEffect(() => {
    if (!showFullscreenPrompt) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowFullscreenPrompt(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showFullscreenPrompt]);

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
    if (
      isMobile ||
      phase !== "idle" ||
      showFullscreenPrompt ||
      prefersReducedMotion
    ) {
      return;
    }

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
  }, [
    isMobile,
    phase,
    showFullscreenPrompt,
    prefersReducedMotion,
    popControls,
    arrowControls,
  ]);

  // Pre-paint solid ink canvas on desktop so transition from CSS backdrop -> canvas wipe has 0 flicker
  useEffect(() => {
    if (isMobile || phase !== "idle") return;
    const paintInk = () => {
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
    };

    paintInk();
    window.addEventListener("resize", paintInk);
    return () => window.removeEventListener("resize", paintInk);
  }, [isMobile, phase]);

  // Desktop organic ink-in-water dissolve & edge wash animation loop
  useEffect(() => {
    if (phase !== "washing") return;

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

      if (!unlockedScroll && t > 0.65) {
        unlockedScroll = true;
        document.body.style.overflow = "";
      }

      const spreadEase = 1 - Math.pow(1 - t, 2.55);
      const baseRadius = Math.max(12, spreadEase * maxR);
      const perimeterAlpha =
        t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1. Deep dark ink backdrop
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(3, 3, 5, ${perimeterAlpha})`;
      ctx.fillRect(0, 0, w, h);

      // 2. Carve organic watery clearing wave
      ctx.globalCompositeOperation = "destination-out";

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

      for (let i = 0; i < plumes.length; i++) {
        const p = plumes[i];
        const theta = p.angle + p.spin * t;
        const dist =
          baseRadius *
          (p.orbitFactor + 0.045 * Math.sin(t * Math.PI * 2 + p.speedPhase));
        const px = cx + Math.cos(theta) * dist;
        const py = cy + Math.sin(theta) * dist;
        const pr = Math.max(
          16,
          baseRadius * p.radiusScale * (0.55 + 0.35 * spreadEase)
        );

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

      // 3. Translucent ink-in-water sheen & currents sweeping toward edges
      ctx.globalCompositeOperation = "source-over";
      const rimStrength =
        t < 0.12
          ? t / 0.12
          : t > 0.72
            ? Math.max(0, 1 - (t - 0.72) / 0.28)
            : 1;

      if (rimStrength > 0.01) {
        const waterRingR = baseRadius * 0.94;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.09 * rimStrength})`;
        ctx.lineWidth = 2.5 + 8 * (1 - t);
        ctx.beginPath();
        ctx.arc(cx, cy, waterRingR, 0, Math.PI * 2);
        ctx.stroke();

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

  const handleAcceptFullscreen = async () => {
    try {
      if (
        typeof document !== "undefined" &&
        !document.fullscreenElement &&
        document.documentElement.requestFullscreen
      ) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Gracefully continue if browser blocks fullscreen
    } finally {
      setShowFullscreenPrompt(false);
    }
  };

  const handleDeclineFullscreen = () => {
    setShowFullscreenPrompt(false);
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
          transition={{
            duration: isMobile ? 0.46 : 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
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

          {/* Reactive Atmospheric Ink/Silver Horizon Aura (Desktop Idle Only) */}
          {!isMobile && phase === "idle" && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background:
                    "radial-gradient(620px circle at var(--cx, 50%) var(--cy, 44%), rgba(255,255,255,0.075), transparent 62%)",
                }}
              />
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.22, 0.38, 0.22], scale: [1, 1.05, 1] }
                }
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 h-[420px] w-[min(1100px,92vw)] z-20"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(255,255,255,0.14), transparent 70%)",
                }}
              />
            </>
          )}

          {/* Architectural Grid, Viewfinder Brackets & Observatory Compass Rings */}
          {phase === "idle" && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 opacity-[0.14]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              {!isMobile && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  {/* Vertical structural gallery axis lines */}
                  <div className="hidden lg:block absolute inset-y-0 left-[8.5%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
                  <div className="hidden lg:block absolute inset-y-0 right-[8.5%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />

                  {/* Rotating subtle observatory ring around center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={
                        prefersReducedMotion ? undefined : { rotate: 360 }
                      }
                      transition={{
                        duration: 96,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="h-[min(66vw,680px)] w-[min(66vw,680px)] rounded-full border border-white/[0.045] border-dashed"
                    />
                    <motion.div
                      animate={
                        prefersReducedMotion ? undefined : { rotate: -360 }
                      }
                      transition={{
                        duration: 120,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute h-[min(48vw,490px)] w-[min(48vw,490px)] rounded-full border border-white/[0.05]"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {/* Creative Fullscreen Advisory Modal on Desktop Load */}
          <AnimatePresence>
            {showFullscreenPrompt && !isMobile && phase === "idle" && (
              <motion.div
                key="fullscreen-notice"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                role="dialog"
                aria-modal="true"
                aria-label="Fullscreen mode preference"
                className="fixed inset-0 z-[140] flex items-center justify-center bg-black/82 px-5"
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.94, y: 16 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.96, y: 8 }
                  }
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.16] bg-[#060608] p-7 sm:p-8 text-center shadow-[0_28px_90px_rgba(0,0,0,0.95)]"
                >
                  {/* Gallery corner ticks */}
                  <span aria-hidden="true" className="absolute top-3.5 left-4 mono text-[10px] text-white/25">+</span>
                  <span aria-hidden="true" className="absolute top-3.5 right-4 mono text-[10px] text-white/25">+</span>
                  <span aria-hidden="true" className="absolute bottom-3.5 left-4 mono text-[10px] text-white/25">+</span>
                  <span aria-hidden="true" className="absolute bottom-3.5 right-4 mono text-[10px] text-white/25">+</span>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-28 w-[85%] opacity-40"
                    style={{
                      background:
                        "radial-gradient(ellipse at top, rgba(255,255,255,0.2), transparent 72%)",
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center space-y-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-black text-white shadow-[0_0_24px_rgba(255,255,255,0.12)]">
                      <Maximize2 className="h-4 w-4" />
                    </div>

                    <div className="space-y-2">
                      <span className="mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                        Display Mode // Edge-to-Edge
                      </span>
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-snug text-white">
                        This website looks good on full screen.
                      </h2>
                      <p className="serif-italic text-xl sm:text-2xl text-zinc-300">
                        Wanna go with full screen?
                      </p>
                    </div>

                    <div className="flex w-full items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => void handleAcceptFullscreen()}
                        className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold tracking-tight text-black hover:bg-zinc-200 active:scale-[0.97] transition-all shadow-[0_0_28px_rgba(255,255,255,0.18)]"
                      >
                        <Check className="h-4 w-4" />
                        <span>Yes</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDeclineFullscreen}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-black/70 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:border-white/50 hover:text-white active:scale-[0.97] transition-all"
                      >
                        <X className="h-4 w-4 text-zinc-400" />
                        <span>No</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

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
            className="relative z-30 flex h-full w-full flex-col justify-between px-6 py-6 sm:px-10 sm:py-8 lg:px-14"
          >
            {/* Top Bar: strictly "TRAILER" left and "~/dev" right */}
            <div className="flex items-center justify-between gap-6 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5 mono text-[11px] uppercase tracking-[0.24em] text-zinc-300 shrink-0">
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
                <span>{isMobile ? "MOBILE NOTICE" : "TRAILER"}</span>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:block h-px flex-1 bg-gradient-to-r from-white/15 via-white/[0.04] to-white/15"
              />

              <span className="mono text-xs text-zinc-300 shrink-0">
                {profile.brandMark}
              </span>
            </div>

            {/* Centerpiece: Mobile Advisory vs Editorial Desktop Architectural Stage */}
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
              <div className="relative flex-1 flex flex-col justify-center gap-7 lg:gap-10 py-4">
                {/* Framed Wide Particle Aperture Band */}
                <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-8 py-4 border-y border-white/[0.09]">
                  {/* Corner Viewfinder Brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t border-l border-white/45"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t border-r border-white/45"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b border-l border-white/45"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b border-r border-white/45"
                  />

                  {/* Aperture Header Strip */}
                  <div className="relative z-20 pointer-events-none flex items-center justify-between gap-4 pb-2 mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    <span>00 // Entrance Curtain</span>
                    <span className="text-zinc-300">{profile.roleTitle}</span>
                  </div>

                  {/* Interactive Scattering Particle Name */}
                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative z-10 w-full flex flex-col items-center"
                  >
                    <ParticleTitle
                      firstName={profile.name.split(" ")[0]}
                      lastName={profile.name.split(" ")[1]}
                    />
                  </motion.div>

                  {/* Aperture Footer Strip */}
                  <div className="relative z-20 pointer-events-none flex items-center justify-between gap-4 pt-2 mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    <span>Hover name to scatter ink</span>
                    <span>Elastic Dispersion // 100% Live</span>
                  </div>
                </div>

                {/* Sculptural 3-Column Editorial Stage Deck */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mx-auto w-full max-w-5xl grid grid-cols-12 gap-6 items-center"
                >
                  {/* Left: Poetic Statement + 4-Act Trailer Reel */}
                  <div className="col-span-4 space-y-3 text-left">
                    <p className="serif-italic text-lg lg:text-xl text-zinc-200 leading-snug">
                      &ldquo;Intelligent systems, semantic memory engines, and
                      minimal web craft.&rdquo;
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mono text-[10px] uppercase tracking-[0.18em]">
                      {TRAILER_ACTS.map((act, idx) => {
                        const isActive = idx === activeActIndex;
                        return (
                          <span
                            key={act.code}
                            className={`transition-colors duration-300 ${
                              isActive ? "text-white" : "text-zinc-600"
                            }`}
                          >
                            {act.code} {act.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Center: Concentric-Framed Pop-Up Get in Portal */}
                  <div className="col-span-4 flex flex-col items-center justify-center relative z-30">
                    <div className="relative inline-flex items-center justify-center">
                      {/* Concentric hairline orbit behind Get in portal */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-4 rounded-full border border-white/[0.08]"
                      />

                      {popTick > 0 && !prefersReducedMotion && (
                        <motion.span
                          key={`getin-ring-${popTick}`}
                          aria-hidden="true"
                          initial={{ scale: 0.95, opacity: 0.7 }}
                          animate={{ scale: 1.55, opacity: 0 }}
                          transition={{
                            duration: 0.78,
                            ease: [0.16, 1, 0.3, 1],
                          }}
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

                    <span className="mt-5 mono text-[9px] uppercase tracking-[0.22em] text-zinc-600 pointer-events-none">
                      Click to dissolve curtain
                    </span>
                  </div>

                  {/* Right: Minimalist Atelier Index */}
                  <div className="col-span-4 border-l border-white/[0.08] pl-5 space-y-2 text-left">
                    <div className="flex items-center justify-between gap-2 mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-zinc-500">Core Stack</span>
                      <span className="text-zinc-200">
                        Python · FAISS · Next.js
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-zinc-500">Archive</span>
                      <span className="text-zinc-200">
                        17 Systems · 04 Essays
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-zinc-500">Status</span>
                      <span className="inline-flex items-center gap-1.5 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {profile.availability}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Bottom Curtain Coordinates */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              <span>{profile.name} · {profile.location}</span>
              <span>
                {isMobile
                  ? "Recommended >= 1024px Desktop"
                  : "Ink-Wash Reveal Ready"}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroCurtain;
