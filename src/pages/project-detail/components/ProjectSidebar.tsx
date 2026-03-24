import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';
import type { LocalizedString } from '@/data';

interface TechStack { frontend: string[]; backend: string[]; devops: string[] }
interface Project {
  status: LocalizedString;
  year: string;
  phase: LocalizedString;
  type: LocalizedString;
  tech: string[];
  techStack?: TechStack;
}

export function ProjectSidebar({ project, isDark }: { project: Project; isDark: boolean }) {
  const { t, getLocalized } = useTranslation();
  const panelStyle = {
    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
    backgroundSize: '16px 16px',
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Details */}
      <div className="glass-panel p-5" style={panelStyle}>
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{t('projects.details.projectDetails')}</h3>
        <div className="space-y-3 text-sm">
          {[
            { label: t('projects.details.status'), value: project.status.en === 'Completed' ? t('projects.details.statusCompleted') : t('projects.details.statusInProgress'), cls: project.status.en === 'Completed' ? 'text-blue-400' : 'text-yellow-400' },
            { label: t('projects.details.year'), value: project.year, cls: 'text-foreground' },
            { label: t('projects.details.phase'), value: getLocalized(project.phase), cls: 'text-foreground' },
            { label: t('projects.details.type'), value: getLocalized(project.type), cls: 'text-primary' },
          ].map((row, i, arr) => (
            <div key={row.label} className={cn('flex justify-between items-center py-2', i < arr.length - 1 && 'border-b border-border')}>
              <span className="text-muted-foreground font-semibold">{row.label}</span>
              <span className={cn('font-black', row.cls)}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="glass-panel p-5" style={panelStyle}>
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{t('projects.details.techStack')}</h3>
        {project.techStack ? (
          <div className="flex flex-col gap-2">
            {([
              { label: t('projects.details.frontend'), items: project.techStack.frontend },
              { label: t('projects.details.backend'),  items: project.techStack.backend },
              { label: t('projects.details.devops'),   items: project.techStack.devops },
            ] as { label: string; items: string[] }[])
              .filter(cat => cat.items.length > 0)
              .map(cat => (
                <div key={cat.label} className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{cat.label}:</span>
                  {cat.items.map(item => (
                    <span key={item} className="px-2.5 py-1 text-xs font-bold bg-primary/10 text-primary rounded-xl border border-primary/20">{item}</span>
                  ))}
                </div>
              ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {project.tech.map(item => (
              <span key={item} className="px-3 py-1 text-xs font-bold bg-primary/10 text-primary rounded-xl border border-primary/20">{item}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
