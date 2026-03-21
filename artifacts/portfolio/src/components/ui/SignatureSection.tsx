import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import profilePhoto from '@assets/pixverse_i2i_ori_e90dac50-0d98-47a0-8177-6e7e92d6bcb1_1774132567056.png';
import { useTheme } from '@/App';

interface SignatureSectionProps {
  quote: string;
  roleLabel?: string;
}

export default function SignatureSection({
  quote,
  roleLabel = 'STRATEGIC.LEAD',
}: SignatureSectionProps) {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mt-24 mx-4 sm:mx-6 lg:mx-8 overflow-hidden rounded-2xl border border-primary/20 shadow-xl shadow-primary/5"
      style={{
        backgroundColor: isDark ? 'hsl(0 0% 4%)' : 'hsl(0 0% 96%)',
        backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.12)' : 'hsl(0 84% 47% / 0.08)'} 1.5px, transparent 1.5px)`,
        backgroundSize: '20px 20px',
      }}
    >
      <div className="flex flex-col md:flex-row">

        {/* ── Left: Photo panel ── */}
        <div
          className="relative flex items-center justify-center md:w-72 shrink-0 min-h-[220px] border-b md:border-b-0 md:border-r border-primary/20"
          style={{
            backgroundColor: isDark ? 'hsl(0 0% 3%)' : 'hsl(0 0% 92%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.28)'} 1.5px, transparent 1.5px)`,
            backgroundSize: '16px 16px',
          }}
        >
          {/* Name label — top left */}
          <span className="absolute top-3 left-4 text-[10px] font-black tracking-widest text-primary/50 uppercase select-none">
            Mostafa Said
          </span>

          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-40 h-40 rounded-full bg-primary/8 blur-3xl" />
          </div>

          {/* Photo — rounded card */}
          <div className="relative w-44 h-44 rounded-2xl overflow-hidden border border-primary/30 shadow-lg shadow-primary/20 my-10 md:my-8">
            <img
              src={profilePhoto}
              alt="Mostafa Said"
              className="w-full h-full object-cover object-top scale-110"
            />
          </div>

          {/* M.S badge — bottom right of photo area */}
          <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-background border-2 border-primary/40 flex items-center justify-center shadow-lg shadow-primary/10">
            <span className="text-[11px] font-black text-primary tracking-wider">M.S</span>
          </div>
        </div>

        {/* ── Right: Info ── */}
        <div className="flex flex-col justify-center gap-4 px-8 py-8 flex-1">

          {/* Name + title */}
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground leading-none">
              MOSTAFA SAID
            </h2>
            <p className="text-primary font-semibold mt-2 text-lg tracking-wide">
              Arch. Design
            </p>
          </div>

          {/* Role label — dotted/spaced style */}
          <p className="text-[11px] font-black tracking-[0.35em] text-primary/50 uppercase w-fit border-b border-dashed border-primary/25 pb-0.5">
            .{roleLabel}.
          </p>

          {/* Quote */}
          <blockquote className="text-sm italic leading-relaxed text-muted-foreground max-w-xl border-l-2 border-primary/30 pl-4">
            &ldquo;{quote}&rdquo;
          </blockquote>

          {/* Verified badge */}
          <div className="flex items-center gap-2 mt-1">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span className="text-[11px] font-black tracking-[0.3em] text-muted-foreground uppercase">
              Verified Origin
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
