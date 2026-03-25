import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/use-translation';
import { SERVICES } from '@/data';
import { useTheme } from '@/App';

export const ServicesSection = memo(function ServicesSection() {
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
        <h2 className="text-2xl md:text-3xl font-black">{t('home.services.title')}</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((service, i) => {
          const directions = [{ x: -40 }, { x: 40 }, { x: -40 }, { x: 40 }];
          return (
            <motion.div
              key={getLocalized(service.title)}
              initial={{ opacity: 0, x: directions[i]?.x ?? 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.13, duration: 0.55, type: 'spring', stiffness: 120, damping: 16 }}
              whileHover={{ y: -5, transition: { type: 'spring', stiffness: 300, damping: 18 } }}
              className="group relative flex flex-col gap-4 p-6 rounded-2xl border border-border overflow-hidden cursor-default"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 96%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.30)' : 'hsl(0 84% 47% / 0.18)'} 1px, transparent 1px)`,
                backgroundSize: '18px 18px',
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.5)' }}
              />
              <div>
                <h3 className="font-bold text-base mb-1.5 text-foreground group-hover:text-primary transition-colors duration-200 flex items-center gap-2">
                  <span className="inline-block w-6 h-0.5 bg-primary shrink-0" />
                  {getLocalized(service.title)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{getLocalized(service.description)}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
});
