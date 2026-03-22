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
    <div className="px-4 sm:px-6 lg:px-8 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full md:w-2/3 rounded-2xl border border-primary/20 shadow-xl shadow-primary/5 overflow-hidden"
        style={{
          backgroundColor: isDark ? 'hsl(0 0% 4%)' : 'hsl(0 0% 96%)',
          backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.12)' : 'hsl(0 84% 47% / 0.08)'} 1.5px, transparent 1.5px)`,
          backgroundSize: '20px 20px',
        }}
      >
        {/* ── Top row: photo + name/title ── */}
        <div className="flex items-stretch gap-0 border-b border-primary/20">

          {/* Photo */}
          <div
            className="relative shrink-0 border-r border-primary/20 overflow-hidden w-28 sm:w-36 md:w-44"
            style={{ backgroundColor: isDark ? 'hsl(0 0% 3%)' : 'hsl(0 0% 92%)' }}
          >
            <img
              src={profilePhoto}
              alt="Mostafa Said"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* M.S badge */}
            <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-background border-2 border-primary/40 flex items-center justify-center shadow-lg shadow-primary/10">
              <span className="text-[9px] font-black text-primary tracking-wider">M.S</span>
            </div>
          </div>

          {/* Name + title */}
          <div className="flex flex-col justify-center gap-2 px-5 sm:px-7 py-5 flex-1 min-w-0">
            <span className="text-[10px] font-black tracking-widest text-primary/50 uppercase select-none">
              Mostafa Said
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-foreground leading-none">
              MOSTAFA SAID
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-primary font-semibold text-sm sm:text-base tracking-wide">
                Full Stack Developer
              </p>
              <div className="flex items-center gap-1.5 shrink-0">
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                <span className="text-[10px] font-black tracking-[0.3em] text-muted-foreground uppercase">
                  Verified Origin
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom row: full-width role label + quote ── */}
        <div className="px-6 sm:px-8 py-6 flex flex-col gap-3">
          <p className="text-[11px] font-black tracking-[0.35em] text-primary/50 uppercase w-fit border-b border-dashed border-primary/25 pb-0.5">
            .{roleLabel}.
          </p>
          <blockquote className="text-sm italic leading-relaxed text-muted-foreground border-l-2 border-primary/30 pl-4">
            &ldquo;{quote}&rdquo;
          </blockquote>
        </div>

      </motion.div>
    </div>
  );
}
