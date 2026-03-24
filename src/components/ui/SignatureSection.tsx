import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X, ZoomIn } from 'lucide-react';
const profilePhoto = '/attachments/signature.png';
import { NAME } from '@/data';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';

interface SignatureSectionProps {
  quote: string;
  roleLabel?: string;
}

function ImageLightbox({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="img-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-md"
          />
          <motion.div
            key="img-panel"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-6 pointer-events-none"
          >
            <div className="relative pointer-events-auto">
              <img
                src={profilePhoto}
                alt="Mostafa Samir Said"
                className="max-h-[85vh] max-w-[90vw] w-auto h-auto rounded-2xl shadow-2xl border border-white/10"
              />
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function SignatureSection({
  quote,
  roleLabel = 'STRATEGIC.LEAD',
}: SignatureSectionProps) {
  const { isDark } = useTheme();
  const { t, getLocalized, isRTL } = useTranslation();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="px-4 sm:px-6 lg:px-8 pb-16 flex justify-center">
      <ImageLightbox open={lightboxOpen} onClose={() => setLightboxOpen(false)} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full md:w-2/3 rounded-2xl border border-primary/20 shadow-xl shadow-primary/5 overflow-hidden"
        style={{
          backgroundColor: isDark ? 'hsl(0 0% 4%)' : 'hsl(0 0% 96%)',
          backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.12)' : 'hsl(0 84% 47% / 0.08)'} 1.5px, transparent 1.5px)`,
          backgroundSize: '20px 20px',
        }}
      >
        {/* ── Top row: photo + name/title ── */}
        <div className={cn("flex items-stretch gap-0 border-b border-primary/20", isRTL && "flex-row-reverse")}>

          {/* Photo — clickable */}
          <button
            onClick={() => setLightboxOpen(true)}
            className={cn(
              "relative shrink-0 overflow-hidden w-28 sm:w-36 md:w-44 group cursor-zoom-in border-primary/20",
              isRTL ? "border-l" : "border-r"
            )}
            style={{ backgroundColor: isDark ? 'hsl(0 0% 3%)' : 'hsl(0 0% 92%)' }}
            aria-label="View full size photo"
          >
            <img
              src={profilePhoto}
              alt="Mostafa Said"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            {/* Zoom hint overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center">
              <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 drop-shadow" />
            </div>
            {/* M.S badge */}
            <div className={cn(
              "absolute bottom-3 z-10 w-8 h-8 rounded-full bg-background border-2 border-primary/40 flex items-center justify-center shadow-lg shadow-primary/10",
              isRTL ? "left-3" : "right-3"
            )}>
              <span className="text-[9px] font-black text-primary tracking-wider">M.S</span>
            </div>
          </button>

          {/* Name + title */}
          <div className={cn(
            "flex flex-col justify-center gap-2 px-5 sm:px-7 py-5 flex-1 min-w-0",
            isRTL && "text-right"
          )}>
            <h2 className="text-[10px] font-black tracking-widest text-primary/50 uppercase leading-none">
              Mostafa Samir Said
            </h2>
            <div className={cn(
              "flex items-center gap-1.5",
              isRTL && "flex-row-reverse justify-end"
            )}>
              <span className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-foreground select-none">
                {NAME}
              </span>
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
            </div>
            <p className="text-primary font-semibold text-sm sm:text-base tracking-wide">
              Full Stack Developer
            </p>
          </div>

        </div>

        {/* ── Bottom row: full-width role label + quote ── */}
        <div className={cn(
          "px-6 sm:px-8 py-6 flex flex-col gap-3",
          isRTL && "text-right"
        )}>
          <p className={cn(
            "text-[11px] font-black tracking-[0.35em] text-primary/50 uppercase w-fit border-b border-dashed border-primary/25 pb-0.5",
            isRTL && "self-end"
          )}>
            .{roleLabel}.
          </p>
          <blockquote className={cn(
            "text-sm italic leading-relaxed text-muted-foreground border-primary/30",
            isRTL ? "border-r-2 pr-4 text-right" : "border-l-2 pl-4"
          )}>
            &ldquo;{quote}&rdquo;
          </blockquote>
        </div>

      </motion.div>
    </div>
  );
}
