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
    <div className="mt-24 px-4 sm:px-6 lg:px-8 flex justify-center">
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
        {/* Grid: photo column auto-sizes to image, info column takes the rest */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr]">

          {/* ── Photo panel ── */}
          <div
            className="relative border-b md:border-b-0 md:border-r border-primary/20"
            style={{
              backgroundColor: isDark ? 'hsl(0 0% 3%)' : 'hsl(0 0% 92%)',
            }}
          >
            {/* Image — natural size, no cropping, drives the column width */}
            <img
              src={profilePhoto}
              alt="Mostafa Said"
              className="block w-full md:max-w-[260px] h-auto"
            />

            {/* Name label */}
            <span className="absolute top-3 left-4 z-10 text-[10px] font-black tracking-widest text-white/70 uppercase select-none drop-shadow">
              Mostafa Said
            </span>

            {/* M.S badge */}
            <div className="absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-background border-2 border-primary/40 flex items-center justify-center shadow-lg shadow-primary/10">
              <span className="text-[10px] font-black text-primary tracking-wider">M.S</span>
            </div>
          </div>

          {/* ── Info panel ── */}
          <div className="flex flex-col justify-center gap-4 px-6 sm:px-8 py-8 min-w-0">

            {/* Name + title row */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-foreground leading-none">
                MOSTAFA SAID
              </h2>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                <p className="text-primary font-semibold text-base sm:text-lg tracking-wide">
                  Full Stack Developer
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-black tracking-[0.3em] text-muted-foreground uppercase">
                    Verified Origin
                  </span>
                </div>
              </div>
            </div>

            {/* Role label */}
            <p className="text-[11px] font-black tracking-[0.35em] text-primary/50 uppercase w-fit border-b border-dashed border-primary/25 pb-0.5">
              .{roleLabel}.
            </p>

            {/* Quote */}
            <blockquote className="text-sm italic leading-relaxed text-muted-foreground border-l-2 border-primary/30 pl-4">
              &ldquo;{quote}&rdquo;
            </blockquote>

          </div>

        </div>
      </motion.div>
    </div>
  );
}
