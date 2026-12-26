import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import {
  DirectionalReveal,
  MagneticButton,
  SpotlightCard,
} from "@/components/lab/MotionPrimitives";
import { contactLinks, profile } from "@/data/profile";

export interface FooterProps {
  onOpenContact?: (presetTopic?: string) => void;
}

const QUICK_TOPICS = [
  "AI & LLM Build",
  "Internship / Role",
  "Freelance / Collab",
  "General",
] as const;

const socialChannels = [
  {
    label: "GitHub",
    handle: "@shaurya-gupta-dev",
    href: contactLinks.github,
    external: true,
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "shaurya-gupta-dev",
    href: contactLinks.linkedin,
    external: true,
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    handle: contactLinks.whatsappDisplay,
    href: contactLinks.whatsappUrl,
    external: true,
    icon: MessageCircle,
  },
  {
    label: "Instagram",
    handle: "@shauryagupta.py",
    href: contactLinks.instagram,
    external: true,
    icon: Instagram,
  },
  {
    label: "Email",
    handle: contactLinks.email,
    href: `mailto:${contactLinks.email}`,
    external: false,
    icon: Mail,
  },
];

const formatIndiaTime = () => {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
};

export const Footer = ({ onOpenContact }: FooterProps) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFooterInView = useInView(footerRef, { amount: 0.22 });

  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(QUICK_TOPICS[0]);
  const [indiaTime, setIndiaTime] = useState<string>(() => formatIndiaTime());
  const [popTick, setPopTick] = useState(0);

  // Scroll-linked subtle horizontal drift on the giant editorial watermark
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [-28, 12]);

  // Keep live IST clock fresh
  useEffect(() => {
    const clockTimer = window.setInterval(() => {
      setIndiaTime(formatIndiaTime());
    }, 30_000);
    return () => window.clearInterval(clockTimer);
  }, []);

  // Trigger "Back to top" pop-up impulse every 3 seconds while user is in the Connect section
  useEffect(() => {
    if (!isFooterInView || prefersReducedMotion) return;

    const initialTimer = window.setTimeout(() => {
      setPopTick((prev) => prev + 1);
    }, 450);

    const interval = window.setInterval(() => {
      setPopTick((prev) => prev + 1);
    }, 3000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [isFooterInView, prefersReducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopied(true);
      toast.success("Email copied", { description: contactLinks.email });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  return (
    <footer
      ref={footerRef}
      id="connect"
      className="relative bg-black border-t border-white/[0.09] pt-20 sm:pt-24 pb-28 md:pb-32 overflow-hidden"
    >
      {/* Subtle monochrome top horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-[min(780px,90vw)] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(255,255,255,0.14), transparent 72%)",
        }}
      />

      <div className="container-custom relative z-10 space-y-14">
        {/* Live Telemetry Header Strip */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-white/[0.09] pb-7">
          <DirectionalReveal direction="left" className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#060607] px-3 py-1">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="mono text-[11px] uppercase tracking-[0.2em] text-zinc-200">
                {profile.availability} · AI &amp; LLM Engineering
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.02] text-white">
              Let&apos;s build{" "}
              <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                together.
              </span>
            </h2>
          </DirectionalReveal>

          <DirectionalReveal
            direction="right"
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            <div className="rounded-full border border-white/[0.1] bg-[#060607] px-4 py-2 mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              <span>{profile.location} · </span>
              <span className="text-zinc-200">{indiaTime} IST</span>
            </div>
          </DirectionalReveal>
        </div>

        {/* Interactive Two-Column Bento Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive Brief Launcher Card */}
          <DirectionalReveal direction="left" className="lg:col-span-7 flex">
            <SpotlightCard className="w-full p-6 sm:p-8 bg-[#060607]">
              <div className="flex flex-col justify-between h-full gap-7">
                <div className="space-y-5">
                  <p className="text-lg sm:text-2xl text-zinc-200 max-w-xl leading-snug font-medium tracking-tight">
                    Open to AI/LLM engineering roles, internships, and high-craft product builds.
                  </p>

                  {/* Interactive Topic Pre-Selector */}
                  <div className="space-y-2.5">
                    <span className="block mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      Select Focus Topic
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TOPICS.map((topic) => {
                        const active = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`relative px-3.5 py-1.5 rounded-full mono text-[11px] transition-colors ${
                              active
                                ? "text-black font-medium"
                                : "border border-white/10 bg-black/50 text-zinc-400 hover:text-white hover:border-white/25"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="footer-topic-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 400,
                                  damping: 32,
                                }}
                                className="absolute inset-0 rounded-full bg-white"
                              />
                            )}
                            <span className="relative z-10">{topic}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                  {onOpenContact ? (
                    <MagneticButton
                      onClick={() => onOpenContact(selectedTopic)}
                      className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-zinc-200 text-black pl-5 pr-2 py-2 text-sm font-semibold tracking-tight transition-colors"
                    >
                      <span>Start Conversation</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <Send className="h-3.5 w-3.5" />
                      </span>
                    </MagneticButton>
                  ) : (
                    <a
                      href={`mailto:${contactLinks.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-black px-5 py-2.5 text-sm font-semibold transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Email</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 hover:bg-white/[0.05] hover:border-white/40 px-4 py-2.5 text-xs sm:text-sm text-zinc-200 transition-colors"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    )}
                    <span className="mono">
                      {copied ? "Copied!" : contactLinks.email}
                    </span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </DirectionalReveal>

          {/* Right: Interactive Channel Matrix */}
          <DirectionalReveal direction="right" className="lg:col-span-5 flex">
            <SpotlightCard className="w-full p-5 sm:p-6 bg-[#060607]">
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-white/[0.08]">
                <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Direct Channels
                </span>
                <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  05 Links
                </span>
              </div>

              <div className="space-y-2">
                {socialChannels.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group/link flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/65 hover:bg-white/[0.04] hover:border-white/25 px-3.5 py-2.5 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 group-hover/link:text-white group-hover/link:border-white/30 transition-colors">
                          <Icon size={14} />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-medium text-white leading-tight">
                            {item.label}
                          </div>
                          <div className="mono text-[11px] text-zinc-500 group-hover/link:text-zinc-300 truncate mt-0.5 transition-colors">
                            {item.handle}
                          </div>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                    </a>
                  );
                })}
              </div>
            </SpotlightCard>
          </DirectionalReveal>
        </div>

        {/* Kinetic Oversized Architectural Watermark */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-4 select-none overflow-hidden">
          <motion.div
            style={prefersReducedMotion ? undefined : { x: watermarkX }}
            className="tracking-[-0.04em] font-semibold leading-[0.9] text-[clamp(2.5rem,7.5vw,5.75rem)] text-white/[0.09] will-change-transform"
          >
            {profile.handle}
          </motion.div>
          <div className="mono text-2xl sm:text-3xl font-semibold text-white/25 shrink-0">
            {profile.brandMark}
          </div>
        </div>

        {/* Bottom Copyright & Every-3-Second Pop-Up Back to Top */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-2 mono">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>·</span>
            <span>{contactLinks.whatsappDisplay}</span>
          </div>

          <div className="relative inline-flex items-center">
            {/* Expanding halo ring on each 3-second pop */}
            {popTick > 0 && !prefersReducedMotion && (
              <motion.span
                key={`ring-${popTick}`}
                aria-hidden="true"
                initial={{ scale: 0.95, opacity: 0.65 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-0 rounded-full border border-white/70"
              />
            )}

            <motion.button
              key={`btn-${popTick}`}
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              initial={false}
              animate={
                popTick > 0 && !prefersReducedMotion
                  ? {
                      y: [0, -10, 0, -4, 0],
                      scale: [1, 1.12, 0.98, 1.05, 1],
                      borderColor: [
                        "rgba(255,255,255,0.2)",
                        "rgba(255,255,255,0.95)",
                        "rgba(255,255,255,0.5)",
                        "rgba(255,255,255,0.8)",
                        "rgba(255,255,255,0.22)",
                      ],
                      boxShadow: [
                        "0 0 0 rgba(255,255,255,0)",
                        "0 8px 28px rgba(255,255,255,0.28)",
                        "0 0 0 rgba(255,255,255,0)",
                      ],
                    }
                  : undefined
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0b0b0e] hover:bg-white hover:text-black px-4 py-2 mono text-xs text-zinc-200 transition-colors"
            >
              <span>Back to top</span>
              <motion.span
                key={`arrow-${popTick}`}
                animate={
                  popTick > 0 && !prefersReducedMotion
                    ? { y: [0, -4, 0] }
                    : undefined
                }
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="inline-flex"
              >
                <ArrowUp size={13} />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
