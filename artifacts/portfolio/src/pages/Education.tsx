import { motion } from 'framer-motion';
import { GraduationCap, Book, Code, Calendar } from 'lucide-react';
import { EDUCATION } from '@/lib/mock-data';
import { useTheme } from '@/App';
import SignatureSection from '@/components/ui/SignatureSection';

const iconMap: Record<string, React.ReactNode> = {
  'graduation-cap': <GraduationCap className="w-6 h-6" />,
  'book': <Book className="w-6 h-6" />,
  'code': <Code className="w-6 h-6" />,
};

export default function Education() {
  const { isDark } = useTheme();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">My <span className="text-gradient">Journey</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          A timeline of my academic and professional learning path.
        </p>
      </div>

      <div className="relative border-l-2 border-primary/30 ml-4 md:ml-8 pl-8 md:pl-12 space-y-16">
        {EDUCATION.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] md:-left-[57px] top-1 w-12 h-12 rounded-xl bg-card border-2 border-primary flex items-center justify-center text-primary shadow-lg shadow-primary/20">
              {iconMap[item.icon] || <GraduationCap className="w-6 h-6" />}
            </div>

            <div className="glass-panel p-6 md:p-8 card-hover" style={{
                backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                backgroundSize: '16px 16px',
              }}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-black text-foreground">{item.degree}</h3>
                  <h4 className="text-lg font-semibold text-primary mt-1">{item.institution}</h4>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground bg-secondary px-4 py-1.5 rounded-xl w-fit border border-border">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold">{item.year}</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                {item.description}
              </p>

              <div>
                <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider">Key Focus Areas:</h5>
                <div className="flex flex-wrap gap-2">
                  {item.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-xl border border-primary/20"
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

      <SignatureSection
        quote="Education is the synthesis of inquiry and architecture. My academic foundation provides the rigorous framework through which I approach complex engineering challenges and innovative system design."
      />
    </div>
  );
}
