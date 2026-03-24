import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
const profilePhoto = '/attachments/signature.png';
import { NAME, FULL_NAME } from '@/data';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';

interface SignatureSectionProps {
  quote: string;
  roleLabel?: string;
}

const BUBBLES = [
  { size: 80,  x: '10%', y: '15%', delay: 0,   dur: 6 },
  { size: 50,  x: '75%', y: '10%', delay: 1.2, dur: 8 },
  { size: 100, x: '60%', y: '60%', delay: 0.5, dur: 7 },
  { size: 40,  x: '20%', y: '70%', delay: 2,   dur: 5 },
  { size: 65,  x: '85%', y: '75%', delay: 0.8, dur: 9 },
];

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
                alt={FULL_NAME}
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
  const { isRTL } = useTranslation();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div className="px-4 sm:px-6 lg:px-8 pb-16 flex justify-center">
      <ImageLightbox open={lightboxOpen} onClose={() => setLightboxOpen(false)} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={cn("w-full md:w-2/3 flex gap-4", isRTL && "flex-row-reverse")}
      >
        {/* Left card: image + bubble bg on hover */}
        <motion.button
          onClick={() => setLightboxOpen(true)}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          whileTap={{ scale: 0.98 }}
          className="relative shrink-0 overflow-hidden rounded-2xl border border-primary/20 shadow-xl shadow-primary/5 cursor-pointer w-1/3"
          style={{ minHeight: '220px', backgroundColor: isDark ? 'hsl(0 0% 4%)' : 'hsl(0 0% 92%)' }}
          aria-label="View full size photo"
        >
          {BUBBLES.map((b, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: b.size,
                height: b.size,
                left: b.x,
                top: b.y,
                background: 'hsl(0 84% 47% / 0.22)',
                filter: 'blur(20px)',
              }}
              animate={hovered
                ? { scale: [1, 1.4, 0.9, 1.2, 1], opacity: [0, 0.8, 0.5, 0.9, 0], y: [0, -18, -8, -28, -45] }
                : { scale: 0, opacity: 0 }
              }
              transition={{ duration: b.dur, delay: b.delay, repeat: hovered ? Infinity : 0, ease: 'easeInOut' }}
            />
          ))}
          <motion.img
            src={profilePhoto}
            alt={FULL_NAME}
            className="absolute inset-0 w-full h-full object-cover object-top"
            animate={hovered ? { scale: 1.06 } : { scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </motion.button>

        {/* Right card: text content */}
        <div
          className="flex-1 rounded-2xl border border-primary/20 shadow-xl shadow-primary/5 flex flex-col justify-center gap-3 px-6 py-6"
          style={{
            backgroundColor: isDark ? 'hsl(0 0% 4%)' : 'hsl(0 0% 96%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.12)' : 'hsl(0 84% 47% / 0.08)'} 1.5px, transparent 1.5px)`,
            backgroundSize: '20px 20px',
          }}
        >
          <p className={cn("text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase leading-none", isRTL && "text-right")}>
            {FULL_NAME}
          </p>
          <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
            <span className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground leading-none select-none">
              {NAME}
            </span>
            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-1" />
          </div>
          <p className={cn("text-primary font-semibold text-sm sm:text-base tracking-wide", isRTL && "text-right")}>
            Full Stack Developer
          </p>
          <p className="text-[10px] font-black tracking-[0.35em] text-primary/50 uppercase border-b border-dashed border-primary/25 pb-0.5 text-center w-full">
            .{roleLabel}.
          </p>
          <blockquote className="text-xs italic leading-relaxed text-muted-foreground text-center">
            &ldquo;{quote}&rdquo;
          </blockquote>
        </div>

      </motion.div>
    </div>
  );
}
