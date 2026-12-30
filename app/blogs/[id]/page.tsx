'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import NavbarAndDrawer from '@/components/NavbarAndDrawer';
import BlogDetailPageContent from '@/components/BlogDetailPageContent';
import SiteFooter from '@/components/SiteFooter';
import InteractiveModals, { type ActiveModal } from '@/components/InteractiveModals';
import { useRealarStore } from '@/lib/use-realar-store';

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [modal, setModal] = useState<ActiveModal>(null);
  const store = useRealarStore();

  const post = store.blogs.find((b) => b.id === id) ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-[#1A252E]">
      <NavbarAndDrawer />

      <main className="flex-1">
        {post ? (
          <BlogDetailPageContent key={post.id} post={post} />
        ) : !store.hydrated ? (
          <section className="bg-[#B9C6D0] text-[#1A252E] py-28 text-center px-6">
            <div className="max-w-md mx-auto text-sm text-[#2F404E]">Loading article...</div>
          </section>
        ) : (
          <section className="bg-[#B9C6D0] text-[#1A252E] py-28 text-center px-6">
            <div className="max-w-md mx-auto space-y-4">
              <h1 className="font-display text-3xl font-bold">Article Not Found</h1>
              <p className="text-sm text-[#2F404E]">
                The requested architectural story is unavailable or has moved.
              </p>
              <Link
                href="/blogs"
                className="inline-flex items-center justify-center rounded-full bg-[#1A252E] text-white text-xs font-semibold px-6 py-3"
              >
                Back to Latest News
              </Link>
            </div>
          </section>
        )}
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
