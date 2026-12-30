'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  User,
  Clock,
  Tag,
  Facebook,
  Twitter,
  Linkedin,
  Share2,
  Reply,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import type { BlogPost } from '@/lib/site-data';
import {
  getAdjacentBlogPosts,
  nextCarouselIndex,
  prevCarouselIndex,
  validateBlogComment,
} from '@/lib/realar-logic';
import { getUnifiedBlogHtml } from '@/lib/rich-text';
import { useRealarStore } from '@/lib/use-realar-store';
import SafeRichContent from './SafeRichContent';
import BlogSidebar from './BlogSidebar';

interface ArticleComment {
  id: string;
  author: string;
  date: string;
  text: string;
}

const INITIAL_COMMENTS: ArticleComment[] = [
  {
    id: 'c-1',
    author: 'Elena Vance',
    date: 'June 12, 2024',
    text: 'The shading overhang proportions combined with travertine thermal mass make a remarkable difference in afternoon interior comfort.',
  },
];

export default function BlogDetailPageContent({ post }: { post: BlogPost }) {
  const shouldReduceMotion = useReducedMotion();
  const store = useRealarStore();
  const { prev, next } = getAdjacentBlogPosts(store.blogs, post.id);
  const unifiedHtml = getUnifiedBlogHtml(post);

  // Gallery support on detail page
  const [slideIdx, setSlideIdx] = useState(0);
  const slides =
    post.galleryImages && post.galleryImages.length > 0
      ? post.galleryImages
      : [{ src: post.image, alt: post.imageAlt }];
  const activeSlide = slides[slideIdx % slides.length];

  // Share feedback
  const [copiedShare, setCopiedShare] = useState<string | null>(null);

  // Interactive Comment state
  const [comments, setComments] = useState<ArticleComment[]>(INITIAL_COMMENTS);
  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentErrors, setCommentErrors] = useState<Record<string, string>>({});
  const [commentPosted, setCommentPosted] = useState(false);

  const handleShareClick = (network: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedShare(network);
    setTimeout(() => setCopiedShare(null), 2600);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateBlogComment({
      name: commentName,
      email: commentEmail,
      comment: commentText,
    });
    if (!check.valid) {
      setCommentErrors(check.errors);
      setCommentPosted(false);
      return;
    }
    setCommentErrors({});
    setComments((prevList) => [
      {
        id: `c-${Date.now()}`,
        author: commentName.trim(),
        date: 'Just now',
        text: commentText.trim(),
      },
      ...prevList,
    ]);
    setCommentName('');
    setCommentEmail('');
    setCommentText('');
    setCommentPosted(true);
  };

  return (
    <>
      {/* Article Banner */}
      <section className="relative overflow-hidden bg-[#16212A] text-white py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src={post.image}
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized={post.image.startsWith('data:')}
            referrerPolicy="no-referrer"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#131D25]/85 via-[#16222C]/75 to-[#16222C]/90" />
        </div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-8 text-center space-y-4"
        >
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-tight text-balance">
            {post.title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#EED37E] transition-colors">
              Home
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <Link
              href={`/blogs?category=${encodeURIComponent(post.category)}`}
              className="hover:text-[#EED37E] transition-colors"
            >
              {post.category}
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <span className="text-white font-medium line-clamp-1 max-w-xs sm:max-w-md">
              {post.title}
            </span>
          </nav>
        </motion.div>
      </section>

      {/* Main Article + Sidebar (Boxed Model) */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Article Body Column */}
          <article className="lg:col-span-8 space-y-8">
            {/* Primary Feature Photo / Gallery */}
            <div className="relative h-64 sm:h-[420px] rounded-2xl overflow-hidden bg-[#121B22] shadow-lg">
              <Image
                src={activeSlide.src}
                alt={activeSlide.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 780px"
                unoptimized={activeSlide.src.startsWith('data:')}
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((idx) => prevCarouselIndex(idx, slides.length))}
                    aria-label="Previous article gallery image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((idx) => nextCarouselIndex(idx, slides.length))}
                    aria-label="Next article gallery image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Metadata Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#2F404E] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                <span>{post.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                <span>{post.date}</span>
              </span>
              <Link
                href={`/blogs?category=${encodeURIComponent(post.category)}`}
                className="inline-flex items-center gap-1.5 hover:text-[#1A252E] hover:underline"
              >
                <Tag className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                <span>{post.category}</span>
              </Link>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </span>
            </div>

            {/* Unified Rich-Text Article Body */}
            <SafeRichContent html={unifiedHtml} />

            {/* Tags & Share Strip */}
            <div className="border-y border-[#1A252E]/15 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-bold text-[#1A252E] mr-1">
                  Tags:
                </span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blogs?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 rounded bg-[#A7B6C2]/70 hover:bg-[#1A252E] hover:text-white text-[#1A252E] text-xs font-medium transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold text-[#1A252E] mr-1">
                  Share:
                </span>
                {[
                  { label: 'Facebook', icon: <Facebook className="w-3.5 h-3.5" /> },
                  { label: 'Twitter', icon: <Twitter className="w-3.5 h-3.5" /> },
                  { label: 'LinkedIn', icon: <Linkedin className="w-3.5 h-3.5" /> },
                  { label: 'Copy link', icon: <Share2 className="w-3.5 h-3.5" /> },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleShareClick(item.label)}
                    aria-label={`Share article on ${item.label}`}
                    className="w-8 h-8 rounded-full border border-[#1A252E]/25 text-[#1A252E] hover:bg-[#1A252E] hover:text-[#EED37E] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {item.icon}
                  </button>
                ))}
                {copiedShare && (
                  <span className="text-xs font-semibold text-emerald-900 ml-1">
                    Link ready ({copiedShare})
                  </span>
                )}
              </div>
            </div>

            {/* Previous Post / Next Post Navigation */}
            <div className="border-b border-[#1A252E]/15 pb-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {prev ? (
                <Link
                  href={`/blogs/${prev.id}`}
                  className="group flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-[#1A252E] rounded-xl"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#121B22] shrink-0">
                    <Image
                      src={prev.image}
                      alt={prev.imageAlt}
                      fill
                      sizes="64px"
                      unoptimized={prev.image.startsWith('data:')}
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#2F404E]">
                      Previous Post
                    </div>
                    <div className="font-display text-sm font-bold text-[#1A252E] group-hover:underline truncate">
                      {prev.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next && (
                <Link
                  href={`/blogs/${next.id}`}
                  className="group flex items-center justify-end gap-4 text-right focus-visible:outline-2 focus-visible:outline-[#1A252E] rounded-xl"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#2F404E]">
                      Next Post
                    </div>
                    <div className="font-display text-sm font-bold text-[#1A252E] group-hover:underline truncate">
                      {next.title}
                    </div>
                  </div>
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#121B22] shrink-0">
                    <Image
                      src={next.image}
                      alt={next.imageAlt}
                      fill
                      sizes="64px"
                      unoptimized={next.image.startsWith('data:')}
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>
              )}
            </div>

            {/* Leave a Comment Section */}
            <div className="space-y-6 pt-2">
              <div className="flex items-center gap-2.5">
                <Reply className="w-6 h-6 text-[#1A252E]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#1A252E]">
                  Leave a Comment
                </h2>
              </div>

              {comments.length > 0 && (
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-[#1A252E]/15 bg-white/60 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs text-[#2F404E]">
                        <span className="font-bold text-[#1A252E]">{c.author}</span>
                        <span className="tabular-nums">{c.date}</span>
                      </div>
                      <p className="text-sm text-[#2F404E] leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleCommentSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="comment-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="comment-name"
                      type="text"
                      value={commentName}
                      onChange={(e) => {
                        setCommentName(e.target.value);
                        if (commentErrors.name) {
                          setCommentErrors((prevErr) => ({ ...prevErr, name: '' }));
                        }
                      }}
                      placeholder="Your Name*"
                      className="w-full rounded-xl bg-white/85 border border-[#1A252E]/20 px-4 py-3 text-sm text-[#1A252E] placeholder:text-[#4D6172] focus:outline-none focus:border-[#1A252E]"
                    />
                    {commentErrors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                        {commentErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="comment-email" className="sr-only">
                      Your Email
                    </label>
                    <input
                      id="comment-email"
                      type="email"
                      value={commentEmail}
                      onChange={(e) => {
                        setCommentEmail(e.target.value);
                        if (commentErrors.email) {
                          setCommentErrors((prevErr) => ({ ...prevErr, email: '' }));
                        }
                      }}
                      placeholder="Your Email*"
                      className="w-full rounded-xl bg-white/85 border border-[#1A252E]/20 px-4 py-3 text-sm text-[#1A252E] placeholder:text-[#4D6172] focus:outline-none focus:border-[#1A252E]"
                    />
                    {commentErrors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                        {commentErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="comment-text" className="sr-only">
                    Write your comment
                  </label>
                  <textarea
                    id="comment-text"
                    rows={4}
                    value={commentText}
                    onChange={(e) => {
                      setCommentText(e.target.value);
                      if (commentErrors.comment) {
                        setCommentErrors((prevErr) => ({ ...prevErr, comment: '' }));
                      }
                    }}
                    placeholder="Write your comment*"
                    className="w-full rounded-xl bg-white/85 border border-[#1A252E]/20 px-4 py-3 text-sm text-[#1A252E] placeholder:text-[#4D6172] focus:outline-none focus:border-[#1A252E] resize-none"
                  />
                  {commentErrors.comment && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                      {commentErrors.comment}
                    </p>
                  )}
                </div>

                {commentPosted && (
                  <p role="status" className="text-xs font-medium text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Your comment has been published to the discussion.
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-xs tracking-wider uppercase px-6 py-3.5 transition-colors cursor-pointer"
                >
                  <span>Post Comment</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            </div>
          </article>

          {/* Right Sidebar */}
          <div className="lg:col-span-4">
            <BlogSidebar activeCategory={post.category} />
          </div>
        </div>
      </section>
    </>
  );
}
