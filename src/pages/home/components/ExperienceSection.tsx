import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/use-translation';
import { EXPERIENCE } from '@/data';
import { useTheme } from '@/App';

export const ExperienceSection = memo(function ExperienceSection() {
  const { t, getLocalized } = useTranslation();
  const { isDark } = useTheme();

  return (
    <section className="py-10">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-8"
      >
        <div className="w-1 h-7 rounded-full bg-primary" />
        <h2 className="text-2xl md:text-3xl font-black">{t('home.experience.title')}</h2>
      </motion.div>

      <div className="space-y-4">
        {EXPERIENCE.slice(0, 2).map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 110, damping: 16 }}
            className="relative px-5 py-4 rounded-2xl border border-border overflow-hidden"
            style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}
          >
            {/* Header: Title, Company, Period */}
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_6px_2px_hsl(0_84%_47%/0.5)]" />
                <div className="min-w-0">
                  <h3 className="font-black text-sm text-foreground">
                    {getLocalized(exp.title)} @ {getLocalized(exp.company)}
                  </h3>
                </div>
              </div>
              <span className="shrink-0 text-xs font-bold text-muted-foreground tabular-nums">{exp.period}</span>
            </div>

            {/* Description */}
            <p className="text-xs text-muted-foreground leading-relaxed mb-3 ps-6">
              {getLocalized(exp.description)}
            </p>

            {/* Footer: Tags and Badge */}
            <div className="flex items-center justify-between gap-3 ps-6">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
                {exp.tags.map((tag, ti) => (
                  <span key={tag} className="flex items-center gap-1.5">
                    {ti > 0 && <span className="text-primary opacity-60">·</span>}
                    <span className="font-semibold tracking-wide">{tag}</span>
                  </span>
                ))}
              </div>
              
              {exp.projectCount && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-foreground/60">
                    {exp.projectCount} {exp.projectCount === 1 ? 'Project' : 'Projects'}
                  </span>
                  {exp.isLastWorking && (
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary tracking-wider">
                      LAST WORKING
                    </span>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
});
