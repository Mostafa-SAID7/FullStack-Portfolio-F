import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Flame, Star, Zap } from "lucide-react";
import { PROJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const BADGE_CONFIG: Record<
  string,
  { label: string; icon: React.ReactNode; cls: string }
> = {
  Trending: {
    label: "Trending",
    icon: <Flame className="w-3 h-3" />,
    cls: "bg-orange-500/20 text-orange-400 border-orange-500/40",
  },
  Featured: {
    label: "Featured",
    icon: <Star className="w-3 h-3" />,
    cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
  },
  Latest: {
    label: "Latest",
    icon: <Zap className="w-3 h-3" />,
    cls: "bg-blue-500/20 text-blue-400 border-blue-500/40",
  },
};

const PHASE_CONFIG: Record<string, string> = {
  Production: "border-green-500/40 text-green-400 bg-green-500/10",
  Beta: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Initial: "border-border text-muted-foreground bg-secondary",
};

export default function Projects() {
  const [, navigate] = useLocation();
  const featured = PROJECTS.slice(0, 3);

  return (
    <div className="relative min-h-screen">
      {/* Hero section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/40 text-primary text-xs font-black tracking-widest uppercase mb-8"
        >
          ◆ Portfolio Showcase ◆
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-8"
        >
          Selected <span className="text-primary">Works</span>
        </motion.h1>

        {/* Subtitle box */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-block border border-border rounded-xl px-8 py-4 mb-16"
        >
          <p className="text-muted-foreground text-base italic">
            "Professional Portfolio &amp; Case Studies"
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {featured.map((project, i) => {
            const badge = project.badge ? BADGE_CONFIG[project.badge] : null;
            const phaseCls =
              PHASE_CONFIG[project.phase] ?? PHASE_CONFIG.Initial;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.08 }}
                className="group glass-panel overflow-hidden text-left card-hover cursor-pointer"
                onClick={() => navigate(`/projects/${project.slug}`)}
              >
                {/* Top meta row */}
                <div className="flex items-start justify-between px-4 pt-4 pb-2">
                  <span className="text-xs font-black text-muted-foreground tracking-widest">
                    {project.year}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    {badge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-black tracking-wider",
                          badge.cls,
                        )}
                      >
                        {badge.icon} {badge.label.toUpperCase()}
                      </span>
                    )}
                    <span
                      className={cn(
                        "px-2.5 py-0.5 text-[10px] font-black rounded-xl border tracking-widest uppercase",
                        phaseCls,
                      )}
                    >
                      {project.phase}
                    </span>
                  </div>
                </div>

                {/* Image placeholder */}
                <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10" />
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-5xl font-black text-primary/20">{project.id.toString().padStart(2,'0')}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-4 pt-4 pb-5 space-y-3">
                  {/* Title + views */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                      <Eye className="w-3.5 h-3.5" /> {project.views}
                    </span>
                  </div>

                  {/* Category tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.slice(0, 2).map((cat) => (
                      <span
                        key={cat}
                        className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-xl border border-primary/20"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Insights link */}
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary uppercase tracking-widest group-hover:gap-2.5 transition-all">
                      Project Insights <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/projects/all"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-black text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-200 group shadow-lg shadow-primary/30"
          >
            View All Projects
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-foreground/20 text-xs font-black group-hover:bg-primary-foreground/30 transition-colors">
              {PROJECTS.length}
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
