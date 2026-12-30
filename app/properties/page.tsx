'use client';

import React, { useState } from 'react';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import PropertiesCatalogContent from '@/components/PropertiesCatalogContent';
import SiteFooter from '@/components/SiteFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';

export default function PropertiesPage() {
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />
      <main className="flex-1">
        <PropertiesCatalogContent />
      </main>
      <SiteFooter onOpenLegalNotice={(title) => setModal({ type: 'legal', title })} />
      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenVisit={(prefillTitle) => setModal({ type: 'visit', prefillTitle })}
      />
    </div>
  );
}
