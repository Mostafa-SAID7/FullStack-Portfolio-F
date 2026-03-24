import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/use-translation';
import { PERSONAL_INFO } from '@/data';
import { useTheme } from '@/App';

export const StatsSection = memo(function StatsSection() {
  const { getLocalized } = useTranslation();
  const { isDark } = useTheme();

  return (
    <section className="pb-5 pt-1">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {PERSONAL_INFO.stats.map((stat, i) => (
          <motion.div
            key={getLocalized(stat.label)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="relative flex flex-col items-center justify-between p-5 rounded-xl border border-border overflow-hidden min-h-[120px]"
            style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}
          >
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-[0.18em]">{getLocalized(stat.label).split(' ')[0]}</span>
            <span className="text-4xl md:text-5xl font-black text-primary leading-none">{stat.value}+</span>
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-[0.18em]">{getLocalized(stat.label).split(' ').slice(1).join(' ')}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
});
