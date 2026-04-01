import { useState, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PROJECTS } from '@/data';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import FilterToolbar, { FilterOption } from '@/components/ui/FilterToolbar';
import Pagination from '@/components/ui/Pagination';
import PageHeader from '@/components/layout/PageHeader';
import { ProjectGridCard, ProjectListCard } from './components/ProjectCard';
import { EmptyState } from './components/EmptyState';

const PER_PAGE = 9;
const ALL_CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.categories || []))).sort()];
const FILTER_OPTIONS: FilterOption[] = ALL_CATEGORIES.map(c => ({ value: c, label: c }));

export default function ProjectsAll() {
  const [, navigate] = useLocation();
  const { isDark } = useTheme();
  const { t } = useTranslation();

  const [search,       setSearch]       = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sort,         setSort]         = useState('latest');
  const [page,         setPage]         = useState(1);
  const [viewMode,     setViewMode]     = useState<'grid' | 'list'>('grid');

  const SORT_OPTIONS: FilterOption[] = [
    { value: 'latest', label: t('projects.sort.latest') },
    { value: 'oldest', label: t('projects.sort.oldest') },
    { value: 'views',  label: t('projects.sort.views') },
    { value: 'likes',  label: t('projects.sort.likes') },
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
        [...(p.techStack?.frontend || []), ...(p.techStack?.backend || []), ...(p.techStack?.devops || [])].some(tech => tech.toLowerCase().includes(q))
      );
    }
    if (activeFilter !== 'All') {
      list = list.filter(p => (p.categories || []).includes(activeFilter as any));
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

  const clearFilters = () => { setSearch(''); setActiveFilter('All'); resetPage(); };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">

      <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground mb-8">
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

      {viewMode === 'grid' && (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {paginated.map((project, i) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                index={i}
                isDark={isDark}
                onClick={() => navigate(`/projects/${project.slug}`)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {viewMode === 'list' && (
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {paginated.map((project, i) => (
              <ProjectListCard
                key={project.id}
                project={project}
                index={i}
                isDark={isDark}
                onClick={() => navigate(`/projects/${project.slug}`)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {filtered.length === 0 && <EmptyState onClear={clearFilters} />}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} className="mt-10" />
    </div>
  );
}
