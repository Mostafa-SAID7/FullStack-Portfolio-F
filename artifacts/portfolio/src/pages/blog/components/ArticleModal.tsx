import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, X, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';
import { BLOG_POSTS, BLOG_COMMENTS } from '@/data';
import { AvatarBubble } from './AvatarBubble';
import { CommentCard } from './CommentCard';

type Post = typeof BLOG_POSTS[0];
type Reply = { id: number; author: string; avatar: string; time: string; text: string; likes: number };
type Comment = { id: number; author: string; avatar: string; time: string; text: string; likes: number; replies: Reply[] };

const SOURCE_COLORS: Record<string, string> = {
  'Dev.to':  'bg-zinc-800 text-white border-zinc-700',
  'Medium':  'bg-green-600/20 text-green-400 border-green-600/30',
};

export function ArticleModal({ post, onClose, isDark }: { post: Post; onClose: () => void; isDark: boolean }) {
  const [newComment, setNewComment] = useState('');
  const { getLocalized } = useTranslation();
  const comments: Comment[] = BLOG_COMMENTS[post.id] ?? [];
  const postIndex = BLOG_POSTS.findIndex(p => p.id === post.id) + 1;

  const handleComment = () => {
    if (!newComment.trim()) return;
    toast.success('Comment posted!');
    setNewComment('');
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative w-2/3 max-h-[90vh] overflow-hidden shadow-2xl flex flex-col rounded-2xl"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Top two-column panel */}
          <div className="grid md:grid-cols-[40%_60%] border-b border-border" style={{ minHeight: 320 }}>
            {/* Left — image panel */}
            <div className="relative hidden md:flex flex-col items-center justify-center border-r border-border overflow-hidden"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 3%)' : 'hsl(0 0% 94%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.22)' : 'hsl(0 84% 47% / 0.12)'} 1.5px, transparent 1.5px)`,
                backgroundSize: '20px 20px',
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
              </div>
              <span className="relative text-[120px] font-black text-primary/10 leading-none select-none">
                {String(postIndex).padStart(2, '0')}
              </span>
              <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
                <span className={cn('self-start px-3 py-1 text-[11px] font-black rounded-lg border', SOURCE_COLORS[post.source] ?? 'bg-secondary text-foreground border-border')}>
                  {post.source}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-lg border border-primary/20">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — article details */}
            <div className="flex flex-col overflow-hidden">
              <div className="flex items-start justify-between gap-3 px-6 pt-5 pb-4 shrink-0">
                <div className="flex-1 min-w-0">
                  <div className="flex md:hidden flex-wrap gap-1.5 mb-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-lg border border-primary/20">#{tag}</span>
                    ))}
                  </div>
                  <h2 className="text-lg font-black leading-snug text-foreground">{getLocalized(post.title)}</h2>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                    <span className="text-border">•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" />{comments.length} comments</span>
                  </div>
                </div>
                <button onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors shrink-0 mt-0.5">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 px-6 pb-5 space-y-3">
                {getLocalized(post.content).split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed">{para}</p>
                ))}
              </div>

              <div className="px-6 py-3 border-t border-border shrink-0 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">By <span className="font-semibold text-foreground">{post.author}</span></p>
                <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-primary text-white text-xs font-black hover:bg-primary/90 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" /> Read on {post.source}
                </a>
              </div>
            </div>
          </div>

          {/* Comments section */}
          <div className="overflow-y-auto flex-1 px-6 py-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-5 rounded-full bg-primary shrink-0" />
              <h3 className="text-sm font-black uppercase tracking-widest">
                Comments
                {comments.length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-[10px] rounded-lg bg-primary/10 text-primary border border-primary/20 font-black">{comments.length}</span>
                )}
              </h3>
            </div>

            <div className="flex gap-3">
              <AvatarBubble initials="MS" />
              <div className="flex-1 flex items-center gap-2">
                <input
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleComment()}
                  placeholder="Share your thoughts…"
                  className="flex-1 bg-transparent border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button onClick={handleComment}
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors shrink-0">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {comments.length > 0 ? (
              <div className="space-y-6">
                {comments.map(c => <CommentCard key={c.id} comment={c} isDark={isDark} />)}
              </div>
            ) : (
              <p className="text-center text-sm text-muted-foreground py-4">Be the first to comment!</p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
