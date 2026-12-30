'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  User,
  Clock,
  Tag,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import type { BlogPost } from '@/lib/site-data';
import { filterBlogPosts, nextCarouselIndex, prevCarouselIndex } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';
import BlogSidebar from './BlogSidebar';

function BlogMediaPreview({ post, priority = false }: { post: BlogPost; priority?: boolean }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = post.galleryImages && post.galleryImages.length > 0
    ? post.galleryImages
    : [{ src: post.image, alt: post.imageAlt }];

  const activeSlide = slides[slideIdx % slides.length];
  const hasGallery = slides.length > 1;

  return (
    <div className="relative h-64 sm:h-[400px] rounded-2xl overflow-hidden bg-[#121B22] shadow-md">
      <Link href={`/blogs/${post.id}`} aria-label={`Read article: ${post.title}`} className="relative block w-full h-full">
        <Image
          src={activeSlide.src}
          alt={activeSlide.alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 780px"
          unoptimized={activeSlide.src.startsWith('data:')}
          referrerPolicy="no-referrer"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      {hasGallery && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setSlideIdx((prev) => prevCarouselIndex(prev, slides.length));
            }}
            aria-label="Previous article photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-md flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setSlideIdx((prev) => nextCarouselIndex(prev, slides.length));
            }}
            aria-label="Next article photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EED37E] text-[#1A252E] shadow-md flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
}

export default function BlogListPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const store = useRealarStore();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? '');
  const [tag, setTag] = useState(searchParams.get('tag') ?? '');

  const filteredPosts = filterBlogPosts(store.blogs, { query, category, tag });
  const hasActiveFilter = Boolean(query || category || tag);

  const handleFilterChange = (next: { query?: string; category?: string; tag?: string }) => {
    const nextQ = next.query ?? '';
    const nextCat = next.category ?? '';
    const nextTag = next.tag ?? '';
    setQuery(nextQ);
    setCategory(nextCat);
    setTag(nextTag);

    const params = new URLSearchParams();
    if (nextQ) params.set('q', nextQ);
    if (nextCat) params.set('category', nextCat);
    if (nextTag) params.set('tag', nextTag);
    const qs = params.toString();
    router.replace(qs ? `/blogs?${qs}` : '/blogs', { scroll: false });
  };

  return (
    <>
      {/* Page Header Banner */}
      <section className="relative overflow-hidden bg-[#16212A] text-white py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_modern_villa_1796794162444.jpg"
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
            Latest News
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#EED37E] transition-colors">
              Home
            </Link>
            <ArrowRight className="w-3.5 h-3.5 text-[#EED37E]" aria-hidden="true" />
            <span className="text-white font-medium">Blog</span>
          </nav>
        </motion.div>
      </section>

      {/* Main Two-Column Blog Feed & Sidebar (Boxed Model) */}
      <section className="bg-[#B9C6D0] text-[#1A252E] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          {hasActiveFilter && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1A252E]/15">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#1A252E]">
                <span className="font-semibold tabular-nums">
                  Showing {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
                </span>
                {category && (
                  <span className="text-[#2F404E]">· Category: {category}</span>
                )}
                {tag && (
                  <span className="text-[#2F404E]">· Tag: {tag}</span>
                )}
                {query && (
                  <span className="text-[#2F404E]">· Search: &ldquo;{query}&rdquo;</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleFilterChange({ query: '', category: '', tag: '' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A252E] hover:text-[#334A5C] underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Clear filters
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Feed Column */}
            <div className="lg:col-span-8 space-y-12">
              {filteredPosts.length === 0 ? (
                <div className="rounded-2xl bg-[#C8D3DC] border border-[#1A252E]/15 p-10 text-center space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#1A252E]">
                    No matching articles found
                  </h2>
                  <p className="text-sm text-[#2F404E] max-w-md mx-auto">
                    No architectural stories matched your current search or tag filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleFilterChange({ query: '', category: '', tag: '' })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-xs px-6 py-3 transition-colors cursor-pointer"
                  >
                    View All Articles
                  </button>
                </div>
              ) : (
                filteredPosts.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.24) }}
                    className="group space-y-5 pb-10 border-b border-[#1A252E]/15 last:border-b-0 last:pb-0"
                  >
                    <BlogMediaPreview post={post} priority={idx === 0} />

                    {/* Unboxed Metadata Row */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#2F404E] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                        <span>{post.author}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                        <span>{post.date}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleFilterChange({ query, category: post.category, tag })
                        }
                        className="inline-flex items-center gap-1.5 hover:text-[#1A252E] hover:underline cursor-pointer"
                      >
                        <Tag className="w-3.5 h-3.5 text-[#1A252E]" aria-hidden="true" />
                        <span>{post.category}</span>
                      </button>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A252E] leading-snug text-balance">
                      <Link
                        href={`/blogs/${post.id}`}
                        className="hover:text-[#334A5C] transition-colors focus-visible:outline-2 focus-visible:outline-[#1A252E] rounded-sm"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-sm sm:text-base text-[#2F404E] leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="pt-1">
                      <Link
                        href={`/blogs/${post.id}`}
                        className="inline-flex items-center gap-2.5 rounded-full border border-[#1A252E]/35 hover:bg-[#1A252E] hover:text-white text-[#1A252E] font-semibold text-xs tracking-wider uppercase px-6 py-3 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1A252E]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.article>
                ))
              )}
            </div>

            {/* Right Sidebar Column */}
            <div className="lg:col-span-4">
              <BlogSidebar
                activeQuery={query}
                activeCategory={category}
                activeTag={tag}
                onFilterChange={handleFilterChange}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
