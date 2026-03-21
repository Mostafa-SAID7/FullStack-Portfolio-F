import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Clock, ArrowRight, Search, X,
  ExternalLink, ChevronLeft, ChevronRight, SlidersHorizontal,
} from 'lucide-react';
import { BLOG_POSTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';

type Post = typeof BLOG_POSTS[0];

const PER_PAGE = 6;

const SOURCE_COLORS: Record<string, string> = {
  'Dev.to':  'bg-zinc-800 text-white border-zinc-700',
  'Medium':  'bg-green-600/20 text-green-400 border-green-600/30',
};

const SORT_OPTIONS = [
  { value: 'newest',   label: 'Newest First' },
  { value: 'oldest',   label: 'Oldest First' },
  { value: 'shortest', label: 'Shortest Read' },
  { value: 'longest',  label: 'Longest Read' },
];

function parseMinutes(readTime: string) {
  return parseInt(readTime) || 0;
}

function ArticleModal({ post, onClose, isDark }: { post: Post; onClose: () => void; isDark: boolean }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl border border-border overflow-hidden shadow-2xl flex flex-col"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 97%)' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-border shrink-0">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {post.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-lg border border-primary/20">
                    #{tag}
                  </span>
                ))}
                <span className={cn('px-2.5 py-0.5 text-[10px] font-black rounded-lg border', SOURCE_COLORS[post.source] ?? 'bg-secondary text-foreground border-border')}>
                  {post.source}
                </span>
              </div>
              <h2 className="text-xl font-black leading-snug text-foreground">{post.title}</h2>
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                <span className="text-border">•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors shrink-0 mt-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
            {post.content.split('\n\n').map((para, i) => (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed">{para}</p>
            ))}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-border flex items-center justify-between shrink-0">
            <p className="text-xs text-muted-foreground font-semibold">By {post.author}</p>
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-xs font-black hover:bg-primary/90 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Read on {post.source}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Blog() {
  const { isDark } = useTheme();
  const [search, setSearch]       = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sort, setSort]           = useState('newest');
  const [page, setPage]           = useState(1);
  const [modal, setModal]         = useState<Post | null>(null);
  const [showSort, setShowSort]   = useState(false);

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

  const resetPage = () => setPage(1);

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
            <div className="p-8 md:p-12 flex flex-col justify-center">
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
                    <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-xl text-xs font-semibold border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-foreground font-bold hover:text-primary transition-colors shrink-0">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="hidden md:block relative bg-primary/5 border-l border-border overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-black text-primary/10 select-none">01</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Search + Filter + Sort ── */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); resetPage(); }}
            placeholder="Search articles by title, topic or tag…"
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-border bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}
          />
          {search && (
            <button onClick={() => { setSearch(''); resetPage(); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Tags + Sort row */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Tag pills */}
          <div className="flex flex-wrap gap-2 flex-1">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => { setActiveTag(tag); resetPage(); }}
                className={cn(
                  'px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all duration-200',
                  activeTag === tag
                    ? 'bg-primary text-white border-primary'
                    : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                )}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSort(p => !p)}
              className={cn(
                'flex items-center gap-2 px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all duration-200',
                showSort ? 'border-primary text-primary bg-primary/10' : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {SORT_OPTIONS.find(o => o.value === sort)?.label}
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
                        'w-full text-left px-4 py-2.5 text-xs font-bold transition-colors',
                        sort === opt.value ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Result count */}
        {(search || activeTag !== 'All') && (
          <p className="text-xs text-muted-foreground">
            {filtered.length} article{filtered.length !== 1 ? 's' : ''} found
            {search && <> for "<span className="text-foreground font-semibold">{search}</span>"</>}
            {activeTag !== 'All' && <> in <span className="text-foreground font-semibold">#{activeTag}</span></>}
          </p>
        )}
      </div>

      {/* ── Grid ── */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-10">
          {gridPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass-panel p-7 flex flex-col card-hover group cursor-pointer"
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
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="w-8 h-8 rounded-xl flex items-center justify-center bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                    title={`Read on ${post.source}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button className="w-8 h-8 rounded-xl flex items-center justify-center bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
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
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={cn(
                'w-9 h-9 flex items-center justify-center rounded-xl border text-xs font-black transition-all',
                n === page
                  ? 'bg-primary text-white border-primary'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              {n}
            </button>
          ))}

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── Article Modal ── */}
      {modal && <ArticleModal post={modal} onClose={() => setModal(null)} isDark={isDark} />}
    </div>
  );
}
