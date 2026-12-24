import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Github,
  Sparkles,
} from "lucide-react";
import {
  DirectionalReveal,
  SpotlightCard,
} from "@/components/lab/MotionPrimitives";
import {
  getRoadmapProjects,
  getSupportingProjects,
  type Project,
} from "@/data/projects";

type LabTab = "supporting" | "roadmap";

interface BlueprintStage {
  label: string;
  detail: string;
}

const projectBlueprints: Record<string, { code: string; stages: BlueprintStage[] }> = {
  "06": {
    code: "PIPE // 06-R1",
    stages: [
      { label: "Prompt", detail: "Multi-turn CLI" },
      { label: "DeepSeek-R1", detail: "HF Inference" },
      { label: "<think>", detail: "Reasoning Trace" },
      { label: "Output", detail: "Verified Reply" },
    ],
  },
  "07": {
    code: "PIPE // 07-ASR",
    stages: [
      { label: "Audio In", detail: "Mic Stream" },
      { label: "Porcupine", detail: "Wake Trigger" },
      { label: "Whisper", detail: "Speech → Text" },
      { label: "TTS", detail: "Voice Reply" },
    ],
  },
  "08": {
    code: "SUITE // 08-GEN",
    stages: [
      { label: "Brief", detail: "Topic / Draft" },
      { label: "Captions", detail: "Tone Hooks" },
      { label: "Hashtags", detail: "Niche Tags" },
      { label: "Scripts", detail: "Video Polish" },
    ],
  },
  "09": {
    code: "OPS // 09-AWS",
    stages: [
      { label: "Targets", detail: "Endpoints & IAM" },
      { label: "Probe", detail: "Drift Scan" },
      { label: "Diagnose", detail: "Error Trace" },
      { label: "Verify", detail: "Health Pass" },
    ],
  },
  "10": {
    code: "RAG // 10-DOC",
    stages: [
      { label: "PDFs", detail: "Semantic Chunk" },
      { label: "Hybrid", detail: "Dense + Filter" },
      { label: "Eval", detail: "Recall Check" },
      { label: "Answer", detail: "Page Citations" },
    ],
  },
  "11": {
    code: "GRAPH // 11-MAS",
    stages: [
      { label: "Planner", detail: "Task Graph" },
      { label: "Workers", detail: "Tool Dispatch" },
      { label: "Critic", detail: "Quality Gate" },
      { label: "Dossier", detail: "Typed Report" },
    ],
  },
  "12": {
    code: "LAB // 12-ML",
    stages: [
      { label: "Tensors", detail: "NumPy / PyTorch" },
      { label: "Train", detail: "Loss & Grad" },
      { label: "Ablate", detail: "Hyperparams" },
      { label: "Derive", detail: "Math Notes" },
    ],
  },
};

const BlueprintSchematic = ({ project }: { project: Project }) => {
  const blueprint = projectBlueprints[project.id] ?? {
    code: `SPEC // ${project.id}`,
    stages: [
      { label: "Input", detail: "Context" },
      { label: "Core", detail: "Pipeline" },
      { label: "Verify", detail: "Checks" },
      { label: "Output", detail: "Artifact" },
    ],
  };

  return (
    <div
      className="relative rounded-xl border border-white/[0.08] bg-black/80 p-4 sm:p-5 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
          {blueprint.code}
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
          4-Stage Topology
        </span>
      </div>

      {/* Connected Pipeline Nodes */}
      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {blueprint.stages.map((stage, idx) => (
          <div key={stage.label} className="relative flex items-center">
            <div className="w-full rounded-lg border border-white/[0.12] bg-[#070709]/95 px-3 py-2.5">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="mono text-[9px] text-zinc-500">
                  0{idx + 1}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === blueprint.stages.length - 1
                      ? "bg-white"
                      : "bg-white/35"
                  }`}
                />
              </div>
              <div className="text-xs font-semibold text-white truncate">
                {stage.label}
              </div>
              <div className="mono text-[10px] text-zinc-400 truncate mt-0.5">
                {stage.detail}
              </div>
            </div>

            {idx < blueprint.stages.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden sm:flex items-center justify-center -mr-2.5 ml-0.5 text-white/30 shrink-0 z-10"
              >
                <ArrowRight size={12} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const SupportingAndRoadmap = () => {
  const supporting = getSupportingProjects();
  const roadmap = getRoadmapProjects();

  const [tab, setTab] = useState<LabTab>("supporting");
  const activeItems = tab === "supporting" ? supporting : roadmap;
  const [selectedId, setSelectedId] = useState<string>(
    supporting[0]?.id ?? "06"
  );

  const selectedProject =
    activeItems.find((p) => p.id === selectedId) ?? activeItems[0];

  const handleTabChange = (nextTab: LabTab) => {
    setTab(nextTab);
    const nextList = nextTab === "supporting" ? supporting : roadmap;
    if (nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="lab"
      className="relative bg-black min-h-[100dvh] flex flex-col justify-center pt-16 sm:pt-20 pb-20 sm:pb-24 scroll-mt-0 cv-auto"
    >
      <div className="container-custom">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-white/[0.09] pb-5">
          <DirectionalReveal direction="left" className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              <span
                className="h-1 w-1 rounded-full bg-white"
                aria-hidden="true"
              />
              <span>Experiments &amp; next in queue</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.05] text-white">
              Prototypes{" "}
              <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                &amp; R&amp;D.
              </span>
            </h2>
          </DirectionalReveal>

          <DirectionalReveal direction="right" className="shrink-0">
            <div
              role="tablist"
              aria-label="Lab category"
              className="inline-flex p-1 rounded-full border border-white/10 bg-[#060607]"
            >
              {(
                [
                  {
                    id: "supporting",
                    label: `Supporting (${supporting.length})`,
                  },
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
                    onClick={() => handleTabChange(item.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? "text-black" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lab-tab"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </DirectionalReveal>
        </div>

        {/* Two-Pane Interactive R&D Workbench */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 lg:mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch"
          >
            {/* Left Column: Numbered Experiment Selector Rail */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {activeItems.map((project) => {
                const isSelected = project.id === selectedProject?.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    onMouseEnter={() => setSelectedId(project.id)}
                    className={`group relative w-full text-left rounded-2xl border px-4 sm:px-5 py-4 transition-colors duration-200 ${
                      isSelected
                        ? "border-white/25 bg-[#09090b]"
                        : "border-white/[0.08] bg-[#050506] hover:border-white/20 hover:bg-[#070709]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={`lab-active-rail-${tab}`}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute left-0 top-3.5 bottom-3.5 w-[2.5px] rounded-full bg-white"
                      />
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-1">
                          <span className="mono text-[10px] text-zinc-500">
                            {project.id}
                          </span>
                          <span className="text-white/20">·</span>
                          <span className="mono text-[10px] uppercase tracking-wider text-zinc-400">
                            {project.year}
                          </span>
                        </div>
                        <h3
                          className={`text-base sm:text-[17px] font-medium tracking-tight truncate transition-colors ${
                            isSelected
                              ? "text-white"
                              : "text-zinc-300 group-hover:text-white"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="text-xs text-zinc-500 truncate mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>

                      <ArrowRight
                        size={15}
                        className={`shrink-0 transition-all duration-200 ${
                          isSelected
                            ? "text-white translate-x-0"
                            : "text-zinc-600 -translate-x-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-zinc-300"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Live Blueprint & Spec Dossier */}
            {selectedProject && (
              <div className="lg:col-span-7 flex">
                <SpotlightCard className="w-full p-5 sm:p-6 bg-[#060607]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedProject.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col justify-between h-full gap-5"
                    >
                      <div className="space-y-4">
                        {/* Dossier Top Telemetry Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-white/[0.08]">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1 mono text-[10px] uppercase tracking-wider text-zinc-200">
                              {tab === "supporting" ? (
                                <FlaskConical size={11} />
                              ) : (
                                <Sparkles size={11} />
                              )}
                              <span>{selectedProject.status}</span>
                            </span>
                            <span className="mono text-[11px] text-zinc-500">
                              #{selectedProject.id}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            {selectedProject.github && (
                              <a
                                href={selectedProject.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 hover:border-white/40 mono text-xs text-zinc-300 hover:text-white transition-colors"
                              >
                                <Github size={12} />
                                <span>Code</span>
                              </a>
                            )}
                            <Link
                              to={`/projects/${selectedProject.slug}`}
                              className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-semibold tracking-tight transition-colors"
                            >
                              <span>Inspect Spec</span>
                              <ArrowUpRight
                                size={13}
                                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </Link>
                          </div>
                        </div>

                        {/* Title + Summary */}
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-1.5">
                            {selectedProject.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                            {selectedProject.description}
                          </p>
                        </div>

                        {/* Connected Architectural Pipeline Schematic */}
                        <BlueprintSchematic project={selectedProject} />
                      </div>

                      {/* Footer: Tech & Evidence Grid */}
                      <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.tech.map((t) => (
                            <span
                              key={t}
                              className="mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-black/50 text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 mono text-[10px] uppercase tracking-wider text-zinc-500 shrink-0">
                          <span>Demonstrates:</span>
                          <span className="text-zinc-300">
                            {selectedProject.showcases.slice(0, 2).join(" · ")}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </SpotlightCard>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SupportingAndRoadmap;
