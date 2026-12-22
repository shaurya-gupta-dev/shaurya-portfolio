import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, Cpu, Github } from "lucide-react";
import { SectionIndex, SpotlightCard } from "@/components/lab/MotionPrimitives";
import {
  getRoadmapProjects,
  getSupportingProjects,
  type Project,
} from "@/data/projects";

type LabFilter = "all" | "supporting" | "roadmap";

const ProjectMiniCard = ({ project }: { project: Project }) => {
  const isRoadmap = project.tier === "roadmap";

  return (
    <SpotlightCard className="p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span
            className={`mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border ${
              isRoadmap
                ? "bg-amber-500/10 border-amber-400/30 text-amber-300"
                : "bg-white/[0.04] border-white/[0.1] text-foreground/80"
            }`}
          >
            {project.status}
          </span>
          <span className="mono text-xs text-muted-foreground">
            {project.year}
          </span>
        </div>

        <Link to={`/projects/${project.slug}`} className="group block">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors mb-1.5">
            {project.title}
          </h3>
        </Link>

        <p className="mono text-xs text-muted-foreground mb-3">
          {project.subtitle}
        </p>

        <p className="text-sm text-foreground/75 leading-relaxed mb-5">
          {project.description}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="mono text-[11px] px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.08] text-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
          <Link
            to={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-amber-300 transition-colors"
          >
            <span>Inspect Spec</span>
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs mono text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};

const SupportingAndRoadmap = () => {
  const [filter, setFilter] = useState<LabFilter>("all");
  const supporting = getSupportingProjects();
  const roadmap = getRoadmapProjects();

  const tabs: { id: LabFilter; label: string; count: number }[] = [
    { id: "all", label: "All Lab Systems", count: supporting.length + roadmap.length },
    { id: "supporting", label: "Supporting Builds", count: supporting.length },
    { id: "roadmap", label: "R&D Pipeline", count: roadmap.length },
  ];

  return (
    <section id="lab" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionIndex
            index="03"
            label="PROTOTYPES & R&D PIPELINE"
            title="Focused tools, automation & next frontier."
            subtitle="Working AI/cloud prototypes alongside active systems engineering on the near-term roadmap."
          />

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Lab project filter"
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl glass-surface self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lab-filter-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <span
                      className={`mono text-[10px] ${
                        active ? "text-primary-foreground/80" : "text-muted-foreground"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-12"
          >
            {(filter === "all" || filter === "supporting") && (
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Cpu size={15} className="text-primary" />
                  <h3 className="mono text-xs uppercase tracking-widest text-foreground/85">
                    Supporting Builds ({supporting.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {supporting.map((project) => (
                    <ProjectMiniCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}

            {(filter === "all" || filter === "roadmap") && (
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Compass size={15} className="text-primary" />
                  <h3 className="mono text-xs uppercase tracking-widest text-foreground/85">
                    R&amp;D Pipeline ({roadmap.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {roadmap.map((project) => (
                    <ProjectMiniCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SupportingAndRoadmap;
