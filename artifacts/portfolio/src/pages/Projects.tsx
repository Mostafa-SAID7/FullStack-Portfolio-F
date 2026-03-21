import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, Flame, Star, Zap, Quote, MapPin, Calendar, X, Briefcase, Users } from "lucide-react";
import { PROJECTS, EXPERIENCE, REFERENCES, BRANDS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useTheme } from "@/App";
import SignatureSection from "@/components/ui/SignatureSection";

const BADGE_CONFIG: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  Trending: { label: "Trending", icon: <Flame className="w-3 h-3" />, cls: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  Featured: { label: "Featured", icon: <Star  className="w-3 h-3" />, cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" },
  Latest:   { label: "Latest",   icon: <Zap   className="w-3 h-3" />, cls: "bg-blue-500/20 text-blue-400 border-blue-500/40"   },
};
const PHASE_CONFIG: Record<string, string> = {
  Production: "border-green-500/40 text-green-400 bg-green-500/10",
  Beta:       "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Initial:    "border-border text-muted-foreground bg-secondary",
};
const AVATAR_COLORS: Record<string, string> = {
  AK: "bg-purple-600", OH: "bg-blue-600", NM: "bg-pink-600", YI: "bg-cyan-600",
};

const ticker = [...BRANDS, ...BRANDS];
const PREVIEW = 2;

function ExperienceCard({ exp, isDark }: { exp: typeof EXPERIENCE[0]; isDark: boolean }) {
  return (
    <div
      className="group relative p-5 rounded-2xl border border-border transition-all duration-300 hover:border-primary/40"
      style={{
        backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
        backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
        backgroundSize: '16px 16px',
      }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.4)' }} />
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-sm font-black uppercase tracking-wider text-foreground">{exp.title}</h3>
            {exp.isNew && (
              <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg bg-primary/15 text-primary border border-primary/30">New</span>
            )}
          </div>
          <p className="text-xs text-primary font-bold mb-3">@ {exp.company}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-[10px] font-black text-muted-foreground">
              <Calendar className="w-3 h-3" /> {exp.period}
            </span>
            {exp.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg border border-border text-muted-foreground">
                <MapPin className="w-2.5 h-2.5" /> {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReferenceCard({ ref, isDark }: { ref: typeof REFERENCES[0]; isDark: boolean }) {
  return (
    <div
      className="group relative p-5 rounded-2xl border border-border transition-all duration-300 hover:border-primary/40"
      style={{
        backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
        backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
        backgroundSize: '16px 16px',
      }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.4)' }} />
      <Quote className="w-5 h-5 text-primary/40 mb-3" />
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{ref.text}"</p>
      <div className="flex items-center gap-3">
        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0", AVATAR_COLORS[ref.avatar] ?? 'bg-primary')}>
          {ref.avatar}
        </div>
        <div>
          <p className="text-sm font-black text-foreground">{ref.name}</p>
          <p className="text-[11px] text-primary font-semibold">{ref.title}</p>
        </div>
      </div>
    </div>
  );
}

function Modal({ open, onClose, title, icon, children }: {
  open: boolean; onClose: () => void; title: string; icon: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative w-full max-w-2xl max-h-[80vh] rounded-2xl border border-border bg-background overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  {icon}
                </div>
                <h2 className="text-base font-black uppercase tracking-widest">{title}</h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="overflow-y-auto max-h-[calc(80vh-65px)] p-6 space-y-4">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [, navigate] = useLocation();
  const { isDark } = useTheme();
  const featured = PROJECTS.slice(0, 3);

  const [workModal, setWorkModal]  = useState(false);
  const [refModal,  setRefModal]   = useState(false);

  return (
    <div className="relative min-h-screen">

      {/* ── Hero ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/40 text-primary text-xs font-black tracking-widest uppercase mb-8"
        >
          ◆ Portfolio Showcase ◆
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-8"
        >
          Selected <span className="text-primary">Works</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-block border border-border rounded-xl px-8 py-4 mb-16"
        >
          <p className="text-muted-foreground text-base italic">"Professional Portfolio &amp; Case Studies"</p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {featured.map((project, i) => {
            const badge    = project.badge ? BADGE_CONFIG[project.badge] : null;
            const phaseCls = PHASE_CONFIG[project.phase] ?? PHASE_CONFIG.Initial;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.08 }}
                className="group glass-panel overflow-hidden text-left card-hover cursor-pointer"
                style={{
                  backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                  backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                  backgroundSize: '16px 16px',
                }}
                onClick={() => navigate(`/projects/${project.slug}`)}
              >
                <div className="flex items-start justify-between px-4 pt-4 pb-2">
                  <span className="text-xs font-black text-muted-foreground tracking-widest">{project.year}</span>
                  <div className="flex flex-col items-end gap-1">
                    {badge && (
                      <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-black tracking-wider", badge.cls)}>
                        {badge.icon} {badge.label.toUpperCase()}
                      </span>
                    )}
                    <span className={cn("px-2.5 py-0.5 text-[10px] font-black rounded-xl border tracking-widest uppercase", phaseCls)}>
                      {project.phase}
                    </span>
                  </div>
                </div>
                <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10" />
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-5xl font-black text-primary/20">{project.id.toString().padStart(2, '0')}</span>
                  </div>
                </div>
                <div className="px-4 pt-4 pb-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight">{project.title}</h3>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                      <Eye className="w-3.5 h-3.5" /> {project.views}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.slice(0, 2).map(cat => (
                      <span key={cat} className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-xl border border-primary/20">{cat}</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{project.description}</p>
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

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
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

      {/* ── Brands Ticker ── */}
      <div className="border-y border-border overflow-hidden py-5 mb-20">
        <div className="flex animate-[marquee_28s_linear_infinite] w-max gap-10">
          {ticker.map((brand, i) => (
            <div key={i} className="flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-[11px] font-black shrink-0">
                {brand.abbr}
              </div>
              <span className="text-sm font-black uppercase tracking-widest text-muted-foreground whitespace-nowrap">{brand.name}</span>
              <span className="text-primary/30 text-lg font-black ml-4">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Work History + References ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Work History */}
          <motion.section
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h2 className="text-2xl font-black uppercase tracking-widest">Work History</h2>
            </div>

            <div className="space-y-4 mb-4">
              {EXPERIENCE.slice(0, PREVIEW).map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                >
                  <ExperienceCard exp={exp} isDark={isDark} />
                </motion.div>
              ))}
            </div>

            {EXPERIENCE.length > PREVIEW && (
              <button
                onClick={() => setWorkModal(true)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-sm font-black text-muted-foreground hover:border-primary/40 hover:text-primary transition-all duration-200 group"
              >
                <Briefcase className="w-4 h-4" />
                View All
                <span className="flex items-center justify-center w-5 h-5 rounded-lg bg-primary/10 text-primary text-[10px] font-black group-hover:bg-primary group-hover:text-white transition-colors">
                  {EXPERIENCE.length}
                </span>
              </button>
            )}
          </motion.section>

          {/* References */}
          <motion.section
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h2 className="text-2xl font-black uppercase tracking-widest">References</h2>
            </div>

            <div className="space-y-4 mb-4">
              {REFERENCES.slice(0, PREVIEW).map((ref, i) => (
                <motion.div
                  key={ref.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                >
                  <ReferenceCard ref={ref} isDark={isDark} />
                </motion.div>
              ))}
            </div>

            {REFERENCES.length > PREVIEW && (
              <button
                onClick={() => setRefModal(true)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-sm font-black text-muted-foreground hover:border-primary/40 hover:text-primary transition-all duration-200 group"
              >
                <Users className="w-4 h-4" />
                View All
                <span className="flex items-center justify-center w-5 h-5 rounded-lg bg-primary/10 text-primary text-[10px] font-black group-hover:bg-primary group-hover:text-white transition-colors">
                  {REFERENCES.length}
                </span>
              </button>
            )}
          </motion.section>

          <SignatureSection
            quote="Every project is a new dimension to explore. I architect solutions with precision, turning complex problems into elegant, scalable systems that stand the test of time."
          />

        </div>
      </div>

      {/* ── Work History Modal ── */}
      <Modal open={workModal} onClose={() => setWorkModal(false)} title="Work History" icon={<Briefcase className="w-4 h-4" />}>
        {EXPERIENCE.map(exp => (
          <ExperienceCard key={exp.id} exp={exp} isDark={isDark} />
        ))}
      </Modal>

      {/* ── References Modal ── */}
      <Modal open={refModal} onClose={() => setRefModal(false)} title="References" icon={<Users className="w-4 h-4" />}>
        {REFERENCES.map(ref => (
          <ReferenceCard key={ref.id} ref={ref} isDark={isDark} />
        ))}
      </Modal>

    </div>
  );
}
