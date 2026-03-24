import { useState } from 'react';
import { useSEO } from '@/hooks/use-seo';
import { ChatWidget } from './components/ChatWidget';
import { Lightbox } from '@/components/ui/lightbox';
import { ProfileSidebar } from './components/ProfileSidebar';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ExperienceSection } from './components/ExperienceSection';

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useSEO({
    title: 'Full Stack Developer Portfolio',
    description: 'Full Stack Developer specializing in React, Next.js, Angular, and .NET. Building exceptional, accessible digital experiences. Available for freelance and full-time roles.',
    canonical: '/',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

        {/* ── LEFT: Content ── */}
        <div className="flex-1 min-w-0">
          <HeroSection onContactClick={() => setChatOpen(true)} onCvClick={() => setCvOpen(true)} />
          <StatsSection />
          <SkillsSection />
          <ServicesSection />
          <FeaturedProjects />
          <ExperienceSection />
        </div>

        {/* ── RIGHT: Sidebar ── */}
        <ProfileSidebar
          onContactClick={() => setChatOpen(true)}
          onCvClick={() => setCvOpen(true)}
        />
      </div>

      <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} />
      <Lightbox open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
