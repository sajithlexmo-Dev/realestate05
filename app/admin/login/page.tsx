'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { useRealarStore } from '@/lib/use-realar-store';

export default function AdminLoginPage() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const { hydrated, isAuthenticated, login } = useRealarStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hydrated && isAuthenticated) {
      router.replace('/admin');
    }
  }, [hydrated, isAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.valid) {
      setError(res.error ?? 'Invalid credentials.');
      return;
    }
    setError(null);
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-[#16212A] text-white flex flex-col">
      {/* Subtle Background Image Overlay */}
      <div className="fixed inset-0 pointer-events-none">
        <Image
          src="/images/hero_modern_villa_1796794162444.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#121B22]/95 via-[#16212A]/85 to-[#1A252E]/95" />
      </div>

      {/* Top Minimal Header */}
      <header className="relative z-10 max-w-[1280px] w-full mx-auto px-6 sm:px-8 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-sm"
        >
          <span className="w-9 h-9 rounded-lg border border-[#EED37E]/60 text-[#EED37E] flex items-center justify-center">
            <Building2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <div className="font-display text-lg font-bold tracking-[0.14em] leading-none">
              REALAR
            </div>
            <div className="text-[10px] tracking-[0.2em] text-slate-400 mt-1">
              ADMIN PORTAL
            </div>
          </div>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#EED37E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Website</span>
        </Link>
      </header>

      {/* Centered Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md rounded-2xl bg-white text-[#1A252E] shadow-2xl border border-white/15 p-8 sm:p-10 space-y-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F404E]">
              <ShieldCheck className="w-4 h-4 text-[#B48A1E]" aria-hidden="true" />
              <span>Realar Estate Administration</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A252E]">
              Administrator Sign In
            </h1>
            <p className="text-sm text-[#4A5E6D]">
              Sign in to manage property listings, verified client reviews, and public site settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#1A252E] mb-2"
              >
                Username / Email
              </label>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-300 bg-[#F7F9FB] pl-10 pr-4 py-3 text-sm text-[#1A252E] placeholder:text-slate-400 focus:outline-none focus:border-[#1A252E] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#1A252E] mb-2"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock
                  className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-300 bg-[#F7F9FB] pl-10 pr-11 py-3 text-sm text-[#1A252E] placeholder:text-slate-400 focus:outline-none focus:border-[#1A252E] focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1A252E] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm py-3.5 chamfer-btn transition-colors cursor-pointer"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
