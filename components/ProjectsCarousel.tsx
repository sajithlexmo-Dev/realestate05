'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONTENT, type ProjectResidence } from '@/lib/site-data';
import { getCarouselWindow, nextCarouselIndex, prevCarouselIndex } from '@/lib/realar-logic';

export function FloorPlanBlueprint({ planCode }: { planCode: ProjectResidence['planCode'] }) {
  // Architectural white-line vector schematic tailored to each residence layout
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-[290px] max-h-[220px] drop-shadow-sm"
      aria-label="Architectural residence floor plan schematic"
    >
      {/* Outer Architectural Perimeter */}
      {planCode === 'solar-villa' && (
        <>
          <polygon
            points="65,30 220,30 220,90 290,90 290,220 135,245 65,195"
            stroke="white"
            strokeWidth="2.5"
            fill="rgba(255,255,255,0.06)"
          />
          <line x1="145" y1="30" x2="145" y2="165" stroke="white" strokeWidth="1.8" />
          <line x1="65" y1="115" x2="290" y2="115" stroke="white" strokeWidth="1.8" />
          <line x1="215" y1="115" x2="215" y2="232" stroke="white" strokeWidth="1.8" />
          {/* Stair & Kitchen Island */}
          <rect x="85" y="45" width="44" height="50" stroke="white" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="160" y="48" width="42" height="32" stroke="white" strokeWidth="1.2" />
          <rect x="155" y="135" width="45" height="65" stroke="white" strokeWidth="1.2" />
          <rect x="230" y="130" width="42" height="45" stroke="white" strokeWidth="1.2" />
          {/* Terrace & Pool */}
          <rect x="125" y="205" width="55" height="24" stroke="#EED37E" strokeWidth="1.5" />
        </>
      )}

      {planCode === 'skyline-pavilion' && (
        <>
          <polygon
            points="50,45 275,45 305,120 275,225 50,225"
            stroke="white"
            strokeWidth="2.5"
            fill="rgba(255,255,255,0.06)"
          />
          <line x1="155" y1="45" x2="155" y2="225" stroke="white" strokeWidth="1.8" />
          <line x1="50" y1="135" x2="295" y2="135" stroke="white" strokeWidth="1.8" />
          <rect x="70" y="65" width="60" height="48" stroke="white" strokeWidth="1.2" />
          <rect x="175" y="65" width="80" height="45" stroke="white" strokeWidth="1.2" />
          <circle cx="235" cy="180" r="22" stroke="#EED37E" strokeWidth="1.5" />
        </>
      )}

      {planCode === 'courtyard-house' && (
        <>
          <rect
            x="55"
            y="35"
            width="250"
            height="205"
            stroke="white"
            strokeWidth="2.5"
            fill="rgba(255,255,255,0.06)"
          />
          {/* Central Open Courtyard */}
          <rect x="130" y="95" width="100" height="85" stroke="#EED37E" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="55" y1="135" x2="130" y2="135" stroke="white" strokeWidth="1.6" />
          <line x1="230" y1="135" x2="305" y2="135" stroke="white" strokeWidth="1.6" />
          <rect x="70" y="55" width="44" height="55" stroke="white" strokeWidth="1.2" />
          <rect x="245" y="55" width="44" height="55" stroke="white" strokeWidth="1.2" />
        </>
      )}

      {planCode === 'terrace-loft' && (
        <>
          <polygon
            points="75,35 285,35 285,205 180,240 75,205"
            stroke="white"
            strokeWidth="2.5"
            fill="rgba(255,255,255,0.06)"
          />
          <line x1="180" y1="35" x2="180" y2="240" stroke="white" strokeWidth="1.8" />
          <line x1="75" y1="120" x2="285" y2="120" stroke="white" strokeWidth="1.8" />
          <rect x="95" y="55" width="60" height="42" stroke="white" strokeWidth="1.2" />
          <rect x="205" y="55" width="60" height="42" stroke="white" strokeWidth="1.2" />
          <rect x="120" y="145" width="120" height="44" stroke="#EED37E" strokeWidth="1.5" />
        </>
      )}

      {/* Dimension ticks */}
      <line x1="40" y1="260" x2="310" y2="260" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
      <text x="150" y="274" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="sans-serif" letterSpacing="1.5">
        FLOOR PLAN
      </text>
    </svg>
  );
}

export default function ProjectsCarousel({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectResidence) => void;
}) {
  const { heading, backgroundImage, items } = SITE_CONTENT.projectsSection;
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleProjects = getCarouselWindow(items, activeIndex, 2);
  const activeProject = items[activeIndex];

  return (
    <section
      id="projects"
      aria-label="Modern Living Residences"
      className="relative overflow-hidden bg-[#313D47] text-white min-h-[600px] lg:h-[600px] flex items-center py-10 lg:py-0"
    >
      {/* Atmospheric Architectural Background matching reference */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D3842]/82 via-[#3C4954]/58 to-[#2D3842]/40" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Side: Continuous Timeline Rail with White Dots & Active Number Circle */}
          <div className="lg:col-span-1 flex lg:flex-col items-center justify-center lg:justify-between lg:h-[380px] gap-6 lg:gap-0 relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-[1px] bg-white/40"
            />
            {items.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select project ${proj.number}: ${proj.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="relative z-10 flex items-center justify-center w-11 h-11 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E] rounded-full"
                >
                  {isActive ? (
                    <span className="w-11 h-11 rounded-full bg-white text-[#1A252E] font-display font-bold text-sm flex items-center justify-center ring-[10px] ring-white/25 shadow-lg transition-all duration-200">
                      <span className="tabular-nums">{proj.number}</span>
                    </span>
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-white/95 hover:bg-[#EED37E] hover:scale-125 transition-all duration-200 shadow-sm" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Center-Left Copy with Outlined PROJECTS Ghost Watermark */}
          <div className="lg:col-span-4 space-y-5 relative">
            <div className="relative pt-4">
              <div
                aria-hidden="true"
                className="font-display font-bold uppercase tracking-[0.06em] text-[3.25rem] sm:text-[4rem] lg:text-[4.35rem] leading-none select-none pointer-events-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] -mb-6 sm:-mb-7"
              >
                PROJECTS
              </div>
              <h2 className="relative z-10 font-display text-3xl sm:text-[2.15rem] lg:text-[2.35rem] font-bold leading-[1.18] text-white text-balance">
                {heading}
              </h2>
            </div>

            <p className="text-slate-100/90 text-sm sm:text-[15px] leading-relaxed max-w-md">
              {activeProject.description}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="inline-flex items-center gap-2.5 bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] font-semibold text-sm px-6 py-3.5 chamfer-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white shadow-md"
              >
                <span>Explore More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Side: 2 Clean Chamfered Cards with Floor Plan Hover Reveal & Bottom Gold Buttons */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {visibleProjects.map((project) => (
                <div key={project.id} className="relative pb-6">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect floor plan and details for ${project.title}`}
                    className="group relative block w-full text-left h-[260px] sm:h-[290px] lg:h-[310px] overflow-hidden chamfer-card bg-[#202E3A] shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EED37E]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 35vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Floor Plan Hover Reveal Overlay */}
                    <div className="absolute inset-3 chamfer-card-sm bg-[#1B2732]/92 backdrop-blur-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                      <FloorPlanBlueprint planCode={project.planCode} />
                      <div className="mt-1.5 flex items-center justify-center gap-2 text-[11px] font-medium text-slate-200 tabular-nums whitespace-nowrap">
                        <span>{project.sqft.replace(' sq ft', ' sqft')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.bedrooms} Bed</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.levels.split(' + ')[0]}</span>
                      </div>
                    </div>
                  </button>

                  {/* Overlapping Circular Champagne Gold Arrow Button centered on card bottom edge */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open ${project.title} details`}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full bg-[#EED37E] hover:bg-[#F5DE93] text-[#162028] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Bottom Carousel Progress Bars & Arrows */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {items.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to project ${proj.number}`}
                    className="py-2 cursor-pointer"
                  >
                    <span
                      className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-12 bg-[#EED37E]' : 'w-10 bg-white/80 hover:bg-white'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => prevCarouselIndex(prev, items.length))}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full border border-white/30 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => nextCarouselIndex(prev, items.length))}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full border border-white/30 text-white hover:bg-[#EED37E] hover:text-[#162028] hover:border-[#EED37E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
