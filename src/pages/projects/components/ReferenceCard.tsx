import { memo } from 'react';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { REFERENCES } from '@/data';



export const ReferenceCard = memo(function ReferenceCard({ ref }: { ref: typeof REFERENCES[0] }) {
  const { isDark } = useTheme();
  const { getLocalized } = useTranslation();
  return (
    <div
      className="group relative p-5 rounded-2xl border border-subtle transition-all duration-300 hover:border-primary/40 bg-dot-card"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-1 ring-inset ring-primary/40" />
      <Quote className="w-5 h-5 text-primary/40 mb-3" />
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{getLocalized(ref.text)}"</p>
      <div className="flex items-center gap-3">
        <div className={cn("w-2 h-2 rounded-full shrink-0", 'bg-primary')} />
        <div>
          <p className="text-sm font-black text-foreground">{getLocalized(ref.name)}</p>
          <p className="text-[11px] text-primary font-semibold">{getLocalized(ref.title)}</p>
        </div>
      </div>
    </div>
  );
});
