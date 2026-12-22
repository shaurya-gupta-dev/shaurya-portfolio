import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { SectionIndex, SpotlightCard } from "@/components/lab/MotionPrimitives";
import {
  contactLinks,
  practicalEvidence,
  profile,
  skillCategories,
} from "@/data/profile";

const formatIST = (date: Date) => {
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);

  const day = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);

  return { time, day };
};

const isEvidenceSkill = (skillName: string) => {
  const normalized = skillName.toLowerCase();
  return practicalEvidence.some(
    (ev) =>
      normalized.includes(ev.toLowerCase()) ||
      (normalized.includes("speech") && ev.toLowerCase().includes("whisper")) ||
      (normalized.includes("llm api") && ev.toLowerCase().includes("deepseek"))
  );
};

const AboutBento = () => {
  const [now, setNow] = useState(() => new Date());
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(
    skillCategories[0]?.id ?? "ai-llm"
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { time, day } = formatIST(now);
  const activeCategory =
    skillCategories.find((c) => c.id === activeCategoryId) ?? skillCategories[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard", {
        description: contactLinks.email,
      });
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionIndex
          index="01"
          label="ABOUT & CAPABILITIES"
          title="Systems-first AI & full-stack engineering."
          subtitle="Designing practical LLM applications, semantic vector search pipelines, and crisp web products that work under real constraints."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Identity & Story (col-span-7) */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="mono text-xs uppercase tracking-widest text-primary">
                  Engineer Profile
                </span>
                <span className="mono text-xs text-muted-foreground">
                  {profile.brandMark} · {profile.handle}
                </span>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-foreground/80 leading-relaxed">
                {profile.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4">
              {profile.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg bg-white/[0.02] border border-white/[0.06] px-4 py-3"
                >
                  <div className="mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                    {fact.label}
                  </div>
                  <div className="text-sm font-medium text-foreground">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 2: Live India Time & Availability (col-span-5) */}
          <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-2 mono text-xs uppercase tracking-widest text-muted-foreground">
                  <Clock size={13} className="text-primary" />
                  <span>Local Telemetry</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 mono text-[11px] text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {profile.availability}
                </span>
              </div>

              <div className="rounded-xl bg-black/40 border border-white/[0.08] p-5 mb-6">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="mono text-3xl sm:text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                    {time}
                  </span>
                  <span className="mono text-xs text-primary uppercase tracking-wider">
                    IST · UTC+5:30
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mono">
                  <span>{day}</span>
                  <span className="inline-flex items-center gap-1 text-foreground/75">
                    <MapPin size={12} className="text-primary" />
                    {profile.location}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Available for AI/LLM engineering internships, full-stack product
                builds, and high-ownership technical collaborations.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-primary/40 transition-colors text-left"
              >
                <div className="min-w-0">
                  <div className="mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Direct Email
                  </div>
                  <div className="mono text-xs sm:text-sm text-foreground truncate">
                    {contactLinks.email}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/25 text-primary mono text-[11px] shrink-0">
                  {copiedEmail ? (
                    <>
                      <Check size={12} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-4 py-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-primary/40 transition-colors text-sm text-foreground/90 hover:text-primary"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github size={15} />
                    <span>GitHub</span>
                  </span>
                  <ExternalLink size={13} className="text-muted-foreground" />
                </a>

                <a
                  href={contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-4 py-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-primary/40 transition-colors text-sm text-foreground/90 hover:text-primary"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                  </span>
                  <ExternalLink size={13} className="text-muted-foreground" />
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Interactive 5-Tier Skills Matrix (col-span-12) */}
          <div id="skills" className="lg:col-span-12 scroll-mt-24">
            <SpotlightCard tilt={false} className="p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div>
                  <div className="mono text-xs uppercase tracking-widest text-primary mb-1.5">
                    5-Tier Capability Matrix
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                    Technical Stack &amp; Active R&amp;D
                  </h3>
                </div>

                {/* Practical Evidence Highlight Strip */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 mono text-[11px] text-amber-300 mr-1">
                    <Sparkles size={12} className="text-primary" />
                    <span>Field-tested:</span>
                  </span>
                  {practicalEvidence.map((ev) => (
                    <span
                      key={ev}
                      className="mono text-[11px] px-2.5 py-1 rounded-md bg-primary/10 border border-primary/25 text-amber-200"
                    >
                      {ev}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category Tabs with Framer Motion layoutId */}
              <div
                role="tablist"
                aria-label="Skill categories"
                className="flex flex-wrap gap-2 py-5"
              >
                {skillCategories.map((category) => {
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        isActive
                          ? "text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground bg-white/[0.02] border border-white/[0.07]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-tab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-primary shadow-[0_0_24px_-6px_rgba(245,158,11,0.5)]"
                        />
                      )}
                      <span className="relative z-10">{category.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Category Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                    <p className="text-sm text-muted-foreground max-w-2xl">
                      {activeCategory.description}
                    </p>
                    <span className="mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-foreground/80 self-start sm:self-auto shrink-0">
                      {activeCategory.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeCategory.items.map((skill) => {
                      const highlighted = isEvidenceSkill(skill.name);
                      return (
                        <div
                          key={skill.name}
                          className={`group rounded-lg px-4 py-3.5 border transition-all duration-200 ${
                            highlighted
                              ? "bg-primary/[0.06] border-primary/30 hover:border-primary/60"
                              : "bg-white/[0.02] border-white/[0.07] hover:border-white/20 hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                              {skill.name}
                            </span>
                            {highlighted && (
                              <span className="mono text-[10px] uppercase tracking-wider text-primary shrink-0">
                                Verified
                              </span>
                            )}
                          </div>
                          {skill.note && (
                            <p className="text-xs text-muted-foreground mt-1 group-hover:text-foreground/75 transition-colors">
                              {skill.note}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBento;
