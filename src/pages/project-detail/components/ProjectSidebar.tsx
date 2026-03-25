import { cn } from '@/lib/utils';
import { Github, ExternalLink, Heart, Eye } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import type { LocalizedString } from '@/data';
import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';

interface Project {
  status: ProjectStatus;
  year: string;
  phase: LocalizedString;
  workType: ProjectWorkType;
  architecture: ArchitectureType;
  context: ProjectContext;
  categories: ProjectCategory[];
  niche: ProjectNiche;
  subNiche: string;
  githubUrl: string;
  liveUrl: string;
  views: number;
  likes: number;
  techStack: TechStack;
}

const STATUS_COLOR: Record<string, string> = {
  Completed:  'text-blue-400',
  InProgress: 'text-yellow-400',
  Planning:   'text-purple-400',
  OnHold:     'text-orange-400',
  Archived:   'text-muted-foreground',
};

export function ProjectSidebar({ project, isDark }: { project: Project; isDark: boolean }) {
  const { t, getLocalized } = useTranslation();
  const panelStyle = {
    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
    backgroundSize: '16px 16px',
  };

  const rows = [
    { label: 'Status',       value: project.status,               cls: STATUS_COLOR[project.status] ?? 'text-foreground' },
    { label: 'Year',         value: project.year,                  cls: 'text-foreground' },
    { label: 'Phase',        value: getLocalized(project.phase),   cls: 'text-foreground' },
    { label: 'Category',     value: project.categories.join(', '), cls: 'text-foreground' },
    { label: 'Niche',        value: project.niche,                 cls: 'text-foreground' },
    { label: 'Sub-niche',    value: project.subNiche,              cls: 'text-foreground' },
    { label: 'Architecture', value: project.architecture,          cls: 'text-primary' },
    { label: 'Work Type',    value: project.workType,              cls: 'text-primary' },
    { label: 'Work',         value: project.context,               cls: 'text-muted-foreground' },
  ];

  return (
    <div className="flex flex-col gap-4">

      {/* Project Details */}
      <div className="glass-panel p-5" style={panelStyle}>
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">
          {t('projects.details.projectDetails')}
        </h3>
        <div className="space-y-0 text-sm">
          {rows.map((row, i) => (
            <div key={row.label}
              className={cn('flex justify-between items-center py-2', i < rows.length - 1 && 'border-b border-border')}>
              <span className="text-muted-foreground font-semibold text-xs">{row.label}</span>
              <span className={cn('font-black text-xs text-right max-w-[55%] truncate', row.cls)}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="glass-panel p-5" style={panelStyle}>
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Stats</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center gap-1 py-3 rounded-xl bg-secondary/50 border border-border">
            <Eye className="w-4 h-4 text-muted-foreground" />
            <span className="text-lg font-black text-foreground">{project.views}</span>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Views</span>
          </div>
          <div className="flex flex-col items-center gap-1 py-3 rounded-xl bg-secondary/50 border border-border">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-lg font-black text-foreground">{project.likes}</span>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Likes</span>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="glass-panel p-5" style={panelStyle}>
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Links</h3>
        <div className="flex flex-col gap-2">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
            <Github className="w-4 h-4 shrink-0" />
            <span className="truncate">{t('projects.details.source')}</span>
          </a>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-primary/40 bg-primary/5 text-sm font-bold text-primary hover:bg-primary/10 hover:border-primary transition-all">
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span className="truncate">{t('projects.details.liveDemo')}</span>
          </a>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="glass-panel p-5" style={panelStyle}>
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">
          {t('projects.details.techStack')}
        </h3>
        <div className="flex flex-col gap-3">
          {([
            { label: t('projects.details.frontend'), items: project.techStack.frontend },
            { label: t('projects.details.backend'),  items: project.techStack.backend },
            { label: 'Database',                     items: project.techStack.database ?? [] },
            { label: 'Testing',                      items: project.techStack.testing ?? [] },
            { label: 'Mobile',                       items: project.techStack.mobile ?? [] },
            { label: t('projects.details.devops'),   items: project.techStack.devops },
          ] as { label: string; items: string[] }[])
            .filter(cat => cat.items.length > 0)
            .map(cat => (
              <div key={cat.label}>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">
                  {cat.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map(item => (
                    <span key={item}
                      className="px-2.5 py-1 text-xs font-bold bg-primary/10 text-primary rounded-xl border border-primary/20">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>

    </div>
  );
}
