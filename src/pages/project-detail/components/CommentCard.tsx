import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Heart, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';
import { AvatarBubble } from './AvatarBubble';

type Reply = { id: number; author: string; avatar: string; time: string; text: string; likes: number };
export type Comment = {
  id: number; author: string; avatar: string; time: string; text: string;
  likes: number; replies: Reply[];
};

const ReplyCard = memo(function ReplyCard({ reply, isDark }: { reply: Reply; isDark: boolean }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(reply.likes);
  return (
    <div className="flex gap-2">
      <AvatarBubble initials={reply.avatar} size="sm" />
      <div className="flex-1">
        <div className="p-3 rounded-xl rounded-tl-none border border-border"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 91%)' }}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-black text-foreground">{reply.author}</span>
            <span className="text-[10px] text-muted-foreground">{reply.time}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{reply.text}</p>
        </div>
        <button
          onClick={() => { setLiked(p => !p); setLikeCount(p => liked ? p - 1 : p + 1); }}
          className={cn('flex items-center gap-1 mt-1.5 px-1 text-[11px] font-bold transition-colors',
            liked ? 'text-primary' : 'text-muted-foreground hover:text-primary')}
        >
          <Heart className={cn('w-3 h-3', liked && 'fill-primary')} /> {likeCount}
        </button>
      </div>
    </div>
  );
});

export function CommentCard({ comment, isDark }: { comment: Comment; isDark: boolean }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(comment.likes);
  const [showReplies, setShowReplies] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const { t } = useTranslation();

  const handleLike = () => { setLiked(p => !p); setLikeCount(p => liked ? p - 1 : p + 1); };
  const handleReply = () => {
    if (!replyText.trim()) return;
    toast.success(t('projects.details.reply') + ' posted!', { description: 'Your reply has been added.' });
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
          <button onClick={handleLike}
            className={cn('flex items-center gap-1 text-xs font-bold transition-colors',
              liked ? 'text-primary' : 'text-muted-foreground hover:text-primary')}>
            <Heart className={cn('w-3.5 h-3.5', liked && 'fill-primary')} /> {likeCount}
          </button>
          <button onClick={() => setReplyOpen(p => !p)}
            className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
            {t('projects.details.reply')}
          </button>
          {comment.replies.length > 0 && (
            <button onClick={() => setShowReplies(p => !p)}
              className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
              {showReplies ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              {showReplies ? t('projects.details.hide') : `${comment.replies.length}`} {comment.replies.length === 1 ? t('projects.details.reply') : t('projects.details.replies')}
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
                    placeholder={t('projects.details.writeReply')}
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
              {comment.replies.map(reply => <ReplyCard key={reply.id} reply={reply} isDark={isDark} />)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
