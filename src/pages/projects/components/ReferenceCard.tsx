import { memo } from 'react';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { REFERENCES } from '@/data';

const AVATAR_COLORS: Record<string, string> = {
  AK: "bg-purple-600", OH: "bg-blue-600", NM: "bg-pink-600", YI: "bg-cyan-600",
};

export const ReferenceCard = memo(function ReferenceCard({ ref }: { ref: typeof REFERENCES[0] }) {
  const { isDark } = useTheme();
  const { getLocalized } = useTranslation();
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
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{getLocalized(ref.text)}"</p>
      <div className="flex items-center gap-3">
        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0", AVATAR_COLORS[ref.avatar] ?? 'bg-primary')}>
          {ref.avatar}
        </div>
        <div>
          <p className="text-sm font-black text-foreground">{getLocalized(ref.name)}</p>
          <p className="text-[11px] text-primary font-semibold">{getLocalized(ref.title)}</p>
        </div>
      </div>
    </div>
  );
});
