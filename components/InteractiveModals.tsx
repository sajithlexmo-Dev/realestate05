'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  CheckCircle2,
  Calendar,
  Smartphone,
} from 'lucide-react';
import type { ProjectResidence, PropertyListing, BlogPost } from '@/lib/site-data';
import { formatPropertyPrice, validateVisitBooking } from '@/lib/realar-logic';
import { FloorPlanBlueprint } from './ProjectsCarousel';

export type ActiveModal =
  | { type: 'property'; data: PropertyListing }
  | { type: 'project'; data: ProjectResidence }
  | { type: 'blog'; data: BlogPost }
  | { type: 'visit'; prefillTitle?: string }
  | { type: 'app' }
  | { type: 'legal'; title: string }
  | null;

export default function InteractiveModals({
  modal,
  onClose,
  onOpenVisit,
}: {
  modal: ActiveModal;
  onClose: () => void;
  onOpenVisit: (prefillTitle?: string) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  const handleClose = () => {
    setFormErrors({});
    setVisitSubmitted(false);
    onClose();
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFormErrors({});
        setVisitSubmitted(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateVisitBooking({ name, email, preferredDate });
    if (!check.valid) {
      setFormErrors(check.errors);
      return;
    }
    setFormErrors({});
    setVisitSubmitted(true);
    setName('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
  };

  return (
    <AnimatePresence>
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Realar Detail Dialog"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0D151C]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#1A252E] text-white border border-white/15 shadow-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/25 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {modal.type === 'property' && (
              <div className="space-y-6">
                <div className="pr-12">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#EED37E] mb-2">
                    <span className="tabular-nums">{modal.data.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{modal.data.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-300 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {modal.data.location}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {modal.data.title}
                  </h2>
                </div>

                <div className="relative h-60 sm:h-72 chamfer-card overflow-hidden bg-[#121B22]">
                  <Image
                    src={modal.data.image}
                    alt={modal.data.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
                  <div className="font-display text-2xl font-bold text-[#EED37E] tabular-nums">
                    {formatPropertyPrice(modal.data.price)}
                  </div>
                  <div className="flex items-center gap-5 text-sm text-slate-200 tabular-nums">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
                      {modal.data.beds} Beds
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
                      {modal.data.baths} Baths
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize2 className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
                      {modal.data.sqft} sqft
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {modal.data.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-200">
                  {modal.data.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-white/10 bg-[#23313D] px-3.5 py-2.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-300">
                    Advisor: <strong className="text-white">{modal.data.agentName}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenVisit(modal.data.title)}
                    className="bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer"
                  >
                    Schedule Private Tour
                  </button>
                </div>
              </div>
            )}

            {modal.type === 'project' && (
              <div className="space-y-6">
                <div className="pr-12">
                  <div className="text-xs font-semibold text-[#EED37E] mb-1 tabular-nums">
                    Project {modal.data.number} · {modal.data.levels}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {modal.data.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative h-56 chamfer-card-sm overflow-hidden bg-[#121B22]">
                    <Image
                      src={modal.data.image}
                      alt={modal.data.imageAlt}
                      fill
                      sizes="320px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="h-56 chamfer-card-sm bg-[#23313D] border border-white/15 flex flex-col items-center justify-center p-4">
                    <FloorPlanBlueprint planCode={modal.data.planCode} />
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {modal.data.description}
                </p>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300 tabular-nums">
                  <span>
                    Area: <strong className="text-white">{modal.data.sqft}</strong> ·{' '}
                    <strong className="text-white">{modal.data.bedrooms} Bedrooms</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenVisit(modal.data.title)}
                    className="bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-5 py-2.5 chamfer-btn transition-colors cursor-pointer"
                  >
                    Request Floor Plan PDF
                  </button>
                </div>
              </div>
            )}

            {modal.type === 'blog' && (
              <article className="space-y-5">
                <div className="pr-12">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#EED37E] mb-2">
                    <span>{modal.data.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-300">{modal.data.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-300">{modal.data.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {modal.data.title}
                  </h2>
                </div>

                <div className="relative h-56 sm:h-64 chamfer-card overflow-hidden">
                  <Image
                    src={modal.data.image}
                    alt={modal.data.imageAlt}
                    fill
                    sizes="640px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-4 text-sm text-slate-200 leading-relaxed">
                  {modal.data.fullContent.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </article>
            )}

            {modal.type === 'visit' && (
              <div className="space-y-5">
                <div className="pr-12">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#EED37E] mb-1">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Private Architectural Viewing</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {modal.prefillTitle
                      ? `Request Tour: ${modal.prefillTitle}`
                      : 'Request A Private Visit'}
                  </h2>
                </div>

                {visitSubmitted ? (
                  <div className="rounded-xl bg-[#23313D] border border-emerald-400/30 p-6 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>Private Tour Request Confirmed</span>
                    </div>
                    <p className="text-sm text-slate-300">
                      A senior Realar property advisor will send architectural floor plans and confirm your viewing time shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleVisitSubmit} noValidate className="space-y-4">
                    <div>
                      <label htmlFor="visit-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="visit-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Brooklyn Simmons"
                        className="w-full rounded-lg bg-[#23313D] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E]"
                      />
                      {formErrors.name && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="visit-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="visit-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@example.com"
                          className="w-full rounded-lg bg-[#23313D] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E]"
                        />
                        {formErrors.email && (
                          <p role="alert" className="mt-1 text-xs text-rose-400">
                            {formErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="visit-date" className="block text-xs font-medium text-slate-300 mb-1.5">
                          Preferred Viewing Date
                        </label>
                        <input
                          id="visit-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full rounded-lg bg-[#23313D] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#EED37E]"
                        />
                        {formErrors.preferredDate && (
                          <p role="alert" className="mt-1 text-xs text-rose-400">
                            {formErrors.preferredDate}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="visit-notes" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Notes (Optional)
                      </label>
                      <textarea
                        id="visit-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred residences or floor plan questions..."
                        className="w-full rounded-lg bg-[#23313D] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer"
                    >
                      Confirm Visit Request
                    </button>
                  </form>
                )}
              </div>
            )}

            {modal.type === 'app' && (
              <div className="space-y-5 pr-8">
                <div className="flex items-center gap-3 text-[#EED37E]">
                  <Smartphone className="w-6 h-6" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wider">REALAR MOBILE</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Realar Living Solutions Mobile Companion
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Save architectural residences, inspect room-by-room floor plans, and message your dedicated property specialist directly from iOS or Android.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenVisit('Realar iOS App Early Access')}
                    className="rounded-xl bg-[#23313D] hover:bg-[#EED37E] hover:text-[#162028] border border-white/15 p-4 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs opacity-80">Download on</div>
                    <div className="font-display text-base font-bold">App Store (iOS)</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenVisit('Realar Android App Early Access')}
                    className="rounded-xl bg-[#23313D] hover:bg-[#EED37E] hover:text-[#162028] border border-white/15 p-4 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs opacity-80">Get it on</div>
                    <div className="font-display text-base font-bold">Google Play</div>
                  </button>
                </div>
              </div>
            )}

            {modal.type === 'legal' && (
              <div className="space-y-4 pr-8">
                <h2 className="font-display text-2xl font-bold text-white">
                  {modal.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Realar Living Solutions maintains transparent privacy, brokerage compliance, and client confidentiality standards across all architectural property inquiries and private viewings.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
