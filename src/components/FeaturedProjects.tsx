import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import {
  DirectionalReveal,
  HorizontalDrift,
  SectionIndex,
} from "@/components/lab/MotionPrimitives";
import { getFlagshipProjects } from "@/data/projects";

const FeaturedProjects = () => {
  const flagships = getFlagshipProjects();
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.deltaY === 0) return;

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
            ? e.deltaY * rail.clientWidth
            : e.deltaY;

      const maxScroll = rail.scrollWidth - rail.clientWidth;
      if (maxScroll <= 0) return;

      const canScrollRight = delta > 0 && rail.scrollLeft < maxScroll - 2;
      const canScrollLeft = delta < 0 && rail.scrollLeft > 2;

      if (canScrollRight || canScrollLeft) {
        e.preventDefault();
        rail.scrollLeft += delta;
      }
    };

    rail.addEventListener("wheel", handleWheel, { passive: false });
    return () => rail.removeEventListener("wheel", handleWheel);
  }, []);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(flagships.length - 1, index));
    setActiveIndex(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const cards = rail.querySelectorAll<HTMLElement>("[data-project-card]");
    const target = cards[clamped];
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(
      rail.querySelectorAll<HTMLElement>("[data-project-card]")
    );
    if (!cards.length) return;
    const railLeft = rail.getBoundingClientRect().left;
    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.getBoundingClientRect().left - railLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  return (
    <section
      id="projects"
      className="section-padding relative scroll-mt-20 overflow-hidden cv-auto"
    >
      <div className="container-custom">
        <SectionIndex
          index="01"
          label="SELECTED WORK"
          title="Flagship AI & product systems."
          subtitle="Swipe or step horizontally through key builds. Open any project for the interactive system architecture and case study."
          rightSlot={
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous flagship project"
                  className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-white/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIndex + 1)}
                  disabled={activeIndex === flagships.length - 1}
                  aria-label="Next flagship project"
                  className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-white/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  <ArrowRight size={15} />
                </button>
              </div>

              <Link
                to="/projects"
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 hover:border-white/40 text-xs font-medium text-white transition-colors"
              >
                <span>All 12</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          }
        />

        {/* Subtle Scroll-Linked Horizontal Banner */}
        <HorizontalDrift fromX={-24} toX={24} className="mt-6 mb-8">
          <div className="flex items-center justify-between mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>
              0{activeIndex + 1} / 0{flagships.length} —{" "}
              {flagships[activeIndex]?.title}
            </span>
            <span className="hidden sm:inline">
              Scroll horizontally or select index →
            </span>
          </div>
        </HorizontalDrift>
      </div>

      {/* Horizontal Swipe/Wheel Framer Showcase Rail */}
      <div
        ref={railRef}
        onScroll={handleRailScroll}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory md:snap-none scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-14 px-5 sm:px-8 lg:px-[max(3.5rem,calc((100vw-90rem)/2+3.5rem))] pb-4 no-scrollbar"
      >
        {flagships.map((project, index) => (
          <DirectionalReveal
            key={project.id}
            direction="right"
            delay={Math.min(index * 0.06, 0.24)}
            className="snap-start shrink-0 w-[86vw] sm:w-[68vw] md:w-[46vw] lg:w-[460px] xl:w-[500px]"
          >
            <article
              data-project-card
              className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.1] hover:border-white/25 bg-[#060607] overflow-hidden transition-colors duration-300"
            >
              {/* Clean 16:9 Studio Visual */}
              <Link
                to={`/projects/${project.slug}`}
                className="block relative aspect-[16/9] overflow-hidden bg-black border-b border-white/[0.08]"
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-white">
                    {project.id}
                  </span>
                  {project.priority && (
                    <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-black font-semibold">
                      {project.priority}
                    </span>
                  )}
                  {project.status === "Active Architecture" && (
                    <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/80 border border-white/20 text-zinc-200">
                      In Development
                    </span>
                  )}
                </div>
              </Link>

              {/* Clean Minimal Card Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <Link to={`/projects/${project.slug}`}>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <span className="mono text-xs text-zinc-500">
                      {project.year}
                    </span>
                  </div>

                  <p className="mono text-xs text-zinc-400 mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2 mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-zinc-300 transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mono text-xs text-zinc-400 hover:text-white transition-colors"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </DirectionalReveal>
        ))}
      </div>

      {/* Interactive Framer layoutId Pagination Bar */}
      <div className="container-custom mt-4">
        <div className="flex flex-wrap items-center gap-2">
          {flagships.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                className={`relative px-3 py-1.5 rounded-full mono text-[11px] transition-colors ${
                  isActive
                    ? "text-black font-medium"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="flagship-dot"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{project.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
