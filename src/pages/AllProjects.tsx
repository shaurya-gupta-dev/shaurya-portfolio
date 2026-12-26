import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Cpu,
  FlaskConical,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { projects, type Project, type ProjectTier } from "@/data/projects";
import { SpotlightCard } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface AllProjectsProps {
  onOpenContact?: (presetTopic?: string) => void;
}

type TierFilter = "all" | ProjectTier;

const TIER_TABS: { id: TierFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "flagship", label: "Flagship" },
  { id: "supporting", label: "Demo Builds" },
  { id: "roadmap", label: "R&D Next" },
];

const statusBadgeClass = (status: Project["status"]) => {
  switch (status) {
    case "Flagship":
      return "bg-white text-black border-white font-semibold";
    case "Active Architecture":
      return "bg-white/[0.12] text-white border-white/40 font-medium";
    case "Supporting Build":
      return "bg-white/[0.04] text-zinc-200 border-white/15";
    case "R&D Next":
      return "bg-transparent text-zinc-300 border-dashed border-white/25";
  }
};

const BlueprintHeaderStrip = ({ project }: { project: Project }) => {
  const isRoadmap = project.tier === "roadmap";

  return (
    <div
      className="relative border-b border-white/[0.08] bg-black px-6 py-4 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.085) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/80"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="serif-italic text-2xl leading-none text-zinc-400 group-hover:text-white transition-colors select-none">
            {project.id}
          </span>
          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
          <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-300 truncate">
            SPEC // {project.id}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Mini 3-dot pipeline telemetry */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center gap-1"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            <span className="h-px w-3 bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/65" />
            <span className="h-px w-3 bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </div>

          <span
            className={`mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 ${
              isRoadmap
                ? "border-dashed border-white/25 bg-black/80 text-zinc-300"
                : "border-white/15 bg-[#09090b] text-zinc-200"
            }`}
          >
            {isRoadmap ? <Sparkles size={10} /> : <FlaskConical size={10} />}
            <span>{isRoadmap ? "R&D Spec" : "Case Study"}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

const AllProjects = ({ onOpenContact }: AllProjectsProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTier, setActiveTier] = useState<TierFilter>("all");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllTech, setShowAllTech] = useState(false);

  const tierCounts = useMemo(() => {
    return {
      all: projects.length,
      flagship: projects.filter((p) => p.tier === "flagship").length,
      supporting: projects.filter((p) => p.tier === "supporting").length,
      roadmap: projects.filter((p) => p.tier === "roadmap").length,
    };
  }, []);

  const topTechChips = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const t of p.tech) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tech]) => tech);
  }, []);

  const visibleTechChips = showAllTech ? topTechChips : topTechChips.slice(0, 12);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeTier !== "all" && project.tier !== activeTier) {
        return false;
      }
      if (selectedTech && !project.tech.includes(selectedTech)) {
        return false;
      }
      if (!query) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.description,
        project.status,
        project.year,
        ...project.tech,
        ...project.showcases,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeTier, selectedTech, searchQuery]);

  const hasActiveFilters =
    activeTier !== "all" || selectedTech !== null || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setActiveTier("all");
    setSelectedTech(null);
    setSearchQuery("");
  };

  const telemetryCells: {
    value: string;
    label: string;
    tier?: TierFilter;
  }[] = [
    {
      value: String(tierCounts.flagship).padStart(2, "0"),
      label: "Flagship",
      tier: "flagship",
    },
    {
      value: String(tierCounts.supporting).padStart(2, "0"),
      label: "Demo Builds",
      tier: "supporting",
    },
    {
      value: String(tierCounts.roadmap).padStart(2, "0"),
      label: "R&D Next",
      tier: "roadmap",
    },
    {
      value: "AI · Full-Stack",
      label: "Core Focus",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <main className="flex-1 pt-24 md:pt-28 pb-24">
        <div className="container-custom">
          {/* Top Coordinate Strip */}
          <div className="mb-8 pb-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3 mono text-[11px] uppercase tracking-[0.18em]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back home</span>
            </Link>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-zinc-500 lowercase tracking-[0.1em]">
                ~/projects
              </span>
              <span className="text-white/20" aria-hidden="true">
                |
              </span>
              <span className="text-zinc-200 tabular-nums">
                {String(filteredProjects.length).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")} SYSTEMS
              </span>
            </div>
          </div>

          {/* Editorial Split Archive Masthead */}
          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 pb-10 border-b border-white/[0.09] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end"
          >
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2 mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                <span className="h-1 w-1 rounded-full bg-white" aria-hidden="true" />
                <span>ARCHIVE // SYSTEMS</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.02] text-white">
                Selected builds{" "}
                <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                  &amp; architecture.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                Flagship AI &amp; LLM products, functional full-stack prototypes, and active R&amp;D systems built end to end.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-px rounded-2xl border border-white/[0.1] bg-white/[0.08] overflow-hidden">
                {telemetryCells.map((cell) => {
                  const isSelected = cell.tier !== undefined && activeTier === cell.tier;
                  const content = (
                    <div className="flex flex-col justify-between h-full px-4 py-3.5">
                      <span
                        className={`tabular-nums leading-tight ${
                          cell.tier
                            ? "text-xl sm:text-2xl font-semibold tracking-tight text-white"
                            : "text-sm sm:text-base font-semibold tracking-tight text-white pt-1"
                        }`}
                      >
                        {cell.value}
                      </span>
                      <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 mt-1.5">
                        {cell.label}
                      </span>
                    </div>
                  );

                  if (cell.tier) {
                    return (
                      <button
                        key={cell.label}
                        type="button"
                        onClick={() =>
                          setActiveTier((prev) =>
                            prev === cell.tier ? "all" : cell.tier!
                          )
                        }
                        className={`text-left transition-colors ${
                          isSelected
                            ? "bg-white/[0.09]"
                            : "bg-[#060607] hover:bg-white/[0.04]"
                        }`}
                      >
                        {content}
                      </button>
                    );
                  }

                  return (
                    <div key={cell.label} className="bg-[#060607]">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.header>

          {/* Filter Bar + Search + Stack Chips */}
          <div className="mb-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter projects by tier"
                className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full border border-white/10 bg-[#060607] w-fit"
              >
                {TIER_TABS.map((tab) => {
                  const isActive = activeTier === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTier(tab.id)}
                      className={`relative px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 ${
                        isActive ? "text-black" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-tier-tab"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                      <span
                        className={`relative z-10 mono text-[11px] px-1.5 py-0.5 rounded-full tabular-nums ${
                          isActive
                            ? "bg-black/10 text-black"
                            : "bg-white/[0.06] text-zinc-400"
                        }`}
                      >
                        {tierCounts[tab.id]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search systems, tech, domains..."
                  aria-label="Search projects"
                  className="w-full pl-9 pr-9 py-2.5 rounded-full bg-[#060607] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/40 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mono text-[11px] uppercase tracking-wider text-zinc-500 mr-1">
                Stack:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTech(null)}
                className={`mono text-xs px-2.5 py-1 rounded-full border transition-colors ${
                  selectedTech === null
                    ? "bg-white text-black border-white font-medium"
                    : "bg-transparent text-zinc-400 border-white/12 hover:text-white hover:border-white/30"
                }`}
              >
                All
              </button>
              {visibleTechChips.map((tech) => {
                const active = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(active ? null : tech)}
                    className={`mono text-xs px-2.5 py-1 rounded-full border transition-colors ${
                      active
                        ? "bg-white text-black border-white font-medium"
                        : "bg-transparent text-zinc-400 border-white/12 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
              {topTechChips.length > 12 && (
                <button
                  type="button"
                  onClick={() => setShowAllTech((prev) => !prev)}
                  className="mono text-xs px-2.5 py-1 text-zinc-300 hover:text-white transition-colors"
                >
                  {showAllTech ? "Show less" : `+${topTechChips.length - 12} more`}
                </button>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mono text-xs text-zinc-400 hover:text-white underline underline-offset-4 ml-auto transition-colors"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Systems Archive Grid */}
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/[0.09] bg-[#060607] p-12 text-center"
            >
              <p className="mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                0 MATCHES
              </p>
              <h2 className="text-xl font-semibold mb-2 text-white">
                No systems match those filters
              </h2>
              <p className="text-sm text-zinc-400 mb-6">
                Try clearing the stack chip or broadening your search query.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                Reset all filters
              </button>
            </motion.div>
          ) : (
            <motion.div layout className="grid md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <Link to={`/projects/${project.slug}`} className="block h-full group">
                      <SpotlightCard className="h-full rounded-2xl bg-[#060607] overflow-hidden">
                        <div className="flex h-full flex-col justify-between">
                          <div>
                            {project.image ? (
                              <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.08] bg-black">
                                <img
                                  src={project.image}
                                  alt={project.title}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                />
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060607] via-[#060607]/65 to-transparent"
                                />
                                <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-2">
                                  <span className="serif-italic text-3xl sm:text-4xl leading-none text-white/95 select-none">
                                    {project.id}
                                  </span>
                                  <span className="mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-black/85 border border-white/15 text-zinc-200">
                                    Case Study
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <BlueprintHeaderStrip project={project} />
                            )}

                            <div className="p-6">
                              <div className="flex items-start justify-between gap-3 mb-4">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="mono text-xs text-zinc-500 tabular-nums">
                                    {project.id}
                                  </span>
                                  <span className="mono text-xs text-zinc-600">·</span>
                                  <span className="mono text-xs text-zinc-400 tabular-nums">
                                    {project.year}
                                  </span>
                                  <span
                                    className={`mono text-[11px] px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 ${statusBadgeClass(
                                      project.status
                                    )}`}
                                  >
                                    {project.status === "Active Architecture" && (
                                      <span
                                        aria-hidden="true"
                                        className="h-1.5 w-1.5 rounded-full bg-white"
                                      />
                                    )}
                                    {project.status}
                                  </span>
                                  {project.priority && (
                                    <span className="mono text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/20 inline-flex items-center gap-1">
                                      <Sparkles size={10} />
                                      {project.priority}
                                    </span>
                                  )}
                                </div>

                                <ArrowUpRight
                                  size={18}
                                  className="text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5"
                                />
                              </div>

                              <h2 className="text-xl sm:text-[1.35rem] font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors mb-1">
                                {project.title}
                              </h2>
                              <p className="mono text-xs text-zinc-400 mb-3">
                                {project.subtitle}
                              </p>
                              <p className="text-sm text-zinc-400 leading-relaxed">
                                {project.description}
                              </p>
                            </div>
                          </div>

                          <div className="px-6 pb-6 space-y-4">
                            <div className="flex flex-wrap gap-1.5">
                              {project.tech.map((t) => (
                                <span
                                  key={t}
                                  className={`mono text-[11px] px-2.5 py-1 rounded-full border ${
                                    selectedTech === t
                                      ? "bg-white text-black border-white font-medium"
                                      : "bg-black/50 text-zinc-300 border-white/10"
                                  }`}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                              <div className="flex items-center gap-3 mono text-[11px] text-zinc-400">
                                {project.playgroundType && (
                                  <span className="inline-flex items-center gap-1 text-zinc-200">
                                    <Cpu size={12} />
                                    Interactive Lab
                                  </span>
                                )}
                                {project.architecture && (
                                  <span className="inline-flex items-center gap-1 text-zinc-300">
                                    <Layers size={12} />
                                    Architecture
                                  </span>
                                )}
                                {!project.playgroundType && !project.architecture && (
                                  <span>
                                    {project.tier === "roadmap"
                                      ? "R&D Spec"
                                      : "Case Study"}
                                  </span>
                                )}
                              </div>

                              <span className="inline-flex items-center gap-1 mono text-xs text-zinc-300 group-hover:text-white transition-colors">
                                <span>Inspect</span>
                                <ArrowUpRight
                                  size={13}
                                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                              </span>
                            </div>
                          </div>
                        </div>
                      </SpotlightCard>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </main>

      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default AllProjects;
