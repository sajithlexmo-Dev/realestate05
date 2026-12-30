'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, Calendar, Search } from 'lucide-react';
import { getBlogCategoriesWithCounts, getPopularBlogTags } from '@/lib/realar-logic';
import { useRealarStore } from '@/lib/use-realar-store';

export default function BlogSidebar({
  activeQuery = '',
  activeCategory = '',
  activeTag = '',
  onFilterChange,
}: {
  activeQuery?: string;
  activeCategory?: string;
  activeTag?: string;
  onFilterChange?: (next: { query?: string; category?: string; tag?: string }) => void;
}) {
  const router = useRouter();
  const store = useRealarStore();
  const [searchInput, setSearchInput] = useState(activeQuery);

  const categories = getBlogCategoriesWithCounts(store.blogs);
  const popularTags = getPopularBlogTags(store.blogs);
  const recentPosts = store.blogs.slice(0, 3);

  const applyFilter = (next: { query?: string; category?: string; tag?: string }) => {
    if (onFilterChange) {
      onFilterChange(next);
      return;
    }
    const params = new URLSearchParams();
    if (next.query) params.set('q', next.query);
    if (next.category) params.set('category', next.category);
    if (next.tag) params.set('tag', next.tag);
    const qs = params.toString();
    router.push(qs ? `/blogs?${qs}` : '/blogs');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyFilter({ query: searchInput.trim(), category: activeCategory, tag: activeTag });
  };

  return (
    <aside aria-label="Blog Sidebar" className="space-y-6">
      {/* Search Widget */}
      <div className="bg-[#1A252E] text-white rounded-2xl p-6 shadow-lg border border-white/10">
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <label htmlFor="blog-sidebar-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-sidebar-search"
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-full bg-[#23313D] border border-white/15 pl-4 pr-12 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EED37E] transition-colors"
          />
          <button
            type="submit"
            aria-label="Search blog articles"
            className="absolute right-2 w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-[#EED37E] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Post Categories */}
      <div className="bg-[#1A252E] text-white rounded-2xl p-6 shadow-lg border border-white/10">
        <h2 className="font-display text-lg font-bold text-white pb-3 border-b border-white/10 relative">
          Post Categories
          <span className="absolute left-0 bottom-[-1px] w-12 h-[2px] bg-[#EED37E]" />
        </h2>

        <ul className="mt-4 divide-y divide-white/10">
          {categories.map(({ category, count }) => {
            const isSelected = activeCategory.toLowerCase() === category.toLowerCase();
            return (
              <li key={category} className="py-3 first:pt-1 last:pb-1">
                <button
                  type="button"
                  onClick={() =>
                    applyFilter({
                      query: searchInput.trim(),
                      category: isSelected ? '' : category,
                      tag: activeTag,
                    })
                  }
                  className={`group w-full flex items-center justify-between text-sm transition-colors cursor-pointer ${
                    isSelected ? 'text-[#EED37E] font-semibold' : 'text-slate-300 hover:text-[#EED37E]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flip-perspective w-6 h-6 shrink-0 inline-block">
                      <span className="flip-inner relative block w-full h-full">
                        <span
                          style={{ backfaceVisibility: 'hidden' }}
                          className="absolute inset-0 flex items-center justify-center text-slate-400"
                        >
                          <Building2 className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span
                          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                          className="absolute inset-0 flex items-center justify-center text-[#EED37E]"
                        >
                          <Building2 className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                    <span>{category}</span>
                  </span>
                  <span className="tabular-nums text-xs text-slate-400">({count})</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Recent Posts */}
      <div className="bg-[#1A252E] text-white rounded-2xl p-6 shadow-lg border border-white/10">
        <h2 className="font-display text-lg font-bold text-white pb-3 border-b border-white/10 relative">
          Recent Posts
          <span className="absolute left-0 bottom-[-1px] w-12 h-[2px] bg-[#EED37E]" />
        </h2>

        <div className="mt-5 space-y-4">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blogs/${post.id}`}
              className="group flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-lg"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#121B22] shrink-0">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="64px"
                  unoptimized={post.image.startsWith('data:')}
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <h3 className="font-display text-xs sm:text-sm font-semibold text-white group-hover:text-[#EED37E] transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 tabular-nums">
                  <Calendar className="w-3 h-3 text-[#EED37E]" aria-hidden="true" />
                  <span>{post.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="bg-[#1A252E] text-white rounded-2xl p-6 shadow-lg border border-white/10">
        <h2 className="font-display text-lg font-bold text-white pb-3 border-b border-white/10 relative">
          Popular Tags
          <span className="absolute left-0 bottom-[-1px] w-12 h-[2px] bg-[#EED37E]" />
        </h2>

        <div className="mt-5 flex flex-wrap gap-2">
          {popularTags.map((tag) => {
            const isSelected = activeTag.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  applyFilter({
                    query: searchInput.trim(),
                    category: activeCategory,
                    tag: isSelected ? '' : tag,
                  })
                }
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#EED37E] text-[#162028] font-semibold'
                    : 'bg-[#23313D] text-slate-200 hover:bg-[#EED37E] hover:text-[#162028]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
