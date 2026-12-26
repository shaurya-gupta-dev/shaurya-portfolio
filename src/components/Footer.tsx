import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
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

const CuteSmileFace = ({ reducedMotion }: { reducedMotion: boolean | null }) => (
  <motion.span
    className="inline-flex items-center justify-center gap-1.5 text-white"
    initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: 5 }}
    animate={
      reducedMotion
        ? { opacity: 1, scale: 1, y: 0 }
        : {
            opacity: 1,
            scale: [0.78, 1.14, 1],
            y: 0,
            rotate: [0, -6, 5, 0],
          }
    }
    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.75, y: -4 }}
    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
  >
    <motion.svg
      width="24"
      height="20"
      viewBox="0 0 26 22"
      fill="none"
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { y: [0, -1.5, 0], rotate: [-2, 2, -2] }
      }
      transition={{
        duration: 1.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="shrink-0"
    >
      {/* Cute happy arch eyes (^ ^) */}
      <path
        d="M5.5 9.2Q8.2 6.2 10.9 9.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15.1 9.2Q17.8 6.2 20.5 9.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Rosy monochrome cheek blush dots */}
      <circle cx="5.4" cy="12.6" r="1.45" fill="currentColor" fillOpacity="0.32" />
      <circle cx="20.6" cy="12.6" r="1.45" fill="currentColor" fillOpacity="0.32" />
      {/* Warm happy smile */}
      <path
        d="M8.6 13.6Q13 18.2 17.4 13.6"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      {/* Tiny joyful twinkle dot */}
      <circle cx="23.5" cy="4.2" r="1" fill="currentColor" fillOpacity="0.75" />
    </motion.svg>
  </motion.span>
);

export const Footer = ({ onOpenContact }: FooterProps) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFooterInView = useInView(footerRef, { amount: 0.2 });
  const popControls = useAnimationControls();
  const arrowControls = useAnimationControls();

  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(QUICK_TOPICS[0]);
  const [indiaTime, setIndiaTime] = useState<string>(() => formatIndiaTime());
  const [popTick, setPopTick] = useState(0);
  const [isTopHovered, setIsTopHovered] = useState(false);

  // Scroll-linked subtle horizontal drift on the editorial watermark
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [-24, 10]);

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

    const triggerPop = () => {
      setPopTick((prev) => prev + 1);
      void popControls.start({
        y: [0, -12, 0, -5, 0],
        scale: [1, 1.13, 0.98, 1.05, 1],
        borderColor: [
          "rgba(255,255,255,0.22)",
          "rgba(255,255,255,0.98)",
          "rgba(255,255,255,0.5)",
          "rgba(255,255,255,0.85)",
          "rgba(255,255,255,0.22)",
        ],
        boxShadow: [
          "0 0 0 rgba(255,255,255,0)",
          "0 10px 30px rgba(255,255,255,0.32)",
          "0 2px 10px rgba(255,255,255,0.12)",
          "0 6px 20px rgba(255,255,255,0.2)",
          "0 0 0 rgba(255,255,255,0)",
        ],
        transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
      });
      void arrowControls.start({
        y: [0, -4, 0, -2, 0],
        transition: { duration: 0.58, ease: "easeOut" },
      });
    };

    const initialTimer = window.setTimeout(triggerPop, 450);
    const interval = window.setInterval(triggerPop, 3000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [isFooterInView, prefersReducedMotion, popControls, arrowControls]);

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
      className="relative min-h-[100dvh] flex flex-col justify-between bg-black border-t border-white/[0.09] pt-16 sm:pt-20 pb-20 sm:pb-24 overflow-hidden"
    >
      {/* Subtle monochrome top horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-32 w-[min(780px,90vw)] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(255,255,255,0.14), transparent 72%)",
        }}
      />

      <div className="container-custom relative z-10 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
        {/* Compact Top Live Telemetry Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-white/[0.09] pb-4">
          <DirectionalReveal direction="left" className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#060607] px-2.5 py-1">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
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
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-200">
                {profile.availability} · AI &amp; LLM Engineering
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.035em] leading-[1.02] text-white">
              Let&apos;s build{" "}
              <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                together.
              </span>
            </h2>
          </DirectionalReveal>

          <DirectionalReveal
            direction="right"
            className="flex flex-wrap items-center gap-2.5 shrink-0"
          >
            <div className="rounded-full border border-white/[0.1] bg-[#060607] px-3.5 py-1.5 mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              <span>{profile.location} · </span>
              <span className="text-zinc-200">{indiaTime} IST</span>
            </div>
          </DirectionalReveal>
        </div>

        {/* Compact 2-Column Bento Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Left: Interactive Brief Launcher Card */}
          <DirectionalReveal direction="left" className="lg:col-span-7 flex">
            <SpotlightCard className="w-full p-5 sm:p-6 bg-[#060607]">
              <div className="flex flex-col justify-between h-full gap-4">
                <div className="space-y-3.5">
                  <p className="text-base sm:text-xl text-zinc-100 max-w-xl leading-snug font-medium tracking-tight">
                    Open to AI/LLM engineering roles, internships, and high-craft product builds.
                  </p>

                  {/* Architectural Prompt Terminal / Signal Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-black/70 px-3 py-2">
                    <div className="flex items-center gap-2 min-w-0 mono text-[11px] text-zinc-400 truncate">
                      <span className="text-zinc-500 select-none">$</span>
                      <span className="text-zinc-300 truncate">
                        init brief --focus=&quot;{selectedTopic}&quot;
                      </span>
                    </div>
                    <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 shrink-0">
                      Reply &lt; 12h
                    </span>
                  </div>

                  {/* Interactive Topic Pre-Selector */}
                  <div className="space-y-2">
                    <span className="block mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      Select Focus Topic
                    </span>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {QUICK_TOPICS.map((topic) => {
                        const active = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`relative px-3 py-1 rounded-full mono text-[11px] transition-colors ${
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
                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/[0.08]">
                  {onOpenContact ? (
                    <MagneticButton
                      onClick={() => onOpenContact(selectedTopic)}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-zinc-200 text-black pl-4 pr-1.5 py-1.5 text-xs sm:text-sm font-semibold tracking-tight transition-colors"
                    >
                      <span>Start Conversation</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <Send className="h-3 w-3" />
                      </span>
                    </MagneticButton>
                  ) : (
                    <a
                      href={`mailto:${contactLinks.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-black px-4 py-2 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Email</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 hover:bg-white/[0.05] hover:border-white/40 px-3.5 py-1.5 text-xs text-zinc-200 transition-colors"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    )}
                    <span className="mono truncate max-w-[210px] sm:max-w-none">
                      {copied ? "Copied!" : contactLinks.email}
                    </span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </DirectionalReveal>

          {/* Right: Interactive 2x2 + 1 Channel Matrix */}
          <DirectionalReveal direction="right" className="lg:col-span-5 flex">
            <SpotlightCard className="w-full p-4 sm:p-5 bg-[#060607]">
              <div className="flex flex-col justify-between h-full">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.08]">
                  <span className="mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    Direct Channels
                  </span>
                  <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    05 Links
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {socialChannels.map((item) => {
                    const Icon = item.icon;
                    const isEmail = item.label === "Email";
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className={`group/link flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/65 hover:bg-white/[0.04] hover:border-white/25 px-3 py-2.5 transition-colors duration-200 min-w-0 ${
                          isEmail ? "col-span-2" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 group-hover/link:text-white group-hover/link:border-white/30 transition-colors">
                            <Icon size={13} />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-white leading-tight truncate">
                              {item.label}
                            </div>
                            <div className="mono text-[10px] text-zinc-500 group-hover/link:text-zinc-300 truncate mt-0.5 transition-colors">
                              {item.handle}
                            </div>
                          </div>
                        </div>

                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </DirectionalReveal>
        </div>

        {/* Compact Bottom Stage: Watermark + Copyright & Every-3-Second Pop-Up Back to Top */}
        <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
          <div className="flex items-end justify-between gap-4 select-none overflow-hidden">
            <motion.div
              style={prefersReducedMotion ? undefined : { x: watermarkX }}
              className="tracking-[-0.04em] font-semibold leading-[0.9] text-[clamp(2rem,5.2vw,4rem)] text-white/[0.09] will-change-transform whitespace-nowrap"
            >
              {profile.handle}
            </motion.div>
            <div className="mono text-lg sm:text-2xl font-semibold text-white/25 shrink-0 leading-none">
              {profile.brandMark}
            </div>
          </div>

          <div className="pt-2.5 border-t border-white/[0.06] flex flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-zinc-500">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mono min-w-0">
              <span>
                © {new Date().getFullYear()} {profile.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{contactLinks.whatsappDisplay}</span>
            </div>

            <div className="relative inline-flex items-center shrink-0">
              {/* Expanding halo ring on each 3-second pop */}
              {popTick > 0 && !prefersReducedMotion && (
                <motion.span
                  key={`ring-${popTick}`}
                  aria-hidden="true"
                  initial={{ scale: 0.95, opacity: 0.7 }}
                  animate={{ scale: 1.65, opacity: 0 }}
                  transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-white/75"
                />
              )}

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                className="inline-flex"
              >
                <motion.button
                  type="button"
                  aria-label="Back to top"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  onMouseEnter={() => setIsTopHovered(true)}
                  onMouseLeave={() => setIsTopHovered(false)}
                  animate={popControls}
                  whileTap={{ scale: 0.96 }}
                  className="group relative grid place-items-center rounded-full border border-white/20 bg-[#0b0b0e] hover:border-white/60 hover:bg-[#111115] hover:shadow-[0_0_24px_rgba(255,255,255,0.16)] px-3.5 py-1.5 mono text-[11px] sm:text-xs text-zinc-200 transition-colors"
                >
                  {/* Invisible spacer preserves exact resting pill width during hover swap */}
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 inline-flex items-center gap-1.5 opacity-0 pointer-events-none select-none"
                  >
                    <span>Back to top</span>
                    <ArrowUp size={12} />
                  </span>

                  <AnimatePresence mode="wait" initial={false}>
                    {isTopHovered ? (
                      <span
                        key="smile"
                        className="col-start-1 row-start-1 inline-flex items-center justify-center"
                      >
                        <CuteSmileFace reducedMotion={prefersReducedMotion} />
                      </span>
                    ) : (
                      <motion.span
                        key="label"
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 4 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, y: -4 }
                        }
                        transition={{ duration: 0.16 }}
                        className="col-start-1 row-start-1 inline-flex items-center gap-1.5"
                      >
                        <span>Back to top</span>
                        <motion.span
                          animate={arrowControls}
                          className="inline-flex"
                        >
                          <ArrowUp size={12} />
                        </motion.span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
