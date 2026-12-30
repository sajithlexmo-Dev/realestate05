'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUp,
  Building2,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import { validateEmailAddress } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';
import { SocialIcon } from './SocialIcon';

export default function SiteFooter({
  onOpenLegalNotice,
}: {
  onOpenLegalNotice: (title: string) => void;
}) {
  const { brand } = SITE_CONTENT;
  const { settings, isAuthenticated } = useRealarStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleFooterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEmailAddress(newsletterEmail);
    if (!check.valid) {
      setNewsletterError(check.error ?? 'Please enter a valid email address.');
      setNewsletterDone(false);
      return;
    }
    setNewsletterError(null);
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#B9C6D0] text-[#1A252E] pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1A252E]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#1A252E] rounded-sm">
              <span className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#1A252E]/25 text-[#1A252E]">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-display text-lg font-bold tracking-[0.14em] text-[#1A252E] leading-none">
                  {brand.name}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.2em] text-[#3A4D5D] mt-1">
                  {brand.tagline}
                </div>
              </div>
            </Link>

            <p className="text-sm text-[#2F404E] leading-relaxed max-w-xs">
              {brand.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {settings.socials.map((soc) => {
                const external = soc.url.startsWith('http');
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={`Realar ${soc.label}`}
                    className="w-9 h-9 rounded-full border border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <SocialIcon name={soc.icon} className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Get In Touch */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-base font-bold text-[#1A252E]">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#2F404E]">
              <li className="group flex items-start gap-3">
                <span className="flip-perspective w-8 h-8 shrink-0">
                  <span className="flip-inner relative block w-full h-full">
                    <span
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 rounded-full border border-[#1A252E]/25 flex items-center justify-center"
                    >
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      className="absolute inset-0 rounded-full border border-[#1A252E] bg-[#1A252E] text-[#EED37E] flex items-center justify-center"
                    >
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span>{settings.address}</span>
              </li>
              <li className="group flex items-start gap-3">
                <span className="flip-perspective w-8 h-8 shrink-0">
                  <span className="flip-inner relative block w-full h-full">
                    <span
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 rounded-full border border-[#1A252E]/25 flex items-center justify-center"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      className="absolute inset-0 rounded-full border border-[#1A252E] bg-[#1A252E] text-[#EED37E] flex items-center justify-center"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <div className="flex flex-col tabular-nums">
                  {settings.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="group flex items-start gap-3">
                <span className="flip-perspective w-8 h-8 shrink-0">
                  <span className="flip-inner relative block w-full h-full">
                    <span
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 rounded-full border border-[#1A252E]/25 flex items-center justify-center"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      className="absolute inset-0 rounded-full border border-[#1A252E] bg-[#1A252E] text-[#EED37E] flex items-center justify-center"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <div className="flex flex-col">
                  {brand.emails.map((mail) => (
                    <a key={mail} href={`mailto:${mail}`} className="hover:underline">
                      {mail}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Useful Link */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-base font-bold text-[#1A252E]">
              Useful Link
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2F404E]">
              <li>
                <Link href="/properties" className="hover:text-[#1A252E] hover:underline">
                  All Properties
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1A252E] hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#team" className="hover:text-[#1A252E] hover:underline">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-[#1A252E] hover:underline">
                  Residences
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#1A252E] hover:underline">
                  Latest News
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-base font-bold text-[#1A252E]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2F404E]">
              <li>
                <Link href="/#services" className="hover:text-[#1A252E] hover:underline">
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-[#1A252E] hover:underline">
                  Client Stories
                </Link>
              </li>
              <li>
                <Link href="/properties" className="hover:text-[#1A252E] hover:underline">
                  Luxury Villas
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-[#1A252E] hover:underline">
                  Floor Plans
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1A252E] hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Bar */}
        <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#1A252E]/15">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A252E] max-w-sm">
            Newsletter To Get Updated The Latest News
          </h3>

          <div className="w-full lg:max-w-lg">
            <form
              onSubmit={handleFooterSubscribe}
              noValidate
              className="flex flex-col sm:flex-row gap-3"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Enter your email
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError(null);
                }}
                placeholder="Enter your Email"
                className="flex-1 bg-white/80 border border-[#1A252E]/20 rounded-lg px-4 py-3 text-sm text-[#1A252E] placeholder:text-[#4D6172] focus:outline-none focus:border-[#1A252E]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1A252E]"
              >
                <span>Subscribe Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {newsletterError && (
              <p role="alert" className="mt-2 text-xs font-medium text-rose-700">
                {newsletterError}
              </p>
            )}
            {newsletterDone && (
              <p className="mt-2 text-xs font-medium text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                Subscribed! We will share curated architectural listings soon.
              </p>
            )}
          </div>
        </div>

        {/* Copyright & Back-to-top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#2F404E]">
          <p>Copyright © 2026 Realar Living Solutions. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalNotice('Terms of Service')}
              className="hover:text-[#1A252E] hover:underline cursor-pointer"
            >
              Terms of service
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalNotice('Privacy Policy')}
              className="hover:text-[#1A252E] hover:underline cursor-pointer"
            >
              Privacy policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalNotice('Cookie Preferences')}
              className="hover:text-[#1A252E] hover:underline cursor-pointer"
            >
              Cookies
            </button>
            <Link
              href={isAuthenticated ? '/admin' : '/admin/login'}
              className="hover:text-[#1A252E] hover:underline font-medium"
            >
              {isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="w-9 h-9 rounded-full border border-[#1A252E]/30 text-[#1A252E] hover:bg-[#1A252E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
