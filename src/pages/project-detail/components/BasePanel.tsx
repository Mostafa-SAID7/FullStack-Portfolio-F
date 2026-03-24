import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';

export function BasePanel({ activeBaseTab, projectTitle }: { activeBaseTab: number; projectTitle: string }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex-1 min-h-0 flex items-center justify-center p-5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={activeBaseTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
            className="w-full h-full flex items-center justify-center">

            {activeBaseTab === 0 && (
              <div className="flex items-end justify-center gap-10 w-full">
                {[
                  { label: 'Primary', cls: 'w-24 h-24 rounded-2xl bg-primary shadow-xl shadow-primary/40', textCls: 'text-3xl text-white' },
                  { label: 'Dark',    cls: 'w-16 h-16 rounded-xl bg-black border border-white/10',          textCls: 'text-xl text-white' },
                  { label: 'Light',   cls: 'w-16 h-16 rounded-xl bg-white shadow-md',                       textCls: 'text-xl text-primary' },
                  { label: 'Mono',    cls: 'w-16 h-16 rounded-xl border-2 border-white/30',                 textCls: 'text-xl text-white/50' },
                ].map(v => (
                  <div key={v.label} className="flex flex-col items-center gap-2">
                    <div className={cn('flex items-center justify-center', v.cls)}>
                      <span className={cn('font-black', v.textCls)}>
                        {projectTitle.split(' ').map((w: string) => w[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">{v.label}</span>
                  </div>
                ))}
              </div>
            )}

            {activeBaseTab === 1 && (
              <div className="flex flex-col items-center gap-5 w-full">
                <div className="flex gap-4 flex-wrap justify-center">
                  {[
                    { name: 'Primary', color: 'hsl(0 84% 47%)' },
                    { name: 'Dark',    color: 'hsl(0 0% 8%)' },
                    { name: 'Light',   color: 'hsl(0 0% 96%)' },
                    { name: 'Accent',  color: 'hsl(220 80% 60%)' },
                    { name: 'Success', color: 'hsl(142 70% 45%)' },
                    { name: 'Warning', color: 'hsl(45 90% 55%)' },
                  ].map(s => (
                    <div key={s.name} className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 rounded-xl border border-white/10 shadow-lg" style={{ backgroundColor: s.color }} />
                      <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeBaseTab === 2 && (
              <div className="flex flex-col gap-3 w-full max-w-lg">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Display</span>
                  <span className="text-4xl font-black text-white/90 leading-none">Aa Bb Cc</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Heading</span>
                  <span className="text-xl font-bold text-white/80">The quick brown fox jumps</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Body</span>
                  <span className="text-sm text-white/60 leading-relaxed">The quick brown fox jumps over the lazy dog. Sphinx of black quartz.</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Caption</span>
                  <span className="text-xs text-white/40 tracking-widest uppercase">Small caps · 10px · Caption text</span>
                </div>
              </div>
            )}

            {activeBaseTab === 3 && (
              <div className="flex flex-col gap-2.5 w-full max-w-sm">
                {[4,8,12,16,24,32,48,64].map(val => (
                  <div key={val} className="flex items-center gap-3">
                    <span className="text-[10px] font-black tracking-widest text-white/40 w-7 text-right shrink-0">{val}</span>
                    <div className="h-4 rounded-md bg-primary/60 border border-primary/30" style={{ width: val * 2.5 }} />
                    <span className="text-[10px] text-white/30 shrink-0">{(val / 4).toFixed(2).replace('.00', '')} rem</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
