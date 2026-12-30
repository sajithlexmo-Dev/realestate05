'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  MapPin,
  Tag,
  Building2,
  DoorOpen,
  BedDouble,
  Bath,
  Home,
  Car,
  ArrowUpDown,
  Wifi,
  CheckSquare,
  Star,
  Mail,
  Globe,
  ExternalLink,
  Plus,
  Minus,
  LocateFixed,
  Layers,
  CheckCircle2,
  MessageSquarePlus,
} from 'lucide-react';
import type { PropertyListing, PropertyReview } from '@/lib/site-data';
import {
  formatPropertyPrice,
  nextCarouselIndex,
  prevCarouselIndex,
  validateOwnerInquiry,
  validatePropertyReview,
} from '@/lib/realar-logic';
import { FloorPlanBlueprint } from './ProjectsCarousel';

export default function PropertyDetailContent({
  property,
  onScheduleVisit,
}: {
  property: PropertyListing;
  onScheduleVisit?: (title: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const gallery = property.gallery;

  // Top Auto-Moving Gallery Slider state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);

  // Shared Full-Width Lightbox state (opened from Top Slider OR From Our Gallery)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Floor Plan active tab
  const [activeFloorIdx, setActiveFloorIdx] = useState(0);
  const activeFloor = property.floorPlans[activeFloorIdx] ?? property.floorPlans[0];

  // Interactive Location map state
  const [mapZoom, setMapZoom] = useState(1);
  const [showParcelGrid, setShowParcelGrid] = useState(false);
  const [showCoords, setShowCoords] = useState(false);

  // Contact Listing Owner form state
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerMessage, setOwnerMessage] = useState('');
  const [ownerErrors, setOwnerErrors] = useState<Record<string, string>>({});
  const [ownerSubmitted, setOwnerSubmitted] = useState(false);

  // Property Reviews state
  const [reviews, setReviews] = useState<PropertyReview[]>(property.reviews);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewErrors, setReviewErrors] = useState<Record<string, string>>({});

  // Auto-advance top property gallery slider every 4 seconds unless paused or lightbox open
  useEffect(() => {
    if (shouldReduceMotion || isGalleryPaused || lightboxIndex !== null || gallery.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => nextCarouselIndex(prev, gallery.length));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isGalleryPaused, lightboxIndex, gallery.length]);

  // Keyboard shortcuts inside Full-Width Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : nextCarouselIndex(prev, gallery.length)
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : prevCarouselIndex(prev, gallery.length)
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, gallery.length]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return property.rating;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / reviews.length).toFixed(1));
  }, [reviews, property.rating]);

  const handleOwnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateOwnerInquiry({
      name: ownerName,
      email: ownerEmail,
      message: ownerMessage,
    });
    if (!check.valid) {
      setOwnerErrors(check.errors);
      setOwnerSubmitted(false);
      return;
    }
    setOwnerErrors({});
    setOwnerSubmitted(true);
    setOwnerName('');
    setOwnerEmail('');
    setOwnerMessage('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePropertyReview({
      author: reviewAuthor,
      rating: reviewRating,
      comment: reviewComment,
    });
    if (!check.valid) {
      setReviewErrors(check.errors);
      return;
    }
    setReviewErrors({});
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewAuthor.trim(),
        rating: reviewRating,
        date: 'Just now',
        comment: reviewComment.trim(),
      },
      ...prev,
    ]);
    setReviewAuthor('');
    setReviewRating(5);
    setReviewComment('');
    setReviewFormOpen(false);
  };

  const overviewSpecs = [
    { label: 'ID NO.', value: property.code.replace('ID-', '#'), icon: Tag },
    {
      label: 'Type',
      value: property.propertyType
        ? `${property.category} · ${property.propertyType}`
        : property.category,
      icon: Building2,
    },
    { label: 'Room', value: String(property.rooms), icon: DoorOpen },
    { label: 'Bedroom', value: String(property.beds), icon: BedDouble },
    { label: 'Bath', value: String(property.baths), icon: Bath },
    { label: 'Purpose', value: property.purpose, icon: Home },
    { label: 'Sqft', value: property.sqft.toLocaleString(), icon: Maximize2 },
    { label: 'Parking', value: property.parking ? 'Yes' : 'No', icon: Car },
    { label: 'Elevator', value: property.elevator ? 'Yes' : 'No', icon: ArrowUpDown },
    { label: 'Wifi', value: property.wifi ? 'Yes' : 'No', icon: Wifi },
  ];

  const currentSlide = gallery[activeSlide % gallery.length];
  const lightboxItem = lightboxIndex !== null ? gallery[lightboxIndex % gallery.length] : null;

  return (
    <>
      {/* Page Header Banner */}
      <section className="relative overflow-hidden bg-[#16212A] text-white py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src={property.image}
            alt=""
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            unoptimized={property.image.startsWith('data:')}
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
            {property.title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#EED37E] transition-colors">
              Home
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <Link href="/properties" className="hover:text-[#EED37E] transition-colors">
              Properties
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <span className="text-white font-medium">{property.title}</span>
          </nav>
        </motion.div>
      </section>

      {/* Main Content Ground */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 space-y-12">
          {/* Top Auto-Moving Property Gallery Slider */}
          <div
            onMouseEnter={() => setIsGalleryPaused(true)}
            onMouseLeave={() => setIsGalleryPaused(false)}
            className="space-y-4"
            aria-label="Property Hero Gallery Slider"
          >
            <div className="relative h-72 sm:h-[440px] lg:h-[520px] rounded-2xl overflow-hidden bg-[#16212A] shadow-xl group">
              <button
                type="button"
                onClick={() => setLightboxIndex(activeSlide)}
                aria-label={`Open full-width gallery preview for ${currentSlide.caption}`}
                className="relative block w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#EED37E]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeSlide}-${currentSlide.src}`}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.4 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      priority
                      sizes="(max-width: 1280px) 100vw, 1216px"
                      referrerPolicy="no-referrer"
                      unoptimized={currentSlide.src.startsWith('data:')}
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111920]/70 via-transparent to-transparent" />

                {/* Bottom Caption & Click-to-Expand Cue */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#EED37E] tabular-nums">
                      0{activeSlide + 1} / 0{gallery.length} · Auto Slider
                    </span>
                    <div className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                      {currentSlide.caption}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A252E]/85 border border-white/20 text-white text-[11px] sm:text-xs font-semibold px-3 py-1.5 sm:px-3.5 sm:py-2 backdrop-blur-xs whitespace-nowrap shrink-0">
                    <Maximize2 className="w-3.5 h-3.5 text-[#EED37E] shrink-0" aria-hidden="true" />
                    <span>Full Width View</span>
                  </span>
                </div>
              </button>

              {/* Prev / Next Slider Arrows */}
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => prevCarouselIndex(prev, gallery.length))}
                aria-label="Previous property slide"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-lg flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => nextCarouselIndex(prev, gallery.length))}
                aria-label="Next property slide"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-lg flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Slider Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {gallery.map((item, idx) => {
                const isSelected = idx === activeSlide;
                return (
                  <button
                    key={`${item.caption}-${idx}`}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Select slide ${idx + 1}: ${item.caption}`}
                    aria-pressed={isSelected}
                    className={`relative h-16 sm:h-24 rounded-xl overflow-hidden transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A252E] ${
                      isSelected
                        ? 'ring-2 ring-[#1A252E] ring-offset-2 ring-offset-[#B9C6D0] opacity-100'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="280px"
                      referrerPolicy="no-referrer"
                      unoptimized={item.src.startsWith('data:')}
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Content & Contact Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-12">
              {/* About This Property */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1A252E]/15">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2F404E]">
                    <MapPin className="w-4 h-4 text-[#1A252E] shrink-0" aria-hidden="true" />
                    <span className="font-medium text-[#1A252E]">{property.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.purpose}</span>
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E] tabular-nums">
                    {formatPropertyPrice(property.price)}
                  </div>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E]">
                  About This Property
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#2F404E] leading-relaxed">
                  {property.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Property Overview */}
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E]">
                  Property Overview
                </h2>

                <div className="rounded-2xl bg-[#1A252E] text-white p-6 sm:p-7 shadow-xl">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-6">
                    {overviewSpecs.map((spec) => {
                      const Icon = spec.icon;
                      return (
                        <div key={spec.label} className="group flex items-start gap-3">
                          <div className="flip-perspective w-9 h-9 shrink-0">
                            <div className="flip-inner relative w-full h-full">
                              <div
                                style={{ backfaceVisibility: 'hidden' }}
                                className="absolute inset-0 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center text-white"
                              >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div
                                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                                className="absolute inset-0 rounded-lg border border-[#EED37E] bg-[#EED37E] flex items-center justify-center text-[#162028]"
                              >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </div>
                            </div>
                          </div>

                          <div className="min-w-0">
                            <div className="text-[11px] font-medium text-slate-400">
                              {spec.label}
                            </div>
                            <div className="text-xs sm:text-sm font-semibold text-white truncate tabular-nums">
                              {spec.value}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* From Our Gallery (Click any image -> Full-Width Preview with Close Icon on top-right) */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E]">
                    From Our Gallery
                  </h2>
                  <span className="text-xs font-medium text-[#2F404E]">
                    Click any photo for full-width view
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {gallery.map((item, idx) => (
                    <button
                      key={`from-gallery-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open full-width image: ${item.caption}`}
                      className="group relative h-32 sm:h-40 rounded-xl overflow-hidden bg-[#16212A] shadow-sm cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#1A252E]"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, 210px"
                        referrerPolicy="no-referrer"
                        unoptimized={item.src.startsWith('data:')}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#131D25]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="w-9 h-9 rounded-full bg-white/95 text-[#1A252E] flex items-center justify-center shadow-md">
                          <Maximize2 className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Amenities Checklist Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-4 pt-2">
                  {property.amenitiesChecklist.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1A252E]"
                    >
                      <CheckSquare className="w-4 h-4 text-[#1A252E] shrink-0" aria-hidden="true" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location Map Card */}
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E]">
                  Location
                </h2>

                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#DADEE0] border border-[#1A252E]/20 shadow-md">
                  <div
                    className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
                    style={{ transform: `scale(${mapZoom})` }}
                  >
                    <svg viewBox="0 0 800 480" className="w-full h-full object-cover" aria-hidden="true">
                      <rect
                        width="800"
                        height="480"
                        fill={showParcelGrid ? '#CED5D9' : '#E2E5E7'}
                      />
                      <path
                        d="M -20 320 Q 220 280 420 330 T 830 290 L 830 410 Q 520 440 240 385 T -20 365 Z"
                        fill="#CBD2D6"
                      />
                      <g stroke="#F8FAFA" strokeWidth="4.5" fill="none" strokeLinecap="round">
                        <path d="M 0 120 L 800 140" />
                        <path d="M 0 215 L 800 205" />
                        <path d="M 165 0 L 185 480" />
                        <path d="M 380 0 L 365 480" />
                        <path d="M 605 0 L 580 480" />
                      </g>
                      <g stroke="#FFFFFF" strokeWidth="9" fill="none" strokeLinecap="round">
                        <path d="M -20 250 Q 280 245 430 255 T 820 230" />
                        <path d="M 425 -10 Q 435 160 430 255 T 450 500" />
                      </g>
                      {showParcelGrid && (
                        <g stroke="#1A252E" strokeOpacity="0.12" strokeWidth="1">
                          <line x1="0" y1="120" x2="800" y2="120" />
                          <line x1="0" y1="240" x2="800" y2="240" />
                          <line x1="0" y1="360" x2="800" y2="360" />
                          <line x1="200" y1="0" x2="200" y2="480" />
                          <line x1="400" y1="0" x2="400" y2="480" />
                          <line x1="600" y1="0" x2="600" y2="480" />
                        </g>
                      )}
                      <circle cx="430" cy="255" r="16" fill="#E2E5E7" stroke="#FFFFFF" strokeWidth="6" />
                    </svg>

                    {/* Center Pin */}
                    <div
                      style={{ left: '53.75%', top: '53.1%' }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="flip-perspective w-11 h-11">
                        <div className="flip-inner relative w-full h-full">
                          <div
                            style={{ backfaceVisibility: 'hidden' }}
                            className="absolute inset-0 rounded-full bg-[#1A252E] text-[#EED37E] border-2 border-white shadow-lg flex items-center justify-center"
                          >
                            <MapPin className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div
                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                            className="absolute inset-0 rounded-full bg-[#EED37E] text-[#1A252E] border-2 border-[#1A252E] shadow-lg flex items-center justify-center"
                          >
                            <MapPin className="w-5 h-5" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top-Left Location Info Card */}
                  <div className="relative z-10 m-4 max-w-[270px] bg-white rounded-xl border border-slate-200 shadow-lg p-3.5 space-y-2">
                    <div className="font-display text-sm font-bold text-[#1A252E]">
                      {property.title}
                    </div>
                    <p className="text-xs text-slate-600">{property.location}</p>
                    <button
                      type="button"
                      onClick={() => setShowCoords((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#1A252E] hover:bg-[#273642] text-white text-xs font-medium px-3 py-1.5 transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{showCoords ? 'Hide Coordinates' : 'Open in Maps'}</span>
                    </button>
                    {showCoords && (
                      <div className="pt-1.5 border-t border-slate-200 text-[11px] text-slate-600 space-y-0.5 tabular-nums">
                        <div className="font-semibold text-[#1A252E]">
                          {property.neighborhoodLabel}
                        </div>
                        <div>GPS: {property.coordinatesLabel}</div>
                      </div>
                    )}
                  </div>

                  {/* Bottom-Left Layer Button */}
                  <button
                    type="button"
                    onClick={() => setShowParcelGrid((prev) => !prev)}
                    aria-label="Toggle property parcel grid"
                    className="absolute left-4 bottom-4 z-10 w-11 h-11 rounded-lg bg-[#1A252E] border-2 border-white text-white flex flex-col items-center justify-center shadow-lg cursor-pointer hover:bg-[#273642]"
                  >
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span className="text-[9px] font-medium">
                      {showParcelGrid ? 'Parcel' : 'Map'}
                    </span>
                  </button>

                  {/* Bottom-Right Map Zoom Controls */}
                  <div className="absolute right-4 bottom-4 z-10 flex items-center gap-1 bg-white rounded-lg border border-slate-200 shadow-md p-1">
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                      aria-label="Zoom in property map"
                      className="w-7 h-7 rounded flex items-center justify-center text-[#1A252E] hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                      aria-label="Zoom out property map"
                      className="w-7 h-7 rounded flex items-center justify-center text-[#1A252E] hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom(1)}
                      aria-label="Reset property map"
                      className="w-7 h-7 rounded flex items-center justify-center text-[#1A252E] hover:bg-slate-100 border-l border-slate-200 cursor-pointer"
                    >
                      <LocateFixed className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Floor Plan Switcher Section */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E]">
                    Floor Plan
                  </h2>

                  <div className="flex flex-wrap items-center gap-2">
                    {property.floorPlans.map((plan, idx) => {
                      const isActive = idx === activeFloorIdx;
                      return (
                        <button
                          key={plan.level}
                          type="button"
                          onClick={() => setActiveFloorIdx(idx)}
                          aria-pressed={isActive}
                          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#1A252E] text-white'
                              : 'border border-[#1A252E]/25 bg-white/40 text-[#1A252E] hover:bg-[#1A252E]/10'
                          }`}
                        >
                          {plan.level}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeFloor && (
                  <div className="rounded-2xl border border-[#1A252E]/20 bg-[#9EAAB5]/55 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {activeFloor.floorPlanImage ? (
                      <div className="relative md:col-span-5 h-52 rounded-xl bg-[#1A252E] overflow-hidden shadow-inner">
                        <Image
                          src={activeFloor.floorPlanImage}
                          alt={`${property.title} ${activeFloor.level} floor plan`}
                          fill
                          sizes="(max-width: 768px) 100vw, 380px"
                          referrerPolicy="no-referrer"
                          unoptimized={activeFloor.floorPlanImage.startsWith('data:')}
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="md:col-span-5 h-52 rounded-xl bg-[#1A252E] p-4 flex items-center justify-center shadow-inner">
                        <FloorPlanBlueprint planCode={activeFloor.planCode} />
                      </div>
                    )}
                    <div className="md:col-span-7 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-[#1A252E]">
                          {activeFloor.level}
                        </h3>
                        <span className="text-xs font-semibold text-[#1A252E] bg-white/65 px-3 py-1 rounded-md tabular-nums">
                          {activeFloor.sqft}
                        </span>
                      </div>
                      <p className="text-sm text-[#2F404E] leading-relaxed">
                        {activeFloor.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Property Review Section */}
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A252E]">
                  Property Review
                </h2>

                <div className="rounded-2xl bg-[#DCE4EA]/85 border border-[#1A252E]/15 p-6 sm:p-8 space-y-6">
                  {/* Rating Summary Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-lg font-display font-bold text-[#1A252E]">
                      <Star className="w-5 h-5 fill-[#D9A726] text-[#D9A726]" aria-hidden="true" />
                      <span>Review</span>
                      <span className="text-sm font-medium text-[#2F404E] tabular-nums">
                        ({averageRating.toFixed(1)} · {reviews.length}{' '}
                        {reviews.length === 1 ? 'review' : 'reviews'})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReviewFormOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1A252E] hover:bg-[#273642] text-white text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
                      <span>{reviewFormOpen ? 'Cancel Review' : 'Write a Review'}</span>
                    </button>
                  </div>

                  {/* Inline Write Review Form */}
                  {reviewFormOpen && (
                    <form
                      onSubmit={handleReviewSubmit}
                      noValidate
                      className="rounded-xl bg-white p-5 border border-[#1A252E]/15 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="review-author" className="block text-xs font-semibold text-[#1A252E] mb-1">
                            Your Name*
                          </label>
                          <input
                            id="review-author"
                            type="text"
                            value={reviewAuthor}
                            onChange={(e) => {
                              setReviewAuthor(e.target.value);
                              if (reviewErrors.author) {
                                setReviewErrors((prev) => ({ ...prev, author: '' }));
                              }
                            }}
                            placeholder="Elena Vance"
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#1A252E] focus:outline-none focus:border-[#1A252E]"
                          />
                          {reviewErrors.author && (
                            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                              {reviewErrors.author}
                            </p>
                          )}
                        </div>

                        <div>
                          <span className="block text-xs font-semibold text-[#1A252E] mb-1">
                            Rating
                          </span>
                          <div className="flex items-center gap-1.5 h-10">
                            {[1, 2, 3, 4, 5].map((starVal) => (
                              <button
                                key={starVal}
                                type="button"
                                onClick={() => setReviewRating(starVal)}
                                aria-label={`Rate ${starVal} out of 5 stars`}
                                className="p-1 cursor-pointer"
                              >
                                <Star
                                  className={`w-5 h-5 ${
                                    starVal <= reviewRating
                                      ? 'fill-[#D9A726] text-[#D9A726]'
                                      : 'text-slate-300'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="review-comment" className="block text-xs font-semibold text-[#1A252E] mb-1">
                          Review*
                        </label>
                        <textarea
                          id="review-comment"
                          rows={3}
                          value={reviewComment}
                          onChange={(e) => {
                            setReviewComment(e.target.value);
                            if (reviewErrors.comment) {
                              setReviewErrors((prev) => ({ ...prev, comment: '' }));
                            }
                          }}
                          placeholder="Share architectural impressions from your visit..."
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#1A252E] focus:outline-none focus:border-[#1A252E] resize-none"
                        />
                        {reviewErrors.comment && (
                          <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                            {reviewErrors.comment}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="rounded-lg bg-[#1A252E] hover:bg-[#273642] text-white text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                      >
                        Publish Review
                      </button>
                    </form>
                  )}

                  {/* Review Entries */}
                  <div className="space-y-4">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-xl bg-[#EFF3F6] p-5 border border-[#1A252E]/10 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-full bg-[#1A252E] text-[#EED37E] text-xs font-bold flex items-center justify-center shrink-0">
                              {rev.author
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()}
                            </span>
                            <div>
                              <div className="text-sm font-bold text-[#1A252E]">{rev.author}</div>
                              <div className="flex items-center gap-2 text-xs text-[#2F404E] tabular-nums">
                                <span className="flex items-center gap-0.5">
                                  {Array.from({ length: 5 }).map((_, starIdx) => (
                                    <Star
                                      key={starIdx}
                                      className={`w-3.5 h-3.5 ${
                                        starIdx < rev.rating
                                          ? 'fill-[#D9A726] text-[#D9A726]'
                                          : 'text-slate-300'
                                      }`}
                                      aria-hidden="true"
                                    />
                                  ))}
                                </span>
                                <span>{rev.date}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-[#2F404E] leading-relaxed">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Contact Listing Owner & Author Info */}
            <aside className="lg:col-span-4 space-y-7 lg:sticky lg:top-24" aria-label="Listing Agent Contact">
              {/* Contact Listing Owner Card */}
              <div className="rounded-2xl bg-[#1A252E] text-white p-6 sm:p-7 shadow-xl space-y-5">
                <h2 className="font-display text-lg font-bold text-white">
                  Contact the listing owner
                </h2>

                {ownerSubmitted ? (
                  <div
                    role="status"
                    className="rounded-xl bg-[#22303C] border border-emerald-400/30 p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Message Sent</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Thank you! {property.agentName} will follow up shortly with full architectural dossiers for {property.title}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setOwnerSubmitted(false)}
                      className="text-xs font-semibold text-[#EED37E] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOwnerSubmit} noValidate className="space-y-3.5">
                    <div>
                      <label htmlFor="owner-name" className="sr-only">
                        Name
                      </label>
                      <input
                        id="owner-name"
                        type="text"
                        value={ownerName}
                        onChange={(e) => {
                          setOwnerName(e.target.value);
                          if (ownerErrors.name) {
                            setOwnerErrors((prev) => ({ ...prev, name: '' }));
                          }
                        }}
                        placeholder="Name"
                        className="w-full rounded-lg bg-[#16212A] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E]"
                      />
                      {ownerErrors.name && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {ownerErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="owner-email" className="sr-only">
                        Email
                      </label>
                      <input
                        id="owner-email"
                        type="email"
                        value={ownerEmail}
                        onChange={(e) => {
                          setOwnerEmail(e.target.value);
                          if (ownerErrors.email) {
                            setOwnerErrors((prev) => ({ ...prev, email: '' }));
                          }
                        }}
                        placeholder="Email"
                        className="w-full rounded-lg bg-[#16212A] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E]"
                      />
                      {ownerErrors.email && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {ownerErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="owner-message" className="sr-only">
                        Message
                      </label>
                      <textarea
                        id="owner-message"
                        rows={4}
                        value={ownerMessage}
                        onChange={(e) => {
                          setOwnerMessage(e.target.value);
                          if (ownerErrors.message) {
                            setOwnerErrors((prev) => ({ ...prev, message: '' }));
                          }
                        }}
                        placeholder="Message..."
                        className="w-full rounded-lg bg-[#16212A] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E] resize-none"
                      />
                      {ownerErrors.message && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {ownerErrors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-white hover:bg-[#EED37E] text-[#1A252E] font-semibold text-sm py-3 transition-colors cursor-pointer"
                    >
                      Submit Now
                    </button>
                  </form>
                )}
              </div>

              {/* Author Info / Advisor Card */}
              <div className="rounded-2xl bg-[#1A252E] text-white p-6 sm:p-7 shadow-xl space-y-5">
                <h2 className="font-display text-lg font-bold text-white">Author Info</h2>

                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#EED37E]/60 shrink-0">
                    <Image
                      src={property.agentAvatar}
                      alt={property.agentName}
                      fill
                      sizes="48px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-white">
                      {property.agentName}
                    </div>
                    <div className="text-xs text-slate-400">{property.agentTenure}</div>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-300 border-t border-white/10 pt-4">
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 text-[#EED37E] shrink-0" aria-hidden="true" />
                    <a href={`mailto:${property.agentEmail}`} className="hover:text-white hover:underline">
                      {property.agentEmail}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Globe className="w-3.5 h-3.5 text-[#EED37E] shrink-0" aria-hidden="true" />
                    <span>realar.example/advisors</span>
                  </li>
                </ul>

                {onScheduleVisit ? (
                  <button
                    type="button"
                    onClick={() => onScheduleVisit(property.title)}
                    className="w-full rounded-lg bg-white hover:bg-[#EED37E] text-[#1A252E] font-semibold text-sm py-3 transition-colors cursor-pointer"
                  >
                    Schedule Private Tour
                  </button>
                ) : (
                  <Link
                    href="/contact"
                    className="block text-center w-full rounded-lg bg-white hover:bg-[#EED37E] text-[#1A252E] font-semibold text-sm py-3 transition-colors"
                  >
                    Contact Advisor
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Full-Width Image Lightbox Viewer with Close Icon on Right Side */}
      <AnimatePresence>
        {lightboxItem && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Full-Width Property Gallery Viewer"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B1218]/95 backdrop-blur-sm"
          >
            {/* Top Bar: Counter on left + Close Icon on Right Side */}
            <div className="relative z-20 flex items-center justify-between px-5 sm:px-8 py-4 text-white">
              <div className="text-xs sm:text-sm font-medium text-slate-300 tabular-nums">
                <span className="text-[#EED37E] font-semibold mr-2">
                  0{(lightboxIndex % gallery.length) + 1} / 0{gallery.length}
                </span>
                <span>{lightboxItem.caption}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-width image preview"
                className="w-11 h-11 rounded-full bg-white text-[#1A252E] hover:bg-[#EED37E] flex items-center justify-center shadow-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full-Width Image Canvas */}
            <div className="relative flex-1 w-full px-3 sm:px-10 pb-8 flex items-center justify-center">
              <motion.div
                key={`lightbox-${lightboxIndex}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-[76vh] sm:h-[82vh] rounded-xl overflow-hidden bg-[#121B22]"
              >
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  fill
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  unoptimized={lightboxItem.src.startsWith('data:')}
                  className="object-cover"
                />
              </motion.div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : prevCarouselIndex(prev, gallery.length)
                  )
                }
                aria-label="Previous full-width gallery image"
                className="absolute left-5 sm:left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : nextCarouselIndex(prev, gallery.length)
                  )
                }
                aria-label="Next full-width gallery image"
                className="absolute right-5 sm:right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
