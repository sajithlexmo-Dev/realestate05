'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BedDouble, Bath, Maximize2, Star } from 'lucide-react';
import { formatPropertyPrice, getLatestProperties } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';

export default function FeaturedProperties() {
  const { properties } = useRealarStore();
  const displayed = getLatestProperties(properties, 4);

  return (
    <section id="properties" className="bg-[#1A252E] text-white py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              Featured Property
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Showing the latest 04 curated architectural residences from our active portfolio.
            </p>
          </div>
          <div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>All Properties</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Alternating Property Rows */}
        <div className="divide-y divide-white/10">
          {displayed.map((property, index) => {
            const imageOnRight = index % 2 === 0;
            return (
              <article
                key={property.id}
                className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Text Column */}
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#EED37E]">
                    <span className="tabular-nums">{property.code}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span className="text-slate-300">{property.category}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span className="text-slate-400">{property.location}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span
                      className={
                        property.purpose === 'Sold' ? 'text-rose-300 font-semibold' : 'text-[#EED37E]'
                      }
                    >
                      {property.purpose}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    {property.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
                    {property.description}
                  </p>

                  {/* Price & Rating */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="font-display text-2xl font-bold text-white tabular-nums">
                      {formatPropertyPrice(property.price)}
                    </div>
                    <div
                      className="flex items-center gap-1.5 text-sm text-slate-200 tabular-nums"
                      aria-label={`Rated ${property.rating.toFixed(1)} out of 5`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx < Math.round(property.rating)
                              ? 'fill-[#EED37E] text-[#EED37E]'
                              : 'text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1 font-medium text-xs text-slate-300">
                        {property.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 py-3 border-y border-white/10 text-xs sm:text-sm text-slate-200 tabular-nums">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-[#EED37E] shrink-0" aria-hidden="true" />
                      <span>Bed {property.beds}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-4 h-4 text-[#EED37E] shrink-0" aria-hidden="true" />
                      <span>Bath {property.baths}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize2 className="w-4 h-4 text-[#EED37E] shrink-0" aria-hidden="true" />
                      <span>{property.sqft} sqft</span>
                    </div>
                  </div>

                  {/* Agent & Details CTA */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/25">
                        <Image
                          src={property.agentAvatar}
                          alt={property.agentName}
                          fill
                          sizes="36px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-top"
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-300">
                        {property.agentName}
                      </span>
                    </div>

                    <Link
                      href={`/properties/${property.id}`}
                      className="inline-flex items-center gap-2 border border-white/25 hover:border-[#EED37E] hover:bg-[#EED37E] hover:text-[#162028] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <Link
                    href={`/properties/${property.id}`}
                    aria-label={`View details for ${property.title}`}
                    className="group relative block w-full h-64 sm:h-80 overflow-hidden chamfer-card bg-[#121B22] focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                  >
                    <Image
                      src={property.image}
                      alt={property.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      unoptimized={property.image.startsWith('data:')}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F171E]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
