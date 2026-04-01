import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'wouter';
import { GraduationCap, ArrowLeft, ArrowRight, X, ZoomIn, ChevronRight, ChevronLeft, ImageOff } from 'lucide-react';
import { EDUCATION, type EducationCategory } from '@/data/education';
import { useTranslation } from '@/hooks/use-translation';
import { useTheme } from '@/App';
import { cn } from '@/lib/utils';
import { useSEO } from '@/hooks/use-seo';
import SignatureSection from '@/components/layout/SignatureSection';
import { iconMap, CATEGORY_META } from './index';
import Pagination from '@/components/ui/Pagination';

const PER_PAGE = 6;

export default function EducationCategory() {
  const { category } = useParams<{ category: string }>();
  const { isDark } = useTheme();
  const { getLocalized, t, isRTL } = useTranslation();
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const cat = category as EducationCategory;
  const meta = CATEGORY_META[cat];
  const items = EDUCATION.filter(e => e.category === cat)
    .sort((a, b) => parseInt(b.year) - parseInt(a.year));
  const totalPages = Math.ceil(items.length / PER_PAGE);
  const paged = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  useSEO({
    title: meta ? `${meta.label} — Education` : 'Education',
    description: `All ${meta?.label ?? ''} entries from my education journey.`,
    canonical: `/education/${cat}`,
  });

  const panelStyle = {
    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
    backgroundSize: '16px 16px',
  };

  if (!meta || !items.length) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">No entries found.</p>
        <Link href="/education" className="flex items-center gap-2 text-sm font-bold text-primary">
          <ArrowLeft className="w-4 h-4" /> Back to Education
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">

        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground mb-8">
          <Link href="/education" className="hover:text-primary transition-colors">Education</Link>
          {isRTL ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
          <span className={meta.text}>{meta.label}</span>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 sm:mb-12">
          <div className="flex items-center gap-3 min-w-0">
            <span className={cn("w-3 h-3 rounded-full shrink-0 shadow-[0_0_10px_4px]", meta.dot, meta.shadow)} />
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight truncate">{meta.label}</h1>
            <span className={cn("px-2.5 py-0.5 text-xs font-black rounded-xl border shrink-0", meta.border, meta.bg, meta.text)}>
              {items.length}
            </span>
          </div>
          <Link href="/education"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors shrink-0 self-start sm:self-auto">
            {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />} Back to Education
          </Link>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {paged.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, type: 'spring', stiffness: 110, damping: 16 }}
              className="group rounded-2xl border border-border overflow-hidden flex flex-col hover:border-primary/30 transition-all duration-300"
              style={panelStyle}>

              {/* Image area */}
              <div
                className={cn(
                  "relative w-full aspect-video overflow-hidden flex items-center justify-center cursor-pointer",
                  isDark ? "bg-[hsl(0_0%_9%)]" : "bg-[hsl(0_0%_90%)]"
                )}
                style={{
                  backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.12)' : 'hsl(0 84% 47% / 0.08)'} 1px, transparent 1px)`,
                  backgroundSize: '14px 14px',
                }}
                onClick={() => item.cvImage && setLightboxImg(item.cvImage)}
              >
                {item.cvImage ? (
                  <>
                    <img
                      src={item.cvImage}
                      alt={getLocalized(item.degree)}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 opacity-20">
                    <ImageOff className="w-8 h-8" />
                    <span className="text-[10px] font-black uppercase tracking-widest">No image</span>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-3 start-3 z-10">
                  <span className={cn("px-2.5 py-1 text-[10px] font-black rounded-lg border uppercase tracking-widest", meta.border, meta.bg, meta.text)}>
                    {meta.label}
                  </span>
                </div>

                {/* Year badge */}
                <div className="absolute bottom-3 end-3 z-10">
                  <span className="px-2 py-0.5 text-[10px] font-black rounded-lg uppercase tracking-widest"
                    style={{ backgroundColor: isDark ? 'hsl(0 0% 18% / 0.9)' : 'hsl(0 0% 75% / 0.9)', color: isDark ? '#ccc' : '#444' }}>
                    {item.year}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-5 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border", meta.border, meta.bg, meta.text)}>
                    {iconMap[item.icon] || <GraduationCap className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-black text-foreground leading-tight">{getLocalized(item.degree)}</h3>
                    <p className={cn("text-xs font-bold mt-0.5", meta.text)}>{getLocalized(item.institution)}</p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed flex-1">{getLocalized(item.description)}</p>

                <div className="flex flex-wrap gap-1.5">
                  {getLocalized(item.skills).map(skill => (
                    <span key={skill} className={cn("px-2.5 py-0.5 text-[10px] font-bold rounded-lg border", meta.border, meta.bg, meta.text)}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />

      </div>

      {/* Lightbox — rendered via portal above everything */}
      {typeof document !== 'undefined' && lightboxImg && createPortal(
        <AnimatePresence>
          {lightboxImg && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-[9998] bg-black/90 backdrop-blur-md"
                onClick={() => setLightboxImg(null)}
              />
              {/* Image container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.8 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
              >
                <div className="relative pointer-events-auto">
                  <img
                    src={lightboxImg}
                    alt="Certificate"
                    className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.6)] border border-white/10"
                  />
                  {/* Close button */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 20 }}
                    onClick={() => setLightboxImg(null)}
                    className="absolute -top-3 -end-3 w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:scale-110 transition-all shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}

      <SignatureSection quote={t('signature.education')} />
    </>
  );
}
