import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Tag, Megaphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';
import { TabNav } from '@/components/ui/tab-nav';
import type { LocalizedString } from '@/data';

type ChangelogEntry = { version: string; date: string; changes: LocalizedString[] };
type UpdateEntry    = { date: string; title: LocalizedString; body: LocalizedString };

interface Props {
  isDark: boolean;
  longDescription: LocalizedString;
  features: LocalizedString[];
  changelog: ChangelogEntry[];
  updates: UpdateEntry[];
  isLoading?: boolean;
  onShowFeatures: () => void;
  onShowChangelog: () => void;
  onShowUpdates: () => void;
}

const FEATURES_LIMIT = 7;
const TIMELINE_LIMIT = 2;

export function OverviewCard({ isDark, isLoading, longDescription, features, changelog, updates, onShowFeatures, onShowChangelog, onShowUpdates }: Props) {
  const { t, getLocalized } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    t('projects.details.description'),
    t('projects.details.keyFeatures'),
    t('projects.details.changelog'),
    t('projects.details.updates'),
  ];

  return (
    <div className="md:col-span-2 glass-panel overflow-hidden" style={{
      backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
      backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
      backgroundSize: '16px 16px',
    }}>
      <div className="flex items-center justify-center px-6 md:px-8 pt-6 pb-4 border-b border-border">
        <TabNav tabs={tabs} active={activeTab} onChange={setActiveTab} />
      </div>
      <div className="px-6 md:px-8 py-6 min-h-[200px]">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="h-4 bg-foreground/10 rounded-xl w-3/4 animate-pulse" />
              <div className="h-4 bg-foreground/10 rounded-xl w-1/2 animate-pulse" />
              <div className="h-4 bg-foreground/10 rounded-xl w-2/3 animate-pulse" />
              <div className="pt-4 space-y-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-3 items-center">
                    <div className="w-4 h-4 rounded-full bg-primary/20 animate-pulse" />
                    <div className="h-3 bg-foreground/10 rounded-xl flex-1 animate-pulse" />
                  </div>
                ))}
              </div>
            </motion.div>
          ) : activeTab === 0 && (
            <motion.div key="desc" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
              <p className="text-foreground leading-relaxed text-base">{getLocalized(longDescription)}</p>
            </motion.div>
          )}

          {activeTab === 1 && (
            <motion.div key="features" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
              <div className="space-y-3">
                {features.slice(0, FEATURES_LIMIT).map((feature, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground leading-relaxed">{getLocalized(feature)}</span>
                  </motion.div>
                ))}
              </div>
              {features.length > FEATURES_LIMIT && (
                <button onClick={onShowFeatures}
                  className="mt-4 flex items-center gap-2 text-xs font-black tracking-widest uppercase text-primary hover:text-primary/80 transition-colors border border-primary/30 hover:border-primary/60 px-4 py-2 rounded-xl bg-primary/5 hover:bg-primary/10">
                  {t('projects.details.showAll')}
                  <span className="bg-primary/20 text-primary px-1.5 py-0.5 rounded-md text-[10px]">{features.length}</span>
                </button>
              )}
            </motion.div>
          )}

          {activeTab === 2 && (
            <motion.div key="changelog" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
              <div className="space-y-5">
                {changelog.slice(0, TIMELINE_LIMIT).map((entry, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }} className="flex gap-4">
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                        <Tag className="w-3.5 h-3.5 text-primary" />
                      </div>
                      {i < Math.min(changelog.length, TIMELINE_LIMIT) - 1 && <div className="w-px flex-1 bg-border min-h-[16px]" />}
                    </div>
                    <div className="pb-2 flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-black text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-lg">{entry.version}</span>
                        <span className="text-xs text-muted-foreground font-semibold">{entry.date}</span>
                      </div>
                      <ul className="space-y-1">
                        {entry.changes.map((change, j) => (
                          <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary/60 mt-1.5 shrink-0">·</span>
                            {getLocalized(change)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
              {changelog.length > TIMELINE_LIMIT && (
                <div className="flex justify-center mt-5">
                  <button onClick={onShowChangelog}
                    className="flex items-center justify-center gap-2 text-xs font-black tracking-widest uppercase text-white bg-red-600 hover:bg-red-700 transition-colors px-4 py-2.5 rounded-xl">
                    {t('projects.details.seeAllReleases')}
                    <span className="bg-white/20 text-white px-1.5 py-0.5 rounded-md text-[10px]">{changelog.length}</span>
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 3 && (
            <motion.div key="updates" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
              <div className="space-y-4">
                {updates.slice(0, TIMELINE_LIMIT).map((update, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-4 rounded-xl border border-border"
                    style={{ backgroundColor: isDark ? 'hsl(0 0% 9%)' : 'hsl(0 0% 92%)' }}>
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Megaphone className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-black text-foreground block mb-1">{getLocalized(update.title)}</span>
                        <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase block mb-2">{update.date}</span>
                        <p className="text-sm text-muted-foreground leading-relaxed">{getLocalized(update.body)}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {updates.length > TIMELINE_LIMIT && (
                <button onClick={onShowUpdates}
                  className="mt-4 w-full flex items-center justify-center gap-2 text-xs font-black tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors border border-border hover:border-primary/40 px-4 py-2.5 rounded-xl hover:bg-primary/5">
                  {t('projects.details.seeAllUpdates')}
                  <span className="bg-muted text-muted-foreground px-1.5 py-0.5 rounded-md text-[10px]">{updates.length}</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
