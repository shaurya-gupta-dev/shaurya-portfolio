import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MagneticButton, SpotlightCard } from "@/components/lab/MotionPrimitives";
import { contactLinks, profile } from "@/data/profile";

export interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTopic?: string;
}

const INQUIRY_TYPES = [
  "Internship / Role",
  "AI & LLM Build",
  "Freelance / Collab",
  "General",
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface StagedSubmission {
  inquiryType: InquiryType;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  deliveryMode?: "delivered" | "fallback";
  deliveryNote?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

const channelGridItems = [
  {
    label: "GitHub",
    handle: "@shaurya-gupta-dev",
    href: contactLinks.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "/in/shaurya-gupta-dev",
    href: contactLinks.linkedin,
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    handle: contactLinks.whatsappDisplay,
    href: contactLinks.whatsappUrl,
    icon: MessageCircle,
  },
  {
    label: "Instagram",
    handle: "@shauryagupta.py",
    href: contactLinks.instagram,
    icon: Instagram,
  },
];

export const ContactDrawer = ({ open, onOpenChange, initialTopic }: ContactDrawerProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [inquiryType, setInquiryType] = useState<InquiryType>("AI & LLM Build");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [staged, setStaged] = useState<StagedSubmission | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [indiaTime, setIndiaTime] = useState<string>(() => formatIndiaTime());

  useEffect(() => {
    if (!open) return;
    setIndiaTime(formatIndiaTime());
    const timer = window.setInterval(() => {
      setIndiaTime(formatIndiaTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (initialTopic) {
      const matched = INQUIRY_TYPES.find(
        (t) => t.toLowerCase() === initialTopic.toLowerCase(),
      );
      if (matched) {
        setInquiryType(matched);
      } else {
        setInquiryType("AI & LLM Build");
        setSubject(`Regarding ${initialTopic}`);
      }
      setStaged(null);
      setErrors({});
    }
  }, [open, initialTopic]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Add a brief subject or project idea.";
    }
    if (message.trim().length < 10) {
      next.message = "Share a few details (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      toast.error("Please check the highlighted fields.");
      return;
    }

    const baseSubmission: StagedSubmission = {
      inquiryType,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: baseSubmission.inquiryType,
          name: baseSubmission.name,
          email: baseSubmission.email,
          subject: baseSubmission.subject,
          message: baseSubmission.message,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStaged({
          ...baseSubmission,
          deliveryMode: "delivered",
          deliveryNote: "Sent directly to Shaurya's inbox via /api/contact.",
        });
        toast.success("Message delivered to Shaurya!", {
          description: "Your inquiry is in my inbox. I'll reply soon.",
        });
        return;
      }

      if (response.status === 400) {
        toast.error(data.error || "Please check your inputs.");
        return;
      }

      // Unconfigured RESEND_API_KEY (503) or local non-Vercel dev server (404/405)
      setStaged({
        ...baseSubmission,
        deliveryMode: "fallback",
        deliveryNote:
          data.code === "EMAIL_NOT_CONFIGURED"
            ? "Direct mail relay is not configured yet — dispatch via Email, WhatsApp, or Copy below."
            : "Message staged locally — send via Email, WhatsApp, or Copy below.",
      });
      toast.success("Message ready to send", {
        description: "Choose Email, WhatsApp, or Copy below to send right away.",
      });
    } catch {
      setStaged({
        ...baseSubmission,
        deliveryMode: "fallback",
        deliveryNote:
          "Network offline or local preview — send via Email, WhatsApp, or Copy below.",
      });
      toast.success("Message staged and ready to send", {
        description: "Send directly via Email, WhatsApp, or Copy below.",
      });
    } finally {
      setSending(false);
    }
  };

  const formatBody = (sub: StagedSubmission) =>
    [
      `Hi Shaurya,`,
      ``,
      `Inquiry Type: ${sub.inquiryType}`,
      `From: ${sub.name} (${sub.email})`,
      `Subject: ${sub.subject}`,
      ``,
      sub.message,
    ].join("\n");

  const getMailtoUrl = (sub: StagedSubmission) => {
    const mailSubject = encodeURIComponent(`[${sub.inquiryType}] ${sub.subject}`);
    const mailBody = encodeURIComponent(formatBody(sub));
    return `mailto:${contactLinks.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const getWhatsAppUrl = (sub: StagedSubmission) => {
    const text = encodeURIComponent(formatBody(sub));
    return `${contactLinks.whatsappUrl}?text=${text}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard", { description: contactLinks.email });
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  const handleCopyFormatted = async () => {
    if (!staged) return;
    try {
      await navigator.clipboard.writeText(formatBody(staged));
      setCopiedPayload(true);
      toast.success("Formatted message copied");
      window.setTimeout(() => setCopiedPayload(false), 2000);
    } catch {
      toast.error("Unable to copy message");
    }
  };

  const briefLength = message.trim().length;
  const briefReady = briefLength >= 10;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-[540px] bg-black border-l border-white/[0.12] text-white p-0 flex flex-col overflow-hidden"
      >
        {/* Subtle monochrome top horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-full opacity-35"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.16), transparent 72%)",
          }}
        />

        {/* Editorial Header */}
        <div className="relative z-10 p-6 pb-5 border-b border-white/[0.09]">
          <SheetHeader className="text-left space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pr-9">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#060607] px-3 py-1">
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
                <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-200">
                  {profile.availability} · DIRECT CHANNEL
                </span>
              </div>

              <div className="rounded-full border border-white/[0.1] bg-[#060607] px-2.5 py-1 mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                <span>IST · </span>
                <span className="text-zinc-200">{indiaTime}</span>
              </div>
            </div>

            <SheetTitle className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Start a{" "}
              <span className="serif-italic font-normal text-zinc-200 tracking-[-0.01em]">
                conversation.
              </span>
            </SheetTitle>

            <SheetDescription className="text-[13px] text-zinc-400 leading-relaxed">
              Looking for an AI &amp; LLM engineer, full-stack builder, or project collaborator?
              Compose a structured brief below or jump straight to a direct channel.
            </SheetDescription>
          </SheetHeader>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="relative z-10 flex-1 overflow-y-auto p-6 space-y-7">
          <AnimatePresence mode="wait">
            {staged ? (
              <motion.div
                key="staged-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="p-5 sm:p-6 bg-[#060607] border-white/[0.14]">
                  <div className="space-y-5">
                    {/* Receipt Header */}
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.18)]">
                          {staged.deliveryMode === "delivered" ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Sparkles className="h-4 w-4" />
                          )}
                        </span>
                        <div>
                          <p className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                            {staged.deliveryMode === "delivered"
                              ? "DISPATCH CONSOLE // DELIVERED"
                              : "DISPATCH CONSOLE // STAGED"}
                          </p>
                          <p className="text-sm font-semibold text-white tracking-tight mt-0.5">
                            {staged.deliveryMode === "delivered"
                              ? "Sent to inbox · "
                              : "Transmission receipt · "}
                            <span className="mono text-xs font-normal text-zinc-400">
                              {staged.timestamp}
                            </span>
                          </p>
                          {staged.deliveryNote && (
                            <p className="text-[11px] text-zinc-400 mt-1">
                              {staged.deliveryNote}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStaged(null)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-black hover:bg-white/[0.08] hover:border-white/30 px-3 py-1.5 mono text-[10px] uppercase tracking-[0.16em] text-zinc-300 hover:text-white transition-colors"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>EDIT</span>
                      </button>
                    </div>

                    {/* Monochrome Transmission Receipt Payload */}
                    <div className="rounded-xl border border-white/[0.1] bg-black p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                        <span className="mono rounded-full bg-white text-black font-medium px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                          {staged.inquiryType}
                        </span>
                        <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                          {staged.deliveryMode === "delivered"
                            ? "INBOX DELIVERED"
                            : "PAYLOAD VERIFIED"}
                        </span>
                      </div>

                      <div className="space-y-1 text-xs">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                            FROM //
                          </span>
                          <span className="font-medium text-white">{staged.name}</span>
                          <span className="mono text-[11px] text-zinc-400">({staged.email})</span>
                        </div>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                            TO //
                          </span>
                          <span className="mono text-[11px] text-zinc-300">
                            {contactLinks.email}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-white/[0.08] space-y-2">
                        <div>
                          <span className="block mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            SUBJECT
                          </span>
                          <p className="text-sm font-semibold text-white tracking-tight mt-0.5">
                            {staged.subject}
                          </p>
                        </div>

                        <div className="rounded-lg border border-white/[0.07] bg-[#060607] p-3">
                          <p className="text-xs sm:text-[13px] text-zinc-300 whitespace-pre-wrap leading-relaxed">
                            {staged.message}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Dispatch Channels */}
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <MagneticButton
                          as="a"
                          href={getMailtoUrl(staged)}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-black px-4 py-2.5 text-sm font-semibold tracking-tight transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Send via Email</span>
                        </MagneticButton>

                        <MagneticButton
                          as="a"
                          href={getWhatsAppUrl(staged)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/60 bg-black hover:bg-white/[0.05] text-white px-4 py-2.5 text-sm font-medium tracking-tight transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send via WhatsApp</span>
                        </MagneticButton>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleCopyFormatted()}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-black hover:bg-white/[0.06] hover:border-white/30 px-4 py-2.5 mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors"
                      >
                        {copiedPayload ? (
                          <Check className="h-3.5 w-3.5 text-white" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-zinc-400" />
                        )}
                        <span>
                          {copiedPayload ? "Copied Formatted Brief" : "Copy Formatted Brief"}
                        </span>
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ) : (
              <motion.form
                key="form-view"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                {/* Topic Pills with Framer Motion Spring Layout */}
                <div className="space-y-2.5 pb-1">
                  <div className="flex items-center justify-between">
                    <label className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                      00 // INQUIRY TOPIC
                    </label>
                    <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      SELECT ONE
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={`relative px-3.5 py-1.5 rounded-full mono text-[11px] transition-colors ${
                            active
                              ? "text-black font-medium"
                              : "border border-white/[0.11] bg-[#060607] text-zinc-400 hover:text-white hover:border-white/30"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="drawer-topic-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-white"
                            />
                          )}
                          <span className="relative z-10">{type}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 01 // NAME & 02 // EMAIL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block mono text-[10px] uppercase tracking-[0.2em] text-zinc-400"
                    >
                      01 // NAME
                    </label>
                    <Input
                      id="contact-name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      className={`bg-[#060607] rounded-xl text-sm text-white placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white/60 focus-visible:shadow-[0_0_0_1px_rgba(255,255,255,0.22)] transition-all ${
                        errors.name ? "border-rose-400/70" : "border-white/[0.12]"
                      }`}
                    />
                    {errors.name && (
                      <p className="mono text-[10px] text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block mono text-[10px] uppercase tracking-[0.2em] text-zinc-400"
                    >
                      02 // EMAIL
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      className={`bg-[#060607] rounded-xl text-sm text-white placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white/60 focus-visible:shadow-[0_0_0_1px_rgba(255,255,255,0.22)] transition-all ${
                        errors.email ? "border-rose-400/70" : "border-white/[0.12]"
                      }`}
                    />
                    {errors.email && (
                      <p className="mono text-[10px] text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* 03 // SUBJECT */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block mono text-[10px] uppercase tracking-[0.2em] text-zinc-400"
                  >
                    03 // SUBJECT
                  </label>
                  <Input
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    placeholder="e.g. AI Engineering Internship / LLM Router Collaboration"
                    className={`bg-[#060607] rounded-xl text-sm text-white placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white/60 focus-visible:shadow-[0_0_0_1px_rgba(255,255,255,0.22)] transition-all ${
                      errors.subject ? "border-rose-400/70" : "border-white/[0.12]"
                    }`}
                  />
                  {errors.subject && (
                    <p className="mono text-[10px] text-rose-400">{errors.subject}</p>
                  )}
                </div>

                {/* 04 // BRIEF + Live Character Telemetry */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400"
                    >
                      04 // BRIEF
                    </label>
                    <span
                      className={`mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        briefReady ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      {briefLength} CHARS · {briefReady ? "READY" : "MIN 10"}
                    </span>
                  </div>
                  <Textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share context, timeline, or what you're building..."
                    className={`bg-[#060607] rounded-xl text-sm text-white placeholder:text-zinc-600 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white/60 focus-visible:shadow-[0_0_0_1px_rgba(255,255,255,0.22)] transition-all ${
                      errors.message ? "border-rose-400/70" : "border-white/[0.12]"
                    }`}
                  />
                  {errors.message && (
                    <p className="mono text-[10px] text-rose-400">{errors.message}</p>
                  )}
                </div>

                {/* Silent bot honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  aria-hidden="true"
                  className="sr-only"
                />

                {/* Magnetic Primary CTA */}
                <div className="pt-1">
                  <MagneticButton
                    as="button"
                    type="submit"
                    disabled={sending}
                    className="group w-full inline-flex items-center justify-between rounded-full bg-white hover:bg-zinc-200 disabled:opacity-60 text-black pl-5 pr-2 py-2 text-sm font-semibold tracking-tight transition-colors"
                  >
                    <span>{sending ? "Sending Message..." : "Send Message"}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      {sending ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Send className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Direct Channels Dock (2x2 + Full-width Email matching Footer) */}
          <div className="pt-5 border-t border-white/[0.09] space-y-3">
            <div className="flex items-center justify-between">
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Direct Channels
              </p>
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                05 Links
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {channelGridItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2.5 rounded-xl border border-white/[0.09] bg-[#060607] hover:border-white/30 hover:bg-white/[0.04] p-3 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-black text-zinc-300 group-hover:text-white group-hover:border-white/30 transition-colors">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-white leading-tight">
                          {item.label}
                        </p>
                        <p className="mono text-[11px] text-zinc-500 group-hover:text-zinc-300 truncate mt-0.5 transition-colors">
                          {item.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.09] bg-[#060607] hover:border-white/25 p-3.5 transition-colors">
              <a
                href={`mailto:${contactLinks.email}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-black text-white group-hover:border-white/30 transition-colors">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    Email
                  </p>
                  <p className="mono text-xs sm:text-[13px] text-white group-hover:text-zinc-300 transition-colors truncate mt-0.5">
                    {contactLinks.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-black hover:bg-white/[0.08] hover:border-white/30 px-3 py-1.5 mono text-[11px] text-zinc-200 transition-colors"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-white" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                )}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
