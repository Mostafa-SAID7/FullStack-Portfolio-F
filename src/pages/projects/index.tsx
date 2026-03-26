import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, Flame, Star, Zap, ChevronLeft, ChevronRight, Github, ExternalLink } from "lucide-react";
import { PROJECTS, EXPERIENCE, PERSONAL_INFO } from "@/data";
import { cn } from "@/lib/utils";
import { useTheme } from "@/App";
import { useTranslation } from "@/hooks/use-translation";
import { useSEO } from "@/hooks/use-seo";
import SignatureSection from "@/components/layout/SignatureSection";
import PageHeader from "@/components/layout/PageHeader";
import { TestimonialsWall } from "./components/TestimonialsWall";

const BADGE_CONFIG: Record<string, { key: string; icon: React.ReactNode; cls: string }> = {
  Trending: { key: "projects.badges.trending", icon: <Flame className="w-3 h-3" />, cls: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  Featured: { key: "projects.badges.featured", icon: <Star  className="w-3 h-3" />, cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" },
  Latest:   { key: "projects.badges.latest",   icon: <Zap   className="w-3 h-3" />, cls: "bg-blue-500/20 text-blue-400 border-blue-500/40"   },
};
const STATUS_CONFIG: Record<string, string> = {
  Completed:    "border-green-500/40 text-green-400 bg-green-500/10",
  "In Progress": "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Planning:     "border-blue-500/40 text-blue-400 bg-blue-500/10",
  Paused:       "border-border text-muted-foreground bg-secondary",
};

function ExperienceSlider() {
  const rest = EXPERIENCE.slice(1);
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const DURATION = 5000;

  // Auto-advance + progress bar
  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(pct);
      if (elapsed < DURATION) {
        raf = requestAnimationFrame(tick);
      } else {
        setIdx(i => (i + 1) % rest.length);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [idx, rest.length]);

  const prev = () => setIdx(i => (i - 1 + rest.length) % rest.length);
  const next = () => setIdx(i => (i + 1) % rest.length);
  const exp = rest[idx];

  return (
    <div className="lg:col-span-5 flex flex-col gap-4">
      {/* Card */}
      <div className="relative h-[320px] rounded-2xl overflow-hidden border border-border">
        <AnimatePresence mode="wait">
          <motion.div key={idx}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            className="absolute inset-0">
            {/* BG image with zoom-in on entry */}
            {exp.bg && (
              <motion.img
                key={`bg-${idx}`}
                src={exp.bg}
                alt=""
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5, ease: 'linear' }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-background/20" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {exp.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg border border-border bg-background/60 backdrop-blur text-muted-foreground">
                    {tag}
                  </span>
                ))}
                <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg border border-border bg-background/60 backdrop-blur text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <h3 className="text-xl font-black text-foreground leading-tight mb-1">
                {exp.title.en}
                {exp.isNew && <span className="ms-2 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg bg-primary/15 text-primary border border-primary/30 align-middle">New</span>}
              </h3>
              <p className="text-sm font-bold text-primary">@ {exp.company.en}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls + progress */}
      <div className="flex items-center justify-between gap-4">
        {/* Progress bars - active has fixed larger width, others are small */}
        <div className="flex gap-2 items-center">
          {rest.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setIdx(i)}
              className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 ${
                i === idx 
                  ? 'w-32 bg-border' 
                  : 'w-8 bg-border/50 hover:bg-border'
              }`}
            >
              {i === idx && (
                <motion.div
                  className="absolute inset-y-0 start-0 bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary)/0.6)]"
                  style={{ width: `${progress}%` }}
                />
              )}
              {i < idx && <div className="absolute inset-0 bg-primary/50 rounded-full" />}
            </button>
          ))}
        </div>
        {/* Prev / Next */}
        <div className="flex gap-2 shrink-0">
          <button onClick={prev}
            className="w-9 h-9 rounded-xl border border-border bg-secondary/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={next}
            className="w-9 h-9 rounded-xl border border-border bg-secondary/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
export default function Projects() {
  const [, navigate] = useLocation();
  const { isDark } = useTheme();
  const { t, getLocalized } = useTranslation();  const featured = PROJECTS.slice(0, 3);

  useSEO({
    title: 'Projects',
    description: 'Explore my portfolio of full-stack projects built with React, Next.js, Angular, and .NET — from e-commerce platforms to SaaS dashboards.',
    canonical: '/projects',
  });

  return (
    <div className="relative min-h-screen">

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <PageHeader
          title={t('projects.title')}
          highlight={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          {featured.map((project, i) => {
            const badge     = project.badge ? BADGE_CONFIG[project.badge] : null;
            const statusCls = STATUS_CONFIG[project.status] ?? STATUS_CONFIG.Planning;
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
                <div className="flex items-center justify-between px-4 pt-4 pb-2">
                  <span className="text-xs font-black text-muted-foreground tracking-widest">{project.year}</span>
                  <div className="flex items-center gap-1.5">
                    {badge && (
                      <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-black tracking-wider", badge.cls)}>
                        {badge.icon} {t(badge.key).toUpperCase()}
                      </span>
                    )}
                    <span className={cn("px-2.5 py-1 text-[10px] font-black rounded-xl border tracking-widest uppercase", statusCls)}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-primary/20 to-primary/5 group/img">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10" />
                  <img
                    src={`/${project.image}`}
                    alt={getLocalized(project.title)}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-105"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  />
                  
                  {/* Hover overlay with icons */}
                  <div className="absolute inset-0 bg-background/90 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-12 h-12 rounded-xl bg-foreground/10 border border-border hover:border-primary/50 hover:bg-primary/10 flex items-center justify-center text-foreground hover:text-primary transition-all"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 hover:bg-primary/20 flex items-center justify-center text-primary transition-all"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="px-4 pt-4 pb-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight">{getLocalized(project.title)}</h3>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                      <Eye className="w-3.5 h-3.5" /> {project.views}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.slice(0, 2).map(cat => (
                      <span key={cat} className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-xl border border-primary/20">{cat}</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{getLocalized(project.description)}</p>
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary uppercase tracking-widest group-hover:gap-2.5 transition-all">
                      {t('projects.details.projectInsights')} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex justify-center">
          <Link
            href="/projects/all"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-black text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-200 group shadow-lg shadow-primary/30"
          >
            {t('projects.viewAll')}
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-foreground/20 text-xs font-black group-hover:bg-primary-foreground/30 transition-colors">
              {PROJECTS.length}
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Work History */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.section
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left — latest job featured */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h2 className="text-2xl md:text-3xl font-black">{t('projects.details.workHistory')}</h2>
            </div>

            {/* Latest job hero with project count */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Job title and description - 2 columns */}
              <div className="sm:col-span-2">
                {(() => {
                  const latest = EXPERIENCE[0];
                  return (
                    <>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-4xl sm:text-5xl font-black tracking-tight text-foreground leading-none">
                          {getLocalized(latest.title)}
                        </span>
                        {latest.isNew && (
                          <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg bg-primary/15 text-primary border border-primary/30 self-start mt-1">New</span>
                        )}
                      </div>
                      <p className="text-lg text-primary font-bold mt-1">@ {getLocalized(latest.company)}</p>
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                        {getLocalized(PERSONAL_INFO.bio)}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex items-center px-3 py-1 rounded-lg bg-secondary/50 border border-border">
                          <span className="text-xs font-bold text-muted-foreground">7/2025</span>
                        </div>
                        <span className="text-xs text-muted-foreground">-</span>
                        <div className="inline-flex items-center px-3 py-1 rounded-lg bg-secondary/50 border border-border">
                          <span className="text-xs font-bold text-muted-foreground">3/2026</span>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* Project count card - 1 column */}
              <div className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border border-border bg-secondary/30">
                <div className="text-5xl font-black text-primary">6</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider text-center">Projects Done</div>
                <div className="mt-1 px-2 py-1 rounded-md bg-primary/10 border border-primary/20">
                  <span className="text-[10px] font-bold text-primary tracking-wider">LAST WORKING</span>
                </div>
              </div>
            </div>

            {/* Meta grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
              {[
                { value: 'Tanta, Egypt', sub: 'Open to remote' },
                { value: 'Angular & .NET', sub: 'Full Stack' },
              ].map(item => (
                <div key={item.value} className="flex flex-col gap-1 border-t border-border pt-4">
                  <p className="text-sm font-black text-foreground tracking-tight">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
              ))}
              
              {/* Available - styled as btn-primary */}
              <div className="flex flex-col items-center justify-center gap-1 bg-primary text-primary-foreground font-bold rounded-xl px-6 py-3 shadow-lg" style={{ boxShadow: '0 4px 20px hsl(var(--primary) / 0.2)' }}>
                <p className="text-sm font-black tracking-tight">Available</p>
                <p className="text-xs opacity-90">Open to offers</p>
              </div>
            </div>
          </div>

          {/* Right — slider of other jobs */}
          <ExperienceSlider />
        </motion.section>
      </div>

      {/* Brands Ticker */}
      <div className="overflow-hidden py-6 mb-16 relative">
        <div className="absolute start-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute end-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div className="ticker-row-1 flex mb-4 items-center" style={{ animation: 'ticker-fwd 10s linear infinite', animationDelay: '-5s' }}>
          {[0, 1].map(set => (
            <div key={set} className="flex items-center gap-4 shrink-0 pe-4">
              {PROJECTS.map((p, i) => (
                <span key={i} className="shrink-0 bg-primary text-primary-foreground font-bold rounded-xl px-5 py-2 text-xs uppercase tracking-widest whitespace-nowrap"
                  style={{ boxShadow: '0 4px 20px hsl(var(--primary) / 0.25)' }}>
                  {p.title.en}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="ticker-row-2 flex mb-4" style={{ animation: 'ticker-rev 30s linear infinite', animationDelay: '-8s' }}>
          {[0, 1].map(set => (
            <div key={set} className="flex items-center gap-10 shrink-0 pe-10">
              {PROJECTS.map((p, i) => (
                <span key={i} className="shrink-0 text-xs font-black uppercase tracking-[0.25em] text-muted-foreground/50 whitespace-nowrap">
                  {p.subNiche}
                </span>
              ))}
            </div>
          ))}
        </div>
        {(() => {
          const ALL_CONTEXTS: string[] = ['Personal', 'Freelance', 'Remote', 'We3ds', 'OpenSource', 'Contract', 'Agency'];
          return (
            <div className="ticker-row-3 flex" style={{ animation: 'ticker-fwd 40s linear infinite', animationDelay: '-20s' }}>
              {[0, 1].map(set => (
                <div key={set} className="flex items-center gap-5 shrink-0 pe-5">
                  {ALL_CONTEXTS.map((ctx, i) => (
                    <span key={i} className="shrink-0 flex items-center gap-2 whitespace-nowrap">
                      <span className="w-7 h-7 rounded-lg bg-secondary border border-border flex items-center justify-center text-[10px] font-black text-muted-foreground shrink-0">
                        {ctx.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{ctx}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          );
        })()}
        <style>{`
          @keyframes ticker-fwd { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          @keyframes ticker-rev { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
          .ticker-row-1:hover, .ticker-row-2:hover, .ticker-row-3:hover { animation-play-state: paused !important; }
        `}</style>
      </div>

      <TestimonialsWall />

      <SignatureSection quote={t('signature.projects')} />

    </div>
  );
}
