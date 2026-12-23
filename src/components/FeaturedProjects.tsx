import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { SectionIndex } from "@/components/lab/MotionPrimitives";
import { getFlagshipProjects } from "@/data/projects";

const FeaturedProjects = () => {
  const flagships = getFlagshipProjects();
  const prefersReducedMotion = useReducedMotion();

  const trackRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  const [scrollRange, setScrollRange] = useState(0);
  const [cardStops, setCardStops] = useState<number[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Measure horizontal travel distance and per-card normalized scroll stops
  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const maxX = Math.max(0, rail.scrollWidth - window.innerWidth);
    setScrollRange(maxX);

    if (maxX <= 0) {
      setCardStops([]);
      return;
    }

    const cards = Array.from(
      rail.querySelectorAll<HTMLElement>("[data-project-card]")
    );
    const railLeftPadding =
      parseFloat(window.getComputedStyle(rail).paddingLeft) || 0;

    const stops = cards.map((card) => {
      const targetX = Math.max(0, card.offsetLeft - railLeftPadding);
      return Math.min(1, targetX / maxX);
    });
    setCardStops(stops);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (railRef.current) {
      ro.observe(railRef.current);
    }
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const isPinned = !prefersReducedMotion && scrollRange > 0;
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);

  // Keep active pill index synced with horizontal travel
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isPinned || cardStops.length === 0) return;

    let closest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < cardStops.length; i++) {
      const dist = Math.abs(latest - cardStops[i]);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    }
    setActiveIndex(closest);
  });

  // Also translate horizontal trackpad swipes inside the pinned zone into vertical scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isPinned) return;

    const handleHorizontalWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.deltaX === 0) return;
      const rect = track.getBoundingClientRect();
      if (rect.top <= 4 && rect.bottom >= window.innerHeight - 4) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX, behavior: "auto" });
      }
    };

    window.addEventListener("wheel", handleHorizontalWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleHorizontalWheel);
  }, [isPinned]);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(flagships.length - 1, index));
    setActiveIndex(clamped);

    if (isPinned && trackRef.current) {
      const track = trackRef.current;
      const rectTop = track.getBoundingClientRect().top + window.scrollY;
      const totalScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const stop =
        cardStops[clamped] ??
        clamped / Math.max(1, flagships.length - 1);
      window.scrollTo({
        top: rectTop + stop * totalScrollable,
        behavior: "smooth",
      });
      return;
    }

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

  // Give slightly comfortable vertical travel (~1.1x horizontal distance)
  const trackHeight = isPinned
    ? `calc(100dvh + ${Math.round(scrollRange * 1.1)}px)`
    : undefined;

  return (
    <section
      ref={trackRef}
      id="projects"
      style={trackHeight ? { height: trackHeight } : undefined}
      className="relative scroll-mt-0"
    >
      <div
        className={
          isPinned
            ? "sticky top-0 h-[100dvh] flex flex-col justify-center pt-16 sm:pt-[4.25rem] pb-[4.75rem] sm:pb-20 overflow-hidden"
            : "section-padding overflow-hidden"
        }
      >
        <div className="container-custom mb-4 sm:mb-5 shrink-0">
          <SectionIndex
            title="Selected Work"
            className="pb-3 sm:pb-4"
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
        </div>

        {/* Horizontal Showcase Rail driven by global vertical scroll */}
        <div className={isPinned ? "w-full overflow-hidden" : "w-full overflow-x-auto no-scrollbar"}>
          <motion.div
            ref={railRef}
            style={isPinned ? { x } : undefined}
            className="flex w-max gap-5 sm:gap-6 px-5 sm:px-8 lg:px-[max(3.5rem,calc((100vw-90rem)/2+3.5rem))] pb-1 will-change-transform"
          >
            {flagships.map((project, index) => (
              <div
                key={project.id}
                className="shrink-0 w-[84vw] sm:w-[62vw] md:w-[44vw] lg:w-[420px] xl:w-[460px]"
              >
                <article
                  data-project-card
                  className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.1] hover:border-white/25 bg-[#060607] overflow-hidden transition-colors duration-300"
                >
                  {/* Clean 16:9 Studio Visual */}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block relative aspect-[16/9] max-h-[180px] lg:max-h-[195px] 2xl:max-h-[230px] w-full overflow-hidden bg-black border-b border-white/[0.08]"
                  >
                    {project.image && (
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.subtitle}`}
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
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
                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <Link to={`/projects/${project.slug}`}>
                          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                            {project.title}
                          </h3>
                        </Link>
                        <span className="mono text-xs text-zinc-500">
                          {project.year}
                        </span>
                      </div>

                      <p className="mono text-[11px] sm:text-xs text-zinc-400 mb-2">
                        {project.subtitle}
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2 mb-3.5">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-3.5">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="mono text-[11px] px-2.5 py-0.5 rounded-full border border-white/10 text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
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
              </div>
            ))}
          </motion.div>
        </div>

        {/* Interactive Framer layoutId Pagination Bar */}
        <div className="container-custom mt-3 shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {flagships.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`relative shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full mono text-[11px] transition-colors ${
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
      </div>
    </section>
  );
};

export default FeaturedProjects;
