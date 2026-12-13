'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { COURSES } from '@/data/courses';
import { formatGBP } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

export default function CoursesPage() {
  const { addToCart, isInCart } = useCart();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedFormat, setSelectedFormat] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('popular');

  const categories = ['All', 'Technology & Cloud', 'Cyber Security', 'FinTech & AI', 'Executive Leadership'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Level 7 Postgraduate'];
  const formats = ['All', 'Self-Paced', 'Live Cohort', 'Blended Executive'];

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      // Search filter
      const matchesSearch =
        !search.trim() ||
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.subtitle.toLowerCase().includes(search.toLowerCase()) ||
        course.skillsGained.some((s) => s.toLowerCase().includes(search.toLowerCase())) ||
        course.instructor.name.toLowerCase().includes(search.toLowerCase());

      // Category filter
      const matchesCategory =
        selectedCategory === 'All' ||
        course.category.toLowerCase().includes(selectedCategory.toLowerCase());

      // Level filter
      const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

      // Format filter
      const matchesFormat = selectedFormat === 'All' || course.format === selectedFormat;

      return matchesSearch && matchesCategory && matchesLevel && matchesFormat;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return (a.salePrice || a.price) - (b.salePrice || b.price);
      if (sortBy === 'price-high') return (b.salePrice || b.price) - (a.salePrice || a.price);
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: popular
      return b.enrolledCount - a.enrolledCount;
    });
  }, [search, selectedCategory, selectedLevel, selectedFormat, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSelectedFormat('All');
    setSortBy('popular');
  };

  return (
    <div className="w-full bg-[#ffffff] min-h-screen text-[#090d16] py-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        {/* Header Title */}
        <div className="border-b border-[#e2e8f0] pb-8 mb-8">
          <div className="flex items-center gap-2 text-[12px] font-title text-[#64748b] mb-2">
            <Link href="/" className="hover:text-[#0072bc]">Home</Link>
            <span>/</span>
            <span className="text-[#0072bc]">Academic Catalogue</span>
          </div>
          <h1 className="font-headline text-[32px] sm:text-[44px] font-bold text-[#090d16] mb-3">
            Academic Course Catalogue Hub
          </h1>
          <p className="font-body text-[16px] text-[#334155] max-w-3xl">
            Explore Ofqual-aligned postgraduate diplomas, specialized cyber certifications, and quantitative finance masterclasses delivered by London industry fellows.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-6 mb-8 flex flex-col gap-6">
          {/* Top row: search + sort */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b] text-[20px]">
                search
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by keywords, skills or instructor..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/50 text-[#090d16] text-[14px] font-body focus:outline-none focus:border-[#0072bc]"
              />
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <label htmlFor="sort-select" className="text-[13px] font-title text-[#64748b] whitespace-nowrap">
                Sort By:
              </label>
              <select
                id="sort-select"
                aria-label="Sort courses by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#f8fcff] border border-[#cbd5e1]/50 text-[#090d16] px-3 py-2 text-[13px] font-title focus:outline-none focus:border-[#0072bc]"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Discipline Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#e2e8f0]">
            <span className="text-[12px] font-title font-bold text-[#64748b] uppercase mr-2">
              Discipline:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 font-title text-[12px] font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0072bc] text-[#ffffff]'
                    : 'bg-[#e2e8f0] text-[#334155] hover:text-[#0072bc]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Filter dropdowns (Level & Format) */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center gap-2">
              <label htmlFor="level-filter" className="text-[12px] font-title text-[#64748b]">Level:</label>
              <select
                id="level-filter"
                aria-label="Filter courses by level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="bg-[#f8fcff] border border-[#e2e8f0] text-[#334155] px-3 py-1 text-[12px] font-title focus:outline-none"
              >
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl}>{lvl}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="format-filter" className="text-[12px] font-title text-[#64748b]">Format:</label>
              <select
                id="format-filter"
                aria-label="Filter courses by format"
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="bg-[#f8fcff] border border-[#e2e8f0] text-[#334155] px-3 py-1 text-[12px] font-title focus:outline-none"
              >
                {formats.map((fmt) => (
                  <option key={fmt} value={fmt}>{fmt}</option>
                ))}
              </select>
            </div>

            {(search || selectedCategory !== 'All' || selectedLevel !== 'All' || selectedFormat !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[12px] font-title text-[#0072bc] hover:underline flex items-center gap-1 ml-auto"
              >
                <span className="material-symbols-outlined text-[14px]">refresh</span>
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Banner */}
        <div className="flex items-center justify-between mb-6 text-[13px] font-title text-[#64748b]">
          <span>
            Showing <strong className="text-[#0072bc]">{filteredCourses.length}</strong> accredited courses
          </span>
          <span className="text-[#64748b]">Canary Wharf Academy Syllabus 2026/2027</span>
        </div>

        {/* Course Cards Grid */}
        {filteredCourses.length === 0 ? (
          <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-12 text-center my-8">
            <span className="material-symbols-outlined text-[#0072bc] text-[48px] mb-3 block">
              search_off
            </span>
            <h3 className="font-headline text-[20px] font-bold text-[#090d16] mb-2">
              No matching courses found
            </h3>
            <p className="font-body text-[14px] text-[#64748b] max-w-md mx-auto mb-6">
              Try adjusting your search terms or resetting the discipline and level filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-[#f5f9fe] border border-[#e2e8f0] hover:border-[#0072bc]/60 transition-all flex flex-col justify-between shadow-xl group"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={course.thumbnailUrl}
                      alt={course.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#ffffff]/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-title font-bold text-[#0072bc] uppercase">
                      {course.category}
                    </div>
                    {course.ofqualAligned && (
                      <div className="absolute top-3 right-3 bg-[#0072bc] text-[#ffffff] font-title text-[10px] font-bold uppercase px-2 py-0.5">
                        Ofqual Level 7
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-[12px] font-title text-[#64748b] mb-2">
                      <span className="text-[#334155]">{course.level}</span>
                      <span className="flex items-center gap-1 text-[#0072bc]">
                        <span className="material-symbols-outlined text-[14px]">star</span>
                        {course.rating} ({course.reviewsCount})
                      </span>
                    </div>

                    <h3 className="font-headline text-[18px] font-bold text-[#090d16] mb-2 group-hover:text-[#005fa0] transition-colors leading-snug">
                      <Link href={`/courses/${course.slug}`}>
                        {course.title}
                      </Link>
                    </h3>

                    <p className="font-body text-[13px] text-[#64748b] line-clamp-2 mb-4 leading-relaxed">
                      {course.subtitle}
                    </p>

                    <div className="flex items-center gap-3 text-[12px] font-title text-[#64748b] pt-2 border-t border-[#e2e8f0]">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        {course.durationWeeks} Weeks
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">layers</span>
                        {course.format}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#e2e8f0] text-[12px] font-title text-[#334155]">
                      <span className="material-symbols-outlined text-[16px] text-[#64748b]">school</span>
                      <span>{course.instructor.name}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-[#e2e8f0] mt-4 flex items-center justify-between">
                  <div>
                    <span className="font-headline text-[22px] font-bold text-[#0072bc] block">
                      {formatGBP(course.salePrice || course.price)}
                    </span>
                    <span className="text-[10px] font-title text-[#64748b] uppercase">inc. UK VAT</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="px-3.5 py-2 border border-[#cbd5e1] text-[#090d16] hover:border-[#0072bc] font-title text-[12px] transition-colors"
                    >
                      Syllabus
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToCart(course)}
                      className="px-4 py-2 bg-[#0072bc] text-[#ffffff] font-title text-[12px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-sm"
                    >
                      {isInCart(course.id) ? 'In Cart' : 'Enrol'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
