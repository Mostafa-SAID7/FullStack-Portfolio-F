import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, SlidersHorizontal, Filter, ChevronDown, LayoutGrid, LayoutList } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterToolbarProps {
  search: string;
  onSearch: (v: string) => void;
  searchPlaceholder?: string;

  filterOptions?: FilterOption[];
  activeFilter?: string;
  onFilter?: (v: string) => void;
  filterDefaultLabel?: string;

  sortOptions?: FilterOption[];
  activeSort?: string;
  onSort?: (v: string) => void;

  viewMode?: 'grid' | 'list';
  onViewMode?: (v: 'grid' | 'list') => void;

  resultText?: string;

  className?: string;
}

export default function FilterToolbar({
  search,
  onSearch,
  searchPlaceholder = 'Search…',
  filterOptions,
  activeFilter = 'All',
  onFilter,
  filterDefaultLabel = 'Filter',
  sortOptions,
  activeSort,
  onSort,
  viewMode,
  onViewMode,
  resultText,
  className,
}: FilterToolbarProps) {
  const { isDark } = useTheme();
  const { isRTL } = useTranslation();
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const filterActive = activeFilter !== 'All';
  const currentSort = sortOptions?.find(o => o.value === activeSort);

  return (
    <div className={cn('mb-8', className)}>
      <div className="flex items-center gap-2">

        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <Search className={cn(
            "absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none",
            isRTL ? "right-3.5" : "left-3.5"
          )} />
          <input
            type="text"
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder={searchPlaceholder}
            className={cn(
              "w-full py-2.5 rounded-xl border border-border bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors",
              isRTL ? "pr-10 pl-9" : "pl-10 pr-9"
            )}
            style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}
          />
          {search && (
            <button
              onClick={() => onSearch('')}
              className={cn(
                "absolute top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                isRTL ? "left-3" : "right-3"
              )}
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter dropdown */}
        {filterOptions && onFilter && (
          <div className="relative shrink-0">
            <button
              onClick={() => { setShowFilter(p => !p); setShowSort(false); }}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all duration-200 whitespace-nowrap',
                showFilter || filterActive
                  ? 'border-primary text-primary bg-primary/10'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <Filter className="w-3.5 h-3.5" />
              {filterActive ? activeFilter : filterDefaultLabel}
              <ChevronDown className={cn('w-3 h-3 transition-transform', showFilter && 'rotate-180')} />
            </button>
            <AnimatePresence>
              {showFilter && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "absolute top-full mt-2 w-52 rounded-xl border border-border shadow-xl z-20 overflow-hidden",
                    isRTL ? "right-0" : "left-0"
                  )}
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 97%)' }}
                >
                  {filterOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { onFilter(opt.value); setShowFilter(false); }}
                      className={cn(
                        'w-full px-4 py-2.5 text-xs font-bold transition-colors flex items-center justify-between',
                        isRTL ? 'text-right' : 'text-left',
                        activeFilter === opt.value
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      )}
                    >
                      {opt.label}
                      {activeFilter === opt.value && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Sort dropdown */}
        {sortOptions && onSort && currentSort && (
          <div className="relative shrink-0">
            <button
              onClick={() => { setShowSort(p => !p); setShowFilter(false); }}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all duration-200 whitespace-nowrap',
                showSort
                  ? 'border-primary text-primary bg-primary/10'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {currentSort.label}
              <ChevronDown className={cn('w-3 h-3 transition-transform', showSort && 'rotate-180')} />
            </button>
            <AnimatePresence>
              {showSort && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "absolute top-full mt-2 w-44 rounded-xl border border-border shadow-xl z-20 overflow-hidden",
                    isRTL ? "left-0" : "right-0"
                  )}
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 97%)' }}
                >
                  {sortOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { onSort(opt.value); setShowSort(false); }}
                      className={cn(
                        'w-full px-4 py-2.5 text-xs font-bold transition-colors flex items-center justify-between',
                        isRTL ? 'text-right' : 'text-left',
                        activeSort === opt.value
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      )}
                    >
                      {opt.label}
                      {activeSort === opt.value && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* View toggle */}
        {viewMode && onViewMode && (
          <div
            className="flex items-center rounded-xl border border-border overflow-hidden shrink-0"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 97%)' }}
          >
            <button
              onClick={() => onViewMode('grid')}
              className={cn('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground')}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewMode('list')}
              className={cn('p-2.5 transition-colors', viewMode === 'list' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground')}
              title="List view"
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {resultText && (
        <p className="text-xs text-muted-foreground mt-3">{resultText}</p>
      )}
    </div>
  );
}
