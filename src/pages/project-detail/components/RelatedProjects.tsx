import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

interface RelatedProject {
  id: number; slug: string; year: string;
  image: string;
  githubUrl: string;
  liveUrl: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  categories: string[];
  techStack: { frontend: string[]; backend: string[]; devops: string[]; database?: string[]; testing?: string[]; mobile?: string[] };
}

export function RelatedProjects({ related, isDark }: { related: RelatedProject[]; isDark: boolean }) {
  const { t, getLocalized } = useTranslation();
  const [, navigate] = useLocation();
  if (!related.length) return null;

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-7 rounded-full bg-primary" />
        <h2 className="text-2xl md:text-3xl font-black">{t('projects.details.relatedProjects')}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {related.map((rel, i) => (
          <motion.div key={rel.id}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 110, damping: 16 }}
            whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 18 } }}
            onClick={() => navigate(`/projects/${rel.slug}`)}
            className="group relative rounded-2xl border border-border overflow-hidden flex flex-col cursor-pointer"
            style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
              style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.5)' }} />

            {/* Image */}
            <div className="relative aspect-video overflow-hidden"
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 10%)' : 'hsl(0 0% 88%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.20)' : 'hsl(0 84% 47% / 0.12)'} 1px, transparent 1px)`,
                backgroundSize: '16px 16px',
              }}>
              {rel.image ? (
                <img
                  src={`/${rel.image}`}
                  alt={getLocalized(rel.title)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
              ) : null}
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none z-[1]" />
              {/* Year badge */}
              <div className="absolute bottom-2 left-3 z-[2]">
                <span className="text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-wider"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 18% / 0.9)' : 'hsl(0 0% 75% / 0.9)', color: isDark ? '#ccc' : '#444' }}>
                  {rel.year}
                </span>
              </div>
              {/* GitHub + Live links */}
              <div className="absolute top-2 right-2 z-[2] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <a
                  href={rel.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="w-8 h-8 rounded-xl flex items-center justify-center bg-background/80 backdrop-blur border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
                  title="GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a
                  href={rel.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="w-8 h-8 rounded-xl flex items-center justify-center bg-primary/90 backdrop-blur border border-primary text-white hover:bg-primary transition-all"
                  title="Live Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4 flex flex-col gap-2 min-w-0">
              <span className="text-[10px] font-black tracking-widest uppercase text-primary">{rel.categories[0]}</span>
              <h3 className="font-black text-base group-hover:text-primary transition-colors duration-200 leading-tight">{getLocalized(rel.title)}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{getLocalized(rel.description)}</p>
              <div className="flex flex-wrap gap-1.5">
                {[...rel.techStack.frontend, ...rel.techStack.backend].slice(0, 3).map(tech => (
                  <span key={tech} className="px-2 py-0.5 text-[10px] font-bold bg-primary/10 text-primary rounded-lg border border-primary/20">{tech}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1">
                <Link href={`/projects/${rel.slug}`}
                  className="flex items-center gap-1.5 text-[11px] font-black text-primary uppercase tracking-widest hover:gap-3 transition-all duration-200">
                  {t('projects.details.viewProject')} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center gap-1.5">
                  <a href={rel.githubUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] font-black text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-lg border border-border hover:border-foreground/30">
                    <Github className="w-3 h-3" /> Code
                  </a>
                  <a href={rel.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] font-black text-primary hover:text-primary/80 transition-colors px-2 py-1 rounded-lg border border-primary/40 hover:border-primary bg-primary/5">
                    <ExternalLink className="w-3 h-3" /> Live
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
