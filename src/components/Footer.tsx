import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { DirectionalReveal } from "@/components/lab/MotionPrimitives";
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
      toast.success("Email copied", { description: contactLinks.email });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  return (
    <footer className="relative bg-black border-t border-white/[0.09] pt-20 pb-28 md:pb-32 overflow-hidden">
      <div className="container-custom space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <DirectionalReveal direction="left" className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              <span className="mono text-[11px] uppercase tracking-wider text-zinc-300">
                {profile.availability} · AI &amp; LLM Engineering
              </span>
            </div>

            <p className="text-xl sm:text-2xl text-zinc-200 max-w-xl leading-snug font-medium tracking-tight">
              Open to AI/LLM engineering roles, internships, and high-craft product builds.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {onOpenContact ? (
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-black px-5 py-2.5 text-sm font-semibold transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Open Contact Form</span>
                </button>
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
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/40 px-4 py-2.5 text-xs sm:text-sm text-zinc-200 transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span className="mono">{contactLinks.email}</span>
              </button>
            </div>
          </DirectionalReveal>

          <DirectionalReveal
            direction="right"
            className="lg:col-span-5 lg:justify-self-end w-full lg:max-w-sm space-y-3"
          >
            <p className="mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              Connect
            </p>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {socialChannels.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between py-3.5 text-sm text-zinc-300 hover:text-white transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>
          </DirectionalReveal>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-4 select-none">
          <div className="tracking-[-0.04em] font-semibold leading-[0.9] text-[clamp(2.5rem,7.5vw,5.75rem)] text-white/[0.08]">
            {profile.handle}
          </div>
          <div className="mono text-2xl sm:text-3xl font-semibold text-white/25">
            {profile.brandMark}
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-2 mono">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>·</span>
            <span>{contactLinks.whatsappDisplay}</span>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mono text-xs text-zinc-400 hover:text-white transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
