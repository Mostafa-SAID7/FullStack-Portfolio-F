import { memo, useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/use-translation';
import { PROJECTS } from '@/data';
import { fetchGitHubStats } from '@/lib/github-service';

export const StatsSection = memo(function StatsSection() {
  const { t } = useTranslation();
  const [gitStats, setGitStats] = useState<any>(null);

  useEffect(() => {
    fetchGitHubStats().then(setGitStats);
  }, []);

  const stats = useMemo(() => {
    // 1. Experience: Auto-increment from 2021
    const experienceYears = new Date().getFullYear() - 2021;
    
    // 2. Projects: From GitHub PR count
    const projectCount = gitStats?.prs || 156;
    
    // 3. Commits: GitHub dynamic commits
    const commitCount = gitStats?.commits || 1350;

    // 4. Clients: All unique projects in this app
    const clientCount = PROJECTS.length;

    return [
      { label: t('home.about.stats.experience') || "Years Experience", value: `${experienceYears}+` },
      { label: t('home.about.stats.projects') || "Active Projects", value: `${projectCount}+`, sub: "GitHub Activity" },
      { label: t('home.about.stats.commits') || "Total Commits",  value: `${(commitCount / 1000).toFixed(1)}k+`, sub: "Open Source" },
      { label: t('home.about.stats.clients') || "Happy Clients",  value: `${clientCount}+`, sub: "Project Count" },
    ];
  }, [gitStats, t]);

  return (
    <section className="py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="group relative flex flex-col items-center justify-center p-8 rounded-2xl border border-subtle overflow-hidden min-h-[140px] bg-dot-card transition-all duration-300 hover:border-primary/40 text-center"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-1 ring-inset ring-primary/30" />
            <span className="text-4xl md:text-5xl font-black text-primary leading-none mb-3 drop-shadow-sm">{stat.value}</span>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-black text-foreground uppercase tracking-wider">{stat.label}</span>
              {stat.sub && (
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{stat.sub}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
});
