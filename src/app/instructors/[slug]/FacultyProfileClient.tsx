'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { INSTRUCTORS } from '@/data/instructors';
import { COURSES } from '@/data/courses';
import { formatGBP } from '@/lib/utils';

export default function FacultyProfileClient({ slug }: { slug: string }) {
  const instructor = INSTRUCTORS.find((i) => i.slug === slug) || INSTRUCTORS[0];
  const taughtCourses = COURSES.filter((c) => c.instructor.id === instructor.id);

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen pb-24">
      {/* Breadcrumb banner */}
      <section className="w-full bg-[#f8fcff] border-b border-[#e2e8f0] py-3 px-5 lg:px-12 text-[12px] font-title text-[#64748b]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-[#0072bc]">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-[#0072bc]">Instructors &amp; Fellows</Link>
            <span>/</span>
            <span className="text-[#0072bc]">{instructor.name}</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[#0072bc] font-bold tracking-widest text-[11px] uppercase">
            <span className="w-2 h-2 bg-[#0072bc] rounded-full animate-ping" />
            <span>OFQUAL ACCREDITED EXAMINER • FACULTY SENATE TENURE</span>
          </div>
        </div>
      </section>

      {/* Hero Profile Section */}
      <section className="w-full bg-[#f5f9fe] border-b border-[#e2e8f0] py-16 px-5 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0072bc]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative w-64 h-64 lg:w-72 lg:h-72 border-2 border-[#0072bc]/50 p-2 bg-[#ffffff] shadow-2xl">
              <Image
                src={instructor.avatarUrl}
                alt={instructor.name}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-4 right-4 bg-[#f8fcff]/90 backdrop-blur-md px-3 py-1 text-[11px] font-title font-bold text-[#0072bc] uppercase">
                FBCS FELLOW
              </div>
            </div>

            {/* Office Hours Status */}
            <div className="w-full max-w-72 mt-4 p-3 bg-[#f8fcff] border border-[#e2e8f0] flex items-center justify-between text-[12px] font-title">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#0072bc] rounded-full animate-pulse" />
                <span className="text-[#090d16]">Office Hours</span>
              </div>
              <span className="text-[#0072bc] font-bold">Accepting Appointments</span>
            </div>

            {/* Academic Links */}
            <div className="w-full max-w-72 grid grid-cols-2 gap-2 mt-3 text-[12px] font-title">
              <a
                href={instructor.linkedInUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-[#ffffff] border border-[#e2e8f0] hover:border-[#0072bc] text-center text-[#334155] transition-colors"
              >
                LinkedIn Fellow
              </a>
              <a
                href={instructor.githubUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-[#ffffff] border border-[#e2e8f0] hover:border-[#0072bc] text-center text-[#334155] transition-colors"
              >
                GitHub Repos
              </a>
            </div>
          </div>

          {/* Dossier Column */}
          <div className="lg:col-span-8">
            <div className="inline-block px-3 py-1 bg-[#ffffff] text-[#0072bc] border border-[#0072bc]/30 text-[11px] font-title font-bold uppercase tracking-wider mb-3">
              Faculty Chair &amp; Senior Visiting Fellow
            </div>
            <h1 className="font-headline text-[32px] sm:text-[42px] font-bold text-[#090d16] mb-2">
              {instructor.name}
            </h1>
            <p className="font-title text-[18px] text-[#0072bc] font-semibold mb-3">
              {instructor.title}
            </p>
            <p className="font-title text-[14px] text-[#64748b] mb-6">
              {instructor.institution} • {instructor.officeLocation}
            </p>

            <div className="prose prose-invert max-w-none text-[15px] font-body text-[#334155] leading-relaxed mb-8">
              <p>{instructor.bio}</p>
            </div>

            {/* Academic Milestones Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#f8fcff] border border-[#e2e8f0] mb-8 text-center">
              <div>
                <span className="font-headline text-[24px] font-bold text-[#090d16] block">
                  {instructor.coursesCount}
                </span>
                <span className="font-title text-[11px] text-[#64748b] uppercase">Active Programmes</span>
              </div>
              <div>
                <span className="font-headline text-[24px] font-bold text-[#0072bc] block">
                  {instructor.alumniCount.toLocaleString()}+
                </span>
                <span className="font-title text-[11px] text-[#64748b] uppercase">Graduates Mentored</span>
              </div>
              <div>
                <span className="font-headline text-[24px] font-bold text-[#090d16] block">
                  {instructor.rating} / 5.0
                </span>
                <span className="font-title text-[11px] text-[#64748b] uppercase">Student Evaluation</span>
              </div>
              <div>
                <span className="font-headline text-[24px] font-bold text-[#0072bc] block">
                  Level 7
                </span>
                <span className="font-title text-[11px] text-[#64748b] uppercase">RQF Accredited</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Taught by this Faculty */}
      <section className="max-w-7xl mx-auto px-5 lg:px-12 py-16">
        <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-8">
          <h2 className="font-headline text-[24px] font-bold text-[#090d16]">
            Curriculum Modules Delivered by {instructor.name}
          </h2>
          <span className="text-[13px] font-title text-[#64748b]">
            {taughtCourses.length} Enrolment Syllabi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {taughtCourses.map((course) => (
            <div
              key={course.id}
              className="bg-[#f5f9fe] border border-[#e2e8f0] p-6 hover:border-[#0072bc]/50 transition-all flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between text-[12px] font-title text-[#0072bc] mb-3">
                  <span className="font-bold uppercase tracking-wider">{course.category}</span>
                  <span className="text-[#64748b]">{course.level}</span>
                </div>
                <h3 className="font-headline text-[20px] font-bold text-[#090d16] mb-2">
                  <Link href={`/courses/${course.slug}`} className="hover:text-[#005fa0] transition-colors">
                    {course.title}
                  </Link>
                </h3>
                <p className="font-body text-[14px] text-[#64748b] line-clamp-2 mb-4 leading-relaxed">
                  {course.subtitle}
                </p>
                <div className="flex items-center gap-4 text-[12px] font-title text-[#334155]">
                  <span>{course.durationWeeks} Weeks</span>
                  <span>•</span>
                  <span>{course.durationHours} Hours Practical</span>
                  <span>•</span>
                  <span className="text-[#0072bc]">{course.rating} ★ ({course.reviewsCount})</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#e2e8f0] mt-6 flex items-center justify-between">
                <div>
                  <span className="font-headline text-[22px] font-bold text-[#0072bc]">
                    {formatGBP(course.salePrice || course.price)}
                  </span>
                  <span className="text-[10px] font-title text-[#64748b] block uppercase">inc. UK VAT</span>
                </div>
                <Link
                  href={`/courses/${course.slug}`}
                  className="px-5 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors"
                >
                  View Syllabus
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
