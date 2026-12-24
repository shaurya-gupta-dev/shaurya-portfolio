import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, ExternalLink, Github, Linkedin } from "lucide-react";
import { toast } from "sonner";
import {
  DirectionalReveal,
  SpotlightCard,
} from "@/components/lab/MotionPrimitives";
import {
  contactLinks,
  profile,
  skillCategories,
} from "@/data/profile";
import { getSkillBackMeta } from "@/components/SkillBackVisual";

const AboutBento = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [flippedSkill, setFlippedSkill] = useState<string | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState(
    skillCategories[0]?.id ?? "ai-llm"
  );

  const activeCategory =
    skillCategories.find((c) => c.id === activeCategoryId) ?? skillCategories[0];

  // Deterministic whole-section transition between Selected Work end and About & Capabilities
  useEffect(() => {
    let isAnimating = false;
    let rafId = 0;
    let lockUntil = 0;
    let inertiaGapTimer = 0;
    let touchStartY: number | null = null;
    let touchStartScrollY = 0;

    const getBoundaries = () => {
      const projectsEl = document.getElementById("projects");
      const aboutEl = sectionRef.current;
      if (!projectsEl || !aboutEl) return null;

      const y = window.scrollY;
      const projectsTop = projectsEl.getBoundingClientRect().top + y;
      const projectsEndY = Math.max(
        projectsTop,
        projectsTop + projectsEl.offsetHeight - window.innerHeight
      );
      const aboutTop = aboutEl.getBoundingClientRect().top + y;

      if (aboutTop - projectsEndY < 80) return null;
      return { projectsTop, projectsEndY, aboutTop };
    };

    const releaseInertiaSoon = () => {
      window.clearTimeout(inertiaGapTimer);
      inertiaGapTimer = window.setTimeout(() => {
        lockUntil = 0;
      }, 150);
    };

    const snapScrollTo = (targetY: number) => {
      window.cancelAnimationFrame(rafId);
      const startY = window.scrollY;
      const distance = targetY - startY;

      if (Math.abs(distance) < 2 || prefersReducedMotion) {
        window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        isAnimating = false;
        lockUntil = Date.now() + 260;
        return;
      }

      isAnimating = true;
      lockUntil = Date.now() + 980;
      const duration = 680;
      const startTime = performance.now();

      const easeInOutQuint = (t: number) =>
        t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = easeInOutQuint(t);
        window.scrollTo({
          top: startY + distance * eased,
          behavior: "instant" as ScrollBehavior,
        });

        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          isAnimating = false;
          lockUntil = Math.min(lockUntil, Date.now() + 340);
          releaseInertiaSoon();
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 0.5) return;

      // Absorb active snap animation + trailing trackpad inertia so one scroll stops cleanly on target
      if (isAnimating || Date.now() < lockUntil) {
        e.preventDefault();
        if (!isAnimating) {
          releaseInertiaSoon();
        }
        return;
      }

      const bounds = getBoundaries();
      if (!bounds) return;

      const { projectsTop, projectsEndY, aboutTop } = bounds;
      const y = window.scrollY;
      const normalizedDelta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;

      // Scrolling DOWN from Selected Work end -> snap whole screen to About & Capabilities
      if (normalizedDelta > 0) {
        const atWorkEnd = y >= projectsEndY - 14 && y < aboutTop - 6;
        const crossingWorkEnd =
          y >= projectsTop &&
          y < projectsEndY - 14 &&
          y + normalizedDelta >= projectsEndY + 1;

        if (atWorkEnd || crossingWorkEnd) {
          e.preventDefault();
          snapScrollTo(aboutTop);
          return;
        }
      }

      // Scrolling UP from About & Capabilities -> snap whole screen back to Selected Work end
      if (normalizedDelta < 0) {
        const atAboutView = y > projectsEndY + 6 && y <= aboutTop + 72;
        const bigFlickCrossingBack =
          y > aboutTop + 72 && y + normalizedDelta < aboutTop - 16;

        if (atAboutView || bigFlickCrossingBack) {
          e.preventDefault();
          snapScrollTo(projectsEndY);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartScrollY = window.scrollY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartY === null || e.changedTouches.length === 0) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY; // positive = scrolling down
      touchStartY = null;

      if (isAnimating || Date.now() < lockUntil) return;
      const bounds = getBoundaries();
      if (!bounds) return;

      const { projectsEndY, aboutTop } = bounds;
      const y = window.scrollY;
      const inTransitionBand = y > projectsEndY + 8 && y < aboutTop - 8;

      if (
        (deltaY > 18 &&
          (inTransitionBand ||
            (touchStartScrollY >= projectsEndY - 24 && y >= projectsEndY - 4 && y < aboutTop - 6)))
      ) {
        snapScrollTo(aboutTop);
      } else if (
        (deltaY < -18 &&
          (inTransitionBand ||
            (touchStartScrollY <= aboutTop + 72 && y <= aboutTop + 60 && y > projectsEndY + 6)))
      ) {
        snapScrollTo(projectsEndY);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(inertiaGapTimer);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [prefersReducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopiedEmail(true);
      toast.success("Email copied", { description: contactLinks.email });
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-black min-h-[100dvh] flex flex-col justify-center pt-16 sm:pt-20 pb-20 sm:pb-24 scroll-mt-0"
    >
      <div className="container-custom">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-white/[0.09] pb-5">
          <DirectionalReveal direction="left" className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              <span className="h-1 w-1 rounded-full bg-white" aria-hidden="true" />
              <span>About &amp; Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.05] text-white">
              Built for{" "}
              <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                practical intelligence.
              </span>
            </h2>
          </DirectionalReveal>

          <DirectionalReveal
            direction="right"
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/40 text-xs mono text-white transition-colors"
            >
              {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedEmail ? "Copied" : contactLinks.email}</span>
            </button>

            <a
              href={contactLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/40 text-xs mono text-zinc-300 hover:text-white transition-colors"
            >
              <Github size={12} />
              <span>GitHub</span>
              <ExternalLink size={10} />
            </a>

            <a
              href={contactLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/40 text-xs mono text-zinc-300 hover:text-white transition-colors"
            >
              <Linkedin size={12} />
              <span>LinkedIn</span>
              <ExternalLink size={10} />
            </a>
          </DirectionalReveal>
        </div>

        {/* Equal-Height Bento Composition */}
        <div className="mt-6 lg:mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left: Editorial Monograph Bio + Horizontal Quick Spec Strip */}
          <DirectionalReveal direction="left" className="lg:col-span-5 flex">
            <SpotlightCard className="w-full p-5 sm:p-6 bg-[#060607]">
              <div className="flex flex-col justify-between h-full gap-5">
                <div>
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/[0.08]">
                    <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      Engineering Monograph
                    </span>
                    <span className="inline-flex items-center gap-1.5 mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      {profile.location}
                    </span>
                  </div>

                  <div className="space-y-3.5 text-[13.5px] sm:text-sm text-zinc-400 leading-[1.68]">
                    <p>
                      I build end-to-end AI software where{" "}
                      <span className="text-zinc-100 font-medium">
                        language models, embeddings, and clean product interfaces
                      </span>{" "}
                      meet—from product research agents and multi-provider LLM
                      routers to{" "}
                      <span className="text-zinc-100 font-medium">
                        FAISS-backed semantic memory
                      </span>
                      .
                    </p>
                    <p>
                      Alongside Python, Flask, React, and Next.js delivery, I lead
                      team engineering such as{" "}
                      <span className="text-zinc-100 font-medium">
                        ATLAS for SIH 2026
                      </span>{" "}
                      while deepening my foundations in RAG systems, LangGraph,
                      PyTorch, and cloud architecture.
                    </p>
                  </div>
                </div>

                {/* Compact 3-Column Spec Footer */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/[0.08]">
                  {profile.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-white/[0.07] bg-black/60 px-3 py-2.5"
                    >
                      <div className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-1">
                        {fact.label}
                      </div>
                      <div className="text-xs font-medium text-white leading-snug">
                        {fact.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </DirectionalReveal>

          {/* Right: Interactive Framer layoutId Tabbed Capabilities Matrix */}
          <DirectionalReveal
            id="skills"
            direction="right"
            className="lg:col-span-7 scroll-mt-24 flex"
          >
            <SpotlightCard className="w-full p-5 sm:p-6 bg-[#060607]">
              <div className="flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                  <div
                    role="tablist"
                    aria-label="Skill categories"
                    className="flex flex-wrap gap-1"
                  >
                    {skillCategories.map((category) => {
                      const isActive = category.id === activeCategory.id;
                      return (
                        <button
                          key={category.id}
                          role="tab"
                          aria-selected={isActive}
                          type="button"
                          onClick={() => {
                            setActiveCategoryId(category.id);
                            setFlippedSkill(null);
                          }}
                          className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                            isActive
                              ? "text-black"
                              : "text-zinc-400 hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="skill-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-white"
                            />
                          )}
                          <span className="relative z-10">{category.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden sm:inline-block mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {activeCategory.badge}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-4 flex-1 flex flex-col justify-between"
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-3.5">
                      <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed max-w-xl">
                        {activeCategory.description}
                      </p>
                      <span className="mono text-[10px] text-zinc-500 shrink-0">
                        {String(activeCategory.items.length).padStart(2, "0")} items
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeCategory.items.map((skill, idx) => {
                        const back = getSkillBackMeta(skill.name);
                        const isTapped = flippedSkill === skill.name;
                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onClick={() =>
                              setFlippedSkill((prev) =>
                                prev === skill.name ? null : skill.name
                              )
                            }
                            aria-pressed={isTapped}
                            className="group/skill relative h-[66px] w-full text-left [perspective:900px] focus:outline-none"
                          >
                            {/* Horizontal centerline axle pins */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -left-[2px] top-1/2 -translate-y-1/2 z-20 h-2 w-[3px] rounded-full bg-white/20 group-hover/skill:bg-white/75 transition-colors"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-[2px] top-1/2 -translate-y-1/2 z-20 h-2 w-[3px] rounded-full bg-white/20 group-hover/skill:bg-white/75 transition-colors"
                            />

                            {/* 3D Pivot Container rotating vertically around horizontal center axis */}
                            <div
                              className={`relative h-full w-full origin-center [transform-style:preserve-3d] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/skill:[transform:rotateX(180deg)] group-focus-visible/skill:[transform:rotateX(180deg)] ${
                                isTapped ? "[transform:rotateX(180deg)]" : ""
                              }`}
                            >
                              {/* Front Face */}
                              <div className="absolute inset-0 rounded-xl overflow-hidden [backface-visibility:hidden] border border-white/[0.08] bg-black/70 px-3.5 py-2.5 flex flex-col justify-center">
                                <div className="flex items-start justify-between gap-2">
                                  <span className="text-[13px] font-medium text-white leading-snug truncate">
                                    {skill.name}
                                  </span>
                                  <span className="mono text-[10px] text-zinc-600 shrink-0 pt-0.5">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                </div>
                                {skill.note && (
                                  <span className="block text-[11px] text-zinc-500 mt-0.5 leading-snug truncate">
                                    {skill.note}
                                  </span>
                                )}
                              </div>

                              {/* Back Face (Monochrome Logo / Technical Diagram) */}
                              <div className="absolute inset-0 rounded-xl overflow-hidden [backface-visibility:hidden] [transform:rotateX(180deg)] border border-white/25 bg-[#0a0a0d] px-3.5 py-2 flex items-center justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {back.diagram}
                                  <div className="min-w-0">
                                    <div className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-200 leading-tight">
                                      {back.tag}
                                    </div>
                                    <div className="text-[11px] text-zinc-400 truncate mt-0.5">
                                      {back.caption}
                                    </div>
                                  </div>
                                </div>
                                <span className="mono text-[10px] text-zinc-500 shrink-0">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutBento;
