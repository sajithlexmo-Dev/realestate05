'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useRealarStore } from '@/lib/use-realar-store';
import SiteFooter from './SiteFooter';

export default function BlogAndFooter({
  onOpenLegalNotice,
}: {
  onOpenLegalNotice: (title: string) => void;
}) {
  const store = useRealarStore();
  const featuredBlogs = store.blogs.slice(0, 2);

  return (
    <>
      {/* Latest Blog & News Section */}
      <section id="blogs" className="bg-[#1A252E] text-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Latest Blog &amp; News
              </h2>
            </div>
            <div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3 chamfer-btn transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Browse All Blog</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Alternating Editorial Rows */}
          <div className="divide-y divide-white/10">
            {featuredBlogs.map((post, idx) => {
              const imageRight = idx % 2 === 0;
              return (
                <article
                  key={post.id}
                  className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      imageRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-[#EED37E]">
                      <span>{post.category}</span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-300">{post.readTime}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug text-balance">
                      <Link href={`/blogs/${post.id}`} className="hover:text-[#EED37E] transition-colors">
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="font-semibold text-white">By {post.author}</span>
                        <span aria-hidden="true" className="text-slate-500">
                          ·
                        </span>
                        <span className="tabular-nums">{post.date}</span>
                      </div>

                      <Link
                        href={`/blogs/${post.id}`}
                        className="inline-flex items-center gap-2 bg-[#23313D] hover:bg-[#EED37E] hover:text-[#162028] text-white border border-white/15 hover:border-[#EED37E] text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imageRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Link
                      href={`/blogs/${post.id}`}
                      aria-label={`Read article: ${post.title}`}
                      className="group relative block w-full h-64 sm:h-72 chamfer-card overflow-hidden bg-[#121B22] focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                    >
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        unoptimized={post.image.startsWith('data:')}
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter onOpenLegalNotice={onOpenLegalNotice} />
    </>
  );
}
