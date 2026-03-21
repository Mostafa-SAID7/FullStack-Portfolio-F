import { useState } from 'react';
import { Link, useParams } from 'wouter';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import {
  Heart, Share2, Eye, MessageCircle, ExternalLink,
  Github, ChevronRight, ArrowLeft
} from 'lucide-react';
import { PROJECTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find(p => p.slug === slug);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(project?.likes ?? 0);
  const [activeCategory, setActiveCategory] = useState(0);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl font-black text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-6">Project Not Found</h2>
        <Link href="/projects" className="btn-primary flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>
    );
  }

  const handleLike = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount(prev => next ? prev + 1 : prev - 1);
    if (next) {
      toast.success(`Liked "${project.title}"`, { description: 'Thanks for the love!' });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    toast.success('Link copied to clipboard!', { description: 'Share this project with others.' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24">

      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6"
      >
        <Link href="/projects" className="hover:text-primary transition-colors">Projects</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground">{project.title}</span>
      </motion.nav>

      {/* Header row: categories + status */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
      >
        {/* Category tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {project.categories.map((cat, i) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(i)}
              className={cn(
                "px-4 py-1.5 text-xs font-black tracking-widest uppercase rounded-xl border transition-all duration-200",
                i === activeCategory
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status badges */}
        <div className="flex items-center gap-2">
          <span className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold tracking-wider rounded-xl border",
            project.status === "Completed"
              ? "border-blue-500/40 text-blue-400 bg-blue-500/10"
              : "border-yellow-500/40 text-yellow-400 bg-yellow-500/10"
          )}>
            <span className={cn("w-1.5 h-1.5 rounded-full", project.status === "Completed" ? "bg-blue-400" : "bg-yellow-400")} />
            {project.status}
          </span>
        </div>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6"
      >
        {project.title}
      </motion.h1>

      {/* Main image */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="relative w-full aspect-video rounded-2xl overflow-hidden glass-panel mb-8 bg-gradient-to-br from-primary/20 to-primary/5"
      >
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-9xl font-black text-primary/10">{project.id.toString().padStart(2,'0')}</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
      </motion.div>

      {/* Engagement row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-4 mb-10"
      >
        <button
          onClick={handleLike}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold transition-all duration-200",
            liked
              ? "bg-primary/10 border-primary/40 text-primary"
              : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
          )}
        >
          <Heart className={cn("w-4 h-4", liked && "fill-primary")} />
          {likeCount}
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-muted-foreground text-sm font-bold hover:border-primary/40 hover:text-primary transition-all duration-200"
        >
          <Share2 className="w-4 h-4" /> Share
        </button>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Eye className="w-4 h-4" /> {project.views} views
        </span>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MessageCircle className="w-4 h-4" /> {project.comments} comments
        </span>
        <div className="ml-auto flex items-center gap-2">
          <a href={project.githubUrl} className="flex items-center gap-1.5 text-xs font-black text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-xl border border-border hover:border-foreground/30">
            <Github className="w-4 h-4" /> Source
          </a>
          <a href={project.liveUrl} className="flex items-center gap-1.5 text-xs font-black text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-xl border border-primary/40 hover:border-primary bg-primary/5">
            <ExternalLink className="w-4 h-4" /> Live Demo
          </a>
        </div>
      </motion.div>

      {/* Two-column layout */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="grid md:grid-cols-3 gap-8"
      >
        {/* Long description */}
        <div className="md:col-span-2 glass-panel p-6 md:p-8">
          <h2 className="text-lg font-black uppercase tracking-widest text-muted-foreground mb-4">Project Overview</h2>
          <p className="text-foreground leading-relaxed text-base">{project.longDescription}</p>
        </div>

        {/* Meta sidebar */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel p-5">
            <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Project Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground font-semibold">Status</span>
                <span className={cn("font-black", project.status === "Completed" ? "text-blue-400" : "text-yellow-400")}>
                  {project.status}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground font-semibold">Year</span>
                <span className="text-foreground font-black">{project.year}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground font-semibold">Phase</span>
                <span className="text-foreground font-black">{project.phase}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground font-semibold">Type</span>
                <span className="text-primary font-black">{project.type}</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5">
            <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="px-3 py-1 text-xs font-bold bg-primary/10 text-primary rounded-xl border border-primary/20">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Back link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-16 pt-8 border-t border-border"
      >
        <Link href="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Back to All Projects
        </Link>
      </motion.div>
    </div>
  );
}
