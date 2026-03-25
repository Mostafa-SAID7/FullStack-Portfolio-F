import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Flame, Star, Zap, Briefcase, Users } from "lucide-react";
import { PROJECTS, EXPERIENCE, REFERENCES, BRANDS } from "@/data";
import { cn } from "@/lib/utils";
import { useTheme } from "@/App";
import { useTranslation } from "@/hooks/use-translation";
import { useSEO } from "@/hooks/use-seo";
import SignatureSection from "@/components/layout/SignatureSection";
import PageHeader from "@/components/layout/PageHeader";
import { ExperienceCard } from "./components/ExperienceCard";
import { ReferenceCard } from "./components/ReferenceCard";
import { ProjectsModal } from "./components/ProjectsModal";
import { TestimonialsWall } from "./components/TestimonialsWall";

const BADGE_CONFIG: Record<string, { key: string; icon: React.ReactNode; cls: string }> = {
  Trending: { key: "projects.badges.trending", icon: <Flame className="w-3 h-3" />, cls: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  Featured: { key: "projects.badges.featured", icon: <Star  className="w-3 h-3" />, cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" },
  Latest:   { key: "projects.badges.latest",   icon: <Zap   className="w-3 h-3" />, cls: "bg-blue-500/20 text-blue-400 border-blue-500/40"   },
};
const PHASE_CONFIG: Record<string, string> = {
  Production: "border-green-500/40 text-green-400 bg-green-500/10",
  Beta:       "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Initial:    "border-border text-muted-foreground bg-secondary",
};

const ticker = [...BRANDS, ...BRANDS];
const WORK_PREVIEW = 3;
const REF_PREVIEW = 2;

export default function Projects() {
  const [, navigate] = useLocation();
  const { isDark } = useTheme();
  const { t, getLocalized } = useTranslation();
  const featured = PROJECTS.slice(0, 3);

  const [workModal, setWorkModal] = useState(false);
  const [refModal,  setRefModal]  = useState(false);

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
            const badge    = project.badge ? BADGE_CONFIG[project.badge] : null;
            const phaseCls = PHASE_CONFIG[project.phase?.en ?? ''] ?? PHASE_CONFIG.Initial;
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
                    <span className={cn("px-2.5 py-1 text-[10px] font-black rounded-xl border tracking-widest uppercase", phaseCls)}>
                      {getLocalized(project.phase)}
                    </span>
                  </div>
                </div>
                <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10" />
                  <img
                    src={`/${project.image}`}
                    alt={getLocalized(project.title)}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-5xl font-black text-primary/20">{project.id.toString().padStart(2, '0')}</span>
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

      {/* Brands Ticker */}
      <div className="border-y border-border overflow-hidden py-5 mb-16">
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

      {/* Work History + References */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:items-stretch [&>*]:flex [&>*]:flex-col">

          <motion.section initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h2 className="text-2xl md:text-3xl font-black">{t('projects.details.workHistory')}</h2>
            </div>
            <div className="space-y-4 mb-4 flex-1">
              {EXPERIENCE.slice(0, WORK_PREVIEW).map((exp, i) => (
                <motion.div key={exp.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}>
                  <ExperienceCard exp={exp} />
                </motion.div>
              ))}
            </div>
            {EXPERIENCE.length > WORK_PREVIEW && (
              <button onClick={() => setWorkModal(true)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-sm font-black text-muted-foreground hover:border-primary/40 hover:text-primary transition-all duration-200 group">
                <Briefcase className="w-4 h-4" />
                {t('projects.details.viewAll')}
                <span className="flex items-center justify-center w-5 h-5 rounded-lg bg-primary/10 text-primary text-[10px] font-black group-hover:bg-primary group-hover:text-white transition-colors">
                  {EXPERIENCE.length}
                </span>
              </button>
            )}
          </motion.section>

          <motion.section initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h2 className="text-2xl md:text-3xl font-black">{t('projects.details.references')}</h2>
            </div>
            <div className="space-y-4 mb-4 flex-1">
              {REFERENCES.slice(0, REF_PREVIEW).map((ref, i) => (
                <motion.div key={ref.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}>
                  <ReferenceCard ref={ref} />
                </motion.div>
              ))}
            </div>
            {REFERENCES.length > REF_PREVIEW && (
              <button onClick={() => setRefModal(true)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-sm font-black text-muted-foreground hover:border-primary/40 hover:text-primary transition-all duration-200 group">
                <Users className="w-4 h-4" />
                {t('projects.details.viewAll')}
                <span className="flex items-center justify-center w-5 h-5 rounded-lg bg-primary/10 text-primary text-[10px] font-black group-hover:bg-primary group-hover:text-white transition-colors">
                  {REFERENCES.length}
                </span>
              </button>
            )}
          </motion.section>

        </div>
      </div>

      <TestimonialsWall />

      <SignatureSection quote={t('signature.projects')} />

      <ProjectsModal open={workModal} onClose={() => setWorkModal(false)} title={t('projects.details.workHistory')} icon={<Briefcase className="w-4 h-4" />}>
        {EXPERIENCE.map(exp => <ExperienceCard key={exp.id} exp={exp} />)}
      </ProjectsModal>

      <ProjectsModal open={refModal} onClose={() => setRefModal(false)} title={t('projects.details.references')} icon={<Users className="w-4 h-4" />}>
        {REFERENCES.map(ref => <ReferenceCard key={ref.id} ref={ref} />)}
      </ProjectsModal>

    </div>
  );
}
