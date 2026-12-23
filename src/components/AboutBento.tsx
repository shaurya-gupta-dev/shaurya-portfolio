import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink, Github, Linkedin } from "lucide-react";
import { toast } from "sonner";
import {
  DirectionalReveal,
  SectionIndex,
} from "@/components/lab/MotionPrimitives";
import {
  contactLinks,
  profile,
  skillCategories,
} from "@/data/profile";

const AboutBento = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(
    skillCategories[0]?.id ?? "ai-llm"
  );

  const activeCategory =
    skillCategories.find((c) => c.id === activeCategoryId) ?? skillCategories[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopiedEmail(true);
      toast.success("Email copied", { description: contactLinks.email });
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <section id="about" className="section-padding relative cv-auto">
      <div className="container-custom">
        <SectionIndex
          index="02"
          label="ABOUT & CAPABILITIES"
          title="Built for practical intelligence."
          subtitle="Combining AI & LLM engineering with clean full-stack product craft."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Concise Bio & Direct Links */}
          <DirectionalReveal direction="left" className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {profile.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {profile.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between py-3.5 text-sm"
                >
                  <span className="mono text-xs uppercase tracking-wider text-zinc-500">
                    {fact.label}
                  </span>
                  <span className="text-white font-medium">{fact.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-xs mono text-white transition-colors"
              >
                {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedEmail ? "Copied" : contactLinks.email}</span>
              </button>

              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-xs mono text-zinc-300 hover:text-white transition-colors"
              >
                <Github size={13} />
                <span>GitHub</span>
                <ExternalLink size={11} />
              </a>

              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-xs mono text-zinc-300 hover:text-white transition-colors"
              >
                <Linkedin size={13} />
                <span>LinkedIn</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </DirectionalReveal>

          {/* Right: Clean Framer layoutId Tabbed Skills Explorer */}
          <DirectionalReveal
            id="skills"
            direction="right"
            className="lg:col-span-7 scroll-mt-24"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-[#060607] p-6 sm:p-8">
              <div
                role="tablist"
                aria-label="Skill categories"
                className="flex flex-wrap gap-1.5 pb-6 border-b border-white/[0.08]"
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
                      className={`relative px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                        isActive
                          ? "text-black"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-pill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{category.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="mono text-[11px] uppercase tracking-widest text-zinc-400">
                      {activeCategory.badge}
                    </span>
                    <span className="mono text-[11px] text-zinc-500">
                      {activeCategory.items.length} capabilities
                    </span>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {activeCategory.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y sm:divide-y-0 border-t border-white/[0.08]">
                    {activeCategory.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="py-3.5 sm:border-b border-white/[0.08] flex flex-col justify-center"
                      >
                        <span className="text-sm font-medium text-white">
                          {skill.name}
                        </span>
                        {skill.note && (
                          <span className="text-xs text-zinc-500 mt-0.5">
                            {skill.note}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutBento;
