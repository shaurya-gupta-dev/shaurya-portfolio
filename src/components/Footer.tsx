import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { contactLinks, profile } from "@/data/profile";

export interface FooterProps {
  onOpenContact?: (presetTopic?: string) => void;
}

const socialChannels = [
  { label: "GitHub", href: contactLinks.github, external: true },
  { label: "LinkedIn", href: contactLinks.linkedin, external: true },
  { label: "WhatsApp", href: contactLinks.whatsappUrl, external: true },
  { label: "Instagram", href: contactLinks.instagram, external: true },
  { label: "Email", href: `mailto:${contactLinks.email}`, external: false },
];

export const Footer = ({ onOpenContact }: FooterProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: contactLinks.email,
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  return (
    <footer className="relative bg-[#070709] border-t border-white/[0.08] pt-20 pb-28 md:pb-32 overflow-hidden">
      <div className="container-custom space-y-14">
        {/* Top Row: Status + Actions + Real Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="mono text-xs text-[#f3efe6]/85">
                {profile.availability} · AI &amp; LLM Engineering &amp; Full-Stack
              </span>
            </div>

            <p className="text-lg sm:text-xl text-[#f3efe6]/80 max-w-xl leading-relaxed">
              Building practical LLM applications, semantic retrieval systems, and interactive
              web products that actually ship.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {onOpenContact ? (
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-accent text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-colors shadow-[0_0_26px_-8px_rgba(245,158,11,0.55)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Open Contact Form</span>
                </button>
              ) : (
                <a
                  href={`mailto:${contactLinks.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-accent text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send Email</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] hover:border-primary/40 px-4 py-2.5 text-xs sm:text-sm text-[#f3efe6]/90 transition-all"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-primary" />
                )}
                <span className="mono">{contactLinks.email}</span>
              </button>
            </div>
          </motion.div>

          {/* Channels List */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 lg:justify-self-end w-full lg:max-w-sm space-y-3"
          >
            <p className="mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Connect
            </p>
            <div className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-white/[0.015]">
              {socialChannels.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between px-4 py-3 text-sm text-[#f3efe6]/80 hover:text-primary hover:bg-white/[0.03] transition-colors first:rounded-t-xl last:rounded-b-xl"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Oversized Typographic Signature */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row md:items-end justify-between gap-4 select-none">
          <div className="tracking-tighter font-semibold leading-[0.9] text-[clamp(2.5rem,7.5vw,5.75rem)] text-white/[0.09]">
            {profile.handle}
          </div>
          <div className="mono text-2xl sm:text-3xl font-semibold text-primary/35">
            {profile.brandMark}
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2 mono">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span className="text-white/20">·</span>
            <span>{contactLinks.whatsappDisplay}</span>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mono text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
