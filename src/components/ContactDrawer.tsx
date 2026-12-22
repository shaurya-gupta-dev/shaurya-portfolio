import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  ArrowUpRight,
  RotateCcw,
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
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactDrawer = ({ open, onOpenChange, initialTopic }: ContactDrawerProps) => {
  const [inquiryType, setInquiryType] = useState<InquiryType>("AI & LLM Build");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [staged, setStaged] = useState<StagedSubmission | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      toast.error("Please check the highlighted fields.");
      return;
    }

    const submission: StagedSubmission = {
      inquiryType,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setStaged(submission);
    toast.success("Message staged and ready to send", {
      description: "Send directly via Email, WhatsApp, or Copy below.",
    });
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

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-[520px] bg-[#08090d] border-l border-white/[0.1] text-[#f3efe6] p-0 flex flex-col"
      >
        <div className="p-6 pb-4 border-b border-white/[0.08]">
          <SheetHeader className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="mono text-[11px] uppercase tracking-[0.16em] text-primary">
                {profile.availability} · Direct Channel
              </span>
            </div>
            <SheetTitle className="text-2xl font-semibold tracking-tight text-[#f3efe6]">
              Start a conversation
            </SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              Looking for an AI &amp; LLM Engineer, full-stack builder, or project collaborator?
              Compose below or jump straight to a direct channel.
            </SheetDescription>
          </SheetHeader>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-7">
          <AnimatePresence mode="wait">
            {staged ? (
              <motion.div
                key="staged-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="rounded-xl border border-primary/35 bg-primary/[0.06] p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#f3efe6]">Message staged</p>
                        <p className="mono text-[11px] text-muted-foreground">
                          Ready for dispatch · {staged.timestamp}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStaged(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] px-3 py-1 text-xs text-muted-foreground hover:text-[#f3efe6] transition-colors"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                  </div>

                  <div className="rounded-lg border border-white/[0.08] bg-[#070709]/80 p-4 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mono rounded bg-primary/15 px-2 py-0.5 text-[11px] text-primary">
                        {staged.inquiryType}
                      </span>
                      <span className="text-muted-foreground">from</span>
                      <span className="font-medium text-[#f3efe6]">{staged.name}</span>
                      <span className="mono text-muted-foreground">({staged.email})</span>
                    </div>
                    <p className="text-sm font-medium text-[#f3efe6] pt-1">{staged.subject}</p>
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                      {staged.message}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getMailtoUrl(staged)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-accent text-primary-foreground px-4 py-2.5 text-sm font-semibold transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
                    </a>
                    <a
                      href={getWhatsAppUrl(staged)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 px-4 py-2.5 text-sm font-medium transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCopyFormatted()}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] px-4 py-2 text-xs text-[#f3efe6]/85 transition-colors"
                  >
                    {copiedPayload ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                    <span>{copiedPayload ? "Copied formatted inquiry" : "Copy formatted message"}</span>
                  </button>
                </div>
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
                {/* Inquiry Type Pills */}
                <div className="space-y-2">
                  <label className="mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Inquiry Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all border ${
                            active
                              ? "border-primary bg-primary/15 text-primary shadow-[0_0_20px_-6px_rgba(245,158,11,0.45)]"
                              : "border-white/[0.09] bg-white/[0.02] text-muted-foreground hover:text-[#f3efe6] hover:border-white/[0.18]"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium text-[#f3efe6]/85">
                      Name
                    </label>
                    <Input
                      id="contact-name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      className="bg-white/[0.03] border-white/[0.1] focus-visible:ring-primary/60 text-sm"
                    />
                    {errors.name && <p className="text-[11px] text-rose-400">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium text-[#f3efe6]/85">
                      Email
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
                      className="bg-white/[0.03] border-white/[0.1] focus-visible:ring-primary/60 text-sm"
                    />
                    {errors.email && <p className="text-[11px] text-rose-400">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-medium text-[#f3efe6]/85">
                    Subject / Project Idea
                  </label>
                  <Input
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    placeholder="e.g. AI Engineering Internship / LLM Router Collaboration"
                    className="bg-white/[0.03] border-white/[0.1] focus-visible:ring-primary/60 text-sm"
                  />
                  {errors.subject && <p className="text-[11px] text-rose-400">{errors.subject}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-[#f3efe6]/85">
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share context, timeline, or what you're building..."
                    className="bg-white/[0.03] border-white/[0.1] focus-visible:ring-primary/60 text-sm resize-none"
                  />
                  {errors.message && <p className="text-[11px] text-rose-400">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-accent text-primary-foreground px-4 py-2.5 text-sm font-semibold transition-colors shadow-[0_0_28px_-8px_rgba(245,158,11,0.65)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Stage &amp; Prepare Message</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Direct Channels */}
          <div className="pt-4 border-t border-white/[0.08] space-y-3">
            <p className="mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Direct Channels
            </p>

            {/* Email Card with Copy */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
              <a
                href={`mailto:${contactLinks.email}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="mono text-xs sm:text-sm text-[#f3efe6] group-hover:text-primary transition-colors truncate">
                    {contactLinks.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1.5 text-xs text-[#f3efe6]/85 transition-colors"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* WhatsApp + Social Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={contactLinks.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-primary/40 hover:bg-white/[0.04] p-3 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#f3efe6]">WhatsApp</p>
                    <p className="mono text-[11px] text-muted-foreground truncate">
                      {contactLinks.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>

              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-primary/40 hover:bg-white/[0.04] p-3 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Linkedin className="h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#f3efe6]">LinkedIn</p>
                    <p className="mono text-[11px] text-muted-foreground truncate">
                      /in/shaurya-gupta-dev
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>

              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-primary/40 hover:bg-white/[0.04] p-3 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Github className="h-4 w-4 shrink-0 text-[#f3efe6]/85" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#f3efe6]">GitHub</p>
                    <p className="mono text-[11px] text-muted-foreground truncate">
                      @shaurya-gupta-dev
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>

              <a
                href={contactLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-primary/40 hover:bg-white/[0.04] p-3 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Instagram className="h-4 w-4 shrink-0 text-amber-300" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#f3efe6]">Instagram</p>
                    <p className="mono text-[11px] text-muted-foreground truncate">
                      @shauryagupta.py
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
