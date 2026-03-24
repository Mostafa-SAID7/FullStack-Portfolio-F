import { cn } from '@/lib/utils';

export function AvatarBubble({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' }) {
  const colors: Record<string, string> = {
    AJ: 'bg-blue-600', DC: 'bg-purple-600', PS: 'bg-green-600',
    TB: 'bg-orange-600', EW: 'bg-pink-600', JL: 'bg-cyan-600',
    SK: 'bg-yellow-600', MS: 'bg-primary',
  };
  const bg = colors[initials] ?? 'bg-primary';
  return (
    <div className={cn(
      'flex items-center justify-center rounded-full font-black text-white shrink-0 uppercase tracking-wider',
      size === 'sm' ? 'w-7 h-7 text-[10px]' : 'w-9 h-9 text-xs',
      bg
    )}>
      {initials}
    </div>
  );
}
