'use client';

import React, { useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import ShapeGrid from '@/components/ui/ShapeGrid';
import HeroCurves from '@/components/ui/HeroCurves';
import BentCircuit from '@/components/ui/BentCircuit';
import HeroTypewriter from '@/components/ui/HeroTypewriter';
import {
  SpatialCardCarousel,
  type SpatialCardItem,
} from '@/components/ui/spatial-card-carousel';
import { COURSES } from '@/data/courses';

export default function EduHeavenSpatialHero() {
  const router = useRouter();
  const [isCardAreaHovered, setIsCardAreaHovered] = useState(false);

  // Build 7 orbital cards (1 focal center + 6 surrounding satellites) from EduHeaven's real courses
  const spatialCourseItems: SpatialCardItem[] = useMemo(() => {
    const baseCourses = COURSES.slice(0, 7);
    // Ensure we always have 7 orbital items for the full 3D orbital ring
    const padded = [...baseCourses];
    while (padded.length < 7 && COURSES.length > 0) {
      padded.push(COURSES[padded.length % COURSES.length]);
    }

    return padded.map((course, index) => ({
      id: `${course.id}-${index}`,
      title: course.title,
      subtitle: `${course.level} • ${course.category}`,
      image: course.thumbnailUrl,
      href: `/courses/${course.slug}`,
      renderContent: () => (
        <div className="relative h-full w-full overflow-hidden group rounded-[14.5px] bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            className="relative z-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            draggable={false}
          />
          <div className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-[#0072bc] shadow-sm">
            {course.category}
          </div>
          <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-white via-white/95 to-transparent pt-10 text-slate-900 pointer-events-none">
            <div className="flex items-center justify-between gap-1.5">
              <div className="text-[13px] font-black text-slate-900 tracking-tight leading-tight line-clamp-1">
                {course.title}
              </div>
              <ArrowUpRight
                size={13}
                className="text-[#0072bc] shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>
            <div className="text-[11px] font-medium text-slate-600 line-clamp-1 mt-0.5">
              {course.level} • {course.durationWeeks} Weeks • {course.format}
            </div>
          </div>
        </div>
      ),
    }));
  }, []);

  const handleCardClick = useCallback(
    (item: SpatialCardItem) => {
      if (item.href) {
        router.push(item.href);
      }
    },
    [router]
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen lg:min-h-[640px] lg:h-[calc(100vh-72px)] lg:max-h-[860px] w-full overflow-x-clip lg:overflow-hidden bg-gradient-to-b from-[#f8fcff] via-[#f0f7fc] to-white border-b border-sky-100 flex items-center justify-center py-10 sm:py-12 lg:py-6 select-none"
    >
      {/* 1. BACKGROUND EFFECTS (Exact SuffixIT ShapeGrid + HeroCurves + BentCircuit) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <ShapeGrid
          className="absolute inset-0 size-full opacity-55"
          shape="square"
          direction="diagonal"
          lineColor="#cfe6f8"
          hoverColor="#38bdf8"
          hoverFillColor="#7dd3fc"
          fillOpacity={0.18}
          cellSize={44}
          speed={0.35}
          glow={0.45}
          trail={0.65}
          radius={1.8}
          clickCascade={true}
          intro={false}
          fade={0.88}
        />

        <div
          className="absolute inset-0 overflow-hidden -translate-y-14 sm:-translate-y-24 lg:-translate-y-28 transition-opacity duration-1000 ease-out"
          style={{ opacity: 0.75 }}
        >
          <HeroCurves />
        </div>

        <div
          className="absolute inset-0 flex items-start justify-center -translate-y-4 sm:-translate-y-10 lg:-translate-y-14 pointer-events-none transition-opacity duration-1000 ease-out"
          style={{ opacity: 0.55 }}
        >
          <BentCircuit className="w-full max-w-6xl h-auto" />
        </div>

        {/* Mirrored Bottom Circuit Traces framing below the Hero cards */}
        <div
          className="absolute inset-0 flex items-end justify-center translate-y-4 sm:translate-y-8 lg:translate-y-10 pointer-events-none transition-opacity duration-1000 ease-out"
          style={{ opacity: 1 }}
          aria-hidden="true"
        >
          <BentCircuit className="w-full max-w-6xl h-auto scale-y-[-1] scale-x-[-1]" />
        </div>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-b from-sky-300/25 via-[#0072bc]/10 to-transparent blur-3xl -z-10 transition-opacity duration-1000 ease-out"
          style={{ opacity: 1 }}
          aria-hidden="true"
        />
      </div>

      {/* 2. HERO CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.18fr] items-center gap-4 sm:gap-6 lg:gap-8 overflow-visible">
          {/* Left Column */}
          <div className="contents lg:block lg:relative lg:z-30 lg:pointer-events-auto lg:text-left">
            {/* Soft radial readability halo behind left text column on desktop */}
            <div
              className="pointer-events-none hidden lg:block absolute -inset-x-10 -inset-y-8 -z-10 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 45% 50%, rgba(255,255,255,0.92) 0%, rgba(244,249,255,0.78) 55%, transparent 80%)',
              }}
              aria-hidden="true"
            />

            {/* Eyebrow Pill */}
            <div className="order-1 lg:order-none mb-4 hidden lg:inline-flex suffix-tag">
              <span className="suffix-tag-dot" />
              <span>Ofqual-Aligned • Canary Wharf, London</span>
            </div>

            {/* Monolithic Kinetic Headline with Two-Line Reserved Runway Typewriter */}
            <h1 className="order-1 lg:order-none relative z-30 text-left !m-0 text-[26px] sm:text-[clamp(28px,3.3vw,48px)] font-black leading-[1.14] tracking-[-0.03em] md:tracking-[-0.04em] text-[#061c32]">
              Master executive tech diplomas that{' '}
              <span className="block mt-1 min-h-[2.35em] overflow-visible leading-[1.14]">
                <HeroTypewriter
                  words={[
                    'lead enterprise cloud.',
                    'defend cyber systems.',
                    'power global FinTech.',
                    'verify on public ledger.',
                    'accelerate your career.',
                  ]}
                  typingSpeed={72}
                  deletingSpeed={36}
                  pauseDuration={2400}
                />
              </span>
            </h1>

            {/* Authoritative Subtitle */}
            <p className="order-3 lg:order-none relative z-30 mt-2 mb-5 sm:mt-3 sm:mb-6 text-[13px] sm:text-[15.5px] leading-[1.7] text-[#1e293b] max-w-[500px] font-medium text-left">
              EduHeaven London Academy delivers Ofqual-aligned Level 7 postgraduate diplomas, hands-on cloud sandboxes, and executive cohorts directly from Canary Wharf, London.
            </p>

            {/* Dual Action Buttons */}
            <div className="order-4 lg:order-none relative z-30 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Link
                href="/courses"
                className="relative group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0072bc] to-[#0284c7] hover:from-[#005a96] hover:to-[#0072bc] text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_0_24px_rgba(0,114,188,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_32px_rgba(0,114,188,0.7)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Explore Courses</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/95 hover:bg-white text-slate-800 hover:text-[#0072bc] border border-slate-200/90 hover:border-[#0072bc]/30 px-6 py-3 text-xs sm:text-sm font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 backdrop-blur-md transition-all duration-300 cursor-pointer"
              >
                <Sparkles
                  size={14}
                  className="text-[#0072bc] transition-transform duration-300 group-hover:rotate-12"
                />
                <span>Speak with Admissions</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Exact 3D Orbital SpatialCardCarousel */}
          <div
            onMouseEnter={() => setIsCardAreaHovered(true)}
            onMouseLeave={() => setIsCardAreaHovered(false)}
            onPointerEnter={() => setIsCardAreaHovered(true)}
            onPointerLeave={() => setIsCardAreaHovered(false)}
            className="order-2 lg:order-none relative z-10 flex items-center justify-center w-full overflow-visible"
          >
            <div className="relative w-full overflow-visible flex items-center justify-center">
              <SpatialCardCarousel
                items={spatialCourseItems}
                theme="light"
                autoPlay={true}
                paused={isCardAreaHovered}
                interval={2600}
                pauseOnHover={true}
                enableWheel={false}
                onCardClick={handleCardClick}
                ariaLabel="EduHeaven London Academy 3D Programme Showcase"
                className="!bg-transparent !shadow-none !border-0 !h-[380px] sm:!h-[520px] lg:!h-[600px] w-full overflow-visible"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
