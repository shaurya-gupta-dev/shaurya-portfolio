import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Command, FolderGit2, Terminal } from "lucide-react";
import { MagneticButton } from "@/components/lab/MotionPrimitives";

interface NotFoundProps {
  onOpenCommand?: () => void;
}

const NotFound = ({ onOpenCommand }: NotFoundProps) => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-5 py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl w-full lab-surface rounded-2xl p-8 md:p-10 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary mono text-xs tracking-wider mb-6">
          <Terminal size={13} />
          404 // ROUTE_NOT_FOUND
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Signal lost in <span className="serif-italic text-primary font-normal">obsidian</span>.
        </h1>

        <p className="text-muted-foreground text-base leading-relaxed mb-6">
          No endpoint or case study exists at{" "}
          <code className="mono text-xs px-2 py-1 rounded bg-white/[0.05] border border-white/10 text-foreground">
            {location.pathname}
          </code>
          .
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <MagneticButton>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <ArrowLeft size={16} />
              Return Home
            </Link>
          </MagneticButton>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.02] text-sm text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <FolderGit2 size={16} />
            Explore All Projects
          </Link>
        </div>

        <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>Jump directly to any project, essay, or action</span>
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <Command size={12} />
            <span>⌘K Palette</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
