import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Clock, ArrowRight, Search, X,
  ExternalLink, ChevronLeft, ChevronRight, SlidersHorizontal,
  Heart, Send, ChevronDown, ChevronUp, MessageCircle,
  LayoutGrid, LayoutList, Filter,
} from 'lucide-react';
import { toast } from 'sonner';
import { BLOG_POSTS, BLOG_COMMENTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import SignatureSection from '@/components/ui/SignatureSection';

type Post = typeof BLOG_POSTS[0];
type Reply = { id: number; author: string; avatar: string; time: string; text: string; likes: number };
type Comment = { id: number; author: string; avatar: string; time: string; text: string; likes: number; replies: Reply[] };

const PER_PAGE = 6;

const SOURCE_COLORS: Record<string, string> = {
  'Dev.to':  'bg-zinc-800 text-white border-zinc-700',
  'Medium':  'bg-green-600/20 text-green-400 border-green-600/30',
};

const AVATAR_COLORS: Record<string, string> = {
  AJ: 'bg-blue-600', DC: 'bg-purple-600', PS: 'bg-green-600',
  TB: 'bg-orange-600', EW: 'bg-pink-600', JL: 'bg-cyan-600',
  SK: 'bg-yellow-600', MS: 'bg-primary',
};

const SORT_OPTIONS = [
  { value: 'newest',   label: 'Newest First' },
  { value: 'oldest',   label: 'Oldest First' },
  { value: 'shortest', label: 'Shortest Read' },
  { value: 'longest',  label: 'Longest Read' },
];

function parseMinutes(readTime: string) { return parseInt(readTime) || 0; }

/* ── Avatar ── */
function AvatarBubble({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' }) {
  const bg = AVATAR_COLORS[initials] ?? 'bg-primary';
  return (
    <div className={cn(
      'flex items-center justify-center rounded-full font-black text-white shrink-0 uppercase tracking-wider',
      size === 'sm' ? 'w-7 h-7 text-[10px]' : 'w-9 h-9 text-xs', bg
    )}>
      {initials}
    </div>
  );
}

/* ── Reply card ── */
function ReplyCard({ reply, isDark }: { reply: Reply; isDark: boolean }) {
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

/* ── Comment card ── */
function CommentCard({ comment, isDark }: { comment: Comment; isDark: boolean }) {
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

/* ── Article Modal ── */
function ArticleModal({ post, onClose, isDark }: { post: Post; onClose: () => void; isDark: boolean }) {
  const [newComment, setNewComment] = useState('');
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
          className="relative w-full h-full overflow-hidden shadow-2xl flex flex-col"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}
          onClick={e => e.stopPropagation()}
        >
          {/* ── Top two-column panel ── */}
          <div className="grid md:grid-cols-[40%_60%] border-b border-border" style={{ minHeight: 320 }}>

            {/* Left — image panel */}
            <div className="relative hidden md:flex flex-col items-center justify-center border-r border-border overflow-hidden"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 3%)' : 'hsl(0 0% 94%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.22)' : 'hsl(0 84% 47% / 0.12)'} 1.5px, transparent 1.5px)`,
                backgroundSize: '20px 20px',
              }}
            >
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
              </div>
              {/* Big number */}
              <span className="relative text-[120px] font-black text-primary/10 leading-none select-none">
                {String(postIndex).padStart(2, '0')}
              </span>
              {/* Source badge */}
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
              {/* Header row */}
              <div className="flex items-start justify-between gap-3 px-6 pt-5 pb-4 shrink-0">
                <div className="flex-1 min-w-0">
                  {/* Mobile: tags (visible when left col hidden) */}
                  <div className="flex md:hidden flex-wrap gap-1.5 mb-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-lg border border-primary/20">#{tag}</span>
                    ))}
                  </div>
                  <h2 className="text-lg font-black leading-snug text-foreground">{post.title}</h2>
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

              {/* Scrollable content */}
              <div className="overflow-y-auto flex-1 px-6 pb-5 space-y-3">
                {post.content.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed">{para}</p>
                ))}
              </div>

              {/* Read original link */}
              <div className="px-6 py-3 border-t border-border shrink-0 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">By <span className="font-semibold text-foreground">{post.author}</span></p>
                <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-primary text-white text-xs font-black hover:bg-primary/90 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" /> Read on {post.source}
                </a>
              </div>
            </div>
          </div>

          {/* ── Comments section ── */}
          <div className="overflow-y-auto flex-1 px-6 py-6 space-y-6">
            {/* Section title */}
            <div className="flex items-center gap-3">
              <div className="w-1 h-5 rounded-full bg-primary shrink-0" />
              <h3 className="text-sm font-black uppercase tracking-widest">
                Comments
                {comments.length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-[10px] rounded-lg bg-primary/10 text-primary border border-primary/20 font-black">{comments.length}</span>
                )}
              </h3>
            </div>

            {/* New comment input */}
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

            {/* Comments list */}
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

/* ═══════════════════════════════════════════════════════ */
/*  Main page                                             */
/* ═══════════════════════════════════════════════════════ */
export default function Blog() {
  const { isDark } = useTheme();
  const [search, setSearch]       = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sort, setSort]           = useState('newest');
  const [page, setPage]           = useState(1);
  const [modal, setModal]         = useState<Post | null>(null);
  const [showSort, setShowSort]   = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [viewMode, setViewMode]   = useState<'grid' | 'list'>('grid');

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    BLOG_POSTS.forEach(p => p.tags.forEach(t => tags.add(t)));
    return ['All', ...Array.from(tags).sort()];
  }, []);

  const filtered = useMemo(() => {
    let posts = [...BLOG_POSTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (activeTag !== 'All') posts = posts.filter(p => p.tags.includes(activeTag));
    switch (sort) {
      case 'oldest':   posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()); break;
      case 'newest':   posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); break;
      case 'shortest': posts.sort((a, b) => parseMinutes(a.readTime) - parseMinutes(b.readTime)); break;
      case 'longest':  posts.sort((a, b) => parseMinutes(b.readTime) - parseMinutes(a.readTime)); break;
    }
    return posts;
  }, [search, activeTag, sort]);

  const totalPages = Math.ceil(Math.max(filtered.length - 1, 0) / PER_PAGE);
  const featured   = filtered[0] ?? null;
  const gridPosts  = filtered.slice(1 + (page - 1) * PER_PAGE, 1 + page * PER_PAGE);
  const resetPage  = () => setPage(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Thoughts &amp; <span className="text-gradient">Ideas</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Writing about web development, architecture, and my journey in tech.
        </p>
      </div>

      {/* Featured Post */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 rounded-xl overflow-hidden glass-panel group card-hover cursor-pointer"
          onClick={() => setModal(featured)}
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center" style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="flex items-center gap-1.5 text-sm text-primary font-semibold">
                  <Calendar className="w-4 h-4" />{featured.date}
                </span>
                <span className="text-border">•</span>
                <span className="flex items-center gap-1.5 text-sm text-primary font-semibold">
                  <Clock className="w-4 h-4" />{featured.readTime}
                </span>
                <span className={cn('ml-1 px-2.5 py-0.5 text-[10px] font-black rounded-lg border', SOURCE_COLORS[featured.source] ?? 'bg-secondary text-foreground border-border')}>
                  {featured.source}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                {featured.title}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{featured.excerpt}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {featured.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-xl text-xs font-semibold border border-primary/20">{tag}</span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-foreground font-bold hover:text-primary transition-colors shrink-0">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="hidden md:block relative bg-primary/5 border-l border-border overflow-hidden">
              <div className="absolute inset-0 opacity-20"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-black text-primary/10 select-none">01</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Search + Filter + Sort + View Toggle — single row ── */}
      <div className="mb-8">
        <div className="flex items-center gap-2">

          {/* Search */}
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text" value={search}
              onChange={e => { setSearch(e.target.value); resetPage(); }}
              placeholder="Search articles…"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-border bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}
            />
            {search && (
              <button onClick={() => { setSearch(''); resetPage(); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={() => { setShowFilter(p => !p); setShowSort(false); }}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all duration-200 whitespace-nowrap',
                showFilter || activeTag !== 'All'
                  ? 'border-primary text-primary bg-primary/10'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <Filter className="w-3.5 h-3.5" />
              {activeTag === 'All' ? 'Filter' : activeTag}
              <ChevronDown className={cn('w-3 h-3 transition-transform', showFilter && 'rotate-180')} />
            </button>
            <AnimatePresence>
              {showFilter && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full mt-2 w-48 rounded-xl border border-border shadow-xl z-20 overflow-hidden"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 97%)' }}
                >
                  {allTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => { setActiveTag(tag); setShowFilter(false); resetPage(); }}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-xs font-bold transition-colors flex items-center justify-between',
                        activeTag === tag
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      )}
                    >
                      {tag}
                      {activeTag === tag && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sort dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={() => { setShowSort(p => !p); setShowFilter(false); }}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all duration-200 whitespace-nowrap',
                showSort ? 'border-primary text-primary bg-primary/10' : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {SORT_OPTIONS.find(o => o.value === sort)?.label}
              <ChevronDown className={cn('w-3 h-3 transition-transform', showSort && 'rotate-180')} />
            </button>
            <AnimatePresence>
              {showSort && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-border shadow-xl z-20 overflow-hidden"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 97%)' }}
                >
                  {SORT_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { setSort(opt.value); setShowSort(false); resetPage(); }}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-xs font-bold transition-colors flex items-center justify-between',
                        sort === opt.value ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      )}
                    >
                      {opt.label}
                      {sort === opt.value && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* View toggle */}
          <div className="flex items-center rounded-xl border border-border overflow-hidden shrink-0"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}>
            <button
              onClick={() => setViewMode('grid')}
              className={cn('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground')}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn('p-2.5 transition-colors', viewMode === 'list' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground')}
              title="List view"
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>

        {(search || activeTag !== 'All') && (
          <p className="text-xs text-muted-foreground mt-3">
            {filtered.length} article{filtered.length !== 1 ? 's' : ''} found
            {search && <> for "<span className="text-foreground font-semibold">{search}</span>"</>}
            {activeTag !== 'All' && <> in <span className="text-foreground font-semibold">#{activeTag}</span></>}
          </p>
        )}
      </div>

      {/* ── Posts Grid / List ── */}
      {gridPosts.length > 0 ? (
        <div className={cn('mb-10', viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7' : 'flex flex-col gap-4')}>
          {gridPosts.map((post, i) => (
            viewMode === 'grid' ? (
              <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="glass-panel p-7 flex flex-col card-hover group cursor-pointer"
                style={{
                  backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                  backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                  backgroundSize: '16px 16px',
                }}
                onClick={() => setModal(post)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
                    <span>{post.date}</span>
                    <span className="text-border">•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <span className={cn('px-2 py-0.5 text-[10px] font-black rounded-lg border shrink-0', SOURCE_COLORS[post.source] ?? 'bg-secondary text-foreground border-border')}>
                    {post.source}
                  </span>
                </div>
                <h3 className="text-xl font-black text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold text-primary">#{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="w-8 h-8 rounded-xl flex items-center justify-center bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                      title={`Read on ${post.source}`}>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button className="w-8 h-8 rounded-xl flex items-center justify-center bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ) : (
              <motion.article key={post.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel px-6 py-4 flex items-center gap-5 card-hover group cursor-pointer"
                style={{
                  backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                  backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                  backgroundSize: '16px 16px',
                }}
                onClick={() => setModal(post)}
              >
                <div className="hidden sm:flex flex-col items-center justify-center w-12 shrink-0 text-center">
                  <span className="text-2xl font-black text-primary/20 leading-none">{String(i + 1 + (page - 1) * PER_PAGE + 1).padStart(2, '0')}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-1 mb-1">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-xs line-clamp-1 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="hidden md:flex items-center gap-2 shrink-0">
                  {post.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] font-black text-primary bg-primary/10 border border-primary/20 rounded-lg px-2 py-0.5 uppercase tracking-widest">#{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3 shrink-0 text-xs text-muted-foreground">
                  <span className="hidden sm:block">{post.date}</span>
                  <span className="text-border hidden sm:block">•</span>
                  <span>{post.readTime}</span>
                  <span className={cn('px-2 py-0.5 text-[10px] font-black rounded-lg border', SOURCE_COLORS[post.source] ?? 'bg-secondary text-foreground border-border')}>
                    {post.source}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
              </motion.article>
            )
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-muted-foreground">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-semibold text-sm">No articles match your search.</p>
          <button onClick={() => { setSearch(''); setActiveTag('All'); }} className="mt-3 text-primary text-sm font-bold hover:underline">
            Clear filters
          </button>
        </div>
      )}

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <button key={n} onClick={() => setPage(n)}
              className={cn('w-9 h-9 flex items-center justify-center rounded-xl border text-xs font-black transition-all',
                n === page ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground')}>
              {n}
            </button>
          ))}
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <SignatureSection
        quote="Ideas are the blueprints of tomorrow. I write to share the architecture of thought — bridging theory with the practice of modern engineering and creative design."
      />

      {/* ── Article Modal ── */}
      {modal && <ArticleModal post={modal} onClose={() => setModal(null)} isDark={isDark} />}
    </div>
  );
}
