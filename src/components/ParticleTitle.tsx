import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  jitterAngle: number;
  tone: "primary" | "serif";
}

export interface ParticleTitleProps {
  firstName?: string;
  lastName?: string;
  className?: string;
}

export const ParticleTitle = ({
  firstName = "Shaurya",
  lastName = "Gupta",
  className = "",
}: ParticleTitleProps) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const pointerRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    active: boolean;
  }>({ x: -9999, y: -9999, vx: 0, vy: 0, active: false });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas || prefersReducedMotion) return;

    let cancelled = false;
    let rafId = 0;
    let particles: Particle[] = [];
    let cssWidth = 0;
    let cssHeight = 0;
    let dpr = 1;

    const buildParticles = () => {
      const rect = wrapper.getBoundingClientRect();
      cssWidth = Math.max(320, Math.floor(rect.width));
      cssHeight = Math.max(130, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);

      const offscreen = document.createElement("canvas");
      offscreen.width = cssWidth;
      offscreen.height = cssHeight;
      const octx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      // Scale font sizes using logical stage height (kept consistent with visual layout)
      const visualStageHeight = Math.max(135, cssHeight - 120);
      let sansSize = Math.min(
        110,
        Math.max(54, Math.min(cssWidth * 0.125, visualStageHeight * 0.62))
      );
      let serifSize = sansSize * 1.07;

      const sansFont = (sz: number) =>
        `600 ${sz}px "Space Grotesk", system-ui, sans-serif`;
      const serifFont = (sz: number) =>
        `italic 400 ${sz}px "Instrument Serif", Georgia, serif`;

      octx.font = sansFont(sansSize);
      const w1 = octx.measureText(`${firstName} `).width;
      octx.font = serifFont(serifSize);
      const w2 = octx.measureText(lastName).width;
      const maxAllow = cssWidth * 0.88;

      if (w1 + w2 > maxAllow && w1 + w2 > 0) {
        const scale = maxAllow / (w1 + w2);
        sansSize *= scale;
        serifSize *= scale;
      }

      octx.font = sansFont(sansSize);
      const m1 = octx.measureText(`${firstName} `).width;
      octx.font = serifFont(serifSize);
      const m2 = octx.measureText(lastName).width;

      const startX = (cssWidth - (m1 + m2)) / 2;
      const baselineY = cssHeight * 0.5 + sansSize * 0.3;

      // Draw firstName in Space Grotesk (#ffffff) and lastName in italic Instrument Serif (#e4e4e7)
      octx.textBaseline = "alphabetic";
      octx.clearRect(0, 0, cssWidth, cssHeight);

      octx.font = sansFont(sansSize);
      octx.fillStyle = "#ffffff";
      octx.fillText(`${firstName} `, startX, baselineY);

      const splitBoundaryX = startX + m1;
      octx.font = serifFont(serifSize);
      octx.fillStyle = "#e4e4e7";
      octx.fillText(lastName, splitBoundaryX, baselineY);

      const img = octx.getImageData(0, 0, cssWidth, cssHeight).data;
      const nextParticles: Particle[] = [];
      const step = cssWidth >= 820 ? 3 : 2;

      for (let y = 0; y < cssHeight; y += step) {
        for (let x = 0; x < cssWidth; x += step) {
          const idx = (y * cssWidth + x) * 4;
          const alpha = img[idx + 3];
          if (alpha > 42) {
            nextParticles.push({
              x,
              y,
              homeX: x,
              homeY: y,
              vx: 0,
              vy: 0,
              size: step === 3 ? 2.15 : 1.75,
              baseAlpha: alpha / 255,
              jitterAngle: ((x * 37 + y * 17) % 360) * (Math.PI / 180),
              tone: x < splitBoundaryX ? "primary" : "serif",
            });
          }
        }
      }

      particles = nextParticles;
    };

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scatterRadius = 26;
    const springStrength = 0.014;
    const friction = 0.935;
    const motionSpeed = 0.33;

    const render = () => {
      if (cancelled) return;

      const ptr = pointerRef.current;
      // Decay cursor velocity gently so wake remains smooth
      ptr.vx *= 0.86;
      ptr.vy *= 0.86;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (ptr.active) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < scatterRadius * scatterRadius) {
            const dist = Math.sqrt(distSq) || 0.001;
            const falloff = 1 - dist / scatterRadius;
            // 5x stronger scattering force + 2x reach amplification
            const push = (0.25 + falloff * 0.75) * 72;

            const nx = dx / dist;
            const ny = dy / dist;
            const swirl = (0.2 + falloff * 0.8) * 11;

            p.vx +=
              nx * push +
              ptr.vx * (0.25 + falloff * 0.75) * 1.2 +
              Math.cos(p.jitterAngle) * swirl;
            p.vy +=
              ny * push +
              ptr.vy * (0.25 + falloff * 0.75) * 1.2 +
              Math.sin(p.jitterAngle) * swirl;
          }
        }

        // Slow, dreamy elastic restoration back to glyph coordinate
        p.vx += (p.homeX - p.x) * springStrength;
        p.vy += (p.homeY - p.y) * springStrength;
        p.vx *= friction;
        p.vy *= friction;

        // Half speed motion integration
        p.x += p.vx * motionSpeed;
        p.y += p.vy * motionSpeed;

        const dispSq = (p.x - p.homeX) ** 2 + (p.y - p.homeY) ** 2;
        const scattered = dispSq > 9;

        if (scattered) {
          const speedBoost = Math.min(1, Math.sqrt(dispSq) / 90);
          ctx.fillStyle = `rgba(255, 255, 255, ${(
            p.baseAlpha *
            (0.62 + 0.38 * (1 - speedBoost * 0.45))
          ).toFixed(2)})`;
          const s = p.size * (0.95 + speedBoost * 0.4);
          ctx.fillRect(p.x - s * 0.5, p.y - s * 0.5, s, s);
        } else {
          ctx.fillStyle =
            p.tone === "primary"
              ? `rgba(255, 255, 255, ${p.baseAlpha.toFixed(2)})`
              : `rgba(228, 228, 231, ${p.baseAlpha.toFixed(2)})`;
          ctx.fillRect(
            p.x - p.size * 0.5,
            p.y - p.size * 0.5,
            p.size,
            p.size
          );
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const init = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font-loading API errors cleanly
      }
      if (cancelled) return;
      buildParticles();
      rafId = window.requestAnimationFrame(render);
    };

    void init();

    const handleResize = () => {
      buildParticles();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [firstName, lastName, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const prev = pointerRef.current;

    pointerRef.current = {
      x: nx,
      y: ny,
      vx: prev.active ? nx - prev.x : 0,
      vy: prev.active ? ny - prev.y : 0,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
  };

  if (prefersReducedMotion) {
    return (
      <div className={`text-center ${className}`}>
        <h1 className="text-[clamp(3.25rem,8.5vw,6.75rem)] font-semibold tracking-[-0.045em] leading-[0.94] text-white">
          {firstName}{" "}
          <span className="serif-italic font-normal text-zinc-200 tracking-[-0.02em]">
            {lastName}
          </span>
        </h1>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      data-particle-title="true"
      className={`relative -my-14 sm:-my-16 w-full max-w-5xl h-[250px] sm:h-[290px] lg:h-[330px] flex items-center justify-center ${className}`}
    >
      <h1 className="sr-only">
        {firstName} {lastName}
      </h1>
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-hidden="true"
        className="block h-full w-full cursor-crosshair"
      />
    </div>
  );
};

export default ParticleTitle;
