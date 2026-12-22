import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github, Layers } from "lucide-react";
import { SectionIndex, SpotlightCard } from "@/components/lab/MotionPrimitives";
import { ProjectPlayground } from "@/components/lab/ProjectPlayground";
import { getFlagshipProjects, type PlaygroundType, type Project } from "@/data/projects";

const LazyPlayground = ({
  type,
  compact,
}: {
  type: PlaygroundType;
  compact?: boolean;
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || mounted) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          obs.disconnect();
        }
      },
      { rootMargin: "260px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [mounted]);

  return (
    <div ref={hostRef} className="min-h-[210px]">
      {mounted ? (
        <ProjectPlayground type={type} compact={compact} />
      ) : (
        <div className="h-[210px] rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center mono text-xs text-muted-foreground">
          Initializing interactive simulator...
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({
  status,
  priority,
}: {
  status: Project["status"];
  priority?: string;
}) => {
  const isActiveArch = status === "Active Architecture";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {priority && (
        <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-primary text-primary-foreground font-semibold">
          {priority}
        </span>
      )}
      <span
        className={`mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border ${
          isActiveArch
            ? "bg-amber-500/10 border-amber-400/35 text-amber-300"
            : "bg-white/[0.04] border-white/[0.1] text-foreground/80"
        }`}
      >
        {status}
      </span>
    </div>
  );
};

const FeaturedProjects = () => {
  const flagships = getFlagshipProjects();
  const lead = flagships[0];
  const secondary = flagships.slice(1, 5);

  return (
    <section id="projects" className="section-padding relative scroll-mt-20 cv-auto">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionIndex
            index="02"
            label="FLAGSHIP SYSTEMS"
            title="Production-minded AI & full-stack builds."
            subtitle="Interactive previews below run directly in-browser. Open any card for the full architecture graph and engineering breakdown."
          />

          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 bg-white/[0.02] hover:border-primary/45 hover:text-primary text-sm font-medium transition-colors self-start md:self-auto shrink-0"
          >
            <Layers size={15} className="text-primary" />
            <span>All 12 Projects</span>
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Hybrid Bento Spotlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Lead Flagship (#1 TruthBuy) - Full Width */}
          {lead && (
            <SpotlightCard className="lg:col-span-12 p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <StatusBadge status={lead.status} priority={lead.priority} />
                      <span className="mono text-xs text-muted-foreground">
                        01 / {lead.year}
                      </span>
                    </div>

                    <Link to={`/projects/${lead.slug}`} className="group block">
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors mb-2">
                        {lead.title}
                      </h3>
                    </Link>
                    <p className="mono text-xs text-amber-300/90 mb-4">
                      {lead.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-foreground/75 leading-relaxed mb-6">
                      {lead.description}
                    </p>

                    {lead.showcases.length > 0 && (
                      <div className="mb-6">
                        <div className="mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                          Demonstrates
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {lead.showcases.map((item) => (
                            <span
                              key={item}
                              className="text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.07] text-foreground/80"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {lead.tech.map((t) => (
                        <span
                          key={t}
                          className="mono text-[11px] px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-amber-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/[0.08]">
                      <Link
                        to={`/projects/${lead.slug}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-amber-300 transition-colors"
                      >
                        <span>Case Study &amp; Architecture</span>
                        <ArrowUpRight
                          size={16}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>

                      {lead.github && (
                        <a
                          href={lead.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs mono text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Github size={14} />
                          <span>GitHub</span>
                        </a>
                      )}

                      {lead.demo && (
                        <a
                          href={lead.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs mono text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <ExternalLink size={14} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <LazyPlayground
                    type={lead.playgroundType ?? "truthbuy"}
                    compact
                  />
                </div>
              </div>
            </SpotlightCard>
          )}

          {/* Flagships #2–#5: 2x2 Side-by-Side Bento Cards */}
          {secondary.map((project, idx) => (
            <SpotlightCard
              key={project.id}
              className="lg:col-span-6 p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <StatusBadge
                    status={project.status}
                    priority={project.priority}
                  />
                  <span className="mono text-xs text-muted-foreground">
                    0{idx + 2} / {project.year}
                  </span>
                </div>

                <Link to={`/projects/${project.slug}`} className="group block">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors mb-1.5">
                    {project.title}
                  </h3>
                </Link>
                <p className="mono text-xs text-amber-300/85 mb-3">
                  {project.subtitle}
                </p>
                <p className="text-sm text-foreground/75 leading-relaxed mb-5">
                  {project.description}
                </p>

                {project.playgroundType && (
                  <div className="mb-5">
                    <LazyPlayground type={project.playgroundType} compact />
                  </div>
                )}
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

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-amber-300 transition-colors"
                  >
                    <span>Case Study &amp; Architecture</span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>

                  <div className="flex items-center gap-3">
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
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs mono text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
