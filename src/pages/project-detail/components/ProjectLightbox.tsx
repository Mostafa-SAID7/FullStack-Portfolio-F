import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';

interface Props {
  open: boolean;
  onClose: () => void;
  gallery: string[];
  activeIdx: number;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (i: number) => void;
  projectTitle: string;
}

export function ProjectLightbox({ open, onClose, gallery, activeIdx, onPrev, onNext, onDotClick, projectTitle }: Props) {
  const { getLocalized } = useTranslation();

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div key="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }} className="fixed inset-0 z-[100] flex items-center justify-center"
          onClick={onClose}>
          <div className="absolute inset-0 bg-black/92 backdrop-blur-md" />
          <button onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-black text-white tracking-widest">
            {activeIdx + 1} / {gallery.length}
          </div>
          <button onClick={e => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button onClick={e => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
          <AnimatePresence mode="wait">
            <motion.div key={activeIdx} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18 }}
              onClick={e => e.stopPropagation()}
              className="relative z-10 w-[85vw] max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10"
              style={{ backgroundImage: `radial-gradient(circle, hsl(0 84% 47% / 0.22) 1px, transparent 1px)`, backgroundSize: '24px 24px', backgroundColor: 'hsl(0 0% 8%)' }}>
              {gallery[activeIdx] ? (
                <img src={`/${gallery[activeIdx]}`} alt={`${projectTitle} screenshot ${activeIdx + 1}`}
                  className="absolute inset-0 w-full h-full object-contain" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span className="text-[10rem] font-black leading-none text-primary/10 select-none">
                    {(activeIdx + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs font-black tracking-widest uppercase text-white/30">
                    {projectTitle} — Image {activeIdx + 1}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
            {gallery.map((_, i) => (
              <button key={i} onClick={e => { e.stopPropagation(); onDotClick(i); }}
                className={cn('rounded-full transition-all duration-200',
                  i === activeIdx ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-white/30 hover:bg-white/60')} />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
