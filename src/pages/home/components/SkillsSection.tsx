import { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ChevronRight, Atom } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { SKILLS } from '@/data';
import { cn } from '@/lib/utils';

const SKILL_ICONS: Record<string, string> = {
  asp: '/icons/asp.png',
  angular: '/icons/angular.png',
  sql: '/icons/sql.png',
  js: '/icons/js.png',
  html: '/icons/html.png',
  css: '/icons/css.png',
  aws: '/icons/aws.png',
  docker: '/icons/docker.png',
};

const ANIM_CLASSES = [
  'anim-slack',
  'anim-chevron',
  'anim-command',
  'anim-figma',
  'anim-asterisk',
  'anim-link',
  'anim-aperture',
  'anim-toggle',
];

export const SkillsSection = memo(function SkillsSection() {
  const { t, isRTL } = useTranslation();

  return (
    <section className="overflow-visible max-w-7xl mx-auto pt-24 pb-32 px-6 relative">
      {/* Styles for enhanced local animations */}
      <style>{`
        @keyframes flow-custom {
          to {
            stroke-dashoffset: -1000;
          }
        }
        .animate-flow-custom {
          animation: flow-custom 10s linear infinite;
        }
        @keyframes scanner {
          0%, 100% {
            transform: translateY(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(100%);
            opacity: 0;
          }
        }
        .animate-scanner {
          animation: scanner 3s ease-in-out infinite;
        }

        /* Lottie-like Smooth Animations */
        @keyframes lottieDraw {
          0% { stroke-dasharray: 60; stroke-dashoffset: 60; opacity: 0.5; }
          40% { opacity: 1; }
          100% { stroke-dasharray: 60; stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes lottiePop {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        @keyframes lottieFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes lottieWiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-8deg); }
          75% { transform: rotate(8deg); }
        }
        @keyframes lottieRotate {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.05) translateY(-2px); }
        }
        @keyframes lottieSlideRight {
          0% { transform: translateX(0); opacity: 1; }
          50% { transform: translateX(4px); opacity: 0.8; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes lottieSwitch {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(3px); }
        }

        .anim-slack { animation: lottieWiggle 3s ease-in-out infinite; }
        .anim-chevron { animation: lottieSlideRight 2s ease-in-out infinite; }
        .anim-command { animation: lottiePop 2.5s ease-in-out infinite; }
        .anim-figma { animation: lottieFloat 3.5s ease-in-out infinite; }
        .anim-asterisk { animation: lottieRotate 8s linear infinite; }
        .anim-link { animation: lottiePop 3s ease-in-out infinite reverse; }
        .anim-aperture { animation: lottieRotate 12s linear infinite reverse; }
        .anim-toggle { animation: lottieSwitch 2s ease-in-out infinite; }
      `}</style>

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-40">
        </div>
        <div className="absolute top-24 left-24 h-0.5 w-0.5 bg-white rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-48 right-1/4 h-1 w-1 bg-primary/20 rounded-full blur-[1px] animate-pulse"
          style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/3 h-0.5 w-0.5 bg-white rounded-full opacity-10 animate-pulse"
          style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header Content */}
      <div className="relative z-10 text-center mb-20">
        <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
          {t('home.skills.technicalArsenal').split(' ')[0]}{' '}
          <span className="text-gradient">{t('home.skills.technicalArsenal').split(' ')[1]}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-muted-foreground leading-relaxed">
          {t('home.skills.toolsDescription')}
        </p>
      </div>

      {/* Interactive Grid & Flow Visualization */}
      <div className="max-w-5xl mx-auto relative">
        {/* Flow Schema (Desktop - 4 Columns) */}
        <svg className="absolute inset-x-0 top-0 h-full w-full pointer-events-none hidden md:block overflow-visible z-0"
          preserveAspectRatio="none" viewBox="0 0 1000 1000">
          <defs>
            <filter id="glowRed">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dynamic Flow Paths for all 8 skills */}
          {SKILLS.map((_, i) => {
            const row = Math.floor(i / 4);
            const col = i % 4;
            const x = 125 + col * 250;
            const y = 140 + row * 280; // Precision aligned for 2-row desktop grid
            return (
              <g key={`desk-flow-${i}`}>
                <path d={`M ${x},${y} C ${x},${y + 100} 490,750 500,880`} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <path className="animate-flow-custom" stroke-dasharray="20, 600" d={`M ${x},${y} C ${x},${y + 100} 490,750 500,880`} fill="none" stroke="#f87171" strokeWidth="2.5" filter="url(#glowRed)"
                  style={{ animationDuration: `${4 + i * 0.5}s`, opacity: 0.8, strokeLinecap: 'round' }} />
              </g>
            );
          })}
        </svg>

        {/* Flow Schema (Mobile - 2 Columns) */}
        <svg className="absolute inset-x-0 top-0 h-full w-full pointer-events-none block md:hidden overflow-visible z-0"
          preserveAspectRatio="none" viewBox="0 0 1000 1000">
          {SKILLS.map((_, i) => {
            const row = Math.floor(i / 2);
            const col = i % 2;
            const x = 250 + col * 500;
            const y = 80 + row * 180; // Precision aligned for 4-row mobile grid
            return (
              <g key={`mob-flow-${i}`}>
                <path d={`M ${x},${y} C ${x},${y + 60} 490,820 500,940`} fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                <path className="animate-flow-custom" stroke-dasharray="15, 400" d={`M ${x},${y} C ${x},${y + 60} 490,820 500,940`} fill="none" stroke="#f87171" strokeWidth="1.5" filter="url(#glowRed)"
                  style={{ animationDuration: `${4 + i * 0.4}s`, opacity: 0.6, strokeLinecap: 'round' }} />
              </g>
            );
          })}
        </svg>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 z-10 mb-12 relative gap-x-6 gap-y-6">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.iconKey}
              className="group flex transition-all duration-300 relative items-center justify-center h-24 w-full"
            >
              <div className={cn(ANIM_CLASSES[i % ANIM_CLASSES.length], "group-hover:[animation-play-state:paused] pointer-events-none")}>
                <img
                  src={SKILL_ICONS[skill.iconKey]}
                  alt={skill.iconKey}
                  className="h-10 w-10 object-contain transition-all duration-300 drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Central Convergence Hub */}
        <div className="flex mt-20 z-20 relative justify-center">
          <div className="flex relative items-center justify-center">
            {/* Connection Tip & Beam */}
            <div className="absolute -top-32 h-32 w-[2px] bg-gradient-to-b from-transparent via-primary/50 to-primary shadow-[0_0_20px_#ef4444] overflow-hidden">
              <div className="absolute inset-0 bg-white/50 w-full h-1/2 animate-scanner blur-[2px]"></div>
            </div>

            {/* Core Icon Wrapper with Orbital Rings */}
            <Link href="/education" className="cursor-pointer group">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#020204] shadow-[0_0_30px_rgba(239,68,68,0.3)] border border-primary/20 group-hover:border-primary/50 transition-all group-hover:shadow-[0_0_50px_rgba(239,68,68,0.5)] group-hover:[animation-play-state:paused]">
                {/* Outer Spinning Ring */}
                <div className="absolute inset-[-10px] rounded-full border border-primary/20 border-dashed animate-[spin_10s_linear_infinite] group-hover:[animation-play-state:paused]"></div>

                {/* Inner Reverse Spinning Ring */}
                <div className="absolute inset-[-4px] rounded-full border border-primary/30 border-dotted animate-[spin_15s_linear_infinite_reverse] group-hover:[animation-play-state:paused]"></div>

                {/* Pulsing Glow */}
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl animate-pulse group-hover:[animation-play-state:paused]"></div>

                {/* Icon (Lottie Style) */}
                <div className="relative z-10 animate-[pulse_3s_ease-in-out_infinite] group-hover:[animation-play-state:paused]">
                  <Atom className="h-10 w-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:[animation-play-state:paused]" strokeWidth={1.5} />
                </div>

                {/* Tooltip-like label */}
                <div className="absolute -bottom-12 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1">
                    {t('home.skills.educationalBackground')} {isRTL ? <ChevronRight className="w-3 h-3 rotate-180" /> : <ChevronRight className="w-3 h-3" />}
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});
