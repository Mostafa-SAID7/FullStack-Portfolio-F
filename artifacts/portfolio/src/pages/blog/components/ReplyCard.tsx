import { useState } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AvatarBubble } from './AvatarBubble';

type Reply = { id: number; author: string; avatar: string; time: string; text: string; likes: number };

export function ReplyCard({ reply, isDark }: { reply: Reply; isDark: boolean }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(reply.likes);
  return (
    <div className="flex gap-2">
      <AvatarBubble initials={reply.avatar} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="p-3 rounded-xl rounded-tl-none border border-border"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 92%)' }}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-black text-foreground">{reply.author}</span>
            <span className="text-[10px] text-muted-foreground">{reply.time}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{reply.text}</p>
        </div>
        <button
          onClick={() => { setLiked(p => !p); setCount(p => liked ? p - 1 : p + 1); }}
          className={cn('flex items-center gap-1 mt-1.5 px-1 text-[11px] font-bold transition-colors',
            liked ? 'text-primary' : 'text-muted-foreground hover:text-primary')}
        >
          <Heart className={cn('w-3 h-3', liked && 'fill-primary')} /> {count}
        </button>
      </div>
    </div>
  );
}
