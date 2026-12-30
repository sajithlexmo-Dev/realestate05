'use client';

import React, { useState } from 'react';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import ContactPageContent from '@/components/ContactPageContent';
import SiteFooter from '@/components/SiteFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';

export default function ContactPage() {
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />

      <main className="flex-1">
        <ContactPageContent />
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
