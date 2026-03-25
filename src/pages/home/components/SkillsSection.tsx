import { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { SKILLS } from '@/data';

const SKILL_ICONS: Record<string, string> = {
  asp: '/icons/asp.png',
  angular: '/icons/angular.png',
  sql: '/icons/sql.png',
  js: '/icons/js.png',
  html: '/icons/html.png',
  css: '/icons/css.png',
};

export const SkillsSection = memo(function SkillsSection() {
  const { t, getLocalized } = useTranslation();

  return (
    <section className="py-10">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-black mb-3">
          {t('home.skills.technicalArsenal').split(' ')[0]}{' '}
          <span className="text-gradient">{t('home.skills.technicalArsenal').split(' ')[1]}</span>
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">{t('home.skills.toolsDescription')}</p>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-3xl mx-auto">
        {SKILLS.map((skill, i) => (
          <motion.div
            key={getLocalized(skill.name)}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 200, damping: 14 }}
            whileHover={{ scale: 1.12, y: -4, transition: { type: 'spring', stiffness: 300, damping: 12 } }}
            className="flex flex-col items-center gap-2 cursor-default"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-secondary/60 border border-border p-2 shadow-sm">
              <img src={SKILL_ICONS[skill.iconKey]} alt={getLocalized(skill.name)} className="w-full h-full object-contain drop-shadow-sm" loading="lazy" />
            </div>
            <span className="text-[11px] font-semibold text-muted-foreground text-center leading-tight">{getLocalized(skill.name)}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/education" className="btn-outline inline-flex items-center gap-2 text-sm">
          {t('home.skills.educationalBackground')} <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
});
