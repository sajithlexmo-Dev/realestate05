'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Star, Quote, ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import { nextCarouselIndex, prevCarouselIndex } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';

export default function TestimonialsAndApp({
  onOpenAppModal,
}: {
  onOpenAppModal: () => void;
}) {
  const { mobileApp } = SITE_CONTENT;
  const { testimonials } = useRealarStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const safeIndex = testimonials.length > 0 ? activeIndex % testimonials.length : 0;
  const current = testimonials[safeIndex];

  return (
    <>
      {/* What Our Clients Say — Left Carousel + Right Floating Up/Down Images */}
      <section
        id="testimonials"
        aria-label="Client Testimonials"
        className="bg-[#B9C6D0] text-[#1A252E] py-20 lg:py-28 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Testimonial Carousel */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A252E]">
              What Our Clients Say
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {/* 5 Stars */}
                <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#D9A726] text-[#D9A726]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-base sm:text-lg leading-relaxed text-[#22313D] font-medium">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                {/* Client Attribution + Decorative Quote Icon */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#1A252E]/20 shrink-0">
                      <Image
                        src={current.avatar}
                        alt={current.clientName}
                        fill
                        sizes="48px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="font-display text-base font-bold text-[#1A252E]">
                        {current.clientName}
                      </div>
                      <div className="text-xs text-[#3C4F5E]">{current.clientRole}</div>
                    </div>
                  </div>
                  <Quote className="w-10 h-10 text-[#1A252E]/15 shrink-0" aria-hidden="true" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls & Indicator Bars */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-2.5">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Read testimonial from ${item.clientName}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className="py-2 cursor-pointer"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-12 bg-[#1A252E]' : 'w-8 bg-[#1A252E]/25 hover:bg-[#1A252E]/50'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => prevCarouselIndex(prev, testimonials.length))
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => nextCarouselIndex(prev, testimonials.length))
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Overlapping Architectural Photos Floating Up & Down */}
          <div className="lg:col-span-6 relative h-[360px] sm:h-[420px] flex items-center justify-center">
            {/* Primary Back Photo Floating Gently Up & Down */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [-10, 10, -10],
                    }
              }
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-[82%] max-w-[400px] h-[270px] sm:h-[310px] chamfer-card overflow-hidden shadow-2xl bg-[#1A252E] -translate-x-4 -translate-y-6"
            >
              <Image
                src={current.primaryImage}
                alt="Client residence exterior"
                fill
                sizes="(max-width: 1024px) 80vw, 400px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </motion.div>

            {/* Secondary Foreground Photo Floating in Opposite Vertical Phase */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [10, -10, 10],
                    }
              }
              transition={{
                duration: 6.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-2 sm:right-6 bottom-4 w-[58%] max-w-[270px] h-[180px] sm:h-[210px] chamfer-card-sm overflow-hidden shadow-2xl bg-[#1A252E]"
            >
              <Image
                src={current.secondaryImage}
                alt="Client residence interior"
                fill
                sizes="270px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Get A Luxury Home It's Easy — Mobile App Showcase Banner */}
      <section className="relative overflow-hidden bg-[#131C24] text-white py-16 lg:py-20">
        <div className="absolute inset-0">
          <Image
            src={mobileApp.backgroundImage}
            alt=""
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111A22]/95 via-[#111A22]/85 to-[#111A22]/75" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">
              {mobileApp.heading}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
              {mobileApp.description}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAppModal}
                className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Download App</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Crisp Smartphone App Preview */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-[290px] sm:w-[320px] rounded-[32px] border-[6px] border-[#2A3A47] bg-white text-[#1A252E] shadow-2xl overflow-hidden p-4 space-y-3.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>REALAR APP</span>
                <span className="text-[#1A252E]">California</span>
              </div>
              <div className="font-display text-sm font-bold text-[#1A252E]">
                Curated For You
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <div className="relative h-24">
                    <Image
                      src="/images/hero_modern_villa_1796794162444.jpg"
                      alt="Alpina Residence"
                      fill
                      sizes="140px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2">
                    <div className="text-xs font-bold text-[#1A252E] tabular-nums">$1,850,000</div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                      Carmel Highlands
                    </div>
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <div className="relative h-24">
                    <Image
                      src="/images/eco_solar_residence_1796794161626.jpg"
                      alt="Auckland Suite"
                      fill
                      sizes="140px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2">
                    <div className="text-xs font-bold text-[#1A252E] tabular-nums">$1,290,000</div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                      Pacific Heights
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
