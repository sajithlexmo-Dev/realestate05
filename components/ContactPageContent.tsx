'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  User,
  MessageSquare,
  Send,
  ChevronDown,
  CheckCircle2,
  Star,
  Navigation,
  ExternalLink,
  Plus,
  Minus,
  LocateFixed,
  Layers,
} from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import { validateContactInquiry } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';

function ContactCardIcon({ iconName }: { iconName: 'address' | 'phone' | 'email' }) {
  switch (iconName) {
    case 'address':
      return <MapPin className="w-5 h-5" aria-hidden="true" />;
    case 'phone':
      return <Phone className="w-5 h-5" aria-hidden="true" />;
    case 'email':
      return <Mail className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function ContactPageContent() {
  const { contactPage } = SITE_CONTENT;
  const { settings } = useRealarStore();
  const shouldReduceMotion = useReducedMotion();

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(contactPage.visitSection.serviceOptions[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedDetails, setSubmittedDetails] = useState<{
    name: string;
    service: string;
    email: string;
  } | null>(null);

  // Interactive Map state
  const [zoom, setZoom] = useState(1);
  const [activeLandmarkId, setActiveLandmarkId] = useState(
    contactPage.visitSection.mapLocation.landmarks[0].id
  );
  const [showArchitecturalGrid, setShowArchitecturalGrid] = useState(false);
  const [directionsOpen, setDirectionsOpen] = useState(false);

  const activeLandmark =
    contactPage.visitSection.mapLocation.landmarks.find((lm) => lm.id === activeLandmarkId) ??
    contactPage.visitSection.mapLocation.landmarks[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactInquiry({ name, email, service, message });
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedDetails(null);
      return;
    }
    setErrors({});
    setSubmittedDetails({
      name: name.trim(),
      service,
      email: email.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Page Header Banner */}
      <section className="relative overflow-hidden bg-[#16212A] text-white py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src={contactPage.heroImage}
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
            {contactPage.heroTitle}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#EED37E] transition-colors">
              Home
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <span className="text-white font-medium">Contact</span>
          </nav>
        </motion.div>
      </section>

      {/* Our Contact Information — 3 Dark Cards with 3D Hover-Flip Icons */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-xl mx-auto mb-12"
          >
            <div className="w-8 h-px bg-[#1A252E]/35 mx-auto mb-2.5" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2F404E]">
              {contactPage.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A252E] mt-2">
              {contactPage.heading}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactPage.cards.map((card, idx) => {
              const dynamicLines =
                card.iconName === 'address'
                  ? [{ label: settings.address }]
                  : card.iconName === 'phone'
                  ? settings.phones.map((phone) => ({
                      label: phone,
                      href: `tel:${phone.replace(/\s+/g, '')}`,
                    }))
                  : card.lines;

              return (
                <motion.div
                  key={card.id}
                  tabIndex={0}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-[#1A252E] text-white rounded-xl p-7 flex items-start gap-5 shadow-lg border border-white/10 hover:-translate-y-0.5 transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                >
                  {/* 3D Mouse Hover Flip Circular Icon */}
                  <div className="flip-perspective w-14 h-14 shrink-0">
                    <div className="flip-inner relative w-full h-full">
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className="absolute inset-0 rounded-full border border-white/25 bg-[#23313D] text-white flex items-center justify-center"
                      >
                        <ContactCardIcon iconName={card.iconName} />
                      </div>
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 rounded-full border border-[#EED37E] bg-[#EED37E] text-[#162028] flex items-center justify-center shadow-lg"
                      >
                        <ContactCardIcon iconName={card.iconName} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <h3 className="font-display text-base font-bold text-white group-hover:text-[#EED37E] transition-colors">
                      {card.title}
                    </h3>
                    <div className="flex flex-col gap-1 text-sm text-slate-300 leading-relaxed tabular-nums">
                      {dynamicLines.map((line) =>
                        line.href ? (
                          <a
                            key={line.label}
                            href={line.href}
                            className="hover:text-[#EED37E] hover:underline transition-colors truncate"
                          >
                            {line.label}
                          </a>
                        ) : (
                          <p key={line.label}>{line.label}</p>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Schedule a Visit Form & Location Map Split (Boxed Model) */}
      <section className="bg-[#1A252E] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch rounded-2xl overflow-hidden shadow-2xl border border-white/10 min-h-[600px]">
            {/* Left Split: Interior Backdrop + Floating White Form Card */}
            <div className="relative p-6 sm:p-10 lg:p-12 flex items-center justify-center bg-[#121B22]">
              <Image
                src={contactPage.visitSection.backgroundImage}
                alt={contactPage.visitSection.backgroundImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#121B22]/30" aria-hidden="true" />

              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-[440px] bg-white text-[#1A252E] rounded-3xl shadow-2xl p-7 sm:p-9"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A252E] mb-6">
                  {contactPage.visitSection.formHeading}
                </h2>

                {submittedDetails ? (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#F4F7F9] border border-emerald-600/25 p-6 space-y-4"
                  >
                    <div className="flex items-center gap-2.5 text-emerald-700 font-semibold text-base">
                      <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Visit Request Received</span>
                    </div>
                    <p className="text-sm text-[#2F404E] leading-relaxed">
                      Thank you, <strong>{submittedDetails.name}</strong>. Our{' '}
                      <strong>{submittedDetails.service}</strong> specialist will reach out to{' '}
                      <span className="underline">{submittedDetails.email}</span> to confirm your appointment.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedDetails(null)}
                      className="inline-flex items-center justify-center rounded-full bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-xs px-5 py-2.5 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Name
                      </label>
                      <div className="group relative flex items-center">
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                          }}
                          placeholder="Your Name*"
                          className="w-full rounded-full border border-slate-300 bg-white pl-5 pr-12 py-3.5 text-sm text-[#1A252E] placeholder:text-slate-500 focus:outline-none focus:border-[#1A252E] transition-colors"
                        />
                        <span className="flip-perspective absolute right-4 w-5 h-5 pointer-events-none">
                          <span className="flip-inner relative block w-full h-full">
                            <span
                              style={{ backfaceVisibility: 'hidden' }}
                              className="absolute inset-0 flex items-center justify-center text-slate-500"
                            >
                              <User className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                              className="absolute inset-0 flex items-center justify-center text-[#B48A1E]"
                            >
                              <User className="w-4 h-4" aria-hidden="true" />
                            </span>
                          </span>
                        </span>
                      </div>
                      {errors.name && (
                        <p role="alert" className="mt-1.5 pl-4 text-xs font-medium text-rose-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Your Email
                      </label>
                      <div className="group relative flex items-center">
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                          }}
                          placeholder="Your Email*"
                          className="w-full rounded-full border border-slate-300 bg-white pl-5 pr-12 py-3.5 text-sm text-[#1A252E] placeholder:text-slate-500 focus:outline-none focus:border-[#1A252E] transition-colors"
                        />
                        <span className="flip-perspective absolute right-4 w-5 h-5 pointer-events-none">
                          <span className="flip-inner relative block w-full h-full">
                            <span
                              style={{ backfaceVisibility: 'hidden' }}
                              className="absolute inset-0 flex items-center justify-center text-slate-500"
                            >
                              <Mail className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                              className="absolute inset-0 flex items-center justify-center text-[#B48A1E]"
                            >
                              <Mail className="w-4 h-4" aria-hidden="true" />
                            </span>
                          </span>
                        </span>
                      </div>
                      {errors.email && (
                        <p role="alert" className="mt-1.5 pl-4 text-xs font-medium text-rose-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Service Category Select */}
                    <div>
                      <label htmlFor="contact-service" className="sr-only">
                        Inquiry Category
                      </label>
                      <div className="group relative flex items-center">
                        <select
                          id="contact-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full appearance-none rounded-full border border-slate-300 bg-white pl-5 pr-12 py-3.5 text-sm text-[#1A252E] focus:outline-none focus:border-[#1A252E] transition-colors cursor-pointer"
                        >
                          {contactPage.visitSection.serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <span className="flip-perspective absolute right-4 w-5 h-5 pointer-events-none">
                          <span className="flip-inner relative block w-full h-full">
                            <span
                              style={{ backfaceVisibility: 'hidden' }}
                              className="absolute inset-0 flex items-center justify-center text-slate-500"
                            >
                              <ChevronDown className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                              className="absolute inset-0 flex items-center justify-center text-[#B48A1E]"
                            >
                              <ChevronDown className="w-4 h-4" aria-hidden="true" />
                            </span>
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Message Field */}
                    <div>
                      <label htmlFor="contact-message" className="sr-only">
                        Type Your Message
                      </label>
                      <div className="group relative">
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                          }}
                          placeholder="Type Your Message"
                          className="w-full rounded-2xl border border-slate-300 bg-white pl-5 pr-12 py-3.5 text-sm text-[#1A252E] placeholder:text-slate-500 focus:outline-none focus:border-[#1A252E] transition-colors resize-none"
                        />
                        <span className="flip-perspective absolute right-4 top-4 w-5 h-5 pointer-events-none">
                          <span className="flip-inner relative block w-full h-full">
                            <span
                              style={{ backfaceVisibility: 'hidden' }}
                              className="absolute inset-0 flex items-center justify-center text-slate-500"
                            >
                              <MessageSquare className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                              className="absolute inset-0 flex items-center justify-center text-[#B48A1E]"
                            >
                              <MessageSquare className="w-4 h-4" aria-hidden="true" />
                            </span>
                          </span>
                        </span>
                      </div>
                      {errors.message && (
                        <p role="alert" className="mt-1.5 pl-4 text-xs font-medium text-rose-600">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit CTA with Hover Flip Icon */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="group inline-flex items-center gap-2.5 bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                      >
                        <span>Submit Message</span>
                        <span className="flip-perspective w-4 h-4 inline-block">
                          <span className="flip-inner relative block w-full h-full">
                            <span
                              style={{ backfaceVisibility: 'hidden' }}
                              className="absolute inset-0 flex items-center justify-center"
                            >
                              <Send className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                              className="absolute inset-0 flex items-center justify-center text-[#EED37E]"
                            >
                              <Send className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </span>
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>

            {/* Right Split: Interactive Monochrome Architectural Street Map */}
            <div className="relative min-h-[480px] lg:min-h-full bg-[#DADEE0] text-[#1A252E] overflow-hidden">
              {/* Scalable Grayscale Vector Map */}
              <div
                className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                <svg
                  viewBox="0 0 800 700"
                  className="w-full h-full object-cover"
                  aria-hidden="true"
                >
                  {/* Base Terrain */}
                  <rect width="800" height="700" fill={showArchitecturalGrid ? '#CED5D9' : '#E2E5E7'} />

                  {/* Parks & Water Contour */}
                  <path
                    d="M -20 430 Q 170 400 280 480 T 520 530 T 830 470 L 830 585 Q 520 620 270 555 T -20 510 Z"
                    fill="#CBD2D6"
                  />
                  <rect x="65" y="95" width="130" height="90" rx="14" fill="#D4D9DC" />
                  <rect x="490" y="130" width="170" height="105" rx="16" fill="#D4D9DC" />
                  <rect x="310" y="545" width="150" height="80" rx="12" fill="#D4D9DC" />

                  {/* Secondary Street Network */}
                  <g stroke="#F8FAFA" strokeWidth="5" fill="none" strokeLinecap="round">
                    <path d="M 0 155 L 800 185" />
                    <path d="M 0 265 L 800 245" />
                    <path d="M 0 365 L 800 385" />
                    <path d="M 145 0 L 175 700" />
                    <path d="M 310 0 L 295 700" />
                    <path d="M 465 0 L 495 700" />
                    <path d="M 650 0 L 620 700" />
                  </g>

                  {/* Primary Arterial Highways */}
                  <g stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round">
                    <path d="M -20 315 Q 240 310 420 375 T 820 340" />
                    <path d="M 410 -10 Q 430 220 420 375 T 450 720" />
                    <path d="M 110 -10 L 720 690" />
                  </g>

                  {/* Architectural Parcel Grid Overlay when toggled */}
                  {showArchitecturalGrid && (
                    <g stroke="#1A252E" strokeOpacity="0.12" strokeWidth="1">
                      <line x1="0" y1="100" x2="800" y2="100" />
                      <line x1="0" y1="200" x2="800" y2="200" />
                      <line x1="0" y1="300" x2="800" y2="300" />
                      <line x1="0" y1="400" x2="800" y2="400" />
                      <line x1="0" y1="500" x2="800" y2="500" />
                      <line x1="200" y1="0" x2="200" y2="700" />
                      <line x1="400" y1="0" x2="400" y2="700" />
                      <line x1="600" y1="0" x2="600" y2="700" />
                    </g>
                  )}

                  {/* Subtle Map Typography */}
                  <g fill="#6B7782" fontSize="12" fontWeight="600" letterSpacing="1.4">
                    <text x="530" y="110">VICTORIA DISTRICT</text>
                    <text x="90" y="302">HILTONA ROAD</text>
                    <text x="520" y="362">GALLERY ROW</text>
                    <text x="190" y="512">RIVERFRONT WALK</text>
                  </g>

                  {/* Roundabout */}
                  <circle cx="420" cy="375" r="22" fill="#E2E5E7" stroke="#FFFFFF" strokeWidth="8" />
                </svg>

                {/* Landmark Pins */}
                {contactPage.visitSection.mapLocation.landmarks.map((lm) => {
                  const isMain = lm.id === contactPage.visitSection.mapLocation.landmarks[0].id;
                  const isSelected = lm.id === activeLandmarkId;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setActiveLandmarkId(lm.id)}
                      aria-label={lm.label}
                      style={{
                        left: `${(lm.x / 800) * 100}%`,
                        top: `${(lm.y / 700) * 100}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A252E]"
                    >
                      <span
                        className={`flip-perspective block ${isMain ? 'w-11 h-11' : 'w-8 h-8'}`}
                      >
                        <span className="flip-inner relative block w-full h-full">
                          <span
                            style={{ backfaceVisibility: 'hidden' }}
                            className={`absolute inset-0 rounded-full flex items-center justify-center shadow-lg border ${
                              isSelected
                                ? 'bg-[#1A252E] text-[#EED37E] border-white'
                                : 'bg-white text-[#1A252E] border-slate-300'
                            }`}
                          >
                            <MapPin className={isMain ? 'w-5 h-5' : 'w-4 h-4'} aria-hidden="true" />
                          </span>
                          <span
                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                            className="absolute inset-0 rounded-full flex items-center justify-center shadow-lg border border-[#1A252E] bg-[#EED37E] text-[#1A252E]"
                          >
                            <MapPin className={isMain ? 'w-5 h-5' : 'w-4 h-4'} aria-hidden="true" />
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Floating Location Card (Matches Reference Top-Left Card) */}
              <div className="relative z-10 m-4 sm:m-5 max-w-[290px] bg-white rounded-xl shadow-lg border border-slate-200 p-4 space-y-2.5">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#1A252E]">
                    {contactPage.visitSection.mapLocation.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-snug mt-0.5">
                    {settings.address}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-700 tabular-nums">
                  <span className="font-semibold text-[#1A252E]">
                    {contactPage.visitSection.mapLocation.rating.toFixed(1)}
                  </span>
                  <Star className="w-3.5 h-3.5 fill-[#D9A726] text-[#D9A726]" aria-hidden="true" />
                  <span className="text-slate-500">
                    ({contactPage.visitSection.mapLocation.reviewCount} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setDirectionsOpen((prev) => !prev)}
                    className="group inline-flex items-center gap-1.5 bg-[#1A252E] hover:bg-[#273642] text-white text-xs font-medium px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" aria-hidden="true" />
                    <span>{directionsOpen ? 'Hide Coordinates' : 'Open in Maps'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setZoom(1.2);
                      setActiveLandmarkId(contactPage.visitSection.mapLocation.landmarks[0].id);
                      setDirectionsOpen(true);
                    }}
                    aria-label="Center map on Realar office"
                    className="group w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-[#1A252E] hover:border-[#1A252E] transition-colors cursor-pointer"
                  >
                    <span className="flip-perspective w-4 h-4 block">
                      <span className="flip-inner relative block w-full h-full">
                        <span
                          style={{ backfaceVisibility: 'hidden' }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span
                          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                          className="absolute inset-0 flex items-center justify-center text-[#B48A1E]"
                        >
                          <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                  </button>
                </div>

                {directionsOpen && (
                  <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600 space-y-1 tabular-nums">
                    <div className="font-semibold text-[#1A252E]">{activeLandmark.label}</div>
                    <div>GPS: {contactPage.visitSection.mapLocation.coordinatesLabel}</div>
                    <div>Private valet courtyard entrance off Victoria Rd.</div>
                  </div>
                )}
              </div>

              {/* Bottom-Left Map Layer Switcher Thumbnail */}
              <button
                type="button"
                onClick={() => setShowArchitecturalGrid((prev) => !prev)}
                aria-label="Toggle architectural parcel grid"
                className="group absolute left-4 bottom-4 z-10 w-12 h-12 rounded-lg bg-[#1A252E] border-2 border-white shadow-lg text-white flex flex-col items-center justify-center gap-0.5 cursor-pointer hover:bg-[#273642] transition-colors"
              >
                <span className="flip-perspective w-4 h-4 block">
                  <span className="flip-inner relative block w-full h-full">
                    <span
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      className="absolute inset-0 flex items-center justify-center text-[#EED37E]"
                    >
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span className="text-[9px] font-medium tracking-wide">
                  {showArchitecturalGrid ? 'Parcel' : 'Map'}
                </span>
              </button>

              {/* Bottom-Right Zoom & Recenter Controls */}
              <div className="absolute right-4 bottom-4 z-10 flex items-center gap-1 bg-white rounded-lg shadow-lg border border-slate-200 p-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in map"
                  className="group w-8 h-8 rounded flex items-center justify-center text-[#1A252E] hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </button>
                <span className="px-1.5 text-[11px] font-semibold text-slate-600 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out map"
                  className="group w-8 h-8 rounded flex items-center justify-center text-[#1A252E] hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setActiveLandmarkId(contactPage.visitSection.mapLocation.landmarks[0].id);
                  }}
                  aria-label="Reset map view"
                  className="group w-8 h-8 rounded flex items-center justify-center text-[#1A252E] hover:bg-slate-100 border-l border-slate-200 cursor-pointer"
                >
                  <LocateFixed className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
