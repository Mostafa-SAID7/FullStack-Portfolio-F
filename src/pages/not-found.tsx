import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, FolderOpen } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

const GLITCH_CHARS = '!<>-_\\/[]{}—=+*^?#@$%&';

function useGlitch(text: string, active: boolean) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!active) { setDisplay(text); return; }
    let frame = 0;
    const interval = setInterval(() => {
      setDisplay(
        text.split('').map((char, i) =>
          i < frame / 2
            ? char
            : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
        ).join('')
      );
      frame++;
      if (frame > text.length * 2) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [active, text]);
  return display;
}

export default function NotFound() {
  const { t, isRTL } = useTranslation();
  const [location] = useLocation();
  const [glitching, setGlitching] = useState(false);

  const subtitle = t('notFound.subtitle');
  const glitchedSubtitle = useGlitch(subtitle, glitching);

  useEffect(() => {
    const timer = setTimeout(() => setGlitching(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen w-full flex items-center justify-center bg-background overflow-hidden relative"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      {/* Floating orbs */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-10 dark:opacity-20 pointer-events-none"
          style={{
            width: `${200 + i * 100}px`,
            height: `${200 + i * 100}px`,
            background: i === 0 ? 'hsl(var(--primary))' : i === 1 ? 'hsl(var(--primary) / 0.6)' : 'hsl(var(--primary) / 0.3)',
            left: `${10 + i * 30}%`,
            top: `${20 + i * 20}%`,
          }}
          animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10 text-center px-6 max-w-lg mx-auto">

        {/* 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="relative mb-4"
        >
          <span className="text-[10rem] md:text-[14rem] font-black leading-none select-none"
            style={{ WebkitTextStroke: '2px hsl(var(--primary))', color: 'transparent' }}>
            {t('notFound.title')}
          </span>
          <motion.span
            className="absolute inset-0 text-[10rem] md:text-[14rem] font-black leading-none text-primary/10 select-none"
            animate={{ x: [0, -4, 4, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {t('notFound.title')}
          </motion.span>
        </motion.div>

        {/* Glitch subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl font-bold mb-4 font-mono tracking-tight"
        >
          {glitchedSubtitle}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-muted-foreground text-base mb-3"
        >
          {t('notFound.description')}
        </motion.p>

        {/* Current path */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/60 border border-border/50 text-xs font-mono text-muted-foreground mb-8"
        >
          <span className="text-primary/60">GET</span>
          <span>{location}</span>
          <span className="text-destructive font-bold">404</span>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm cursor-pointer shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow"
            >
              <Home className="w-4 h-4" />
              {t('notFound.goHome')}
            </motion.span>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background/80 backdrop-blur-sm font-semibold text-sm hover:border-primary/50 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('notFound.goBack')}
          </motion.button>

          <Link href="/projects">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background/80 backdrop-blur-sm font-semibold text-sm hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" />
              {t('notFound.goProjects')}
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
