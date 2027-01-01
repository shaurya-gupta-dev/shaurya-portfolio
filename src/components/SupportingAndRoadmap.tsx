import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FlaskConical,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  DirectionalReveal,
  MagneticButton,
  SpotlightCard,
} from "@/components/lab/MotionPrimitives";
import {
  getRoadmapProjects,
  getSupportingProjects,
  type Project,
} from "@/data/projects";

type LabTab = "all" | "supporting" | "roadmap";

interface BlueprintStage {
  label: string;
  detail: string;
}

const projectBlueprints: Record<
  string,
  { code: string; stages: BlueprintStage[] }
> = {
  "07": {
    code: "PIPE // 07-R1",
    stages: [
      { label: "Prompt", detail: "Multi-turn CLI" },
      { label: "DeepSeek-R1", detail: "HF Inference" },
      { label: "<think>", detail: "Reasoning Trace" },
      { label: "Output", detail: "Verified Reply" },
    ],
  },
  "08": {
    code: "PIPE // 08-ASR",
    stages: [
      { label: "Audio In", detail: "Mic Stream" },
      { label: "Porcupine", detail: "Wake Trigger" },
      { label: "Whisper", detail: "Speech → Text" },
      { label: "TTS", detail: "Voice Reply" },
    ],
  },
  "09": {
    code: "SUITE // 09-GEN",
    stages: [
      { label: "Brief", detail: "Topic / Draft" },
      { label: "Captions", detail: "Tone Hooks" },
      { label: "Hashtags", detail: "Niche Tags" },
      { label: "Scripts", detail: "Video Polish" },
    ],
  },
  "10": {
    code: "OPS // 10-AWS",
    stages: [
      { label: "Targets", detail: "Endpoints & IAM" },
      { label: "Probe", detail: "Drift Scan" },
      { label: "Diagnose", detail: "Error Trace" },
      { label: "Verify", detail: "Health Pass" },
    ],
  },
  "11": {
    code: "PIPE // 11-EVL",
    stages: [
      { label: "Suite", detail: "Test Prompts" },
      { label: "Runner", detail: "Batch LLM Call" },
      { label: "Validator", detail: "JSON Schema" },
      { label: "Scorecard", detail: "Pass Matrix" },
    ],
  },
  "12": {
    code: "GIS // 12-SIH",
    stages: [
      { label: "NDEM / Bhuvan", detail: "Satellite Feeds" },
      { label: "NDMA Layers", detail: "Hazard Zones" },
      { label: "Spatial Join", detail: "Risk Scoring" },
      { label: "Triage Map", detail: "Crisis View" },
    ],
  },
  "13": {
    code: "VEC // 13-MEM",
    stages: [
      { label: "Corpus", detail: "Chunk Split" },
      { label: "Embed", detail: "Dense Vectors" },
      { label: "FAISS", detail: "Cosine Top-K" },
      { label: "Recall", detail: "Ranked Memory" },
    ],
  },
  "14": {
    code: "UI // 14-SSE",
    stages: [
      { label: "Prompt", detail: "Client Turn" },
      { label: "Flask SSE", detail: "Chunk Stream" },
      { label: "Buffer", detail: "Token Parser" },
      { label: "Viewport", detail: "Live Render" },
    ],
  },
  "15": {
    code: "CLI // 15-CTX",
    stages: [
      { label: "Repo Tree", detail: "Ignore Rules" },
      { label: "Counter", detail: "Token Budget" },
      { label: "Ranker", detail: "Core Priority" },
      { label: "Bundle", detail: "Prompt Pack" },
    ],
  },
  "16": {
    code: "RAG // 16-DOC",
    stages: [
      { label: "PDFs", detail: "Semantic Chunk" },
      { label: "Hybrid", detail: "Dense + Filter" },
      { label: "Eval", detail: "Recall Check" },
      { label: "Answer", detail: "Page Citations" },
    ],
  },
  "17": {
    code: "GRAPH // 17-MAS",
    stages: [
      { label: "Planner", detail: "Task Graph" },
      { label: "Workers", detail: "Tool Dispatch" },
      { label: "Critic", detail: "Quality Gate" },
      { label: "Dossier", detail: "Typed Report" },
    ],
  },
  "18": {
    code: "LAB // 18-ML",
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
      className="relative rounded-xl border border-white/[0.08] bg-black/80 p-3.5 sm:p-4 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
          {blueprint.code}
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
          4-Stage Topology
        </span>
      </div>

      {/* Connected Pipeline Nodes */}
      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
        {blueprint.stages.map((stage, idx) => (
          <div key={stage.label} className="relative flex items-center">
            <div className="w-full rounded-lg border border-white/[0.11] bg-[#070709]/95 px-2.5 py-2">
              <div className="flex items-center justify-between gap-1 mb-0.5">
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
                className="hidden sm:flex items-center justify-center -mr-2 ml-0.5 text-white/30 shrink-0 z-10"
              >
                <ArrowRight size={11} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const SupportingAndRoadmap = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const streamRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const supporting = useMemo(() => getSupportingProjects(), []);
  const roadmap = useMemo(() => getRoadmapProjects(), []);
  const allBuilds = useMemo(
    () => [...supporting, ...roadmap],
    [supporting, roadmap]
  );

  const [tab, setTab] = useState<LabTab>("all");

  const activeItems = useMemo(() => {
    if (tab === "supporting") return supporting;
    if (tab === "roadmap") return roadmap;
    return allBuilds;
  }, [tab, supporting, roadmap, allBuilds]);

  // Left sticky depth spine scroll tracking (matches Notes & Essays)
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start 20%", "end 85%"],
  });

  // Right vertical stream laser + traveling beacon tracking (matches Timeline)
  const { scrollYProgress: streamProgress } = useScroll({
    target: streamRef,
    offset: ["start 75%", "end 65%"],
  });
  const beaconTop = useTransform(streamProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="lab"
      className="section-padding relative bg-black scroll-mt-20"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Anchor (stays pinned while builds scroll upward) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 z-10">
            <DirectionalReveal direction="left" className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                  <span
                    className="h-1 w-1 rounded-full bg-white"
                    aria-hidden="true"
                  />
                  <span>Experiments &amp; next in queue</span>
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-[3.1rem] font-semibold tracking-[-0.035em] leading-[1.02] text-white">
                  Prototypes{" "}
                  <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                    &amp; R&amp;D.
                  </span>
                </h2>
              </div>

              {/* Vertical Scroll Depth Spine + Telemetry + Filter Pills */}
              <div className="relative pl-4 border-l border-white/[0.12] space-y-4">
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    style={{ scaleY: sectionProgress }}
                    className="absolute -left-[1px] top-0 bottom-0 w-[1.5px] bg-white origin-top will-change-transform"
                  />
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-200">
                    <FlaskConical size={12} />
                    <span>
                      {String(supporting.length).padStart(2, "0")} Demo Builds
                    </span>
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu size={12} />
                    <span>
                      {String(roadmap.length).padStart(2, "0")} R&amp;D Next
                    </span>
                  </span>
                </div>

                {/* Interactive Category Filter */}
                <div
                  role="tablist"
                  aria-label="Filter prototypes and R&D"
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {(
                    [
                      { id: "all", label: `All (${allBuilds.length})` },
                      {
                        id: "supporting",
                        label: `Demo Builds (${supporting.length})`,
                      },
                      {
                        id: "roadmap",
                        label: `R&D Next (${roadmap.length})`,
                      },
                    ] as const
                  ).map((item) => {
                    const isActive = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setTab(item.id)}
                        className={`relative px-3.5 py-1.5 rounded-full mono text-[11px] transition-colors ${
                          isActive
                            ? "text-black font-medium"
                            : "text-zinc-400 hover:text-white border border-white/10"
                        }`}
                      >
                        {isActive && (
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
              </div>

              <div className="pt-1">
                <Link to="/projects" className="inline-block">
                  <MagneticButton
                    as="div"
                    className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-black font-semibold text-xs sm:text-sm tracking-tight hover:bg-zinc-200 transition-colors"
                  >
                    <span>All Systems</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <Layers size={13} />
                    </span>
                  </MagneticButton>
                </Link>
              </div>
            </DirectionalReveal>
          </div>

          {/* Right Scroll-Driven Prototype & R&D Stream (Timeline laser + Notes cards) */}
          <div className="lg:col-span-7">
            <div ref={streamRef} className="relative">
              {/* Spine Hairline Track */}
              <div
                aria-hidden="true"
                className="absolute left-3 md:left-4 top-3 bottom-3 w-px bg-white/[0.1]"
              />

              {/* GPU-composited White Progress Laser */}
              <motion.div
                aria-hidden="true"
                style={
                  prefersReducedMotion ? undefined : { scaleY: streamProgress }
                }
                className="absolute left-3 md:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-white via-white to-white/60 origin-top will-change-transform"
              />

              {/* Traveling Beacon Tip */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ top: beaconTop }}
                  className="pointer-events-none absolute left-3 md:left-4 -translate-x-1/2 -translate-y-1/2 z-10 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)]"
                />
              )}

              <div className="space-y-5 sm:space-y-6">
                <AnimatePresence mode="popLayout" initial={false}>
                  {activeItems.map((project, index) => {
                    const isRoadmap = project.tier === "roadmap";

                    return (
                      <motion.div
                        key={project.slug}
                        layout
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 18 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : {
                                opacity: 0,
                                y: -10,
                                transition: { duration: 0.16, ease: "easeIn" },
                              }
                        }
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(index * 0.04, 0.16),
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group/build relative pl-9 md:pl-11"
                      >
                        {/* Spine Node */}
                        <div
                          aria-hidden="true"
                          className="absolute left-3 md:left-4 top-7 -translate-x-1/2 z-10 flex items-center"
                        >
                          <div
                            className={`h-[20px] w-[20px] rounded-full border flex items-center justify-center bg-black transition-colors duration-200 ${
                              isRoadmap
                                ? "border-dashed border-white/35 group-hover/build:border-white/80"
                                : "border-white/30 group-hover/build:border-white shadow-[0_0_12px_rgba(255,255,255,0.12)]"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-zinc-500 group-hover/build:bg-white transition-colors duration-200" />
                          </div>
                        </div>

                        {/* Horizontal Tap-Line Bridge */}
                        <span
                          aria-hidden="true"
                          className="hidden md:block absolute left-6 top-[37px] h-px w-5 bg-white/15 group-hover/build:bg-white/45 transition-colors duration-200"
                        />

                        <SpotlightCard className="p-5 sm:p-6 bg-[#060607] hover:border-white/25 transition-colors duration-200">
                          <div className="space-y-4">
                            {/* Top Telemetry Row */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-white/[0.08]">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="serif-italic text-xl sm:text-2xl leading-none text-zinc-500 group-hover/build:text-zinc-200 transition-colors select-none">
                                  {project.id}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 mono text-[10px] uppercase tracking-wider ${
                                    isRoadmap
                                      ? "border-dashed border-white/20 text-zinc-300 bg-transparent"
                                      : "border-white/15 bg-white/[0.04] text-zinc-200"
                                  }`}
                                >
                                  {isRoadmap ? (
                                    <Sparkles size={10} />
                                  ) : (
                                    <FlaskConical size={10} />
                                  )}
                                  <span>
                                    {isRoadmap ? "R&D Next" : "Demo Build"}
                                  </span>
                                </span>
                                <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                                  {project.year}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                {project.github && (
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/15 hover:border-white/40 mono text-[11px] text-zinc-300 hover:text-white transition-colors"
                                  >
                                    <Github size={11} />
                                    <span>Code</span>
                                  </a>
                                )}
                                <Link
                                  to={`/projects/${project.slug}`}
                                  className="group/btn inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-black hover:bg-zinc-200 text-[11px] font-semibold tracking-tight transition-colors"
                                >
                                  <span>Inspect</span>
                                  <ArrowUpRight
                                    size={12}
                                    className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                  />
                                </Link>
                              </div>
                            </div>

                            {/* Title + Subtitle + Concise Description */}
                            <div>
                              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover/build:text-zinc-100 transition-colors">
                                {project.title}
                              </h3>
                              <p className="mono text-[11px] text-zinc-400 mt-0.5 mb-2">
                                {project.subtitle}
                              </p>
                              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                                {project.description}
                              </p>
                            </div>

                            {/* 4-Stage Pipeline Schematic */}
                            <BlueprintSchematic project={project} />

                            {/* Bottom Tech & Evidence Bar */}
                            <div className="pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                              <div className="flex flex-wrap gap-1.5">
                                {project.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="mono text-[10px] px-2.5 py-0.5 rounded-full border border-white/10 bg-black/50 text-zinc-300"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>

                              <div className="mono text-[10px] uppercase tracking-wider text-zinc-500 shrink-0">
                                {project.showcases.slice(0, 2).join(" · ")}
                              </div>
                            </div>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportingAndRoadmap;
