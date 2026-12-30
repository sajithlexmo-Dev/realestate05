'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import PropertyDetailContent from '@/components/PropertyDetailContent';
import SiteFooter from '@/components/SiteFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';
import { useRealarStore } from '@/lib/use-realar-store';

export default function SinglePropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { properties, hydrated } = useRealarStore();
  const property = properties.find((item) => item.id === id);
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />
      <main className="flex-1">
        {property ? (
          <PropertyDetailContent
            property={property}
            onScheduleVisit={(title) => setModal({ type: 'visit', prefillTitle: title })}
          />
        ) : !hydrated ? (
          <section className="bg-[#B9C6D0] text-[#1A252E] py-24">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 text-center">
              <div className="h-8 w-64 mx-auto rounded-lg bg-[#1A252E]/15 animate-pulse" />
            </div>
          </section>
        ) : (
          <section className="bg-[#B9C6D0] text-[#1A252E] py-24">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 text-center space-y-5">
              <h1 className="font-display text-3xl sm:text-4xl font-bold">
                Property Not Found
              </h1>
              <p className="text-sm text-[#2F404E] max-w-md mx-auto">
                The residence listing you requested is unavailable or has been archived.
              </p>
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white text-xs font-semibold px-6 py-3 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Properties</span>
              </Link>
            </div>
          </section>
        )}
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
