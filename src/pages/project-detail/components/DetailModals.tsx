import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Tag, Megaphone, X } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import type { LocalizedString } from '@/data';

type ChangelogEntry = { version: string; date: string; changes: LocalizedString[] };
type UpdateEntry    = { date: string; title: LocalizedString; body: LocalizedString };

function ModalShell({ open, onClose, isDark, title, badge, children }: {
  open: boolean; onClose: () => void; isDark: boolean;
  title: string; badge?: string; children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }} transition={{ duration: 0.2 }}
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[80vh] flex flex-col rounded-2xl border border-border shadow-2xl overflow-hidden"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 7%)' : 'hsl(0 0% 97%)' }}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-black uppercase tracking-widest text-foreground">{title}</span>
                {badge && <span className="bg-primary/15 text-primary text-[10px] font-black px-2 py-0.5 rounded-lg border border-primary/25">{badge}</span>}
              </div>
              <button onClick={onClose}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FeaturesModal({ open, onClose, isDark, features }: {
  open: boolean; onClose: () => void; isDark: boolean; features: LocalizedString[];
}) {
  const { t, getLocalized } = useTranslation();
  return (
    <ModalShell open={open} onClose={onClose} isDark={isDark}
      title={t('projects.details.keyFeatures')} badge={String(features.length)}>
      <div className="space-y-3">
        {features.map((feature, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }} className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="text-sm text-foreground leading-relaxed">{getLocalized(feature)}</span>
          </motion.div>
        ))}
      </div>
    </ModalShell>
  );
}

export function ChangelogModal({ open, onClose, isDark, changelog }: {
  open: boolean; onClose: () => void; isDark: boolean; changelog: ChangelogEntry[];
}) {
  const { t, getLocalized } = useTranslation();
  return (
    <ModalShell open={open} onClose={onClose} isDark={isDark}
      title={t('projects.details.changelog')} badge={`${changelog.length} ${t('projects.details.releases')}`}>
      <div className="space-y-5">
        {changelog.map((entry, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }} className="flex gap-4">
            <div className="flex flex-col items-center gap-1 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Tag className="w-3.5 h-3.5 text-primary" />
              </div>
              {i < changelog.length - 1 && <div className="w-px flex-1 bg-border min-h-[16px]" />}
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
    </ModalShell>
  );
}

export function UpdatesModal({ open, onClose, isDark, updates }: {
  open: boolean; onClose: () => void; isDark: boolean; updates: UpdateEntry[];
}) {
  const { t, getLocalized } = useTranslation();
  return (
    <ModalShell open={open} onClose={onClose} isDark={isDark}
      title={t('projects.details.updates')} badge={String(updates.length)}>
      <div className="space-y-4">
        {updates.map((update, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="p-4 rounded-xl border border-border"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 10%)' : 'hsl(0 0% 92%)' }}>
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
    </ModalShell>
  );
}
