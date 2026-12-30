'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import TeamShowcaseGrid from './TeamShowcaseGrid';

export default function TeamAndConsulting({
  onRequestVisit,
}: {
  onRequestVisit: () => void;
}) {
  const { consulting } = SITE_CONTENT;

  return (
    <section id="team" className="bg-[#1A252E] text-white py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <TeamShowcaseGrid
          heading="Our Team Member"
          subheading="Dedicated residential specialists with deep architectural knowledge and discreet client representation."
          ctaLabel="View All Members"
        />

        {/* Buying & Selling Split Section */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-72 sm:h-80 chamfer-card overflow-hidden bg-[#121B22]">
            <Image
              src={consulting.image}
              alt="Sunlit interior consultation lounge"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5 lg:pl-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">
              {consulting.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              {consulting.description}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onRequestVisit}
                className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
