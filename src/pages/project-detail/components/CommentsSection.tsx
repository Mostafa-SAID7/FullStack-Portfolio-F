import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { MessageCircle, Send } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { AvatarBubble } from './AvatarBubble';
import { CommentCard, type Comment } from './CommentCard';

export function CommentsSection({ comments, isDark }: { comments: Comment[]; isDark: boolean }) {
  const { t } = useTranslation();
  const [commentText, setCommentText] = useState('');

  const handleComment = () => {
    if (!commentText.trim()) return;
    toast.success(t('projects.details.commentPosted'), { description: 'Your comment has been added.' });
    setCommentText('');
  };

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-7 rounded-full bg-primary" />
        <h2 className="text-2xl font-black uppercase tracking-widest">
          {t('common.comments')} <span className="text-primary">({comments.length})</span>
        </h2>
      </div>

      <div className="flex gap-3 mb-8 p-5 rounded-2xl border border-border"
        style={{
          backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
          backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
          backgroundSize: '16px 16px',
        }}>
        <AvatarBubble initials="MS" />
        <div className="flex-1 flex flex-col gap-3">
          <textarea value={commentText} onChange={e => setCommentText(e.target.value)}
            placeholder={t('projects.details.shareThoughts')} rows={3}
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none" />
          <div className="flex justify-end">
            <button onClick={handleComment}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-white text-sm font-black hover:bg-primary/90 transition-colors">
              <Send className="w-3.5 h-3.5" /> {t('projects.details.postComment')}
            </button>
          </div>
        </div>
      </div>

      {comments.length > 0 ? (
        <div className="space-y-6">
          {comments.map(comment => <CommentCard key={comment.id} comment={comment} isDark={isDark} />)}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-semibold">{t('projects.details.noComments')}</p>
        </div>
      )}
    </motion.section>
  );
}
