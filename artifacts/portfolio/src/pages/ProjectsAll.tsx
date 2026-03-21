import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Eye, Flame, Star, Zap, ChevronRight } from 'lucide-react';
import { PROJECTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import SearchBar from '@/components/ui/SearchBar';
import Pagination from '@/components/ui/Pagination';

const PER_PAGE = 9;

const BADGE_CONFIG: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  Trending: { label: "Trending", icon: <Flame className="w-3 h-3" />, cls: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  Featured: { label: "Featured", icon: <Star className="w-3 h-3" />, cls: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" },
  Latest:   { label: "Latest",   icon: <Zap className="w-3 h-3" />,  cls: "bg-blue-500/20 text-blue-400 border-blue-500/40" },
};

const PHASE_CONFIG: Record<string, string> = {
  Production: "border-green-500/40 text-green-400 bg-green-500/10",
  Beta:       "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  Initial:    "border-border text-muted-foreground bg-secondary",
};

const STATUS_CONFIG: Record<string, string> = {
  Completed:   "text-blue-400",
  "In Progress": "text-yellow-400",
};

const ALL_CATEGORIES = Array.from(new Set(PROJECTS.flatMap(p => p.categories))).sort();

export default function ProjectsAll() {
  const [, navigate] = useLocation();
  const { isDark } = useTheme();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeStatus, setActiveStatus] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const resetPage = () => setPage(1);

  const filtered = PROJECTS.filter(p => {
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !activeCategory || p.categories.includes(activeCategory);
    const matchStatus = !activeStatus || p.status === activeStatus;
    return matchSearch && matchCategory && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24">

      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground mb-8"
      >
        <Link href="/projects" className="hover:text-primary transition-colors">Projects</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground">All Projects</span>
      </motion.nav>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-10"
      >
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-3">
          All <span className="text-primary">Projects</span>
        </h1>
        <p className="text-muted-foreground text-base">
          {PROJECTS.length} projects — browse, filter, and explore
        </p>
      </motion.div>

      {/* Filters row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4 mb-10"
      >
        {/* Search */}
        <SearchBar
          value={search}
          onChange={v => { setSearch(v); resetPage(); }}
          placeholder="Search projects…"
          className="flex-1 max-w-sm"
        />

        {/* Category pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => { setActiveCategory(null); resetPage(); }}
            className={cn(
              "px-3 py-1.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all",
              !activeCategory
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            )}
          >
            All
          </button>
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(activeCategory === cat ? null : cat); resetPage(); }}
              className={cn(
                "px-3 py-1.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2 ml-auto">
          {["Completed", "In Progress"].map(s => (
            <button
              key={s}
              onClick={() => { setActiveStatus(activeStatus === s ? null : s); resetPage(); }}
              className={cn(
                "px-3 py-1.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all",
                activeStatus === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/50"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {paginated.map((project, i) => {
            const badge = project.badge ? BADGE_CONFIG[project.badge] : null;
            const phaseCls = PHASE_CONFIG[project.phase] ?? PHASE_CONFIG.Initial;
            const statusCls = STATUS_CONFIG[project.status] ?? "text-muted-foreground";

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
                {/* Top meta */}
                <div className="flex items-start justify-between px-4 pt-4 pb-2">
                  <span className="text-xs font-black text-muted-foreground tracking-widest">{project.year}</span>
                  <div className="flex flex-col items-end gap-1">
                    {badge && (
                      <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-black tracking-wider", badge.cls)}>
                        {badge.icon} {badge.label.toUpperCase()}
                      </span>
                    )}
                    <span className={cn("px-2.5 py-0.5 text-[10px] font-black rounded-xl border tracking-widest uppercase", phaseCls)}>
                      {project.phase}
                    </span>
                  </div>
                </div>

                {/* Image placeholder */}
                <div className="relative mx-4 rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-5xl font-black text-primary/20">{project.id.toString().padStart(2,'0')}</span>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground bg-background/60 backdrop-blur px-2 py-1 rounded-lg">
                      <Eye className="w-3.5 h-3.5" /> {project.views}
                    </span>
                  </div>
                </div>

                {/* Content */}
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

                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="pt-1 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary uppercase tracking-widest group-hover:gap-2.5 transition-all">
                      Project Insights <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <div className="ml-auto flex flex-wrap gap-1">
                      {project.tech.slice(0, 2).map(t => (
                        <span key={t} className="px-2 py-0.5 text-[10px] font-semibold bg-secondary text-muted-foreground rounded-xl border border-border">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-24">
          <p className="text-muted-foreground text-lg mb-4">No projects match your filters.</p>
          <button
            onClick={() => { setSearch(''); setActiveCategory(null); setActiveStatus(null); resetPage(); }}
            className="text-primary font-black text-sm uppercase tracking-widest hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} className="mt-10" />

    </div>
  );
}
