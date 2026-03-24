import { Search } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

interface Props {
  onClear: () => void;
}

export function EmptyState({ onClear }: Props) {
  const { t } = useTranslation();
  return (
    <div className="text-center py-24">
      <Search className="w-10 h-10 mx-auto mb-3 text-muted-foreground opacity-30" />
      <p className="text-muted-foreground text-sm font-semibold mb-3">{t('projects.search.noResults')}</p>
      <button onClick={onClear} className="text-primary font-black text-sm uppercase tracking-widest hover:underline">
        {t('projects.search.clearFilters')}
      </button>
    </div>
  );
}
