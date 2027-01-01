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
  const [sidebarPosition, setSidebarPosition] = useState({ top: 96, maxHeight: 0 });
  const footerRef = useRef<Element | null>(null);
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    footerRef.current = document.querySelector('footer');

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportHeight = window.innerHeight;
        const footerTop = footerRef.current?.getBoundingClientRect().top ?? viewportHeight;
        const sidebarHeight = sidebarRef.current?.scrollHeight ?? viewportHeight;
        const comfortableTop = Math.min(96, Math.max(72, (viewportHeight - sidebarHeight) / 2));
        const top = Math.max(72, Math.min(comfortableTop, footerTop - sidebarHeight - 16));
        const maxHeight = Math.max(0, Math.min(viewportHeight - top - 16, footerTop - top - 16));
        setSidebarPosition((current) =>
          current.top === top && current.maxHeight === maxHeight ? current : { top, maxHeight },
        );
      });
    };

    update();
    const resizeObserver = sidebarRef.current ? new ResizeObserver(update) : null;
    if (sidebarRef.current) resizeObserver?.observe(sidebarRef.current);

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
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
        ref={sidebarRef}
        className={cn(
          'hidden lg:flex flex-col gap-1.5 w-80 xl:w-96 fixed z-40 no-scrollbar',
          isRTL
            ? 'left-[max(1rem,calc(50%-40rem+1.5rem))]'
            : 'right-[max(1rem,calc(50%-40rem+1.5rem))]'
        )}
        style={{
          top: `${sidebarPosition.top}px`,
          maxHeight: `${sidebarPosition.maxHeight}px`,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          paddingBottom: '8px',
        }}
      >
        {/* Profile Image */}
        <motion.div
          className="relative w-full aspect-[16/10] shrink-0 rounded-3xl overflow-hidden border border-border shadow-2xl glass-panel cursor-pointer"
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
              className="w-full h-full object-cover object-[center_35%]"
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
        <div className="shrink-0 flex flex-col items-center gap-0.5 text-center -mt-1">
          <span className="text-lg font-black text-foreground tracking-tight">{FULL_NAME}</span>
          <span className="text-xs font-bold text-primary tracking-[0.2em] uppercase">Full Stack Developer</span>
        </div>

        {/* Terminal Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full shrink-0 rounded-2xl p-1.5 border border-border font-mono text-xs text-primary shadow-xl glass-panel"
          style={{
            backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.20)' : 'hsl(0 84% 47% / 0.12)'} 1px, transparent 1px)`,
            backgroundSize: '16px 16px',
          }}
        >
          <div className="flex items-center gap-2 mb-2 text-muted-foreground">
            <Terminal className="w-4 h-4" />
            <span className="text-xs font-semibold tracking-wide">terminal</span>
            <div className="ml-auto flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            </div>
          </div>
          <p className="opacity-60 mb-0.5 leading-4">{t('terminal.npmRunDev')}</p>
          <p className="opacity-60 mb-0.5 leading-4">{t('terminal.startingServer')}</p>
          <p className="text-green-400 leading-4">{t('terminal.readyOnPort')}</p>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="shrink-0 flex flex-nowrap items-center justify-center gap-2"
        >
          {SOCIAL_ICONS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="size-9 shrink-0 rounded-xl border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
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
          className="shrink-0 flex gap-2"
        >
          <button
            onClick={onContactClick}
            className="btn-primary min-w-0 flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5"
          >
            <MessageCircle className="w-4 h-4" /> {t('home.hero.cta.contactMe')}
          </button>
          <button
            onClick={onCvClick}
            className="btn-outline shrink-0 flex items-center justify-center gap-1.5 text-xs py-1.5 px-3"
          >
            <Eye className="w-4 h-4" /> {t('home.hero.cta.downloadCV')}
          </button>
        </motion.div>
      </motion.div>
    </>
  );
});
