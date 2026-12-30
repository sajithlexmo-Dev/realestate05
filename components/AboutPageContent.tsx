'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  Building,
  Building2,
  Home,
  Landmark,
  Castle,
  TrendingUp,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { SITE_CONTENT, type AboutFeature } from '@/lib/site-data';
import { getCarouselWindow, nextCarouselIndex, prevCarouselIndex } from '@/lib/realar-logic';
import TeamShowcaseGrid from './TeamShowcaseGrid';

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

function PartnerMarkIcon({
  icon,
}: {
  icon: 'building' | 'building2' | 'home' | 'landmark' | 'castle' | 'compass';
}) {
  switch (icon) {
    case 'building':
      return <Building className="w-7 h-7" aria-hidden="true" />;
    case 'building2':
      return <Building2 className="w-7 h-7" aria-hidden="true" />;
    case 'home':
      return <Home className="w-7 h-7" aria-hidden="true" />;
    case 'landmark':
      return <Landmark className="w-7 h-7" aria-hidden="true" />;
    case 'castle':
      return <Castle className="w-7 h-7" aria-hidden="true" />;
    case 'compass':
      return <Compass className="w-7 h-7" aria-hidden="true" />;
  }
}

export default function AboutPageContent({
  onRequestVisit,
}: {
  onRequestVisit: () => void;
}) {
  const { aboutPage, about, testimonials } = SITE_CONTENT;
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const visibleTestimonials = getCarouselWindow(testimonials, testimonialIndex, 2);

  return (
    <>
      {/* Page Header Banner */}
      <section className="relative overflow-hidden bg-[#16212A] text-white py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src={aboutPage.heroImage}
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
            {aboutPage.heroTitle}
          </h1>
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-300">
            <Link href="/" className="hover:text-[#EED37E] transition-colors">
              Home
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <span className="text-white font-medium">About Us</span>
          </nav>
        </motion.div>
      </section>

      {/* Realar Vision & Mission */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 space-y-14 lg:space-y-16">
          {/* Top Row */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A252E]">
                {aboutPage.visionMission.heading}
              </h2>
              {aboutPage.visionMission.topParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#2F404E] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative h-60 sm:h-72 rounded-2xl overflow-hidden shadow-lg bg-[#1A252E] lg:mr-10">
                <Image
                  src={aboutPage.visionMission.topImage}
                  alt={aboutPage.visionMission.topImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              {/* Circular Private Tour Action Badge on Right Edge */}
              <button
                type="button"
                onClick={onRequestVisit}
                aria-label="Schedule a private architectural consultation"
                className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[#DCE4EA] border border-[#1A252E]/15 shadow-lg flex-col items-center justify-center gap-1 text-[#1A252E] hover:bg-[#EED37E] hover:scale-105 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A252E]"
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] font-bold tracking-[0.12em] uppercase">
                  Tour
                </span>
              </button>
            </div>
          </motion.div>

          {/* Bottom Row */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6 relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg bg-[#1A252E]">
              <Image
                src={aboutPage.visionMission.bottomImage}
                alt={aboutPage.visionMission.bottomImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              {aboutPage.visionMission.bottomParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#2F404E] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us? — Same Homepage 3D Flip Icons & Transitions */}
      <section className="bg-[#1A252E] text-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
                {aboutPage.whyChooseUs.heading}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {aboutPage.whyChooseUs.subheading}
              </p>
            </div>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3 Service Pillars with Homepage Hover-Flip Icon Animation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {about.features.map((feature, idx) => (
              <motion.div
                key={feature.id}
                tabIndex={0}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-lg p-1"
              >
                <div className="flip-perspective w-14 h-14 mb-5">
                  <div className="flip-inner relative w-full h-full">
                    {/* Front Face */}
                    <div
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 rounded-full border border-white/25 bg-[#23313D] text-white flex items-center justify-center"
                    >
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    {/* Back Face (Visible on Hover Flip) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="absolute inset-0 rounded-full border border-[#EED37E] bg-[#EED37E] text-[#162028] flex items-center justify-center shadow-lg"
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
              </motion.div>
            ))}
          </div>

          {/* 3 Rounded Architectural Showcase Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutPage.whyChooseUs.galleryImages.map((img, idx) => (
              <motion.div
                key={img.alt}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-[#121B22] shadow-lg"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Our Customers Says — 2-Card Carousel with Homepage Motion Transition */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-20 lg:py-24 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-lg">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A252E] mb-2">
                What Our Customers Says
              </h2>
              <p className="text-sm text-[#2F404E] leading-relaxed">
                Verified perspectives from homeowners, architectural investors, and residential partners.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => prevCarouselIndex(prev, testimonials.length))
                }
                aria-label="Previous customer testimonials"
                className="w-10 h-10 rounded-full border border-[#1A252E]/30 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => nextCarouselIndex(prev, testimonials.length))
                }
                aria-label="Next customer testimonials"
                className="w-10 h-10 rounded-full border border-[#1A252E]/30 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIndex}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 14 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {visibleTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="relative flex flex-col sm:block sm:min-h-[300px]"
                >
                  {/* Architectural Image Backdrop */}
                  <div className="relative w-full sm:w-[70%] h-56 sm:h-[295px] rounded-2xl overflow-hidden shadow-md bg-[#1A252E]">
                    <Image
                      src={item.primaryImage}
                      alt={`${item.clientName} residence`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  {/* Overlapping White Quote Card */}
                  <div className="relative z-10 -mt-12 mx-3 sm:mx-0 sm:mt-0 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 sm:w-[66%] bg-white rounded-2xl shadow-xl p-6 space-y-4">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#D9A726] text-[#D9A726]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <blockquote className="text-xs sm:text-sm leading-relaxed text-[#2F404E] line-clamp-4">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
                          <Image
                            src={item.avatar}
                            alt={item.clientName}
                            fill
                            sizes="40px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <div className="font-display text-sm font-bold text-[#1A252E]">
                            {item.clientName}
                          </div>
                          <div className="text-[11px] text-slate-500">{item.clientRole}</div>
                        </div>
                      </div>
                      <Quote className="w-6 h-6 text-[#1A252E]/15 shrink-0" aria-hidden="true" />
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Meet The Awesome Team — Reuses Exact Homepage Team Member Cards & Hover Social Icons */}
      <section id="team" className="bg-[#1A252E] text-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <TeamShowcaseGrid
            heading="Meet The Awesome Team"
            subheading="Dedicated residential specialists with deep architectural knowledge and discreet client representation."
            ctaLabel="View All Team"
          />
        </div>
      </section>

      {/* Partner Architectural Marks Strip */}
      <section
        aria-label="Realar Architectural Divisions"
        className="bg-[#B9C6D0] text-[#1A252E] py-12 lg:py-14 border-b border-[#1A252E]/15"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {aboutPage.partners.map((partner) => (
            <div
              key={partner.id}
              className="flex flex-col items-center justify-center gap-2 text-[#253542]"
            >
              <span className="w-12 h-12 rounded-xl border border-[#1A252E]/15 bg-white/35 flex items-center justify-center text-[#1A252E]">
                <PartnerMarkIcon icon={partner.icon} />
              </span>
              <div>
                <div className="font-display text-xs font-bold text-[#1A252E]">
                  {partner.title}
                </div>
                <div className="text-[10px] font-medium text-[#3C4F5E]">
                  {partner.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
