import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ZoomIn } from 'lucide-react';

interface CVLightboxProps {
  open: boolean;
  onClose: () => void;
}

export function CVLightbox({ open, onClose }: CVLightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cv-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            key="cv-panel"
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 32 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="fixed inset-4 md:inset-8 lg:inset-12 z-50 flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-border bg-background"
            style={{ boxShadow: '0 8px 64px rgba(220,38,38,0.2), 0 2px 24px rgba(0,0,0,0.4)' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-background/95 backdrop-blur-sm shrink-0">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <ZoomIn className="w-4 h-4 text-primary shrink-0" />
                <span className="font-black text-sm text-foreground truncate">
                  Curriculum Vitae — Mostafa Samir
                </span>
              </div>

              <a
                href="/cv.pdf"
                download="Mostafa-Samir-CV.pdf"
                className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </a>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/10 transition-colors shrink-0"
                aria-label="Close CV viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* PDF iframe */}
            <div className="flex-1 overflow-hidden">
              <iframe
                src="/cv.pdf"
                title="Mostafa Samir CV"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
