import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

function useCanHover(): boolean {
  const [canHover, setCanHover] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return canHover;
}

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
  strength = 0.22,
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
  const canHover = useCanHover();
  const enablePhysics = canHover && !prefersReducedMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.45 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!enablePhysics || disabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) * strength);
      y.set((e.clientY - centerY) * strength);
    },
    [disabled, enablePhysics, strength, x, y]
  );

  const handleMouseLeave = useCallback(() => {
    if (!enablePhysics) return;
    x.set(0);
    y.set(0);
  }, [enablePhysics, x, y]);

  const resolvedTag: "div" | "button" | "a" =
    as ?? (href ? "a" : onClick ? "button" : "div");

  if (!enablePhysics) {
    const plainClass = cn(
      "inline-flex items-center justify-center active:scale-[0.98] transition-transform",
      className
    );
    if (resolvedTag === "a") {
      return (
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
          className={plainClass}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    if (resolvedTag === "button") {
      return (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
          className={plainClass}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      );
    }
    return (
      <div
        onClick={onClick as React.MouseEventHandler<HTMLDivElement>}
        className={plainClass}
        aria-label={ariaLabel}
      >
        {children}
      </div>
    );
  }

  const sharedProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: { x: springX, y: springY },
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
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canHover = useCanHover();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!canHover) return;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    },
    [canHover]
  );

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={canHover ? handleMouseMove : undefined}
      className={cn(
        "group relative overflow-hidden rounded-2xl minimal-card transition-colors duration-300 hover:border-white/25",
        onClick && "cursor-pointer",
        className
      )}
    >
      {canHover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.07), transparent 68%)",
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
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
  duration = 0.6,
}: MaskRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface DirectionalRevealProps {
  id?: string;
  children: React.ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
}

export function DirectionalReveal({
  id,
  children,
  direction = "up",
  delay = 0,
  duration = 0.55,
  className,
}: DirectionalRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  const initialOffset =
    direction === "left"
      ? { x: -28, y: 0 }
      : direction === "right"
        ? { x: 28, y: 0 }
        : { x: 0, y: 22 };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface HorizontalDriftProps {
  children: React.ReactNode;
  fromX?: number;
  toX?: number;
  className?: string;
}

export function HorizontalDrift({
  children,
  fromX = -24,
  toX = 24,
  className,
}: HorizontalDriftProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [fromX, toX]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={{ x }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export interface VelocityMarqueeProps {
  items: string[];
  className?: string;
  durationSec?: number;
}

export function VelocityMarquee({
  items,
  className,
  durationSec = 28,
}: VelocityMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y border-white/[0.08] bg-black py-4 select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent"
      />

      <motion.div
        className="flex w-max items-center gap-8 will-change-transform"
        animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={
          prefersReducedMotion
            ? undefined
            : {
                repeat: Infinity,
                repeatType: "loop",
                duration: durationSec,
                ease: "linear",
              }
        }
      >
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="mono text-xs uppercase tracking-[0.2em] text-zinc-300 whitespace-nowrap">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#060607]",
        className
      )}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={prefersReducedMotion ? undefined : { y, scale: 1.07 }}
        className={cn(
          "h-full w-full object-cover will-change-transform",
          imgClassName
        )}
      />
    </div>
  );
}

export interface ScrollProgressRailProps {
  className?: string;
}

export function ScrollProgressRail({ className }: ScrollProgressRailProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[60] h-[1.5px] origin-left pointer-events-none bg-white",
        className
      )}
    />
  );
}

export interface SectionIndexProps {
  index?: string;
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
  const formattedTag = index && label ? `${index} // ${label}` : index || label;

  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-white/[0.09] pb-7",
        className
      )}
    >
      <DirectionalReveal direction="left" className="space-y-2.5 max-w-2xl">
        {formattedTag && (
          <div className="mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            {formattedTag}
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </DirectionalReveal>
      {rightSlot && (
        <DirectionalReveal direction="right" className="shrink-0">
          {rightSlot}
        </DirectionalReveal>
      )}
    </div>
  );
}
