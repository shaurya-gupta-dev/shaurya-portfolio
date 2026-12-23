import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import {
  DirectionalReveal,
  SectionIndex,
} from "@/components/lab/MotionPrimitives";
import {
  getRoadmapProjects,
  getSupportingProjects,
  type Project,
} from "@/data/projects";

type LabTab = "supporting" | "roadmap";

const LabRow = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <DirectionalReveal
      direction={index % 2 === 0 ? "left" : "right"}
      delay={Math.min(index * 0.05, 0.2)}
      className="border-b border-white/[0.09]"
    >
      <div className="py-6">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="w-full flex items-center justify-between gap-4 text-left group"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
            <span className="mono text-xs text-zinc-500 shrink-0">
              {project.year}
            </span>
            <h3 className="text-lg sm:text-xl font-medium tracking-tight text-white group-hover:text-zinc-300 transition-colors truncate">
              {project.title}
            </h3>
            <span className="hidden md:inline text-sm text-zinc-500 truncate">
              — {project.subtitle}
            </span>
          </div>

          <ChevronDown
            size={18}
            className={`text-zinc-400 shrink-0 transition-transform duration-300 ${
              expanded ? "rotate-180 text-white" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 sm:pl-14 flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div className="space-y-3 max-w-2xl">
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="mono text-[11px] px-2.5 py-0.5 rounded-full border border-white/10 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-zinc-300 transition-colors"
                  >
                    <span>Inspect Spec</span>
                    <ArrowUpRight size={15} />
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DirectionalReveal>
  );
};

const SupportingAndRoadmap = () => {
  const [tab, setTab] = useState<LabTab>("supporting");
  const supporting = getSupportingProjects();
  const roadmap = getRoadmapProjects();
  const activeItems = tab === "supporting" ? supporting : roadmap;

  return (
    <section id="lab" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <SectionIndex
          index="03"
          label="PROTOTYPES & R&D"
          title="Experiments & next in queue."
          subtitle="Supporting tools shipped alongside upcoming machine learning and multi-agent engineering work."
          rightSlot={
            <div
              role="tablist"
              aria-label="Lab category"
              className="inline-flex p-1 rounded-full border border-white/10 bg-[#060607]"
            >
              {(
                [
                  { id: "supporting", label: `Supporting (${supporting.length})` },
                  { id: "roadmap", label: `R&D Next (${roadmap.length})` },
                ] as const
              ).map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? "text-black" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lab-tab"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 border-t border-white/[0.09]"
          >
            {activeItems.map((project, idx) => (
              <LabRow key={project.id} project={project} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SupportingAndRoadmap;
