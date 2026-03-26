import { memo } from 'react';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { REFERENCES } from '@/data';
import { Linkedin, Facebook, Globe, Mail, Phone } from 'lucide-react';

// Each column gets 3 cards (duplicated for infinite scroll)
const COL1 = [0, 4, 1];
const COL2 = [2, 5, 6];
const COL3 = [3, 0, 4];
const COL4 = [1, 2, 5];

const Card = memo(function Card({ refItem, height }: { refItem: typeof REFERENCES[0]; height: number }) {
  const { isDark } = useTheme();
  const { getLocalized } = useTranslation();

  return (
    <article
      className="testimonial-wall-card relative overflow-hidden rounded-3xl border shrink-0"
      style={{
        height,
        borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
      }}
    >
      {/* Real client photo */}
      {refItem.image && (
        <img
          src={refItem.image}
          alt={getLocalized(refItem.name)}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      )}

      {/* Fallback dot pattern when no image */}
      {!refItem.image && (
        <div className="absolute inset-0"
          style={{
            background: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 94%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.18)' : 'hsl(0 84% 47% / 0.10)'} 1.5px, transparent 1.5px)`,
            backgroundSize: '20px 20px',
          }}
        />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />

      {/* Avatar and Role (top center) */}
      <div className="absolute top-5 inset-x-0 flex justify-center items-center gap-2 z-10 px-4">
        <div className="btn-primary flex items-center justify-center text-xs font-bold px-4 py-1.5 shadow-lg rounded-full shrink-0">
          {refItem.avatar}
        </div>
        <div className="bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50 text-[10px] uppercase tracking-[0.2em] text-foreground font-semibold shadow-sm truncate">
          {getLocalized(refItem.title)}
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5">
        <p className="text-sm text-foreground/80 leading-relaxed font-light mb-4 line-clamp-4">
          "{getLocalized(refItem.text)}"
        </p>
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-black text-sm text-foreground">{getLocalized(refItem.name)}</div>
          </div>
          {/* Social Links */}
          {refItem.links && refItem.links.length > 0 && (
            <div className="flex items-center gap-1.5 shrink-0 hover:[&>a]:scale-110">
              {refItem.links.map((link, idx) => {
                let Icon = null;
                switch (link.type) {
                  case 'linkedin': Icon = Linkedin; break;
                  case 'facebook': Icon = Facebook; break;
                  case 'whatsapp': Icon = Phone; break;
                  case 'website': Icon = Globe; break;
                  case 'email': Icon = Mail; break;
                }
                if (!Icon) return null;
                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    title={`Contact via ${link.type}`}
                    onClick={(e) => e.stopPropagation()} // Prevent triggering parent click if any
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </article>
  );
});

const Column = memo(function Column({ indices, direction, heights }: {
  indices: number[];
  direction: 'up' | 'down';
  heights: number[];
}) {
  const cards = [...indices, ...indices]; // duplicate for seamless loop

  return (
    <div className="testimonial-wall-column relative h-full overflow-hidden">
      <div
        className={`testimonial-wall-track flex flex-col gap-5 ${direction === 'up' ? 'wall-up' : 'wall-down'}`}
      >
        {cards.map((idx, i) => (
          <Card key={i} refItem={REFERENCES[idx % REFERENCES.length]} height={heights[i % heights.length]} />
        ))}
      </div>
    </div>
  );
});

export function TestimonialsWall() {
  const { isDark } = useTheme();

  return (
    <section className="relative overflow-hidden py-10">
      {/* Background removed */}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[11px] uppercase tracking-[0.24em] text-primary mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(0_84%_47%/0.8)]" />
            Client Signals
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-4">
            Trusted by teams who{' '}
            <span className="text-gradient">ship at speed</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base font-light leading-relaxed">
            Real feedback from colleagues and clients across every project I've delivered.
          </p>
        </div>

        {/* Desktop wall */}
        <div
          className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 overflow-hidden h-[780px]"
          style={{
            maskImage: 'linear-gradient(180deg, transparent, black 18%, black 82%, transparent)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent, black 18%, black 82%, transparent)',
          }}
        >
          <Column indices={COL1} direction="up"   heights={[320, 440, 360]} />
          <Column indices={COL2} direction="down" heights={[420, 300, 460]} />
          <Column indices={COL3} direction="up"   heights={[360, 430, 320]} />
          <Column indices={COL4} direction="down" heights={[460, 300, 370]} />
        </div>

        {/* Mobile horizontal scroll */}
        <div className="md:hidden overflow-x-auto pb-2 -mx-4 px-4"
          style={{ scrollbarWidth: 'thin' }}>
          <div className="flex gap-4 w-max">
            {REFERENCES.map((ref, i) => (
              <div key={i} className="w-[260px] shrink-0">
                <Card refItem={ref} height={340} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes wallScrollUp {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes wallScrollDown {
          0%   { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .testimonial-wall-track { will-change: transform; }
        .wall-up   { animation: wallScrollUp   28s linear infinite; }
        .wall-down { animation: wallScrollDown 28s linear infinite; }
        .testimonial-wall-column:hover .testimonial-wall-track { animation-play-state: paused; }
        @media (max-width: 1023px) {
          .wall-up, .wall-down { animation-duration: 36s; }
        }
      `}</style>
    </section>
  );
}
