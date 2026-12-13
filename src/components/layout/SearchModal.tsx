'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { COURSES } from '@/data/courses';
import { formatGBP } from '@/lib/utils';

interface SearchModalProps {
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? COURSES.filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.category.toLowerCase().includes(query.toLowerCase()) ||
          c.skillsGained.some((s) => s.toLowerCase().includes(query.toLowerCase())) ||
          c.instructor.name.toLowerCase().includes(query.toLowerCase())
      )
    : COURSES.slice(0, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Academy Archive"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#f5f9fe] border border-[#0072bc]/40 shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0]">
          <div className="flex items-center gap-3 flex-1">
            <span className="material-symbols-outlined text-[#0072bc] text-[24px]">search</span>
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, disciplines, instructors or skills..."
              className="w-full bg-transparent text-[#090d16] placeholder:text-[#64748b] text-[16px] font-title focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#64748b] hover:text-[#0072bc] p-1"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Quick Filter tags */}
        <div className="flex flex-wrap items-center gap-2 py-3 border-b border-[#e2e8f0]">
          <span className="text-[11px] font-title font-bold text-[#64748b] uppercase">Trending:</span>
          {['Cloud Architecture', 'Cyber Security', 'FinTech', 'Level 7'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="px-2.5 py-0.5 bg-[#e2e8f0] text-[11px] font-title text-[#334155] hover:text-[#0072bc] hover:bg-[#f0f7fc] transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="mt-4 max-h-96 overflow-y-auto flex flex-col gap-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-[#64748b] text-[14px]">
              No courses matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                onClick={onClose}
                className="p-3 bg-[#ffffff] border border-[#e2e8f0] hover:border-[#0072bc]/60 hover:bg-[#f0f7fc] transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-title font-bold text-[#0072bc] uppercase tracking-wider">
                      {course.category}
                    </span>
                    <span className="text-[#64748b] text-xs">•</span>
                    <span className="text-[11px] text-[#64748b]">{course.level}</span>
                  </div>
                  <h4 className="text-[15px] font-title font-semibold text-[#090d16] group-hover:text-[#005fa0] transition-colors">
                    {course.title}
                  </h4>
                  <p className="text-[12px] text-[#64748b] mt-0.5">
                    Faculty: {course.instructor.name}
                  </p>
                </div>
                <div className="text-right pl-4">
                  <span className="text-[15px] font-headline font-bold text-[#0072bc] block">
                    {formatGBP(course.salePrice || course.price)}
                  </span>
                  <span className="text-[11px] text-[#64748b] uppercase">inc. VAT</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
