import { useEffect, useRef, useState, memo } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Terminal, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, FULL_NAME } from '@/data';
import { useTranslation } from '@/hooks/use-translation';
import { useTheme } from '@/App';
import { cn } from '@/lib/utils';

const imgProfile = '/attachments/profile.jpg';

const SOCIAL_ICONS = [
  {
    href: PERSONAL_INFO.socials.github,
    label: "GitHub",
    icon: <Github className="w-4 h-4" />,
  },
  {
    href: PERSONAL_INFO.socials.linkedin,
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
    href: PERSONAL_INFO.socials.twitter,
    label: "Twitter",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    href: PERSONAL_INFO.socials.whatsapp,
    label: "WhatsApp",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    href: `mailto:${PERSONAL_INFO.email}`,
    label: "Email",
    icon: <Mail className="w-4 h-4" />,
  },
];

interface ProfileSidebarProps {
  onContactClick: () => void;
  onCvClick: () => void;
}

export const ProfileSidebar = memo(function ProfileSidebar({ onContactClick, onCvClick }: ProfileSidebarProps) {
  const { t, isRTL } = useTranslation();
  const { isDark } = useTheme();
  const [maxHeight, setMaxHeight] = useState('calc(100vh - 96px - 16px)');
  const footerRef = useRef<Element | null>(null);

  useEffect(() => {
    // Find the footer element once
    footerRef.current = document.querySelector('footer');

    const update = () => {
      const footer = footerRef.current;
      if (!footer) {
        setMaxHeight('calc(100vh - 96px - 16px)');
        return;
      }
      const footerTop = footer.getBoundingClientRect().top;
      const viewportH = window.innerHeight;
      const topOffset = 96; // top-24 = 6rem = 96px
      const gap = 16;

      if (footerTop < viewportH) {
        // Footer is visible — clamp sidebar bottom to footer top
        const available = footerTop - topOffset - gap;
        setMaxHeight(`${Math.max(available, 120)}px`);
      } else {
        setMaxHeight(`calc(100vh - ${topOffset + gap}px)`);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      {/* Space reservation — keeps left content from stretching full width */}
      <div className="hidden lg:block shrink-0 w-80 xl:w-96" />

      {/* Fixed sidebar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: isRTL ? 4 : -4 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className={cn(
          'hidden lg:flex flex-col gap-3 w-80 xl:w-96 fixed top-24 z-40 no-scrollbar',
          isRTL
            ? 'left-[max(1rem,calc(50%-40rem+1.5rem))]'
            : 'right-[max(1rem,calc(50%-40rem+1.5rem))]'
        )}
        style={{
          maxHeight,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          paddingBottom: '8px',
        }}
      >
        {/* Profile Image */}
        <motion.div
          className="relative w-full aspect-video rounded-3xl overflow-hidden border border-border shadow-2xl glass-panel cursor-pointer"
          initial="idle"
          whileHover="hovered"
        >
          <motion.div
            className="w-full h-full"
            variants={{ idle: { scale: 1 }, hovered: { scale: 1.09 } }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          >
            <img
              src={imgProfile}
              alt={PERSONAL_INFO.name}
              className="w-full h-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={384}
              height={216}
            />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            variants={{ idle: { opacity: 0 }, hovered: { opacity: 1 } }}
            transition={{ duration: 0.3 }}
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)' }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-5 px-4 gap-1.5 pointer-events-none">
            <motion.p
              className="text-white font-black text-base tracking-widest uppercase text-center"
              variants={{ idle: { y: 18, opacity: 0 }, hovered: { y: 0, opacity: 1 } }}
              transition={{ delay: 0.04, type: 'spring', stiffness: 260, damping: 22 }}
            >
              {t('home.hero.cta.contactMe')}
            </motion.p>
            <motion.div
              className="flex items-center gap-2 text-primary text-[11px] font-bold tracking-[0.18em] uppercase"
              variants={{ idle: { y: 12, opacity: 0 }, hovered: { y: 0, opacity: 1 } }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 22 }}
            >
              <span className="w-5 h-px bg-primary rounded-full" />
              {t('home.hero.subtitle')}
              <span className="w-5 h-px bg-primary rounded-full" />
            </motion.div>
          </div>
        </motion.div>

        {/* Name & Title */}
        <div className="flex flex-col items-center gap-0.5 text-center -mt-1">
          <span className="text-lg font-black text-foreground tracking-tight">{FULL_NAME}</span>
          <span className="text-xs font-bold text-primary tracking-[0.2em] uppercase">Full Stack Developer</span>
        </div>

        {/* Terminal Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full rounded-2xl p-3 border border-border font-mono text-sm text-primary shadow-xl glass-panel"
          style={{
            backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.20)' : 'hsl(0 84% 47% / 0.12)'} 1px, transparent 1px)`,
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
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {SOCIAL_ICONS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 rounded-xl border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
            >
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
            onClick={onContactClick}
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2.5"
          >
            <MessageCircle className="w-4 h-4" /> {t('home.hero.cta.contactMe')}
          </button>
          <button
            onClick={onCvClick}
            className="btn-outline flex items-center justify-center gap-2 text-sm py-2.5 px-4"
          >
            <Eye className="w-4 h-4" /> {t('home.hero.cta.downloadCV')}
          </button>
        </motion.div>
      </motion.div>
    </>
  );
});
