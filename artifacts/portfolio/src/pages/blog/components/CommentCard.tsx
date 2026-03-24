import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { AvatarBubble } from './AvatarBubble';
import { ReplyCard } from './ReplyCard';

type Reply = { id: number; author: string; avatar: string; time: string; text: string; likes: number };
type Comment = { id: number; author: string; avatar: string; time: string; text: string; likes: number; replies: Reply[] };

export function CommentCard({ comment, isDark }: { comment: Comment; isDark: boolean }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(comment.likes);
  const [showReplies, setShowReplies] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReply = () => {
    if (!replyText.trim()) return;
    toast.success('Reply posted!');
    setReplyText(''); setReplyOpen(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
      <AvatarBubble initials={comment.avatar} />
      <div className="flex-1 min-w-0">
        <div className="p-4 rounded-2xl rounded-tl-none border border-border"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 94%)' }}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-black text-foreground">{comment.author}</span>
            <span className="text-[11px] text-muted-foreground">{comment.time}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{comment.text}</p>
        </div>

        <div className="flex items-center gap-4 mt-2 px-1">
          <button
            onClick={() => { setLiked(p => !p); setCount(p => liked ? p - 1 : p + 1); }}
            className={cn('flex items-center gap-1 text-xs font-bold transition-colors',
              liked ? 'text-primary' : 'text-muted-foreground hover:text-primary')}
          >
            <Heart className={cn('w-3.5 h-3.5', liked && 'fill-primary')} /> {count}
          </button>
          <button onClick={() => setReplyOpen(p => !p)}
            className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
            Reply
          </button>
          {comment.replies.length > 0 && (
            <button onClick={() => setShowReplies(p => !p)}
              className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
              {showReplies ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              {showReplies ? 'Hide' : comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
            </button>
          )}
        </div>

        <AnimatePresence>
          {replyOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="overflow-hidden mt-3">
              <div className="flex gap-2">
                <AvatarBubble initials="MS" size="sm" />
                <div className="flex-1 flex items-center gap-2">
                  <input value={replyText} onChange={e => setReplyText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleReply()}
                    placeholder="Write a reply…"
                    className="flex-1 bg-transparent border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors" />
                  <button onClick={handleReply}
                    className="w-8 h-8 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors shrink-0">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
          {showReplies && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="overflow-hidden mt-3 space-y-3 pl-3 border-l-2 border-primary/20">
              {comment.replies.map(r => <ReplyCard key={r.id} reply={r} isDark={isDark} />)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
