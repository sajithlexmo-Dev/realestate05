'use client';

import React, { useState } from 'react';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import HeroSection from '@/components/HeroSection';
import StatsAndAbout from '@/components/StatsAndAbout';
import ProjectsCarousel from '@/components/ProjectsCarousel';
import FeaturedProperties from '@/components/FeaturedProperties';
import AmenitiesAndShowcase from '@/components/AmenitiesAndShowcase';
import TeamAndConsulting from '@/components/TeamAndConsulting';
import TestimonialsAndApp from '@/components/TestimonialsAndApp';
import BlogAndFooter from '@/components/BlogAndFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';

export default function HomePage() {
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />

      <main className="flex-1">
        <HeroSection />
        <StatsAndAbout />
        <ProjectsCarousel
          onSelectProject={(project) => setModal({ type: 'project', data: project })}
        />
        <FeaturedProperties />
        <AmenitiesAndShowcase
          onRequestVisit={() => setModal({ type: 'visit' })}
        />
        <TeamAndConsulting
          onRequestVisit={() => setModal({ type: 'visit' })}
        />
        <TestimonialsAndApp
          onOpenAppModal={() => setModal({ type: 'app' })}
        />
        <BlogAndFooter
          onOpenLegalNotice={(title) => setModal({ type: 'legal', title })}
        />
      </main>

      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenVisit={(prefillTitle) => setModal({ type: 'visit', prefillTitle })}
      />
    </div>
  );
}
