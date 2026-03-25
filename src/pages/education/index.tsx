import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { GraduationCap, Book, Code, Award, Cloud, Trophy, ArrowRight } from 'lucide-react';
import { EDUCATION, type EducationCategory } from '@/data/education';
import { useTranslation } from '@/hooks/use-translation';
import { useTheme } from '@/App';
import { cn } from '@/lib/utils';
import { useSEO } from '@/hooks/use-seo';
import SignatureSection from '@/components/layout/SignatureSection';
import PageHeader from '@/components/layout/PageHeader';

export const iconMap: Record<string, React.ReactNode> = {
  'graduation-cap': <GraduationCap className="w-5 h-5" />,
  'book':           <Book className="w-5 h-5" />,
  'code':           <Code className="w-5 h-5" />,
  'award':          <Award className="w-5 h-5" />,
  'cloud':          <Cloud className="w-5 h-5" />,
  'trophy':         <Trophy className="w-5 h-5" />,
};

export const CATEGORY_META: Record<EducationCategory, { label: string; dot: string; border: string; bg: string; text: string; shadow: string }> = {
  university:    { label: 'University',     dot: 'bg-blue-400',   border: 'border-blue-500/40',   bg: 'bg-blue-500/10',   text: 'text-blue-400',   shadow: 'shadow-blue-500/40' },
  training:      { label: 'Training',       dot: 'bg-cyan-400',   border: 'border-cyan-500/40',   bg: 'bg-cyan-500/10',   text: 'text-cyan-400',   shadow: 'shadow-cyan-500/40' },
  certification: { label: 'Certifications', dot: 'bg-amber-400',  border: 'border-amber-500/40',  bg: 'bg-amber-500/10',  text: 'text-amber-400',  shadow: 'shadow-amber-500/40' },
  achievement:   { label: 'Achievements',   dot: 'bg-violet-400', border: 'border-violet-500/40', bg: 'bg-violet-500/10', text: 'text-violet-400', shadow: 'shadow-violet-500/40' },
};

const CATEGORIES: EducationCategory[] = ['university', 'training', 'certification', 'achievement'];

export default function Education() {
  const { isDark } = useTheme();
  const { getLocalized, t, isRTL } = useTranslation();

  useSEO({
    title: 'Education',
    description: 'My academic background, certifications, training and achievements.',
    canonical: '/education',
  });

  const panelStyle = {
    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
    backgroundSize: '16px 16px',
  };

  const previews = CATEGORIES.map(cat => ({
    cat,
    meta: CATEGORY_META[cat],
    item: EDUCATION.filter(e => e.category === cat).sort((a, b) => parseInt(b.year) - parseInt(a.year))[0],
    total: EDUCATION.filter(e => e.category === cat).length,
  })).filter(p => p.item);

  return (
    <>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">

        {/* Header */}
        <PageHeader
          title={t('education.journey')}
          highlight={t('education.journey')}
          subtitle={t('education.timelineSubtitle')}
          align="center"
        />

        {/* ── MOBILE: stacked cards ── */}
        <div className="md:hidden space-y-6">
          {previews.map(({ cat, meta, item, total }, i) => {
            if (!item) return null;
            return (
              <motion.div key={cat}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, type: 'spring', stiffness: 110, damping: 16 }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className={cn("w-2 h-2 rounded-full", meta.dot)} />
                  <span className={cn("text-[10px] font-black tracking-widest uppercase", meta.text)}>{meta.label}</span>
                </div>
                <div className="glass-panel p-5 rounded-2xl border border-border" style={panelStyle}>
                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border", meta.border, meta.bg, meta.text)}>
                      {iconMap[item.icon] || <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-black text-foreground leading-tight">{getLocalized(item.degree)}</h3>
                      <p className={cn("text-xs font-bold mt-0.5", meta.text)}>{getLocalized(item.institution)}</p>
                      <span className="text-[10px] text-muted-foreground">{item.year}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{getLocalized(item.description)}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {getLocalized(item.skills).map(skill => (
                      <span key={skill} className={cn("px-2.5 py-0.5 text-[10px] font-bold rounded-lg border", meta.border, meta.bg, meta.text)}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{total} {total === 1 ? 'entry' : 'entries'}</span>
                      <Link href={`/education/${cat}`}
                        className={cn("flex items-center gap-1.5 text-xs font-black uppercase tracking-widest", meta.text)}>
                        View all <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── DESKTOP: alternating center timeline ── */}
        <div className="relative hidden md:block">
          {/* Center rail */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 overflow-hidden">
            <div className="w-full h-full bg-border" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent via-primary to-transparent"
              style={{ height: '120px' }}
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          {previews.map(({ cat, meta, item, total }, i) => {
            if (!item) return null;
            const isLeft = isRTL ? i % 2 !== 0 : i % 2 === 0; // flip alternating for RTL

            return (
              <motion.div key={cat}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 100, damping: 18 }}
                className="relative flex items-center gap-0 mb-16 group">

                {/* Center dot */}
                <div className={cn(
                  "absolute left-1/2 -translate-x-1/2 z-10 flex w-10 h-10 rounded-full border border-border items-center justify-center",
                  isDark ? "bg-[hsl(0_0%_6%)]" : "bg-[hsl(0_0%_96%)]"
                )}>
                  <span className={cn("w-3 h-3 rounded-full shadow-[0_0_10px_3px]", meta.dot, meta.shadow)} />
                </div>

                {/* TEXT side */}
                <div className={cn("w-1/2", isLeft ? "pe-14 text-end" : "order-3 ps-14 text-start")}>
                  <span className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black tracking-widest uppercase mb-2", meta.border, meta.bg, meta.text)}>
                    {meta.label}
                  </span>
                  <h3 className="text-lg font-black text-foreground leading-tight">{getLocalized(item.degree)}</h3>
                  <p className={cn("text-sm font-bold mt-0.5", meta.text)}>{getLocalized(item.institution)}</p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{getLocalized(item.description)}</p>
                </div>

                {/* CARD side */}
                <div className={cn("w-1/2", isLeft ? "ps-14" : "order-1 pe-14")}>
                  <div className="glass-panel p-5 rounded-2xl border border-border group-hover:border-primary/30 transition-all duration-300" style={panelStyle}>
                    <div className="flex items-start gap-4">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border", meta.border, meta.bg, meta.text)}>
                        {iconMap[item.icon] || <GraduationCap className="w-5 h-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold text-muted-foreground block mb-2">{item.year}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {getLocalized(item.skills).map(skill => (
                            <span key={skill} className={cn("px-2.5 py-0.5 text-[10px] font-bold rounded-lg border", meta.border, meta.bg, meta.text)}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{total} {total === 1 ? 'entry' : 'entries'}</span>
                        <Link href={`/education/${cat}`}
                          className={cn("flex items-center gap-1.5 text-xs font-black uppercase tracking-widest transition-all hover:gap-2.5", meta.text)}>
                          View all <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      <SignatureSection quote={t('signature.education')} />
    </>
  );
}
