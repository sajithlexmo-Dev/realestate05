'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Phone,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import { getCarouselWindow, nextCarouselIndex, prevCarouselIndex } from '@/lib/realar-logic';

export default function TeamShowcaseGrid({
  heading = 'Our Team Member',
  subheading = 'Dedicated residential specialists with deep architectural knowledge and discreet client representation.',
  ctaLabel = 'View All Members',
}: {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
}) {
  const { team } = SITE_CONTENT;
  const [startIndex, setStartIndex] = useState(0);
  const [showAllMembers, setShowAllMembers] = useState(false);

  const visibleTeam = showAllMembers
    ? team
    : getCarouselWindow(team, startIndex, 3);

  return (
    <>
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            {heading}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {subheading}
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setShowAllMembers((prev) => !prev)}
            className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>{showAllMembers ? 'Show Featured 03' : ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Team Member Cards — Hover Reveals Frosted Overlay & 5 Social Icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {visibleTeam.map((member) => (
          <article
            key={member.id}
            tabIndex={0}
            className="group relative h-[390px] chamfer-card overflow-hidden bg-[#121B22] focus-visible:outline-2 focus-visible:outline-[#EED37E]"
          >
            <Image
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              referrerPolicy="no-referrer"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />

            {/* Default Bottom Info Bar (Fades out on Hover) */}
            <div className="absolute inset-x-4 bottom-4 z-10 chamfer-card-sm bg-[#23313D]/85 backdrop-blur-md px-5 py-3.5 flex items-center justify-between transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2 group-focus-within:opacity-0">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-300">{member.role}</p>
              </div>
              <a
                href={`tel:${member.phone.replace(/\s+/g, '')}`}
                aria-label={`Call ${member.name}`}
                className="w-10 h-10 rounded-full bg-[#EED37E] text-[#162028] flex items-center justify-center shrink-0"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            {/* Hover Full Frosted Panel with Top Name/Phone & Bottom 5 Social Icons */}
            <div className="absolute inset-3.5 z-20 chamfer-card-sm bg-[#23313D]/90 backdrop-blur-md p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs text-slate-200 mt-0.5">{member.role}</p>
                </div>
                <a
                  href={`tel:${member.phone.replace(/\s+/g, '')}`}
                  aria-label={`Call ${member.name} directly`}
                  className="w-10 h-10 rounded-full bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] flex items-center justify-center shrink-0 transition-transform hover:scale-105"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>

              {/* 5 Circular Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href={member.socials.facebook}
                  aria-label={`${member.name} on Facebook`}
                  className="w-9 h-9 rounded-full border border-white/40 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={member.socials.twitter}
                  aria-label={`${member.name} on Twitter`}
                  className="w-9 h-9 rounded-full border border-white/40 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
                <a
                  href={member.socials.linkedin}
                  aria-label={`${member.name} on LinkedIn`}
                  className="w-9 h-9 rounded-full border border-white/40 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={member.socials.instagram}
                  aria-label={`${member.name} on Instagram`}
                  className="w-9 h-9 rounded-full border border-white/40 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={member.socials.youtube}
                  aria-label={`${member.name} on YouTube`}
                  className="w-9 h-9 rounded-full border border-white/40 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Carousel Pagination */}
      {!showAllMembers && (
        <div className="flex items-center justify-between mt-8">
          <button
            type="button"
            onClick={() => setStartIndex((prev) => prevCarouselIndex(prev, team.length))}
            aria-label="Previous team members"
            className="w-10 h-10 rounded-full border border-white/25 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="hidden sm:block flex-1 mx-6 h-[1px] bg-white/15" />
          <button
            type="button"
            onClick={() => setStartIndex((prev) => nextCarouselIndex(prev, team.length))}
            aria-label="Next team members"
            className="w-10 h-10 rounded-full border border-white/25 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
