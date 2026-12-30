'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import { nextCarouselIndex, prevCarouselIndex } from '@/lib/realar-logic';

export default function HeroSection() {
  const slides = SITE_CONTENT.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => nextCarouselIndex(prev, slides.length));
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion, slides.length]);

  const currentSlide = slides[activeIndex];

  return (
    <section
      id="home"
      aria-label="Featured Residences Showcase"
      className="bg-[#1A252E] w-full min-h-screen lg:h-screen flex items-stretch py-3 sm:py-4"
    >
      <div className="w-full h-full px-2 sm:px-6 lg:px-10 flex items-stretch gap-2 lg:gap-4">
        {/* Left Vertical Social Rail */}
        <aside
          aria-label="Social Channels"
          className="hidden md:flex flex-col items-center justify-center gap-12 w-10 shrink-0 text-[11px] font-medium tracking-[0.22em] text-slate-300 select-none"
        >
          <a
            href="#contact"
            className="-rotate-90 whitespace-nowrap hover:text-[#EED37E] transition-colors"
          >
            INSTAGRAM
          </a>
          <span aria-hidden="true" className="w-1 h-1 rounded-full bg-slate-500" />
          <a
            href="#contact"
            className="-rotate-90 whitespace-nowrap hover:text-[#EED37E] transition-colors"
          >
            TWITTER
          </a>
          <span aria-hidden="true" className="w-1 h-1 rounded-full bg-slate-500" />
          <a
            href="#contact"
            className="-rotate-90 whitespace-nowrap hover:text-[#EED37E] transition-colors"
          >
            FACEBOOK
          </a>
        </aside>

        {/* Main Rounded Hero Image Carousel (No Play Button) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative flex-1 min-h-[540px] lg:min-h-0 lg:h-full rounded-2xl overflow-hidden bg-[#121B22]"
        >
          {/* Smooth Crossfade + Subtle Scale Carousel Slides */}
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 90vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              {/* Measured Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0E171F]/88 via-[#0E171F]/55 to-[#0E171F]/20" />
            </motion.div>
          </AnimatePresence>

          {/* Hero Copy & Primary CTA */}
          <div className="relative z-10 h-full min-h-[540px] lg:min-h-0 flex flex-col justify-between p-6 sm:p-12 lg:p-16">
            <div className="my-auto max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1 className="font-display font-bold text-white leading-[1.08] tracking-tight text-[clamp(2.25rem,4.5vw,4rem)] text-balance mb-5">
                    {currentSlide.headline}
                  </h1>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                    {currentSlide.subtitle}
                  </p>
                  <a
                    href="#properties"
                    className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3.5 chamfer-btn transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Carousel Controls & Progress Bars */}
            <div className="flex items-center justify-between gap-4 pt-6">
              <div className="flex items-center gap-2.5">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View hero slide ${idx + 1}: ${slide.headline}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className="py-2 px-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-sm"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-10 bg-[#EED37E]' : 'w-6 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => prevCarouselIndex(prev, slides.length))}
                  aria-label="Previous hero slide"
                  className="w-10 h-10 rounded-full border border-white/25 bg-[#1A252E]/60 backdrop-blur-sm text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => nextCarouselIndex(prev, slides.length))}
                  aria-label="Next hero slide"
                  className="w-10 h-10 rounded-full border border-white/25 bg-[#1A252E]/60 backdrop-blur-sm text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Vertical Scroll Rail */}
        <aside className="hidden md:flex flex-col items-center justify-end pb-12 w-10 shrink-0">
          <a
            href="#stats"
            aria-label="Scroll to key statistics"
            className="flex flex-col items-center gap-4 text-xs font-medium tracking-[0.18em] text-slate-300 hover:text-[#EED37E] transition-colors"
          >
            <span className="rotate-90 whitespace-nowrap mb-3">Scroll</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </aside>
      </div>
    </section>
  );
}
