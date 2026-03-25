import { memo } from 'react';
import { motion, type Variants } from 'framer-motion';
import { MessageCircle, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { useTypewriter } from '@/hooks/use-typewriter';
import { useTranslation } from '@/hooks/use-translation';
import { PERSONAL_INFO } from '@/data';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 90 } },
};

const SOCIAL_ICONS = [
  { href: 'https://github.com/Mostafa-SAID7', label: 'GitHub', icon: <Github className="w-4 h-4" /> },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: <Linkedin className="w-4 h-4" /> },
  {
    href: PERSONAL_INFO.socials.whatsapp, label: 'WhatsApp',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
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
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.15] tracking-tight flex flex-col items-start"
        >
          <div className="mb-1">
            {t('home.hero.greeting')} <span className="text-foreground">{PERSONAL_INFO.name}</span>
          </div>
          
          <div className="relative h-[1.2em] sm:h-[1.1em] flex items-center overflow-hidden">
            <motion.div
              key={typedText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-gradient whitespace-nowrap flex items-center"
            >
              {(typedText || "").split('').map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.05, delay: i * 0.03 }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="text-primary ms-1 inline-block h-[0.8em] w-[2px] bg-primary"
              />
            </motion.div>
          </div>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
          {getLocalized(PERSONAL_INFO.bio)}
        </motion.p>

        {/* Mobile only buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 lg:hidden">
          <button onClick={onContactClick} className="btn-primary flex items-center gap-2 text-sm px-6 py-3">
            <MessageCircle className="w-4 h-4" /> {t('home.hero.cta.contactMe')}
          </button>
          <button onClick={onCvClick} className="btn-outline flex items-center gap-2 text-sm px-4 py-3">
            <Eye className="w-4 h-4" /> {t('home.hero.cta.downloadCV')}
          </button>
        </motion.div>

        {/* Mobile only socials */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 lg:hidden">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest me-1">{t('contact.social.followMe')}</span>
          {SOCIAL_ICONS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="w-10 h-10 rounded-xl border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200">
              {s.icon}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
});
