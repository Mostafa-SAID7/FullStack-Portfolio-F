import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal, ChevronRight } from 'lucide-react';
import { useTypewriter } from '@/hooks/use-typewriter';
import { PERSONAL_INFO, SKILLS } from '@/lib/mock-data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90 } }
};

export default function Home() {
  const typedText = useTypewriter(PERSONAL_INFO.titles);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Hero */}
      <section className="py-20 md:py-32 flex flex-col lg:flex-row items-center justify-between gap-14">
        <motion.div
          className="flex-1 space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-primary/10 border border-primary/30 text-sm font-semibold text-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black leading-tight">
            Hi, I'm <span className="text-foreground">{PERSONAL_INFO.name}</span>
            <br />
            <span className="text-gradient h-[1.2em] inline-block">{typedText}</span>
            <span className="animate-pulse text-primary">_</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            {PERSONAL_INFO.bio}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/projects" className="btn-primary flex items-center gap-2 text-base px-7 py-3.5">
              View My Work <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="btn-outline flex items-center gap-2 text-base px-7 py-3.5">
              <Download className="w-4 h-4" /> Download CV
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="flex-1 relative max-w-md w-full flex flex-col gap-4"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-primary/5 rounded-3xl rotate-3 blur-2xl -z-10" />

          {/* Profile Image */}
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-2xl glass-panel">
            <img
              src="/profile.jpg"
              alt="M.Said"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Terminal Card below image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-full bg-background/80 backdrop-blur-md rounded-2xl p-4 border border-border font-mono text-sm text-primary shadow-xl glass-panel"
          >
            <div className="flex items-center gap-2 mb-3 text-muted-foreground">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-semibold tracking-wide">terminal</span>
              <div className="ml-auto flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
            </div>
            <p className="opacity-60 mb-1">~ % npm run dev</p>
            <p className="opacity-60 mb-1">{'>'} starting server...</p>
            <p className="text-green-400">{'>'} ready on port 3000</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border">
          {PERSONAL_INFO.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="flex flex-col items-center text-center p-6"
            >
              <span className="text-5xl md:text-6xl font-black text-primary mb-2">{stat.value}+</span>
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Tools and technologies I use to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8 max-w-4xl mx-auto">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-2.5"
            >
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-foreground">{skill.name}</span>
                <span className="text-primary font-bold">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/education" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-semibold text-sm">
            See my educational background <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
