import { memo } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { EXPERIENCE } from '@/data';

export const ExperienceCard = memo(function ExperienceCard({ exp }: { exp: typeof EXPERIENCE[0] }) {
  const { isDark } = useTheme();
  const { getLocalized } = useTranslation();
  return (
    <div
      className="group relative p-5 rounded-2xl border border-subtle transition-all duration-300 hover:border-primary/40 bg-dot-card"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-1 ring-inset ring-primary/40" />
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-sm font-black uppercase tracking-wider text-foreground">{getLocalized(exp.title)}</h3>
            {exp.isNew && (
              <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg bg-primary/15 text-primary border border-primary/30">New</span>
            )}
          </div>
          <p className="text-xs text-primary font-bold mb-3">@ {getLocalized(exp.company)}</p>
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
});
