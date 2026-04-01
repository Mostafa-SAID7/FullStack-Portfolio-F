import { memo, useRef, useLayoutEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/use-translation';
import { SKILLS } from '@/data';
import { Link } from 'wouter';
import { Atom, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SKILL_ICONS: Record<string, string> = {
  'asp': '/icons/asp.webp',
  'angular': '/icons/angular.webp',
  'sql': '/icons/sql.webp',
  'js': '/icons/js.webp',
  'html': '/icons/html.webp',
  'css': '/icons/css.webp',
  'aws': '/icons/aws.webp',
  'docker': '/icons/docker.webp',
};

const ANIM_CLASSES = [
  'anim-slack', 'anim-chevron', 'anim-command', 'anim-figma',
  'anim-asterisk', 'anim-link', 'anim-aperture', 'anim-toggle',
];

type LinePoint = { x: number; y: number };

export const SkillsSection = memo(function SkillsSection() {
  const { t, isRTL, getLocalized } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<{ from: LinePoint; to: LinePoint }[]>([]);
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });

  const computeLines = useCallback(() => {
    if (!sectionRef.current || !hubRef.current) return;
    const sectionRect = sectionRef.current.getBoundingClientRect();
    const hubRect = hubRef.current.getBoundingClientRect();
    const hubCenter = {
      x: hubRect.left + hubRect.width / 2 - sectionRect.left,
      y: hubRect.top + hubRect.height / 2 - sectionRect.top,
    };

    const newLines = cardRefs.current.map((card) => {
      if (!card) return null;
      const cardRect = card.getBoundingClientRect();
      return {
        from: {
          x: cardRect.left + cardRect.width / 2 - sectionRect.left,
          y: cardRect.bottom - sectionRect.top,
        },
        to: hubCenter,
      };
    }).filter(Boolean) as { from: LinePoint; to: LinePoint }[];

    setLines(newLines);
    setSvgSize({ w: sectionRect.width, h: sectionRect.height });
  }, []);

  useLayoutEffect(() => {
    computeLines();
    const ro = new ResizeObserver(computeLines);
    if (sectionRef.current) ro.observe(sectionRef.current);
    return () => ro.disconnect();
  }, [computeLines]);

  return (
    <section ref={sectionRef} className="overflow-visible py-16 relative">
      {/* Overlay SVG that spans the exact same bounding box as sectionRef */}
      {svgSize.w > 0 && (
        <svg
          className="absolute inset-0 pointer-events-none z-10"
          width={svgSize.w}
          height={svgSize.h}
          viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
        >
          <defs>
            <filter id="glowRed" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="fadeToHub" cx="50%" cy="100%" r="50%">
              <stop offset="0%" stopColor="#f87171" stopOpacity="0" />
              <stop offset="100%" stopColor="#f87171" stopOpacity="0.8" />
            </radialGradient>
          </defs>
          {lines.length > 0 && lines[0]?.to && (
            <circle cx={lines[0].to.x} cy={lines[0].to.y} r="48" fill="#020204" />
          )}
          {lines.map((line, i) => {
            const midX = (line.from.x + line.to.x) / 2;
            const midY = line.from.y + (line.to.y - line.from.y) * 0.4;
            const d = `M ${line.from.x},${line.from.y} C ${midX},${midY} ${line.to.x},${midY} ${line.to.x},${line.to.y}`;
            return (
              <g key={i}>
                <path d={d} fill="none" stroke="rgba(239,68,68,0.07)" strokeWidth="1" />
                <path
                  d={d}
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  filter="url(#glowRed)"
                  strokeLinecap="round"
                  className="animate-flow-custom"
                  style={{
                    strokeDasharray: '18, 300',
                    animationDuration: `${4 + i * 0.35}s`,
                    opacity: 0.85,
                  }}
                />
              </g>
            );
          })}
        </svg>
      )}

      <div className="max-w-7xl mx-auto relative z-20">
        {/* Skill Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-0 mb-32">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.iconKey}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center p-2 h-full"
            >
              <div
                ref={(el) => { cardRefs.current[i] = el; }}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl border border-subtle bg-dot-card hover:border-primary/40 transition-colors group w-full h-full"
              >
                <div className={cn('relative transition-all duration-300', ANIM_CLASSES[i % ANIM_CLASSES.length])}>
                  <img
                    src={SKILL_ICONS[skill.iconKey]}
                    alt={skill.iconKey}
                    className="h-10 w-10 object-contain drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]"
                  />
                </div>
                <span className="text-[10px] font-black tracking-widest uppercase text-muted-foreground group-hover:text-primary transition-colors text-center">
                  {getLocalized(skill.name)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Central Hub Icon */}
        <div className="flex justify-center mt-[-20px] relative z-30">
          <div className="relative flex items-center justify-center">
            {/* Vertical beam landing on hub */}
            <div className="absolute -top-32 h-32 w-[2px] bg-gradient-to-b from-transparent via-primary/50 to-primary shadow-[0_0_20px_#ef4444]">
              <div className="absolute inset-0 bg-white/50 w-full h-1/2 animate-scanner-y blur-[2px]" />
            </div>

            <div ref={hubRef}>
              <Link href="/education" className="cursor-pointer group flex items-center justify-center">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-transparent shadow-[0_0_30px_rgba(239,68,68,0.3)] border border-primary/20 group-hover:border-primary/50 transition-all group-hover:shadow-[0_0_50px_rgba(239,68,68,0.5)]">
                  <div className="absolute inset-[-10px] rounded-full border border-primary/20 border-dashed animate-[spin_10s_linear_infinite] group-hover:[animation-play-state:paused]" />
                  <div className="absolute inset-[-4px] rounded-full border border-primary/30 border-dotted animate-[spin_15s_linear_infinite_reverse] group-hover:[animation-play-state:paused]" />
                  <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl animate-pulse group-hover:[animation-play-state:paused]" />
                  <div className="relative z-10 animate-[pulse_3s_ease-in-out_infinite] group-hover:[animation-play-state:paused]">
                    <Atom className="h-10 w-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -bottom-12 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1">
                      {t('home.skills.educationalBackground')}
                      {isRTL ? <ChevronRight className="w-3 h-3 rotate-180" /> : <ChevronRight className="w-3 h-3" />}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-40" />
      </div>
    </section>
  );
});
