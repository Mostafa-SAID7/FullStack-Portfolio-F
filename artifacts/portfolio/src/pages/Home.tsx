import { useState } from 'react';
import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { MessageCircle, Terminal, ChevronRight, Github, Linkedin, Eye, Code2, ArrowRight, ArrowUpRight, Flame, ExternalLink } from 'lucide-react';
import { useTypewriter } from '@/hooks/use-typewriter';
import { useTranslation } from '@/hooks/use-translation';
import { PERSONAL_INFO, SKILLS, SERVICES, PROJECTS, EXPERIENCE } from '@/data';
import { ChatWidget } from '@/components/ChatWidget';
import { Lightbox } from '@/components/ui/lightbox';
import { useTheme } from '@/App';
import { cn } from '@/lib/utils';

const imgAsp     = '/icons/asp.png';
const imgAngular = '/icons/angular.png';
const imgSql     = '/icons/sql.png';
const imgJs      = '/icons/js.png';
const imgHtml    = '/icons/html.png';
const imgCss     = '/icons/css.png';
const imgProfile = '/attachments/profile.jpg';

const SKILL_ICONS: Record<string, string> = {
  asp: imgAsp,
  angular: imgAngular,
  sql: imgSql,
  js: imgJs,
  html: imgHtml,
  css: imgCss,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 90 } }
};

const SOCIAL_ICONS = [
  {
    href: "https://github.com/Mostafa-SAID7",
    label: "GitHub",
    icon: <Github className="w-4 h-4" />,
  },
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    icon: <Linkedin className="w-4 h-4" />,
  },
  {
    href: "https://stackoverflow.com",
    label: "Stack Overflow",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.36 20.2v-5.38h1.79V22H3v-7.18h1.8v5.38h12.56zM6.77 14.32l.37-1.76 8.79 1.85-.37 1.76-8.79-1.85zm1.16-4.21.76-1.61 8.14 3.86-.76 1.61-8.14-3.86zm2.26-3.99 1.15-1.38 6.9 5.76-1.15 1.37-6.9-5.75zm4.45-4.25L16 3.19l5.22 7.04-1.36.99-5.22-7.04zM6.59 18.12v-1.8h8.98v1.8H6.59z"/>
      </svg>
    ),
  },
  {
    href: "https://dev.to",
    label: "Dev.to",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.29zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z"/>
      </svg>
    ),
  },
  {
    href: "https://twitter.com",
    label: "Twitter",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

export default function Home() {
  const { t, translations, lang, getLocalized, isRTL } = useTranslation();
  const typedText = useTypewriter(getLocalized(PERSONAL_INFO.titles));
  const [chatOpen, setChatOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const { isDark } = useTheme();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

        {/* ── LEFT: Scrollable Content ── */}
        <div className="flex-1 min-w-0">

          {/* Hero Text */}
          <section className="flex flex-col justify-center pt-8 pb-3">
            <motion.div
              className="space-y-5"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-primary/10 border border-primary/30 text-sm font-semibold text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                {t('home.hero.availability')}
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-black leading-tight">
                {t('home.hero.greeting')} <span className="text-foreground">{getLocalized(PERSONAL_INFO.name)}</span>
                <br />
                <span className="text-gradient h-[1.2em] inline-block">{typedText}</span>
                <span className="animate-pulse text-primary">_</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
                {getLocalized(PERSONAL_INFO.bio)}
              </motion.p>

              {/* Buttons + Social — visible only on mobile (hidden on lg+, shown in right panel on desktop) */}
              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 lg:hidden">
                <button onClick={() => setChatOpen(true)} className="btn-primary flex items-center gap-2 text-sm px-6 py-3">
                  <MessageCircle className="w-4 h-4" /> {t('home.hero.cta.contactMe')}
                </button>
                <button onClick={() => setCvOpen(true)} className="btn-outline flex items-center gap-2 text-sm px-4 py-3">
                  <Eye className="w-4 h-4" /> {t('home.hero.cta.downloadCV')}
                </button>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-3 lg:hidden">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mr-1">{t('contact.social.followMe')}</span>
                {SOCIAL_ICONS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className="w-10 h-10 rounded-xl border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200">
                    {s.icon}
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </section>

          {/* Stats */}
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

          {/* Skills */}
          <section className="py-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-black mb-4">{t('home.skills.technicalArsenal').split(' ')[0]} <span className="text-gradient">{t('home.skills.technicalArsenal').split(' ')[1]}</span></h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t('home.skills.toolsDescription')}</p>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-3xl mx-auto">
              {SKILLS.map((skill, i) => (
                <motion.div
                  key={getLocalized(skill.name)}
                  initial={{ opacity: 0, scale: 0.6, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 200, damping: 14 }}
                  whileHover={{ scale: 1.12, y: -4, transition: { type: "spring", stiffness: 300, damping: 12 } }}
                  className="flex flex-col items-center gap-2 cursor-default"
                >
                  <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-secondary/60 border border-border p-2 shadow-sm">
                    <img
                      src={SKILL_ICONS[skill.iconKey]}
                      alt={getLocalized(skill.name)}
                      className="w-full h-full object-contain drop-shadow-sm"
                    />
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

          {/* What I Do */}
          <section className="py-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-10"
            >
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h2 className="text-2xl md:text-3xl font-black">{t('home.services.title')}</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SERVICES.map((service, i) => {
                const directions = [
                  { x: -40, y: 0 },
                  { x: 40, y: 0 },
                  { x: -40, y: 0 },
                  { x: 40, y: 0 },
                ];
                return (
                  <motion.div
                    key={getLocalized(service.title)}
                    initial={{ opacity: 0, x: directions[i].x, y: directions[i].y }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.13, duration: 0.55, type: "spring", stiffness: 120, damping: 16 }}
                    whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 18 } }}
                    className="group relative flex flex-col gap-4 p-6 rounded-2xl border border-border overflow-hidden cursor-default"
                    style={{
                      backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 96%)',
                      backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.30)' : 'hsl(0 84% 47% / 0.18)'} 1px, transparent 1px)`,
                      backgroundSize: '18px 18px',
                    }}
                  >
                    {/* Hover glow border */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.5)' }}
                    />

                    {/* Text */}
                    <div>
                      <h3 className="font-bold text-base mb-1.5 text-foreground group-hover:text-primary transition-colors duration-200 flex items-center gap-2"><span className="inline-block w-6 h-0.5 bg-primary shrink-0" />{getLocalized(service.title)}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{getLocalized(service.description)}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Featured Projects */}
          <section className="py-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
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
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-sm text-muted-foreground mb-10 pl-4"
            >
              {t('home.projects.description')}
            </motion.p>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PROJECTS.filter(p => p.featured).slice(0, 2).map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 110, damping: 16 }}
                  whileHover={{ y: -6, transition: { type: "spring", stiffness: 280, damping: 18 } }}
                  className="group relative rounded-2xl border border-border overflow-hidden cursor-default flex flex-col"
                  style={{ backgroundColor: isDark ? 'hsl(0 0% 5%)' : 'hsl(0 0% 96%)' }}
                >
                  {/* Hover glow border */}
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
                    {/* Shimmer on hover */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ background: 'linear-gradient(105deg, transparent 40%, hsl(0 84% 47% / 0.07) 50%, transparent 60%)' }}
                    />

                    {/* Hover action icons */}
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.12, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ y: 8, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary text-white border border-primary/80 shadow-lg hover:opacity-90 transition-opacity"
                        title="Live Preview"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    </div>

                    {/* Year badge */}
                    <motion.span
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.25, type: "spring" }}
                      className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                      style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 80%)', color: isDark ? '#fff' : '#333' }}
                    >
                      {project.year}
                    </motion.span>

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                      {project.badge === 'Trending' && (
                        <motion.span
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.15 + 0.3, type: "spring" }}
                          className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-primary text-white uppercase tracking-wider"
                        >
                          {t('home.projects.trending')} <Flame className="w-3 h-3" />
                        </motion.span>
                      )}
                      {project.badge === 'Featured' && (
                        <motion.span
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.15 + 0.3, type: "spring" }}
                          className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-600 text-white uppercase tracking-wider"
                        >
                          {t('home.projects.latest')} <ArrowUpRight className="w-3 h-3" />
                        </motion.span>
                      )}
                      <motion.span
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 + 0.4, type: "spring" }}
                        className="text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider"
                        style={{ backgroundColor: isDark ? 'hsl(0 0% 14%)' : 'hsl(0 0% 78%)', color: isDark ? '#aaa' : '#555' }}
                      >
                        {getLocalized(project.phase)}
                      </motion.span>
                    </div>

                    {/* Project image */}
                    <img
                      src={`/${project.image}`}
                      alt={getLocalized(project.title)}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                    {/* Code icon centered (fallback when no image) */}
                    <div className="absolute inset-0 flex items-center justify-center -z-0">
                      <motion.div
                        animate={{ opacity: [0.15, 0.3, 0.15] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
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

            {/* View All Button */}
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

          {/* Latest Experience */}
          <section className="py-8">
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
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 110, damping: 16 }}
                  className="relative flex items-center gap-4 px-5 py-4 rounded-2xl border border-border overflow-hidden"
                  style={{
                    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                    backgroundSize: '16px 16px',
                  }}
                >
                  {/* Dot indicator */}
                  <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_6px_2px_hsl(0_84%_47%/0.5)]" />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-foreground mb-1">{getLocalized(exp.title)}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
                      {exp.tags.map((tag, ti) => (
                        <span key={tag} className="flex items-center gap-1.5">
                          {ti > 0 && <span className="text-primary opacity-60">·</span>}
                          <span className="font-semibold tracking-wide">{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Period + New badge */}
                  <div className="shrink-0 flex flex-col items-end gap-1">
                    <span className="text-xs font-bold text-muted-foreground tabular-nums">
                      {exp.period}
                    </span>
                    {exp.isNew && (
                      <span className="text-[11px] font-bold text-primary tracking-widest">
                        New
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* ── RIGHT: Space reservation to keep left from stretching ── */}
        <div className="hidden lg:block shrink-0 w-80 xl:w-96" />

        {/* ── RIGHT: Fixed Sidebar ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: isRTL ? 4 : -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className={cn(
            "hidden lg:flex flex-col gap-4 w-80 xl:w-96 fixed top-24 z-40 h-fit",
            isRTL ? "left-4 xl:left-8" : "right-4 xl:right-8"
          )}
        >
          <div className={cn(
            "absolute -inset-4 bg-gradient-to-tr from-primary/20 to-primary/5 rounded-3xl blur-2xl -z-10",
            isRTL ? "-rotate-3" : "rotate-3"
          )} />

          {/* Profile Image */}
          <motion.div
            className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-border shadow-2xl glass-panel cursor-pointer"
            initial="idle"
            whileHover="hovered"
          >
            {/* Image — zooms in on hover */}
            <motion.img
              src={imgProfile}
              alt="M.Said"
              className="w-full h-full object-cover object-top"
              variants={{
                idle: { scale: 1 },
                hovered: { scale: 1.09 },
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            />

            {/* Dark gradient overlay */}
            <motion.div
              className="absolute inset-0"
              variants={{
                idle: { opacity: 0 },
                hovered: { opacity: 1 },
              }}
              transition={{ duration: 0.3 }}
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)' }}
            />

            {/* Text content — slides up */}
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-5 px-4 gap-1.5 pointer-events-none">
              <motion.p
                className="text-white font-black text-base tracking-widest uppercase text-center"
                variants={{
                  idle: { y: 18, opacity: 0 },
                  hovered: { y: 0, opacity: 1 },
                }}
                transition={{ delay: 0.04, type: 'spring', stiffness: 260, damping: 22 }}
              >
                {t('home.hero.cta.contactMe')}
              </motion.p>
              <motion.div
                className="flex items-center gap-2 text-primary text-[11px] font-bold tracking-[0.18em] uppercase"
                variants={{
                  idle: { y: 12, opacity: 0 },
                  hovered: { y: 0, opacity: 1 },
                }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 22 }}
              >
                <span className="w-5 h-px bg-primary rounded-full" />
                {t('home.hero.subtitle')}
                <span className="w-5 h-px bg-primary rounded-full" />
              </motion.div>
            </div>
          </motion.div>

          {/* Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-full rounded-2xl p-4 border border-border font-mono text-sm text-primary shadow-xl glass-panel overflow-hidden"
            style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}
          >
            <div className="flex items-center gap-2 mb-3 text-muted-foreground">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-semibold tracking-wide">terminal</span>
              <div className="ml-auto flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
            </div>
            <p className="opacity-60 mb-1">{t('terminal.npmRunDev')}</p>
            <p className="opacity-60 mb-1">{t('terminal.startingServer')}</p>
            <p className="text-green-400">{t('terminal.readyOnPort')}</p>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="flex items-center justify-center gap-2.5"
          >
            {SOCIAL_ICONS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="w-10 h-10 rounded-xl border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200">
                {s.icon}
              </a>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.5 }}
            className="flex gap-2"
          >
            <button
              onClick={() => setChatOpen(true)}
              className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2.5"
            >
              <MessageCircle className="w-4 h-4" /> {t('home.hero.cta.contactMe')}
            </button>
            <button
              onClick={() => setCvOpen(true)}
              className="btn-outline flex items-center justify-center gap-2 text-sm py-2.5 px-4"
            >
              <Eye className="w-4 h-4" /> {t('home.hero.cta.downloadCV')}
            </button>
          </motion.div>
        </motion.div>

      </div>

      <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} />
      <Lightbox open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
