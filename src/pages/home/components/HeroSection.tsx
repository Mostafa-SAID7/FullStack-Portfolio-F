import { memo } from 'react';
import { motion, type Variants } from 'framer-motion';
import { MessageCircle, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { useTypewriter } from '@/hooks/use-typewriter';
import { useTranslation } from '@/hooks/use-translation';
import { PERSONAL_INFO } from '@/data';
import { SiX, SiDevdotto, SiStackoverflow } from 'react-icons/si';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 90 } },
};

const SOCIAL_ICONS = [
  { href: PERSONAL_INFO.socials.github, label: 'GitHub', icon: <Github className="w-4 h-4" /> },
  { href: PERSONAL_INFO.socials.linkedin, label: 'LinkedIn', icon: <Linkedin className="w-4 h-4" /> },
  { href: PERSONAL_INFO.socials.twitter, label: 'X', icon: <SiX className="w-3.5 h-3.5" /> },
  { href: PERSONAL_INFO.socials.devto, label: 'Dev.to', icon: <SiDevdotto className="w-4 h-4" /> },
  { href: PERSONAL_INFO.socials.stackoverflow, label: 'StackOverflow', icon: <SiStackoverflow className="w-4 h-4" /> },
  { href: `mailto:${PERSONAL_INFO.email}`, label: 'Email', icon: <Mail className="w-4 h-4" /> },
];

interface HeroSectionProps {
  onContactClick: () => void;
  onCvClick: () => void;
}

export const HeroSection = memo(function HeroSection({ onContactClick, onCvClick }: HeroSectionProps) {
  const { t, getLocalized } = useTranslation();
  const typedText = useTypewriter(getLocalized(PERSONAL_INFO.titles));

  return (
    <section className="py-10">
      <motion.div className="space-y-5" variants={containerVariants} initial="hidden" animate="visible">
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-primary/10 border border-primary/30 text-sm font-semibold text-primary">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          {t('home.hero.availability')}
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight"
        >
          <span className="block mb-1">
            {t('home.hero.greeting')} <span className="text-foreground">{PERSONAL_INFO.name}</span>
          </span>
          <span className="block text-gradient min-h-[1.2em]">
            {typedText || '\u00A0'}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              className="inline-block w-[2px] h-[0.85em] bg-primary align-middle ms-0.5"
            />
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
          {getLocalized(PERSONAL_INFO.bio)}
        </motion.p>

        {/* Mobile only buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 lg:hidden">
          <button onClick={onContactClick} className="btn-primary flex items-center gap-2 text-sm px-4 py-2.5">
            <MessageCircle className="w-4 h-4 shrink-0" /> {t('home.hero.cta.contactMe')}
          </button>
          <button onClick={onCvClick} className="btn-outline flex items-center gap-2 text-sm px-3 py-2.5">
            <Eye className="w-4 h-4 shrink-0" /> {t('home.hero.cta.downloadCV')}
          </button>
        </motion.div>

        {/* Mobile only socials */}
        <motion.div variants={itemVariants} className="flex flex-nowrap items-center gap-1.5 sm:gap-2 lg:hidden">
          <span className="hidden sm:inline text-xs font-semibold text-muted-foreground uppercase tracking-widest me-1">{t('contact.social.followMe')}</span>
          {SOCIAL_ICONS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="size-9 shrink-0 rounded-xl border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200">
              {s.icon}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
});
