import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, Flame, Star, Zap, Github, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';
import type { ProjectCategory, ProjectStatus, ProjectNiche } from '@/types/project';

const BADGE_CONFIG: Record<string, { key: string; icon: React.ReactNode; cls: string }> = {
  Trending: { key: "projects.badges.trending", icon: <Flame className="w-3 h-3" />, cls: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  Featured: { key: "projects.badges.featured", icon: <Star  className="w-3 h-3" />, cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" },
  Latest:   { key: "projects.badges.latest",   icon: <Zap   className="w-3 h-3" />, cls: "bg-blue-500/20 text-blue-400 border-blue-500/40" },
};

const STATUS_CONFIG: Record<string, string> = {
  Completed:    "border-green-500/40 text-green-400 bg-green-500/10",
  "In Progress": "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Planning:     "border-blue-500/40 text-blue-400 bg-blue-500/10",
  Paused:       "border-border text-muted-foreground bg-secondary",
};

interface Project {
  id: number; slug: string; year: string; image: string;
  badge?: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  categories: ProjectCategory[];
  status: ProjectStatus;
  niche: ProjectNiche;
  githubUrl: string;
  liveUrl: string;
  techStack: { frontend: string[]; backend: string[]; devops: string[]; database?: string[]; testing?: string[]; mobile?: string[] };
  views: number; likes: number;
}

interface Props { project: Project; index: number; isDark: boolean; onClick: () => void; }

export const ProjectGridCard = memo(function ProjectGridCard({ project, index, isDark, onClick }: Props) {
  const { t, getLocalized } = useTranslation();
  const badge = project.badge ? BADGE_CONFIG[project.badge] : null;
  const statusCls = STATUS_CONFIG[project.status] ?? STATUS_CONFIG.Planning;
  const allTech = [...project.techStack.frontend, ...project.techStack.backend].slice(0, 2);

  return (
    <motion.div
      layout key={project.id}
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: index * 0.04 }}
      className="group glass-panel overflow-hidden text-left card-hover cursor-pointer"
      style={{
        backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
        backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
        backgroundSize: '16px 16px',
      }}
      onClick={onClick}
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

      <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-foreground/5 group/img overflow-hidden">
        {/* Animated Skeleton Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/5 to-transparent -translate-x-full group-hover/img:translate-x-full transition-transform duration-1000 animate-[shimmer_2s_infinite]" 
          style={{ backgroundSize: '200% 100%' }} />
        
        <img src={`/${project.image}`} alt={getLocalized(project.title)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-105 z-10" loading="lazy"
          onLoad={(e) => { (e.currentTarget as HTMLImageElement).classList.add('opacity-100'); }}
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
        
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
        
        <div className="absolute top-2 right-2 z-10">
          <span className="flex items-center gap-1 text-xs text-muted-foreground bg-background/60 backdrop-blur px-2 py-1 rounded-lg">
            <Eye className="w-3.5 h-3.5" /> {project.views}
          </span>
        </div>
      </div>

      <div className="px-4 pt-4 pb-5 space-y-3">
        <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight">
          {getLocalized(project.title)}
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          {project.categories.slice(0, 2).map(cat => (
            <span key={cat} className="px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-xl border border-primary/20">{cat}</span>
          ))}
        </div>
        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{getLocalized(project.description)}</p>
        <div className="pt-1 flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary uppercase tracking-widest group-hover:gap-2.5 transition-all">
            {t('projects.details.projectInsights')} <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <div className="ml-auto flex flex-wrap gap-1">
            {allTech.map(tech => (
              <span key={tech} className="px-2 py-0.5 text-[10px] font-semibold bg-secondary text-muted-foreground rounded-xl border border-border">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export const ProjectListCard = memo(function ProjectListCard({ project, index, isDark, onClick }: Props) {
  const { t, getLocalized } = useTranslation();
  const badge = project.badge ? BADGE_CONFIG[project.badge] : null;
  const statusCls = STATUS_CONFIG[project.status] ?? STATUS_CONFIG.Planning;

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
      transition={{ delay: index * 0.04 }}
      className="glass-panel px-5 py-4 flex items-center gap-5 card-hover group cursor-pointer"
      style={{
        backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
        backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
        backgroundSize: '16px 16px',
      }}
      onClick={onClick}
    >
      <div className="hidden sm:block w-16 h-12 shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 relative">
        <img src={`/${project.image}`} alt={getLocalized(project.title)}
          className="absolute inset-0 w-full h-full object-cover" loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-1">
            {getLocalized(project.title)}
          </h3>
          {badge && (
            <span className={cn("hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-black shrink-0", badge.cls)}>
              {badge.icon} {t(badge.key)}
            </span>
          )}
        </div>
        <p className="text-muted-foreground text-xs line-clamp-1 leading-relaxed">{getLocalized(project.description)}</p>
      </div>

      <div className="hidden md:flex flex-wrap gap-1 shrink-0">
        {project.categories.slice(0, 2).map(cat => (
          <span key={cat} className="px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-lg border border-primary/20">{cat}</span>
        ))}
      </div>

      <div className="flex items-center gap-3 shrink-0 text-xs text-muted-foreground">
        <span className={cn("hidden sm:block px-2 py-0.5 text-[10px] font-black rounded-lg border tracking-widest uppercase", statusCls)}>{project.status}</span>
        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {project.views}</span>
        <span className="text-xs font-semibold text-muted-foreground">{project.year}</span>
      </div>

      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
    </motion.div>
  );
});
