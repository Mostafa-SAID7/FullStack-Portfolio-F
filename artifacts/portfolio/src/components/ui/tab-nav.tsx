import { cn } from '@/lib/utils';

interface TabNavProps {
  tabs: string[];
  active: number;
  onChange: (index: number) => void;
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'md' | 'sm';
  wrap?: boolean;
  className?: string;
}

export function TabNav({
  tabs,
  active,
  onChange,
  variant = 'primary',
  size = 'md',
  wrap = false,
  className,
}: TabNavProps) {
  const btnBase = cn(
    'font-black tracking-widest uppercase rounded-lg transition-all duration-200',
    size === 'md' ? 'px-4 py-1.5 text-xs' : 'px-3 py-1 text-[10px]'
  );

  const btnActive = {
    primary: 'bg-primary text-primary-foreground shadow-sm shadow-primary/30',
    ghost:   'bg-white/20 text-white',
    outline: 'bg-primary/20 text-primary border border-primary/40',
  }[variant];

  const btnInactive = {
    primary: 'bg-transparent text-muted-foreground hover:text-foreground',
    ghost:   'text-white/40 hover:text-white/70',
    outline: 'text-white/35 border border-white/10 hover:text-white/60 hover:border-white/25',
  }[variant];

  const container =
    variant === 'primary'
      ? cn('flex items-center gap-1 p-1 rounded-xl border border-border', className)
      : cn('flex items-center gap-1', wrap && 'flex-wrap', className);

  return (
    <div className={container}>
      {tabs.map((tab, i) => (
        <button
          key={tab}
          onClick={() => onChange(i)}
          className={cn(btnBase, i === active ? btnActive : btnInactive)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
