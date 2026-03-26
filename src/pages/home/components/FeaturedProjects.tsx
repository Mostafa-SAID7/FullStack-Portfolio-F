import { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Code2, ArrowRight, ArrowUpRight, Flame, ExternalLink } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { PROJECTS } from '@/data';
import { useTheme } from '@/App';

export const FeaturedProjects = memo(function FeaturedProjects() {
  const { t, getLocalized } = useTranslation();
  const { isDark } = useTheme();

  return (
    <section className="py-10">
      <div className="flex items-center justify-between mb-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="w-1 h-7 rounded-full bg-primary" />
          <h2 className="text-2xl md:text-3xl font-black">{t('home.projects.title')}</h2>
        </motion.div>
        <Link href="/projects/all"
          className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
          {t('projects.viewAll')} <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="text-sm text-muted-foreground mb-8 ps-4"
      >
        {t('home.projects.description')}
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.filter(p => p.featured).slice(0, 2).map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: 'spring', stiffness: 110, damping: 16 }}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 18 } }}
            className="group relative rounded-2xl border border-border overflow-hidden cursor-default flex flex-col"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 96%)' }}
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
              style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.55)' }} />

            {/* Image area */}
            <div className="relative h-44 overflow-hidden"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 12%)' : 'hsl(0 0% 88%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.18)' : 'hsl(0 84% 47% / 0.10)'} 1px, transparent 1px)`,
                backgroundSize: '20px 20px',
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'linear-gradient(105deg, transparent 40%, hsl(0 84% 47% / 0.07) 50%, transparent 60%)' }}
              />
              <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary text-white border border-primary/80 shadow-lg hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>

              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.25, type: 'spring' }}
                className="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 80%)', color: isDark ? '#fff' : '#333' }}
              >
                {project.year}
              </motion.span>

              <div className="absolute top-3 end-3 flex flex-col gap-1.5 items-end">
                {project.badge === 'Trending' && (
                  <motion.span
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                    className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-primary text-white uppercase tracking-wider"
                  >
                    {t('home.projects.trending')} <Flame className="w-3 h-3" />
                  </motion.span>
                )}
                {project.badge === 'Featured' && (
                  <motion.span
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                    className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-600 text-white uppercase tracking-wider"
                  >
                    {t('home.projects.latest')} <ArrowUpRight className="w-3 h-3" />
                  </motion.span>
                )}
                <motion.span
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.4, type: 'spring' }}
                  className="text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 14%)' : 'hsl(0 0% 78%)', color: isDark ? '#aaa' : '#555' }}
                >
                  {getLocalized(project.phase)}
                </motion.span>
              </div>

              <img
                src={`/${project.image}`}
                alt={getLocalized(project.title)}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
              />
              <div className="absolute inset-0 flex items-center justify-center -z-0">
                <motion.div
                  animate={{ opacity: [0.15, 0.3, 0.15] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                  className="text-primary"
                >
                  <Code2 className="w-12 h-12" />
                </motion.div>
              </div>
            </div>

            {/* Card body */}
            <div
              className="p-5 flex flex-col flex-1"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                backgroundSize: '16px 16px',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-black text-base group-hover:text-primary transition-colors duration-200">{getLocalized(project.title)}</h3>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-border text-muted-foreground"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 12%)' : 'hsl(0 0% 82%)' }}>
                  {project.views} Views
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2 flex-1">{getLocalized(project.description)}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase tracking-widest hover:gap-3 transition-all duration-200"
              >
                {t('projects.details.projectInsights')} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35 }}
        className="mt-10 flex justify-center"
      >
        <Link href="/projects">
          <motion.span
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary inline-flex items-center gap-2 text-sm uppercase tracking-widest"
          >
            {t('home.projects.viewAll')} <ArrowRight className="w-4 h-4" />
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
});
