import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Cpu, Layers, Search, Sparkles, X } from "lucide-react";
import { projects, type Project, type ProjectTier } from "@/data/projects";
import { SpotlightCard, SectionIndex } from "@/components/lab/MotionPrimitives";
import { Footer } from "@/components/Footer";

interface AllProjectsProps {
  onOpenContact?: (presetTopic?: string) => void;
}

type TierFilter = "all" | ProjectTier;

const TIER_TABS: { id: TierFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "flagship", label: "Flagship" },
  { id: "supporting", label: "Supporting" },
  { id: "roadmap", label: "R&D Next" },
];

const statusBadgeClass = (status: Project["status"]) => {
  switch (status) {
    case "Flagship":
      return "bg-primary/15 text-primary border-primary/35";
    case "Active Architecture":
      return "bg-amber-400/10 text-amber-300 border-amber-400/30";
    case "Supporting Build":
      return "bg-white/[0.04] text-foreground/80 border-white/15";
    case "R&D Next":
      return "bg-transparent text-muted-foreground border-dashed border-white/20";
  }
};

const AllProjects = ({ onOpenContact }: AllProjectsProps) => {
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

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <main className="flex-1 pt-28 md:pt-32 pb-24">
        <div className="container-custom">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={14} />
              Back home
            </Link>
            <span className="mono text-xs text-muted-foreground">
              {filteredProjects.length} / {projects.length} systems
            </span>
          </div>

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <SectionIndex
              index="ARCHIVE // SYSTEMS"
              title="Things I've built & designed"
              subtitle="Flagship AI & LLM products, functional full-stack prototypes, and active R&D systems."
            />
          </motion.div>

          {/* Controls Bar: Tier Tabs + Search */}
          <div className="mb-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Tier Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by tier"
                className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl lab-surface w-fit"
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
                      className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 ${
                        isActive
                          ? "text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-tier-tab"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-primary shadow-[0_0_24px_rgba(245,158,11,0.28)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                      <span
                        className={`relative z-10 mono text-[11px] px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-black/20 text-primary-foreground"
                            : "bg-white/[0.06] text-muted-foreground"
                        }`}
                      >
                        {tierCounts[tab.id]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search systems, tech, domains..."
                  aria-label="Search projects"
                  className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-card/70 border border-white/10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Tech Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono text-[11px] uppercase tracking-wider text-muted-foreground mr-1">
                Stack:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTech(null)}
                className={`mono text-xs px-2.5 py-1 rounded-md border transition-colors ${
                  selectedTech === null
                    ? "bg-primary/15 text-primary border-primary/40"
                    : "bg-white/[0.02] text-muted-foreground border-white/10 hover:text-foreground hover:border-white/20"
                }`}
              >
                All Tech
              </button>
              {visibleTechChips.map((tech) => {
                const active = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(active ? null : tech)}
                    className={`mono text-xs px-2.5 py-1 rounded-md border transition-colors ${
                      active
                        ? "bg-primary/15 text-primary border-primary/40"
                        : "bg-white/[0.02] text-muted-foreground border-white/10 hover:text-foreground hover:border-white/20"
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
                  className="mono text-xs px-2.5 py-1 rounded-md text-primary/80 hover:text-primary transition-colors"
                >
                  {showAllTech ? "Show less" : `+${topTechChips.length - 12} more`}
                </button>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mono text-xs text-muted-foreground hover:text-primary underline underline-offset-4 ml-auto transition-colors"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="lab-surface rounded-2xl p-12 text-center"
            >
              <p className="mono text-xs uppercase tracking-widest text-primary mb-2">
                0 MATCHES
              </p>
              <h2 className="text-xl font-semibold mb-2">No systems match those filters</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Try clearing the stack chip or broadening your search query.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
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
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <Link to={`/projects/${project.slug}`} className="block h-full group">
                      <SpotlightCard className="h-full rounded-2xl p-6 flex flex-col justify-between transition-colors hover:border-primary/35">
                        <div>
                          {/* Card Top Meta */}
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="mono text-xs text-muted-foreground">
                                {project.id}
                              </span>
                              <span className="mono text-xs text-muted-foreground/60">·</span>
                              <span className="mono text-xs text-muted-foreground">
                                {project.year}
                              </span>
                              <span
                                className={`mono text-[11px] px-2 py-0.5 rounded-full border ${statusBadgeClass(
                                  project.status
                                )}`}
                              >
                                {project.status}
                              </span>
                              {project.priority && (
                                <span className="mono text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 inline-flex items-center gap-1">
                                  <Sparkles size={10} />
                                  {project.priority}
                                </span>
                              )}
                            </div>

                            <ArrowUpRight
                              size={18}
                              className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5"
                            />
                          </div>

                          {/* Title & Subtitle */}
                          <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                            {project.title}
                          </h2>
                          <p className="mono text-xs text-muted-foreground mb-3">
                            {project.subtitle}
                          </p>

                          {/* Description */}
                          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                            {project.description}
                          </p>
                        </div>

                        <div className="space-y-4">
                          {/* Tech Pills */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className={`mono text-[11px] px-2 py-1 rounded-md border ${
                                  selectedTech === t
                                    ? "bg-primary/15 text-primary border-primary/40"
                                    : "bg-white/[0.03] text-muted-foreground border-white/10"
                                }`}
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          {/* Interactive Capability Hints */}
                          <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                            <div className="flex items-center gap-3 mono text-[11px] text-muted-foreground">
                              {project.playgroundType && (
                                <span className="inline-flex items-center gap-1 text-primary/90">
                                  <Cpu size={12} />
                                  Live Lab
                                </span>
                              )}
                              {project.architecture && (
                                <span className="inline-flex items-center gap-1 text-foreground/80">
                                  <Layers size={12} />
                                  Architecture
                                </span>
                              )}
                              {!project.playgroundType && !project.architecture && (
                                <span>Case Study</span>
                              )}
                            </div>
                            <span className="mono text-xs text-muted-foreground group-hover:text-primary transition-colors">
                              Open →
                            </span>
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
