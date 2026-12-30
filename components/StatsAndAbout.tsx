'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass, Building, TrendingUp } from 'lucide-react';
import { SITE_CONTENT, type AboutFeature } from '@/lib/site-data';

function FeatureIcon({ name }: { name: AboutFeature['iconName'] }) {
  switch (name) {
    case 'valuation':
      return <Compass className="w-7 h-7" aria-hidden="true" />;
    case 'management':
      return <Building className="w-7 h-7" aria-hidden="true" />;
    case 'investment':
      return <TrendingUp className="w-7 h-7" aria-hidden="true" />;
  }
}

export default function StatsAndAbout() {
  const { stats, about } = SITE_CONTENT;

  return (
    <>
      {/* KPI Stats Strip */}
      <section
        id="stats"
        aria-label="Portfolio Milestones"
        className="bg-[#B9C6D0] text-[#1A252E] py-12 lg:py-16"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="space-y-1.5">
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A252E] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-semibold tracking-[0.16em] text-[#2D3E4C]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-[#1A252E] text-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
                {about.heading}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {about.subheading}
              </p>
            </div>
            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Two Architectural Showcase Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden chamfer-card bg-[#121B22]">
              <Image
                src={about.leftImage}
                alt="Realar twilight concrete residence with reflective infinity pool"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden chamfer-card bg-[#121B22]">
              <Image
                src={about.rightImage}
                alt="Realar solar-integrated residence in natural stone and timber"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          {/* Editorial Statement + Advisor Seal */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 mb-12 border-b border-white/10">
            <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-white max-w-2xl text-balance">
              {about.statement}
            </p>

            {/* Circular Advisor Badge */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative w-24 h-24 rounded-full p-1.5 border border-[#EED37E]/60 bg-[#23313D]">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={about.badgeAvatar}
                    alt="Realar Senior Property Advisor"
                    fill
                    sizes="96px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="text-xs leading-relaxed text-slate-300">
                <div className="font-semibold text-white">Realar Advisory</div>
                <div>20+ Years Experience</div>
              </div>
            </div>
          </div>

          {/* 3 Service Pillars with Hover-Flip Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {about.features.map((feature) => (
              <div
                key={feature.id}
                tabIndex={0}
                className="group focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-lg p-1"
              >
                <div className="flip-perspective w-14 h-14 mb-5">
                  <div className="flip-inner relative w-full h-full">
                    {/* Front Face */}
                    <div
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 rounded-xl border border-white/25 bg-[#23313D] text-white flex items-center justify-center"
                    >
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    {/* Back Face (Visible on Hover Flip) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="absolute inset-0 rounded-xl border border-[#EED37E] bg-[#EED37E] text-[#162028] flex items-center justify-center shadow-lg"
                    >
                      <FeatureIcon name={feature.iconName} />
                    </div>
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-[#EED37E] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
