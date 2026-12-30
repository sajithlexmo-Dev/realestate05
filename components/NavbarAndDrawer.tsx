'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONTENT } from '@/lib/site-data';
import { validateEmailAddress } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';
import { SocialIcon } from './SocialIcon';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Properties', href: '/properties' },
  { label: 'Services', href: '/#services' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
];

export default function NavbarAndDrawer() {
  const pathname = usePathname();
  const { settings, isAuthenticated } = useRealarStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEmailAddress(email);
    if (!check.valid) {
      setEmailError(check.error ?? 'Please enter a valid email.');
      setSubscribed(false);
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#1A252E]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Left Zone: Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-sm"
            aria-label="Realar Living Solutions Home"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-lg border border-[#EED37E]/50 text-[#EED37E]">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-semibold tracking-[0.14em] text-white">
              {SITE_CONTENT.brand.name}
            </span>
          </Link>

          {/* Right Side: Navigation Links + Drawer Icon Button (No Add Listing button) */}
          <div className="flex items-center gap-6 lg:gap-8 shrink-0">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href === '/blogs' && pathname.startsWith('/blogs')) ||
                  (link.href === '/properties' && pathname.startsWith('/properties'));
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#EED37E] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#EED37E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-sm ${
                      isActive ? 'text-[#EED37E] after:w-full' : 'after:w-0'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Nav Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-white/15 text-xs font-medium text-white hover:text-[#EED37E] hover:border-[#EED37E]/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
            >
              {mobileMenuOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" />
                  <span>Menu</span>
                </>
              )}
            </button>

            {/* Last Icon: Opens Right Slide-Over Drawer (Image 2) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Realar contact and newsletter drawer"
              aria-expanded={drawerOpen}
              className="flex flex-col items-end justify-center gap-1.5 w-11 h-11 px-2 rounded-md text-white hover:text-[#EED37E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
            >
              <span className="block w-6 h-[1.5px] bg-current rounded-full" />
              <span className="block w-4 h-[1.5px] bg-current rounded-full" />
              <span className="block w-6 h-[1.5px] bg-current rounded-full" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              aria-label="Mobile Navigation"
              className="lg:hidden bg-[#152028] border-t border-white/10 px-6 py-4 flex flex-col gap-2"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href === '/blogs' && pathname.startsWith('/blogs')) ||
                  (link.href === '/properties' && pathname.startsWith('/properties'));
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2.5 text-sm font-medium border-b border-white/5 last:border-none whitespace-nowrap ${
                      isActive ? 'text-[#EED37E]' : 'text-slate-200 hover:text-[#EED37E]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Slide-Over Contact & Newsletter Drawer (Reference Image 2) */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Realar Information Drawer">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#0E171F]/70 backdrop-blur-[2px]"
            />

            {/* White Slide Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[420px] h-full bg-white text-[#1A252E] shadow-2xl overflow-y-auto px-8 py-8 flex flex-col justify-between"
            >
              <div>
                {/* Close Button */}
                <div className="flex justify-end mb-4">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close drawer"
                    className="w-10 h-10 rounded-full border border-[#1A252E] flex items-center justify-center text-[#1A252E] hover:bg-[#1A252E] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Brand Header */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center w-11 h-11 rounded-lg border border-[#1A252E]/20 text-[#1A252E]">
                    <Building2 className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-display text-xl font-bold tracking-[0.12em] text-[#1A252E] leading-none">
                      {SITE_CONTENT.brand.name}
                    </div>
                    <div className="text-[10px] font-medium tracking-[0.22em] text-slate-600 mt-1">
                      {SITE_CONTENT.brand.tagline}
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 mb-8">
                  {SITE_CONTENT.brand.description}
                </p>

                {/* Get In Touch */}
                <div className="mb-8">
                  <h2 className="font-display text-lg font-bold text-[#1A252E] pb-2 border-b border-slate-200 relative">
                    Get In Touch
                    <span className="absolute left-0 bottom-[-1px] w-14 h-[2px] bg-[#EED37E]" />
                  </h2>

                  <ul className="mt-5 space-y-4 text-sm text-slate-700">
                    <li className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center shrink-0 text-[#1A252E]">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="leading-snug pt-0.5">{settings.address}</span>
                    </li>
                    <li className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center shrink-0 text-[#1A252E]">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5 tabular-nums">
                        {settings.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="hover:text-[#1A252E] hover:underline"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </li>
                    <li className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center shrink-0 text-[#1A252E]">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        {SITE_CONTENT.brand.emails.map((mail) => (
                          <a
                            key={mail}
                            href={`mailto:${mail}`}
                            className="hover:text-[#1A252E] hover:underline"
                          >
                            {mail}
                          </a>
                        ))}
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Subscribe Now */}
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1A252E] pb-2 border-b border-slate-200 relative">
                    Subscribe Now
                    <span className="absolute left-0 bottom-[-1px] w-14 h-[2px] bg-[#EED37E]" />
                  </h2>

                  <form onSubmit={handleSubscribe} noValidate className="mt-5">
                    <label htmlFor="drawer-newsletter-email" className="sr-only">
                      Your Email Address
                    </label>
                    <div className="flex items-center border-b border-slate-300 focus-within:border-[#1A252E] transition-colors pb-2">
                      <input
                        id="drawer-newsletter-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError(null);
                        }}
                        placeholder="Your Email Address"
                        className="w-full text-sm text-[#1A252E] placeholder:text-slate-400 bg-transparent focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Submit email subscription"
                        className="w-9 h-9 flex items-center justify-center text-[#1A252E] hover:text-[#B48A1E] transition-colors cursor-pointer shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>

                    {emailError && (
                      <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
                        {emailError}
                      </p>
                    )}

                    {subscribed && (
                      <p className="mt-2.5 text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Thank you. You are subscribed to Realar updates.
                      </p>
                    )}
                  </form>

                  {/* Social Links */}
                  <div className="flex items-center gap-5 mt-6 text-[#1A252E]">
                    {settings.socials.map((soc) => {
                      const external = soc.url.startsWith('http');
                      return (
                        <a
                          key={soc.id}
                          href={soc.url}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noopener noreferrer' : undefined}
                          onClick={() => setDrawerOpen(false)}
                          aria-label={`Realar on ${soc.label}`}
                          className="hover:text-[#B48A1E] transition-colors"
                        >
                          <SocialIcon name={soc.icon} className="w-4 h-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-8 border-t border-slate-200">
                <Link
                  href={isAuthenticated ? '/admin' : '/admin/login'}
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A252E] hover:text-[#B48A1E] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
