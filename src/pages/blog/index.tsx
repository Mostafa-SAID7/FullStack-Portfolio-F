import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Search, ExternalLink } from 'lucide-react';
import FilterToolbar from '@/components/ui/FilterToolbar';
import Pagination from '@/components/ui/Pagination';
import { BLOG_POSTS } from '@/data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { useSEO } from '@/hooks/use-seo';
import SignatureSection from '@/components/layout/SignatureSection';
import PageHeader from '@/components/layout/PageHeader';
import { ArticleModal } from './components/ArticleModal';

type Post = typeof BLOG_POSTS[0];

const PER_PAGE = 6;

const SOURCE_COLORS: Record<string, string> = {
  'Dev.to':  'bg-zinc-800 text-white border-zinc-700',
  'Medium':  'bg-green-600/20 text-green-400 border-green-600/30',
};

function parseMinutes(readTime: string) { return parseInt(readTime) || 0; }

export default function Blog() {
  const { isDark } = useTheme();
  const { t, getLocalized } = useTranslation();

  useSEO({
    title: 'Blog',
    description: 'Articles and insights on web development, React, TypeScript, system design, and modern engineering practices.',
    canonical: '/blog',
  });
  const [search, setSearch]       = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sort, setSort]           = useState('newest');
  const [page, setPage]           = useState(1);
  const [modal, setModal]         = useState<Post | null>(null);
  const [viewMode, setViewMode]   = useState<'grid' | 'list'>('grid');

  const SORT_OPTIONS = [
    { value: 'newest',   label: t('blog.sort.newest') },
    { value: 'oldest',   label: t('blog.sort.oldest') },
    { value: 'shortest', label: t('blog.sort.shortest') },
    { value: 'longest',  label: t('blog.sort.longest') },
  ];

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    BLOG_POSTS.forEach(p => p.tags.forEach(t => tags.add(t)));
    return ['All', ...Array.from(tags).sort()];
  }, []);

  const filtered = useMemo(() => {
    let posts = [...BLOG_POSTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter(p => {
        const title = getLocalized(p.title).toLowerCase();
        const excerpt = getLocalized(p.excerpt).toLowerCase();
        return title.includes(q) || excerpt.includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
      });
    }
    if (activeTag !== 'All') posts = posts.filter(p => p.tags.includes(activeTag));
    switch (sort) {
      case 'oldest':   posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()); break;
      case 'newest':   posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); break;
      case 'shortest': posts.sort((a, b) => parseMinutes(a.readTime) - parseMinutes(b.readTime)); break;
      case 'longest':  posts.sort((a, b) => parseMinutes(b.readTime) - parseMinutes(a.readTime)); break;
    }
    return posts;
  }, [search, activeTag, sort, getLocalized]);

  const totalPages = Math.ceil(Math.max(filtered.length - 1, 0) / PER_PAGE);
  const featured   = filtered[0] ?? null;
  const gridPosts  = filtered.slice(1 + (page - 1) * PER_PAGE, 1 + page * PER_PAGE);
  const resetPage  = () => setPage(1);

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <PageHeader
        title={t('blog.title')}
        highlight={t('blog.title')}
        subtitle={t('blog.subtitle')}
      />

      {/* Featured Post */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 rounded-xl overflow-hidden glass-panel group card-hover cursor-pointer"
          onClick={() => setModal(featured)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center min-h-[280px]" style={{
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
              <h2 className="text-2xl md:text-3xl font-black text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                {getLocalized(featured.title)}
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base mb-6 leading-relaxed">{getLocalized(featured.excerpt)}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {featured.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-xl text-xs font-semibold border border-primary/20">{tag}</span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-foreground font-bold hover:text-primary transition-colors shrink-0">
                  {t('blog.readTime')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

      <FilterToolbar
        search={search}
        onSearch={v => { setSearch(v); resetPage(); }}
        searchPlaceholder={t('blog.search.placeholder')}
        filterOptions={allTags.map(t => ({ value: t, label: t }))}
        activeFilter={activeTag}
        onFilter={v => { setActiveTag(v); resetPage(); }}
        sortOptions={SORT_OPTIONS}
        activeSort={sort}
        onSort={v => { setSort(v); resetPage(); }}
        viewMode={viewMode}
        onViewMode={setViewMode}
        resultText={
          (search || activeTag !== 'All')
            ? `${filtered.length} ${t('blog.search.resultsFound')}${filtered.length !== 1 ? 's' : ''}${search ? ` ${t('blog.search.resultsFor')} "${search}"` : ''}${activeTag !== 'All' ? ` ${t('blog.search.resultsIn')} #${activeTag}` : ''}`
            : undefined
        }
      />

      {/* Posts Grid / List */}
      {gridPosts.length > 0 ? (
        <div className={cn('mb-10', viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col gap-4')}>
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
                  {getLocalized(post.title)}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                  {getLocalized(post.excerpt)}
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
                    {getLocalized(post.title)}
                  </h3>
                  <p className="text-muted-foreground text-xs line-clamp-1 leading-relaxed">{getLocalized(post.excerpt)}</p>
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
          <p className="font-semibold text-sm">{t('blog.search.noResults')}</p>
          <button onClick={() => { setSearch(''); setActiveTag('All'); }} className="mt-3 text-primary text-sm font-bold hover:underline">
            {t('blog.search.clearFilters')}
          </button>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {modal && <ArticleModal post={modal} onClose={() => setModal(null)} isDark={isDark} />}
    </div>

    <SignatureSection quote={t('signature.blog')} />
    </>
  );
}
