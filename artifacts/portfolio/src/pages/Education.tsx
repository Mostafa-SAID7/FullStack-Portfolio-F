import { motion } from 'framer-motion';
import { GraduationCap, Book, Code, Calendar } from 'lucide-react';
import { EDUCATION } from '@/data';
import { useTranslation } from '@/hooks/use-translation';
import { useTheme } from '@/App';
import { cn } from '@/lib/utils';
import SignatureSection from '@/components/ui/SignatureSection';
import PageHeader from '@/components/layout/PageHeader';

const iconMap: Record<string, React.ReactNode> = {
  'graduation-cap': <GraduationCap className="w-6 h-6" />,
  'book': <Book className="w-6 h-6" />,
  'code': <Code className="w-6 h-6" />,
};

export default function Education() {
  const { isDark } = useTheme();
  const { getLocalized, t, isRTL, direction } = useTranslation();
  return (
    <>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20" dir={direction}>
      <PageHeader
        title={t('education.journey')}
        highlight={t('education.journey')}
        subtitle={t('education.timelineSubtitle')}
        align="center"
      />

      <div className={cn(
        "relative space-y-16",
        isRTL 
          ? "border-r-2 border-primary/30 mr-6 md:mr-10 pr-10 md:pr-16" 
          : "border-l-2 border-primary/30 ml-6 md:ml-10 pl-10 md:pl-16"
      )}>
        {EDUCATION.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className={cn(
              "absolute top-1 w-12 h-12 rounded-xl bg-card border-2 border-primary flex items-center justify-center text-primary shadow-lg shadow-primary/20",
              isRTL 
                ? "-right-[49px] md:-right-[65px]" 
                : "-left-[49px] md:-left-[65px]"
            )}>
              {iconMap[item.icon] || <GraduationCap className="w-6 h-6" />}
            </div>

            <div 
              className="glass-panel p-6 md:p-8 card-hover" 
              dir={direction}
              style={{
                backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                backgroundSize: '16px 16px',
              }}
            >
              <div className={cn(
                "flex flex-col gap-4 mb-6",
                isRTL ? "items-end text-right" : "items-start text-left"
              )}>
                {/* Degree and Institution */}
                <div className="w-full">
                  <h3 className={cn(
                    "text-xl font-black text-foreground mb-2 leading-tight",
                    isRTL ? "text-right" : "text-left"
                  )} style={{ direction: direction }}>
                    {getLocalized(item.degree)}
                  </h3>
                  <h4 className={cn(
                    "text-base font-semibold text-primary mb-3",
                    isRTL ? "text-right" : "text-left"
                  )} style={{ direction: direction }}>
                    {getLocalized(item.institution)}
                  </h4>
                </div>

                {/* Year Badge */}
                <div className={cn(
                  "flex items-center gap-2 text-muted-foreground bg-secondary px-4 py-2 rounded-xl border border-border",
                  isRTL ? "flex-row-reverse self-end" : "flex-row self-start"
                )}>
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold">{item.year}</span>
                </div>
              </div>

              {/* Description */}
              <div className={cn(
                "mb-6",
                isRTL ? "text-right" : "text-left"
              )}>
                <p className={cn(
                  "text-muted-foreground leading-relaxed text-sm",
                  isRTL ? "text-right" : "text-left"
                )} style={{ direction: direction }}>
                  {getLocalized(item.description)}
                </p>
              </div>

              {/* Skills Section */}
              <div className={cn(
                isRTL ? "text-right" : "text-left"
              )}>
                <h5 className={cn(
                  "text-sm font-bold text-foreground mb-3 uppercase tracking-wider",
                  isRTL ? "text-right" : "text-left"
                )} style={{ direction: direction }}>
                  {t('education.keyFocusAreas')}
                </h5>
                <div className={cn(
                  "flex flex-wrap gap-2",
                  isRTL ? "justify-end" : "justify-start"
                )}>
                  {getLocalized(item.skills).map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-semibold bg-primary/10 text-primary rounded-xl border border-primary/20"
                      style={{ direction: direction }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>

    <SignatureSection
      quote={t('signature.education')}
    />
    </>
  );
}
