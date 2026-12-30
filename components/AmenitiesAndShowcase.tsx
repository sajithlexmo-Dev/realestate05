'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Trees,
  Waves,
  Dog,
  Trophy,
  Car,
  Dumbbell,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SITE_CONTENT, type AmenityItem } from '@/lib/site-data';
import { nextCarouselIndex, prevCarouselIndex, getCarouselWindow } from '@/lib/realar-logic';

function AmenityIcon({ name }: { name: AmenityItem['iconName'] }) {
  switch (name) {
    case 'rooftop':
      return <Trees className="w-8 h-8" aria-hidden="true" />;
    case 'pool':
      return <Waves className="w-8 h-8" aria-hidden="true" />;
    case 'pet':
      return <Dog className="w-8 h-8" aria-hidden="true" />;
    case 'playground':
      return <Trophy className="w-8 h-8" aria-hidden="true" />;
    case 'parking':
      return <Car className="w-8 h-8" aria-hidden="true" />;
    case 'fitness':
      return <Dumbbell className="w-8 h-8" aria-hidden="true" />;
  }
}

export default function AmenitiesAndShowcase({
  onRequestVisit,
}: {
  onRequestVisit: () => void;
}) {
  const { amenities, modernApartment } = SITE_CONTENT;
  const [startIndex, setStartIndex] = useState(0);
  const visibleAmenities = getCarouselWindow(amenities, startIndex, 6);

  return (
    <section id="services" className="bg-[#B9C6D0] text-[#1A252E] py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Realar Amenities Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A252E] mb-3">
            Realar Amenities
          </h2>
          <p className="text-sm sm:text-base text-[#2F404E] leading-relaxed">
            Private residential wellness, manicured sky gardens, and architectural conveniences curated for daily calm.
          </p>
        </div>

        {/* 6 Amenity Cards — Hover Flips Icon & Reveals Background Image (Reference Image 4) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {visibleAmenities.map((item) => (
            <div
              key={item.id}
              tabIndex={0}
              className="group relative h-[220px] chamfer-card-sm bg-[#1A252E] text-white overflow-hidden flex flex-col items-center justify-between py-7 px-4 text-center transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A252E]"
            >
              {/* Hover Background Photo Reveal */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500">
                <Image
                  src={item.hoverImage}
                  alt=""
                  fill
                  sizes="220px"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${item.imagePosition ?? 'object-center'} scale-105 group-hover:scale-100 transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-[#101920]/65" />
              </div>

              {/* 3D Flipping Icon */}
              <div className="relative z-10 flip-perspective w-14 h-14">
                <div className="flip-inner relative w-full h-full">
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 flex items-center justify-center text-white"
                  >
                    <AmenityIcon name={item.iconName} />
                  </div>
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 flex items-center justify-center text-[#EED37E]"
                  >
                    <AmenityIcon name={item.iconName} />
                  </div>
                </div>
              </div>

              {/* Vertical Hairline Connector */}
              <span
                aria-hidden="true"
                className="relative z-10 w-[1px] h-10 bg-white/30 group-hover:bg-[#EED37E]/80 transition-colors"
              />

              {/* Label */}
              <div className="relative z-10">
                <h3 className="font-display text-sm font-semibold text-white tracking-wide">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Amenities Carousel Controls */}
        <div className="flex items-center justify-between mt-7 mb-16">
          <button
            type="button"
            onClick={() => setStartIndex((prev) => prevCarouselIndex(prev, amenities.length))}
            aria-label="Previous amenities"
            className="w-10 h-10 rounded-full border border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="hidden sm:block flex-1 mx-6 h-[1px] bg-[#1A252E]/15" />
          <button
            type="button"
            onClick={() => setStartIndex((prev) => nextCarouselIndex(prev, amenities.length))}
            aria-label="Next amenities"
            className="w-10 h-10 rounded-full border border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Take A Look At Our Modern Apartment Showcase Card */}
        <div className="bg-[#DCE4EA] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E] leading-tight mb-4 text-balance">
                {modernApartment.heading}
              </h3>
              <p className="text-sm text-[#324352] leading-relaxed mb-7">
                {modernApartment.description}
              </p>
              <button
                type="button"
                onClick={onRequestVisit}
                className="inline-flex items-center gap-2.5 bg-[#1A252E] hover:bg-[#273744] text-white font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1A252E]"
              >
                <span>Request A Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-[#1A252E]/10">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#1A252E]/20">
                  <Image
                    src={modernApartment.ceoAvatar}
                    alt={modernApartment.ceoName}
                    fill
                    sizes="44px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#1A252E]">
                    {modernApartment.ceoName}
                  </div>
                  <div className="text-xs text-[#435666]">{modernApartment.ceoRole}</div>
                </div>
              </div>
              <span className="font-display italic text-lg text-[#2C3D4B]/70 select-none">
                B. Smith
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-3 sm:p-4">
            <div className="relative min-h-[280px] sm:min-h-[360px] lg:h-full chamfer-card overflow-hidden bg-[#1A252E]">
              <Image
                src={modernApartment.image}
                alt="Modern luxury villa pool and glass architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
