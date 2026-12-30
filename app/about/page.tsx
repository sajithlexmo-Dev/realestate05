'use client';

import React, { useState } from 'react';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import AboutPageContent from '@/components/AboutPageContent';
import SiteFooter from '@/components/SiteFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';

export default function AboutPage() {
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />

      <main className="flex-1">
        <AboutPageContent onRequestVisit={() => setModal({ type: 'visit' })} />
        <SiteFooter onOpenLegalNotice={(title) => setModal({ type: 'legal', title })} />
      </main>

      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenVisit={(prefillTitle) => setModal({ type: 'visit', prefillTitle })}
      />
    </div>
  );
}
