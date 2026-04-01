import { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'wouter';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Share2, Eye, MessageCircle, ExternalLink,
  Github, ChevronRight, ArrowLeft, ChevronDown,
} from 'lucide-react';
import { PROJECTS, getProject, getProjectDetails, type ProjectDetails } from '@/data/projects';
import type { Project } from '@/types/project';
import { PROJECT_COMMENTS } from '@/data/comments';
import { getRelatedProjects } from '@/lib/project-utils';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { useSEO } from '@/hooks/use-seo';
import { TabNav } from '@/components/ui/tab-nav';

import { WireframePanel } from './components/WireframePanel';
import { BasePanel } from './components/BasePanel';
import { SketchPanel, getSections } from './components/SketchPanel';
import { OverviewCard } from './components/OverviewCard';
import { ProjectSidebar } from './components/ProjectSidebar';
import { RelatedProjects } from './components/RelatedProjects';
import { CommentsSection } from './components/CommentsSection';
import { ProjectLightbox } from './components/ProjectLightbox';
import { FeaturesModal, ChangelogModal, UpdatesModal } from './components/DetailModals';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const { t, getLocalized } = useTranslation();
  
  // Start with summary if available, then load full project
  const summary = PROJECTS.find(p => p.slug === slug);
  const [project, setProject] = useState<Project | null>(null);
  const [isProjectLoading, setIsProjectLoading] = useState(true);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeImageTab, setActiveImageTab] = useState(0);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [featuresModalOpen, setFeaturesModalOpen] = useState(false);
  const [changelogModalOpen, setChangelogModalOpen] = useState(false);
  const [updatesModalOpen, setUpdatesModalOpen] = useState(false);

  const IMAGE_TABS = [t('projects.details.tabProduction'), t('projects.details.tabWireframe'), t('projects.details.tabBase'), t('projects.details.tabSketching')];
  const BASE_TABS  = [t('projects.details.tabLogo'), t('projects.details.tabPalette'), t('projects.details.tabTypography'), t('projects.details.tabSpacing')];
  const [activeBaseTab, setActiveBaseTab] = useState(0);
  const [activeWireframePage, setActiveWireframePage] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  // New state for lazy-loaded details
  const [details, setDetails] = useState<ProjectDetails | null>(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setIsProjectLoading(true);
    setIsDetailsLoading(true);
    
    // Load full project (summary + basic details)
    getProject(slug).then(data => {
      setProject(data);
      if (data) setLikeCount(data.likes);
      setIsProjectLoading(false);
    });

    // Load deep details (features, changelog, etc.)
    getProjectDetails(slug).then(data => {
      setDetails(data);
      setIsDetailsLoading(false);
    });
  }, [slug]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) setShareOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setLightboxIdx(p => (p + 1) % (project?.gallery.length ?? 1));
      if (e.key === 'ArrowLeft')  setLightboxIdx(p => (p - 1 + (project?.gallery.length ?? 1)) % (project?.gallery.length ?? 1));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxOpen, project?.gallery.length]);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  const wireframe = details?.wireframe ?? { tools: ['Figma'], pages: ['Home', 'Settings'] };

  useSEO({
    title: project ? getLocalized(project.title) : summary ? getLocalized(summary.title) : 'Project',
    description: project ? getLocalized(project.description) : summary ? getLocalized(summary.description) : undefined,
    canonical: slug ? `/projects/${slug}` : undefined,
    ogImage: project?.image ? `/${project.image}` : summary?.image ? `/${summary.image}` : undefined,
  });
  const [activeSketchSection, setActiveSketchSection] = useState(0);
  const sketchSections = getSections(wireframe.pages[0] ?? 'Dashboard');

  if (isProjectLoading && !summary) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4" />
        <h2 className="text-xl font-bold opacity-50">{t('common.loading')}</h2>
      </div>
    );
  }

  const effectiveProject = project || summary;

  if (!effectiveProject) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl font-black text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-6">{t('projects.details.notFound')}</h2>
        <Link href="/projects" className="btn-primary flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> {t('projects.details.backToProjects')}
        </Link>
      </div>
    );
  }

  const comments = PROJECT_COMMENTS[effectiveProject.id] ?? [];
  const related = getRelatedProjects(effectiveProject, PROJECTS, 2);
  const { features, changelog, updates } = details ?? { features: [], changelog: [], updates: [] };

  const handleLike = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount(prev => next ? prev + 1 : prev - 1);
    if (next) toast.success(`Liked "${getLocalized(effectiveProject.title)}"`, { description: t('projects.details.likedProject') });
  };

  const shareUrl   = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = getLocalized(effectiveProject.title);

  const shareOptions = [
    { label: 'X / Twitter', id: 'twitter', icon: '𝕏',  action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`, '_blank') },
    { label: 'LinkedIn',    id: 'linkedin', icon: 'in', action: () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank') },
    { label: 'Facebook',    id: 'facebook', icon: 'f',  action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank') },
    { label: 'WhatsApp',    id: 'whatsapp', icon: '💬', action: () => window.open(`https://wa.me/?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`, '_blank') },
    { label: t('common.copy'), id: 'copy', icon: '🔗', action: () => { navigator.clipboard.writeText(shareUrl).catch(() => {}); toast.success(t('projects.details.linkCopied')); setShareOpen(false); } },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24">

      {/* Breadcrumb + Back */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <nav className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground min-w-0">
          <Link href="/projects" className="hover:text-primary transition-colors shrink-0">{t('projects.title')}</Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-foreground truncate">{getLocalized(effectiveProject.title)}</span>
        </nav>
        <Link href="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest shrink-0">
          <ArrowLeft className="w-4 h-4" /> {t('common.back')} {t('projects.allProjects')}
        </Link>
      </motion.div>

      {/* Title + Status */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">{getLocalized(effectiveProject.title)}</h1>
        <span className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold tracking-wider rounded-xl border shrink-0",
           effectiveProject.status === "Completed" ? "border-blue-500/40 text-blue-400 bg-blue-500/10" : "border-yellow-500/40 text-yellow-400 bg-yellow-500/10"
        )}>
          <span className={cn("w-1.5 h-1.5 rounded-full", effectiveProject.status === "Completed" ? "bg-blue-400" : "bg-yellow-400")} />
          {effectiveProject.status === 'Completed' ? t('projects.details.statusCompleted') : t('projects.details.statusInProgress')}
        </span>
      </motion.div>

      {/* Image section */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="mb-8">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 mb-3">
          <div className="flex flex-col md:flex-row flex-wrap md:items-center gap-2">
            {effectiveProject.categories?.map((cat, i) => (
              <button key={cat} onClick={() => setActiveCategory(i)}
                className={cn("px-4 py-1.5 text-xs font-black tracking-widest uppercase rounded-xl border transition-all duration-200",
                  i === activeCategory ? "bg-primary text-primary-foreground border-primary" : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground")}>
                {cat}
              </button>
            ))}
            <span className="px-4 py-1.5 text-xs font-black tracking-widest uppercase rounded-xl border bg-transparent text-muted-foreground border-border">
              {(project?.architecture) || "---"}
            </span>
            {effectiveProject.context === 'Apptunix' ? (
              <a href="https://www.apptunix.com" target="_blank" rel="noopener noreferrer"
                 className="px-4 py-1.5 text-xs font-black tracking-widest uppercase rounded-xl border bg-transparent text-primary hover:bg-primary/5 border-primary/40 hover:border-primary transition-all duration-200">
                {effectiveProject.context}
              </a>
            ) : (
              <span className="px-4 py-1.5 text-xs font-black tracking-widest uppercase rounded-xl border bg-transparent text-muted-foreground border-border">
                {effectiveProject.context}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <TabNav tabs={IMAGE_TABS} active={activeImageTab} onChange={setActiveImageTab} />
            <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase opacity-50 shrink-0">
              {activeGalleryIdx + 1} / {project?.gallery.length || summary?.image ? 1 : 0}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 h-[320px] sm:h-[480px]">
          {/* Main image */}
          <div className={cn("relative sm:flex-[2] rounded-2xl overflow-hidden glass-panel bg-gradient-to-br from-primary/20 to-primary/5 w-full h-full bg-dot-pattern",
              activeImageTab === 0 && "cursor-pointer")}
            onClick={() => { if (activeImageTab === 0) { setLightboxIdx(activeGalleryIdx); setLightboxOpen(true); } }}>
            <AnimatePresence mode="wait">
              <motion.div key={`${activeImageTab}-${activeGalleryIdx}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="w-full h-full flex flex-col">
                {activeImageTab === 1 ? (
                  <WireframePanel tools={wireframe.tools} activeWireframePage={activeWireframePage} />
                ) : activeImageTab === 2 ? (
                  <BasePanel activeBaseTab={activeBaseTab} projectTitle={getLocalized(effectiveProject.title)} />
                ) : activeImageTab === 3 ? (
                  <SketchPanel sections={sketchSections} activeSection={activeSketchSection} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    {project ? (
                      <img src={`/${project.gallery[activeGalleryIdx]}`}
                        alt={`${getLocalized(project.title)} screenshot ${activeGalleryIdx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy" />
                    ) : summary ? (
                      <img src={`/${summary.image}`}
                        alt={getLocalized(summary.title)}
                        className="w-full h-full object-cover animate-pulse"
                        loading="lazy" />
                    ) : null}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Sub-tab nav for wireframe/base/sketch */}
          {activeImageTab === 1 && (
            <div className="flex sm:flex-col flex-row gap-2 sm:flex-[1] h-full min-w-0 overflow-x-auto sm:overflow-x-visible">
              {wireframe.pages.slice(0, 3).map((page, i) => (
                <button key={page} onClick={() => setActiveWireframePage(i)}
                  className={cn("shrink-0 sm:flex-1 min-h-[2.5rem] rounded-xl border-2 transition-all duration-200 flex items-center justify-center text-xs font-black tracking-widest uppercase px-3",
                    i === activeWireframePage ? "border-primary text-primary bg-primary/10" : "border-border text-muted-foreground hover:border-primary/40")}>
                  {page}
                </button>
              ))}
            </div>
          )}
          {activeImageTab === 2 && (
            <div className="flex sm:flex-col flex-row gap-2 sm:flex-[1] h-full min-w-0 overflow-x-auto sm:overflow-x-visible">
              {BASE_TABS.map((tab, i) => (
                <button key={tab} onClick={() => setActiveBaseTab(i)}
                  className={cn("shrink-0 sm:flex-1 min-h-[2.5rem] rounded-xl border-2 transition-all duration-200 flex items-center justify-center text-xs font-black tracking-widest uppercase px-3",
                    i === activeBaseTab ? "border-primary text-primary bg-primary/10" : "border-border text-muted-foreground hover:border-primary/40")}>
                  {tab}
                </button>
              ))}
            </div>
          )}
          {activeImageTab === 3 && (
            <div className="flex sm:flex-col flex-row gap-2 sm:flex-[1] h-full min-w-0 overflow-x-auto sm:overflow-x-visible">
              {sketchSections.map((sec, i) => (
                <button key={sec} onClick={() => setActiveSketchSection(i)}
                  className={cn("shrink-0 sm:flex-1 rounded-xl border-2 transition-all duration-200 flex items-center justify-center text-[10px] font-black tracking-widest uppercase py-2 px-3",
                    i === activeSketchSection ? "border-primary text-primary bg-primary/10" : "border-border text-muted-foreground hover:border-primary/40")}>
                  {sec}
                </button>
              ))}
            </div>
          )}
          {activeImageTab === 0 && (
            <div className="flex sm:flex-col flex-row gap-2 sm:flex-[1] h-full min-w-0 overflow-x-auto sm:overflow-x-visible">
              {(project?.gallery || [])
                .map((_, idx) => idx)
                .filter(idx => idx !== activeGalleryIdx)
                .slice(0, 3)
                .map((galleryIdx) => (
                  <button key={galleryIdx}
                    onClick={() => { setActiveGalleryIdx(galleryIdx); setActiveImageTab(0); }}
                    className={cn(
                      "shrink-0 sm:flex-1 rounded-xl overflow-hidden border-2 transition-all duration-200 relative cursor-pointer",
                      "border-border opacity-60 hover:opacity-100 hover:border-primary/40 bg-dot-skeleton bg-secondary/30"
                    )}>
                    {project?.gallery?.[galleryIdx] ? (
                      <img
                        src={`/${project.gallery[galleryIdx]}`}
                        alt={`${getLocalized(project.title)} ${galleryIdx + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-black text-primary/10">—</span>
                      </div>
                    )}
                  </button>
                ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Engagement row */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="flex flex-wrap items-center gap-3 mb-10">
        <button onClick={handleLike}
          className={cn("flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold transition-all duration-200",
            liked ? "bg-primary/10 border-primary/40 text-primary" : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary")}>
          <Heart className={cn("w-4 h-4", liked && "fill-primary")} /> {likeCount}
        </button>
        <div className="relative" ref={shareRef}>
          <button onClick={() => setShareOpen(v => !v)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-muted-foreground text-sm font-bold hover:border-primary/40 hover:text-primary transition-all duration-200">
            <Share2 className="w-4 h-4" /> {t('projects.details.share')} <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", shareOpen && "rotate-180")} />
          </button>
          <AnimatePresence>
            {shareOpen && (
              <motion.div initial={{ opacity: 0, y: -6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }} transition={{ duration: 0.15 }}
                className="absolute left-0 top-full mt-2 z-50 min-w-[170px] bg-background rounded-2xl border border-border shadow-2xl overflow-hidden">
                {shareOptions.map(opt => (
                  <button key={opt.label} onClick={() => { opt.action(); if (opt.id !== 'copy') setShareOpen(false); }}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/10 hover:text-primary transition-colors text-left">
                    <span className="text-base w-5 text-center">{opt.icon}</span> {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Eye className="w-4 h-4" /> {effectiveProject.views} {t('projects.details.views')}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MessageCircle className="w-4 h-4" /> {comments.length} {t('projects.details.comments')}
        </span>
        <div className="flex items-center gap-2 sm:ml-auto w-full sm:w-auto">
          <a href={project?.githubUrl || "#"} target="_blank" rel="noopener noreferrer"
            className={cn("flex items-center gap-1.5 text-xs font-black transition-colors px-3 py-1.5 rounded-xl border border-border",
              !project ? "opacity-30 cursor-not-allowed" : "text-muted-foreground hover:text-foreground hover:border-foreground/30")}>
            <Github className="w-4 h-4" /> {t('projects.details.source')}
          </a>
          <a href={project?.liveUrl || "#"} target="_blank" rel="noopener noreferrer"
            className={cn("flex items-center gap-1.5 text-xs font-black transition-colors px-3 py-1.5 rounded-xl border",
              !project ? "opacity-30 cursor-not-allowed border-muted-foreground/30" : "text-primary hover:text-primary/80 border-primary/40 hover:border-primary bg-primary/5")}>
            <ExternalLink className="w-4 h-4" /> {t('projects.details.liveDemo')}
          </a>
        </div>
      </motion.div>

      {/* Overview + Sidebar */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <OverviewCard
          isDark={isDark}
          isLoading={isDetailsLoading || isProjectLoading}
          longDescription={project?.longDescription || effectiveProject.description}
          features={features}
          changelog={changelog}
          updates={updates}
          onShowFeatures={() => setFeaturesModalOpen(true)}
          onShowChangelog={() => setChangelogModalOpen(true)}
          onShowUpdates={() => setUpdatesModalOpen(true)}
        />
        <ProjectSidebar project={effectiveProject as any} isDark={isDark} />
      </motion.div>

      <RelatedProjects related={related} isDark={isDark} />
      <CommentsSection comments={comments} isDark={isDark} />

      {/* Lightbox */}
      <ProjectLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        gallery={project?.gallery || [effectiveProject.image]}
        activeIdx={lightboxIdx}
        onPrev={() => setLightboxIdx(p => (p - 1 + (project?.gallery.length || 1)) % (project?.gallery.length || 1))}
        onNext={() => setLightboxIdx(p => (p + 1) % (project?.gallery.length || 1))}
        onDotClick={setLightboxIdx}
        projectTitle={getLocalized(effectiveProject.title)}
      />

      {/* Modals */}
      <FeaturesModal  open={featuresModalOpen}  onClose={() => setFeaturesModalOpen(false)}  isDark={isDark} features={features} />
      <ChangelogModal open={changelogModalOpen} onClose={() => setChangelogModalOpen(false)} isDark={isDark} changelog={changelog} />
      <UpdatesModal   open={updatesModalOpen}   onClose={() => setUpdatesModalOpen(false)}   isDark={isDark} updates={updates} />

    </div>
  );
}
