'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  LayoutGrid,
  List as ListIcon,
  MapPin,
  Star,
  BedDouble,
  Bath,
  Maximize2,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  filterAndSortProperties,
  formatPropertyPrice,
  getPropertyPriceBounds,
  getUniquePropertyLocations,
  type PropertySortOption,
} from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';

export default function PropertiesCatalogContent() {
  const shouldReduceMotion = useReducedMotion();
  const { properties: allProperties } = useRealarStore();
  const priceBounds = useMemo(() => getPropertyPriceBounds(allProperties), [allProperties]);
  const locations = useMemo(() => getUniquePropertyLocations(allProperties), [allProperties]);

  const [selectedLocation, setSelectedLocation] = useState('');
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<PropertySortOption>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const effectiveMinPrice = minPrice ?? priceBounds.min;
  const effectiveMaxPrice = maxPrice ?? priceBounds.max;

  const filteredProperties = useMemo(
    () =>
      filterAndSortProperties(allProperties, {
        location: selectedLocation,
        minPrice: effectiveMinPrice,
        maxPrice: effectiveMaxPrice,
        minRating,
        sortBy,
      }),
    [allProperties, selectedLocation, effectiveMinPrice, effectiveMaxPrice, minRating, sortBy]
  );

  const hasActiveFilters =
    Boolean(selectedLocation) ||
    minPrice !== null ||
    maxPrice !== null ||
    minRating !== null ||
    sortBy !== 'default';

  const handleResetFilters = () => {
    setSelectedLocation('');
    setMinPrice(null);
    setMaxPrice(null);
    setMinRating(null);
    setSortBy('default');
  };

  return (
    <>
      {/* Page Header Banner */}
      <section className="relative overflow-hidden bg-[#16212A] text-white py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_modern_villa_1796794162444.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#131D25]/85 via-[#16222C]/75 to-[#16222C]/90" />
        </div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-8 text-center space-y-3"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Our Properties
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#EED37E] transition-colors">
              Home
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <span className="text-white font-medium">All Listings</span>
          </nav>
        </motion.div>
      </section>

      {/* Main Boxed Property Catalog */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 space-y-8">
          {/* Top Summary & Controls Bar */}
          <div className="rounded-xl border border-[#1A252E]/25 bg-[#B9C6D0] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#1A252E] tabular-nums">
                {filteredProperties.length}{' '}
                {filteredProperties.length === 1 ? 'Item' : 'Items'} Found
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A252E] hover:text-[#334A5C] underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#1A252E] text-white border-[#1A252E]'
                    : 'border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E]/10'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#1A252E] text-white border-[#1A252E]'
                    : 'border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E]/10'
                }`}
              >
                <ListIcon className="w-4 h-4" />
              </button>

              <label htmlFor="property-sort" className="sr-only">
                Sort properties
              </label>
              <select
                id="property-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as PropertySortOption)}
                className="h-9 rounded-lg border border-[#1A252E]/25 bg-[#B9C6D0] px-3 text-xs sm:text-sm font-medium text-[#1A252E] focus:outline-none focus:border-[#1A252E] cursor-pointer"
              >
                <option value="default">Sort By</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="newest">Newest Listings</option>
              </select>
            </div>
          </div>

          {/* Left Filter Sidebar + Right Listings Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Location, Price Range & Review Filters */}
            <aside
              aria-label="Property Filters"
              className="lg:col-span-3 rounded-2xl border border-[#1A252E]/30 bg-[#B9C6D0] p-6 space-y-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#1A252E]/20">
                <h2 className="font-display text-lg font-bold text-[#1A252E] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span>Filters</span>
                </h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-semibold text-[#1A252E] underline hover:text-[#334A5C] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Location Filter */}
              <div className="space-y-2.5 pb-5 border-b border-[#1A252E]/15">
                <label
                  htmlFor="filter-location"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#1A252E]"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Location</span>
                </label>
                <select
                  id="filter-location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full rounded-lg border border-[#1A252E]/25 bg-white/75 px-3 py-2.5 text-xs sm:text-sm text-[#1A252E] focus:outline-none focus:border-[#1A252E] cursor-pointer"
                >
                  <option value="">All Locations</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="space-y-3 pb-5 border-b border-[#1A252E]/15">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1A252E]">Price Range</span>
                  <span className="text-[11px] font-semibold text-[#2F404E] tabular-nums">
                    {formatPropertyPrice(effectiveMinPrice)} – {formatPropertyPrice(effectiveMaxPrice)}
                  </span>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div>
                    <div className="flex justify-between text-[11px] text-[#2F404E] mb-1 tabular-nums">
                      <label htmlFor="filter-min-price">Minimum</label>
                      <span>{formatPropertyPrice(effectiveMinPrice)}</span>
                    </div>
                    <input
                      id="filter-min-price"
                      type="range"
                      min={priceBounds.min}
                      max={priceBounds.max}
                      step={50000}
                      value={effectiveMinPrice}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setMinPrice(Math.min(val, effectiveMaxPrice));
                      }}
                      className="w-full accent-[#1A252E] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-[#2F404E] mb-1 tabular-nums">
                      <label htmlFor="filter-max-price">Maximum</label>
                      <span>{formatPropertyPrice(effectiveMaxPrice)}</span>
                    </div>
                    <input
                      id="filter-max-price"
                      type="range"
                      min={priceBounds.min}
                      max={priceBounds.max}
                      step={50000}
                      value={effectiveMaxPrice}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setMaxPrice(Math.max(val, effectiveMinPrice));
                      }}
                      className="w-full accent-[#1A252E] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Review Star Filter (Matching Reference Screenshot) */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-[#1A252E]">Review</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const isChecked = minRating === stars;
                    return (
                      <label
                        key={stars}
                        className="flex items-center gap-2.5 text-xs text-[#1A252E] cursor-pointer select-none py-0.5"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => setMinRating(isChecked ? null : stars)}
                          aria-label={`Minimum ${stars} stars`}
                          className="w-4 h-4 rounded border-[#1A252E]/40 accent-[#1A252E] cursor-pointer"
                        />
                        <span className="flex items-center gap-0.5" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`w-3.5 h-3.5 ${
                                idx < stars
                                  ? 'fill-[#1A252E] text-[#1A252E]'
                                  : 'fill-white/75 text-[#8A9BA8]'
                              }`}
                            />
                          ))}
                        </span>
                        <span className="text-[11px] text-[#2F404E] tabular-nums">
                          {stars}.0{stars < 5 ? '+' : ''}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Column: Property Cards */}
            <div className="lg:col-span-9">
              {filteredProperties.length === 0 ? (
                <div className="rounded-2xl border border-[#1A252E]/20 bg-[#C7D2DB] p-12 text-center space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#1A252E]">
                    No properties match your filters
                  </h2>
                  <p className="text-sm text-[#2F404E] max-w-md mx-auto">
                    Widen your price range or clear the location and star rating filters to explore every Realar residence.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-xs px-6 py-3 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Filters</span>
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredProperties.map((property, idx) => (
                    <motion.article
                      key={property.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
                      className="group space-y-4"
                    >
                      <Link
                        href={`/properties/${property.id}`}
                        aria-label={`View ${property.title} architectural gallery`}
                        className="relative block aspect-[16/10] rounded-2xl overflow-hidden bg-[#16212A] shadow-md focus-visible:outline-2 focus-visible:outline-[#1A252E]"
                      >
                        <Image
                          src={property.image}
                          alt={property.imageAlt}
                          fill
                          priority={idx < 2}
                          sizes="(max-width: 768px) 100vw, 440px"
                          referrerPolicy="no-referrer"
                          unoptimized={property.image.startsWith('data:')}
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div
                          className={`absolute top-3 left-3 text-[11px] font-semibold px-3 py-1 rounded-md backdrop-blur-xs tabular-nums ${
                            property.purpose === 'Sold'
                              ? 'bg-rose-800/95 text-white'
                              : 'bg-[#1A252E]/85 text-[#EED37E]'
                          }`}
                        >
                          {property.purpose}
                        </div>
                      </Link>

                      <div className="flex items-end justify-between gap-4">
                        <div className="min-w-0 space-y-1">
                          <h2 className="font-display text-lg sm:text-xl font-bold text-[#1A252E] truncate">
                            <Link
                              href={`/properties/${property.id}`}
                              className="hover:text-[#334A5C] transition-colors focus-visible:outline-2 focus-visible:outline-[#1A252E]"
                            >
                              {property.title}
                            </Link>
                          </h2>
                          <div className="font-display text-base font-semibold text-[#1A252E] tabular-nums">
                            {formatPropertyPrice(property.price)}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#2F404E]">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#1A252E]" aria-hidden="true" />
                            <span className="truncate">{property.location}</span>
                          </div>
                        </div>

                        <Link
                          href={`/properties/${property.id}`}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#1A252E]/35 hover:bg-[#1A252E] hover:text-white text-[#1A252E] text-xs font-semibold px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1A252E]"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredProperties.map((property, idx) => (
                    <motion.article
                      key={property.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                      className="group rounded-2xl border border-[#1A252E]/20 bg-[#C4CFD8] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                    >
                      <Link
                        href={`/properties/${property.id}`}
                        className="relative md:col-span-5 h-52 rounded-xl overflow-hidden bg-[#16212A] block"
                      >
                        <Image
                          src={property.image}
                          alt={property.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          referrerPolicy="no-referrer"
                          unoptimized={property.image.startsWith('data:')}
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </Link>

                      <div className="md:col-span-7 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#2F404E] tabular-nums">
                            {property.code} · {property.category} · {property.purpose}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A252E] tabular-nums">
                            <Star className="w-3.5 h-3.5 fill-[#1A252E] text-[#1A252E]" aria-hidden="true" />
                            {property.rating.toFixed(1)}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl font-bold text-[#1A252E]">
                          <Link href={`/properties/${property.id}`} className="hover:underline">
                            {property.title}
                          </Link>
                        </h2>

                        <p className="text-sm text-[#2F404E] leading-relaxed line-clamp-2">
                          {property.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#2F404E] tabular-nums pt-1">
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                            {property.beds} Beds
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Bath className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                            {property.baths} Baths
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Maximize2 className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                            {property.sqft} sqft
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                            {property.location}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-[#1A252E]/15">
                          <span className="font-display text-xl font-bold text-[#1A252E] tabular-nums">
                            {formatPropertyPrice(property.price)}
                          </span>
                          <Link
                            href={`/properties/${property.id}`}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#1A252E]/35 hover:bg-[#1A252E] hover:text-white text-[#1A252E] text-xs font-semibold px-5 py-2.5 transition-colors"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
