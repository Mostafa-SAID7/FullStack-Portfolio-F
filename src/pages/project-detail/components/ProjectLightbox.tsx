import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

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
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 px-16 py-14"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/92 backdrop-blur-md" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-black text-white tracking-widest pointer-events-none">
            {activeIdx + 1} / {gallery.length}
          </div>

          {/* Prev */}
          <button
            onClick={e => { e.stopPropagation(); onPrev(); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Next */}
          <button
            onClick={e => { e.stopPropagation(); onNext(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image — constrained so it never reaches the side buttons */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18 }}
              onClick={e => e.stopPropagation()}
              className="relative z-10 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center"
              style={{ backgroundColor: 'hsl(0 0% 6%)', maxWidth: 'min(900px, calc(100vw - 8rem))', maxHeight: 'calc(100vh - 7rem)' }}
            >
              {gallery[activeIdx] ? (
                <img
                  src={`/${gallery[activeIdx]}`}
                  alt={`${projectTitle} screenshot ${activeIdx + 1}`}
                  style={{ display: 'block', maxWidth: '100%', maxHeight: 'calc(100vh - 7rem)', objectFit: 'contain' }}
                />
              ) : (
                <div className="w-[60vw] aspect-video flex flex-col items-center justify-center gap-3">
                  <span className="text-[8rem] font-black leading-none text-primary/10 select-none">
                    {(activeIdx + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs font-black tracking-widest uppercase text-white/30">
                    {projectTitle} — Image {activeIdx + 1}
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {gallery.map((_, i) => (
              <button
                key={i}
                onClick={e => { e.stopPropagation(); onDotClick(i); }}
                className={cn('rounded-full transition-all duration-200',
                  i === activeIdx ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-white/30 hover:bg-white/60')}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
