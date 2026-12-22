import React, { useCallback, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: "div" | "button" | "a";
  onClick?: React.MouseEventHandler<HTMLElement>;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
}

export function MagneticButton({
  children,
  className,
  strength = 0.26,
  as,
  onClick,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion || disabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) * strength);
      y.set((e.clientY - centerY) * strength);
    },
    [disabled, prefersReducedMotion, strength, x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const resolvedTag: "div" | "button" | "a" =
    as ?? (href ? "a" : onClick ? "button" : "div");

  const sharedProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: prefersReducedMotion ? undefined : { x: springX, y: springY },
    className: cn("inline-flex items-center justify-center", className),
    "aria-label": ariaLabel,
  };

  if (resolvedTag === "a") {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...sharedProps}
      >
        {children}
      </motion.a>
    );
  }

  if (resolvedTag === "button") {
    return (
      <motion.button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type={type}
        disabled={disabled}
        onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
        {...sharedProps}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      onClick={onClick as React.MouseEventHandler<HTMLDivElement>}
      {...sharedProps}
    >
      {children}
    </motion.div>
  );
}

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className,
  tilt = true,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24, mass: 0.6 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      el.style.setProperty("--mx", `${px}px`);
      el.style.setProperty("--my", `${py}px`);

      if (tilt && !prefersReducedMotion && rect.width > 0 && rect.height > 0) {
        const nx = (px / rect.width - 0.5) * 2;
        const ny = (py / rect.height - 0.5) * 2;
        rotateXRaw.set(-ny * 4.5);
        rotateYRaw.set(nx * 4.5);
      }
    },
    [prefersReducedMotion, rotateXRaw, rotateYRaw, tilt]
  );

  const handleMouseLeave = useCallback(() => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }, [rotateXRaw, rotateYRaw]);

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !prefersReducedMotion
          ? {
              transformPerspective: 950,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className={cn(
        "group relative overflow-hidden rounded-xl lab-surface bg-[#0a0b0f]/90 transition-colors duration-300 hover:border-amber-500/30",
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Cursor-tracked radial molten amber spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(245, 158, 11, 0.13), rgba(251, 191, 36, 0.04) 40%, transparent 72%)",
        }}
      />
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

export interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function MaskReveal({
  children,
  className,
  delay = 0,
  duration = 0.65,
}: MaskRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface ScrollProgressRailProps {
  className?: string;
}

export function ScrollProgressRail({ className }: ScrollProgressRailProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left pointer-events-none bg-gradient-to-r from-amber-600 via-amber-400 to-[#f3efe6] shadow-[0_0_12px_rgba(245,158,11,0.55)]",
        className
      )}
    />
  );
}

export interface SectionIndexProps {
  index: string;
  label?: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionIndex({
  index,
  label,
  title,
  subtitle,
  rightSlot,
  className,
}: SectionIndexProps) {
  const formattedTag = label ? `${index} // ${label}` : index;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/[0.08] pb-6",
        className
      )}
    >
      <div className="space-y-2.5 max-w-2xl">
        <div className="mono text-[11px] uppercase tracking-[0.22em] text-amber-400/90">
          {formattedTag}
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#f3efe6]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
