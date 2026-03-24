import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Code2, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

interface RelatedProject {
  id: number; slug: string; year: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  categories: { en: string; ar: string }[];
  tech: string[];
}

export function RelatedProjects({ related, isDark }: { related: RelatedProject[]; isDark: boolean }) {
  const { t, getLocalized } = useTranslation();
  if (!related.length) return null;

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-7 rounded-full bg-primary" />
        <h2 className="text-2xl font-black uppercase tracking-widest">{t('projects.details.relatedProjects')}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {related.map((rel, i) => (
          <motion.div key={rel.id}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 110, damping: 16 }}
            whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 18 } }}
            className="group relative rounded-2xl border border-border overflow-hidden cursor-default flex flex-row"
            style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.5)' }} />
            <div className="w-48 shrink-0 flex items-center justify-center relative overflow-hidden"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 10%)' : 'hsl(0 0% 88%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.25)' : 'hsl(0 84% 47% / 0.15)'} 1px, transparent 1px)`,
                backgroundSize: '16px 16px',
              }}>
              <motion.div animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                className="text-primary">
                <Code2 className="w-14 h-14" />
              </motion.div>
              <div className="absolute bottom-2 left-2">
                <span className="text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-wider"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 18%)' : 'hsl(0 0% 75%)', color: isDark ? '#aaa' : '#555' }}>
                  {rel.year}
                </span>
              </div>
            </div>
            <div className="flex-1 p-4 flex flex-col gap-1.5 min-w-0">
              <span className="text-[10px] font-black tracking-widest uppercase text-primary block">{getLocalized(rel.categories[0])}</span>
              <h3 className="font-black text-lg group-hover:text-primary transition-colors duration-200 leading-tight">{getLocalized(rel.title)}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{getLocalized(rel.description)}</p>
              <div className="flex flex-wrap gap-1.5">
                {rel.tech.slice(0, 3).map(tech => (
                  <span key={tech} className="px-2 py-0.5 text-[10px] font-bold bg-primary/10 text-primary rounded-lg border border-primary/20">{tech}</span>
                ))}
              </div>
              <Link href={`/projects/${rel.slug}`}
                className="flex items-center gap-1.5 text-[11px] font-black text-primary uppercase tracking-widest hover:gap-3 transition-all duration-200 w-fit mt-1">
                {t('projects.details.viewProject')} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
