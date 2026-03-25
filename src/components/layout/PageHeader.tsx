import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';

interface PageHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'center' | 'left';
  size?: 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeMap = {
  md: 'text-4xl md:text-5xl font-black mb-4',
  lg: 'text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight mb-6',
  xl: 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-none mb-6',
};

function renderTitle(title: string, highlight?: string) {
  if (!highlight) return title;
  const idx = title.indexOf(highlight);
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <span className="text-gradient">{highlight}</span>
      {title.slice(idx + highlight.length)}
    </>
  );
}

export default function PageHeader({
  badge,
  title,
  highlight,
  subtitle,
  align = 'center',
  size = 'md',
  className,
}: PageHeaderProps) {
  const { isRTL } = useTranslation();
  const isCenter = align === 'center';

  return (
    <div className={cn(
      isCenter ? 'text-center' : isRTL ? 'text-right' : 'text-left', 
      'mb-12', 
      className
    )}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'mb-6', 
            isCenter && 'flex justify-center',
            !isCenter && isRTL && 'flex justify-end',
            !isCenter && !isRTL && 'flex justify-start'
          )}
        >
          <span className="inline-flex items-center border border-primary/60 text-primary text-xs font-black tracking-[0.2em] px-5 py-2 rounded-xl uppercase">
            {badge}
          </span>
        </motion.div>
      )}

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: badge ? 0.05 : 0 }}
        className={cn(sizeMap[size], isCenter && 'text-center')}
      >
        {renderTitle(title, highlight)}
      </motion.h1>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: badge ? 0.1 : 0.05 }}
          className={cn(
            'text-muted-foreground text-base sm:text-lg leading-relaxed',
            isCenter && 'text-center max-w-2xl mx-auto',
            !isCenter && isRTL && 'text-right',
            !isCenter && !isRTL && 'text-left'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
