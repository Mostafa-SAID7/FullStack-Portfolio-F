import { useState, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Eye, Flame, Star, Zap, ChevronRight, Search } from 'lucide-react';
import { PROJECTS } from '@/data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import FilterToolbar, { FilterOption } from '@/components/ui/FilterToolbar';
import Pagination from '@/components/ui/pagination';
import PageHeader from '@/components/layout/PageHeader';

const PER_PAGE = 9;

const BADGE_CONFIG: Record<string, { key: string; icon: React.ReactNode; cls: string }> = {
  Trending: { key: "projects.badges.trending", icon: <Flame className="w-3 h-3" />, cls: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  Featured: { key: "projects.badges.featured", icon: <Star className="w-3 h-3" />, cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" },
  Latest:   { key: "projects.badges.latest",   icon: <Zap className="w-3 h-3" />,  cls: "bg-blue-500/20 text-blue-400 border-blue-500/40" },
};

const PHASE_CONFIG: Record<string, string> = {
  Production: "border-green-500/40 text-green-400 bg-green-500/10",
  Beta:       "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Initial:    "border-border text-muted-foreground bg-secondary",
};

const STATUS_CONFIG: Record<string, string> = {
  Completed:    "text-blue-400",
  "In Progress": "text-yellow-400",
};

const ALL_CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.categories.map(c => c.en)))).sort()];

const FILTER_OPTIONS: FilterOption[] = ALL_CATEGORIES.map(c => ({ value: c, label: c }));

const SORT_OPTIONS: FilterOption[] = [
  { value: 'latest',  label: 'Latest First' },
  { value: 'oldest',  label: 'Oldest First' },
  { value: 'views',   label: 'Most Viewed'  },
  { value: 'likes',   label: 'Most Liked'   },
];

export default function ProjectsAll() {
  const [, navigate] = useLocation();
  const { isDark } = useTheme();
  const { t, getLocalized } = useTranslation();

  const [search,      setSearch]      = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sort,        setSort]        = useState('latest');
  const [page,        setPage]        = useState(1);
  const [viewMode,    setViewMode]    = useState<'grid' | 'list'>('grid');

  const SORT_OPTIONS: FilterOption[] = [
    { value: 'latest',  label: t('projects.sort.latest') },
    { value: 'oldest',  label: t('projects.sort.oldest') },
    { value: 'views',   label: t('projects.sort.views') },
    { value: 'likes',   label: t('projects.sort.likes') },
  ];

  const resetPage = () => setPage(1);

  const filtered = useMemo(() => {
    let list = [...PROJECTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.title.en.toLowerCase().includes(q) ||
        p.title.ar.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q) ||
        p.tech.some(t => t.toLowerCase().includes(q))
      );
    }
    if (activeFilter !== 'All') {
      list = list.filter(p => p.categories.some(c => c.en === activeFilter));
    }
    switch (sort) {
      case 'oldest': list.sort((a, b) => a.year.localeCompare(b.year)); break;
      case 'views':  list.sort((a, b) => b.views - a.views); break;
      case 'likes':  list.sort((a, b) => b.likes - a.likes); break;
      default:       list.sort((a, b) => b.year.localeCompare(a.year)); break;
    }
    return list;
  }, [search, activeFilter, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const resultText = (search || activeFilter !== 'All')
    ? `${filtered.length} ${t('projects.search.resultsFound')}${filtered.length !== 1 ? 's' : ''}${search ? ` ${t('projects.search.resultsFor')} "${search}"` : ''}${activeFilter !== 'All' ? ` ${t('projects.search.resultsIn')} ${activeFilter}` : ''}`
    : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24">

      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground mb-8"
      >
        <Link href="/projects" className="hover:text-primary transition-colors">{t('projects.title')}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground">{t('projects.allProjects')}</span>
      </motion.nav>

      <PageHeader
        title={t('projects.allProjects')}
        highlight={t('projects.title')}
        subtitle={`${PROJECTS.length} ${t('projects.title').toLowerCase()} — browse, filter, and explore`}
        align="left"
      />

      {/* Toolbar */}
      <FilterToolbar
        search={search}
        onSearch={v => { setSearch(v); resetPage(); }}
        searchPlaceholder={t('projects.search.placeholder')}
        filterOptions={FILTER_OPTIONS}
        activeFilter={activeFilter}
        onFilter={v => { setActiveFilter(v); resetPage(); }}
        sortOptions={SORT_OPTIONS}
        activeSort={sort}
        onSort={v => { setSort(v); resetPage(); }}
        viewMode={viewMode}
        onViewMode={setViewMode}
        resultText={resultText}
      />

      {/* Grid view */}
      {viewMode === 'grid' && (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {paginated.map((project, i) => {
              const badge    = project.badge ? BADGE_CONFIG[project.badge] : null;
              const phaseCls = PHASE_CONFIG[project.phase] ?? PHASE_CONFIG.Initial;
              const statusCls = STATUS_CONFIG[project.status] ?? 'text-muted-foreground';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: i * 0.04 }}
                  className="group glass-panel overflow-hidden text-left card-hover cursor-pointer"
                  style={{
                    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                    backgroundSize: '16px 16px',
                  }}
                  onClick={() => navigate(`/projects/${project.slug}`)}
                >
                  <div className="flex items-start justify-between px-4 pt-4 pb-2">
                    <span className="text-xs font-black text-muted-foreground tracking-widest">{project.year}</span>
                    <div className="flex flex-col items-end gap-1">
                      {badge && (
                        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-black tracking-wider", badge.cls)}>
                          {badge.icon} {t(badge.key).toUpperCase()}
                        </span>
                      )}
                      <span className={cn("px-2.5 py-0.5 text-[10px] font-black rounded-xl border tracking-widest uppercase", phaseCls)}>
                        {project.phase}
                      </span>
                    </div>
                  </div>

                  <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-primary/20 to-primary/5">
                    <img
                      src={`/${project.image}`}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-5xl font-black text-primary/10">{project.id.toString().padStart(2,'0')}</span>
                    </div>
                    <div className="absolute top-2 right-2">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground bg-background/60 backdrop-blur px-2 py-1 rounded-lg">
                        <Eye className="w-3.5 h-3.5" /> {project.views}
                      </span>
                    </div>
                  </div>

                  <div className="px-4 pt-4 pb-5 space-y-3">
                    <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-xs font-black", statusCls)}>● {project.status}</span>
                      <span className="text-border">·</span>
                      <div className="flex flex-wrap gap-1">
                        {project.categories.slice(0, 2).map(cat => (
                          <span key={cat} className="px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-xl border border-primary/20">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{project.description}</p>
                    <div className="pt-1 flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary uppercase tracking-widest group-hover:gap-2.5 transition-all">
                        {t('projects.details.projectInsights')} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <div className="ml-auto flex flex-wrap gap-1">
                        {project.tech.slice(0, 2).map(t => (
                          <span key={t} className="px-2 py-0.5 text-[10px] font-semibold bg-secondary text-muted-foreground rounded-xl border border-border">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* List view */}
      {viewMode === 'list' && (
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {paginated.map((project, i) => {
              const badge     = project.badge ? BADGE_CONFIG[project.badge] : null;
              const phaseCls  = PHASE_CONFIG[project.phase] ?? PHASE_CONFIG.Initial;
              const statusCls = STATUS_CONFIG[project.status] ?? 'text-muted-foreground';

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-panel px-5 py-4 flex items-center gap-5 card-hover group cursor-pointer"
                  style={{
                    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                    backgroundSize: '16px 16px',
                  }}
                  onClick={() => navigate(`/projects/${project.slug}`)}
                >
                  <div className="hidden sm:block w-16 h-12 shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 relative">
                    <img
                      src={`/${project.image}`}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-xs font-black text-primary/20">{project.id.toString().padStart(2,'0')}</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-1">
                        {project.title}
                      </h3>
                      {badge && (
                        <span className={cn("hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-black shrink-0", badge.cls)}>
                          {badge.icon} {t(badge.key)}
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-xs line-clamp-1 leading-relaxed">{project.description}</p>
                  </div>

                  <div className="hidden md:flex flex-wrap gap-1 shrink-0">
                    {project.categories.slice(0, 2).map(cat => (
                      <span key={cat} className="px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 rounded-lg border border-primary/20">
                        {cat}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0 text-xs text-muted-foreground">
                    <span className={cn("hidden sm:block font-black text-xs", statusCls)}>● {project.status}</span>
                    <span className={cn("hidden sm:block px-2 py-0.5 text-[10px] font-black rounded-lg border tracking-widest uppercase", phaseCls)}>
                      {project.phase}
                    </span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {project.views}</span>
                    <span className="text-xs font-semibold text-muted-foreground">{project.year}</span>
                  </div>

                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-24">
          <Search className="w-10 h-10 mx-auto mb-3 text-muted-foreground opacity-30" />
          <p className="text-muted-foreground text-sm font-semibold mb-3">{t('projects.search.noResults')}</p>
          <button
            onClick={() => { setSearch(''); setActiveFilter('All'); resetPage(); }}
            className="text-primary font-black text-sm uppercase tracking-widest hover:underline"
          >
            {t('projects.search.clearFilters')}
          </button>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} className="mt-10" />
    </div>
  );
}
