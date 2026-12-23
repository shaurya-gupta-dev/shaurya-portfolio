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
    <div className="min-h-screen bg-black text-foreground flex items-center justify-center px-5 py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl w-full minimal-card rounded-2xl p-8 md:p-10 relative overflow-hidden"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-zinc-200 mono text-xs tracking-wider mb-6">
          <Terminal size={13} />
          404 // ROUTE_NOT_FOUND
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Signal lost in <span className="serif-italic text-zinc-300 font-normal">space</span>.
        </h1>

        <p className="text-zinc-400 text-base leading-relaxed mb-6">
          No endpoint or case study exists at{" "}
          <code className="mono text-xs px-2 py-1 rounded bg-white/[0.06] border border-white/10 text-white">
            {location.pathname}
          </code>
          .
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <MagneticButton>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors"
            >
              <ArrowLeft size={16} />
              Return Home
            </Link>
          </MagneticButton>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-sm text-white hover:border-white/40 transition-colors"
          >
            <FolderGit2 size={16} />
            Explore All Projects
          </Link>
        </div>

        <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
          <span>Jump directly to any project, essay, or action</span>
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/15 text-white hover:border-white/40 transition-colors"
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
