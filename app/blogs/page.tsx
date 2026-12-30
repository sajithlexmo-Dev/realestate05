'use client';

import React, { Suspense, useState } from 'react';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import BlogListPageContent from '@/components/BlogListPageContent';
import SiteFooter from '@/components/SiteFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';

export default function BlogsPage() {
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="bg-[#B9C6D0] text-[#1A252E] py-32 text-center text-sm font-medium">
              Loading articles...
            </div>
          }
        >
          <BlogListPageContent />
        </Suspense>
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
