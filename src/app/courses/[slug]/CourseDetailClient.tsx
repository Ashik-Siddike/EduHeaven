'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { COURSES } from '@/data/courses';
import { formatGBP } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

export default function CourseDetailClient({ slug }: { slug: string }) {
  const router = useRouter();
  const { addToCart, isInCart } = useCart();

  // Find course or default to first flagship
  const course = COURSES.find((c) => c.slug === slug) || COURSES[0];

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-2': true,
  });

  const [previewLessonModal, setPreviewLessonModal] = useState<boolean>(false);

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const handleEnrolNow = () => {
    addToCart(course);
    router.push('/cart');
  };

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen pb-24">
      {/* ========================================================================= */}
      {/* 1. HERO HEADER: Course Accreditation, Title, Outcomes                     */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#f8fcff] border-b border-[#e2e8f0] py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0072bc]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 lg:px-12">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[12px] font-title text-[#64748b] mb-4">
            <Link href="/" className="hover:text-[#0072bc]">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-[#0072bc]">Courses</Link>
            <span>/</span>
            <span className="text-[#0072bc] truncate max-w-xs">{course.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[#f0f7fc] text-[#0072bc] font-title text-[11px] font-bold uppercase tracking-wider border border-[#0072bc]/30">
                  {course.category}
                </span>
                {course.ofqualAligned && (
                  <span className="px-3 py-1 bg-[#0072bc] text-[#ffffff] font-title text-[11px] font-bold uppercase tracking-wider">
                    Ofqual Level 7 Aligned ({course.qualificationCode})
                  </span>
                )}
                <span className="px-3 py-1 bg-[#e2e8f0] text-[#334155] font-title text-[11px]">
                  Canary Wharf Senate Approved
                </span>
              </div>

              {/* Title & Subtitle */}
              <h1 className="font-headline text-[32px] sm:text-[44px] font-bold text-[#090d16] mb-4 leading-tight">
                {course.title}
              </h1>
              <p className="font-body text-[16px] sm:text-[18px] text-[#334155] mb-6 leading-relaxed">
                {course.subtitle}
              </p>

              {/* Course Meta Specs */}
              <div className="flex flex-wrap items-center gap-6 text-[13px] font-title text-[#64748b] py-3 border-y border-[#e2e8f0]">
                <div className="flex items-center gap-1.5 text-[#0072bc]">
                  <span className="material-symbols-outlined text-[18px]">star</span>
                  <span className="font-bold text-[#090d16]">{course.rating}</span>
                  <span className="text-[#64748b]">({course.reviewsCount} verified reviews)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">group</span>
                  <span>{course.enrolledCount.toLocaleString()} Alumni Enrolled</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">schedule</span>
                  <span>{course.durationWeeks} Weeks ({course.durationHours} Practical Hours)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">update</span>
                  <span>Last Updated: {course.lastUpdated}</span>
                </div>
              </div>

              {/* Lead Instructor Byline */}
              <div className="flex items-center gap-4 mt-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#0072bc]/40">
                  <Image
                    src={course.instructor.avatarUrl}
                    alt={course.instructor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-title text-[14px] text-[#64748b]">Designed &amp; Delivered by</p>
                  <Link
                    href={`/instructors/${course.instructor.slug}`}
                    className="font-headline text-[16px] font-bold text-[#090d16] hover:text-[#0072bc] transition-colors"
                  >
                    {course.instructor.name}
                  </Link>
                  <p className="font-title text-[12px] text-[#64748b]">{course.instructor.title}</p>
                </div>
              </div>
            </div>

            {/* Sticky Enrolment Card (Desktop) */}
            <div className="lg:col-span-4 bg-[#f5f9fe] border border-[#0072bc]/40 p-6 shadow-2xl sticky top-28">
              <div className="relative h-48 w-full mb-6 overflow-hidden border border-[#e2e8f0]">
                <Image
                  src={course.thumbnailUrl}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPreviewLessonModal(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/40 transition-colors group"
                >
                  <div className="w-14 h-14 rounded-full bg-[#0072bc] text-[#ffffff] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[28px]">play_arrow</span>
                  </div>
                  <span className="absolute bottom-3 bg-[#ffffff]/90 px-3 py-1 font-title text-[11px] font-bold text-[#0072bc] uppercase">
                    Watch Free Preview Lesson
                  </span>
                </button>
              </div>

              {/* Pricing Display */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-headline text-[34px] font-black text-[#0072bc]">
                    {formatGBP(course.salePrice || course.price)}
                  </span>
                  {course.salePrice && (
                    <span className="font-headline text-[18px] text-[#64748b] line-through">
                      {formatGBP(course.price)}
                    </span>
                  )}
                </div>
                <p className="font-title text-[12px] text-[#64748b]">
                  Prices shown in British Pounds (GBP) including 20% UK VAT.
                </p>
                <div className="p-2.5 bg-[#f8fcff] border border-[#e2e8f0] mt-3 flex items-center gap-2 text-[12px] font-title text-[#334155]">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px]">payments</span>
                  <span>Pay in 3 interest-free instalments of £{((course.salePrice || course.price) / 3).toFixed(2)} with Klarna.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mb-6">
                <button
                  type="button"
                  onClick={handleEnrolNow}
                  className="w-full py-4 bg-[#0072bc] text-[#ffffff] font-title text-[14px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg text-center"
                >
                  {isInCart(course.id) ? 'Proceed to Checkout' : 'Enrol Now • Immediate Access'}
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(course)}
                  className="w-full py-3 border border-[#cbd5e1] text-[#090d16] font-title text-[13px] font-semibold hover:border-[#0072bc] transition-colors text-center"
                >
                  {isInCart(course.id) ? 'Item In Your Cart' : 'Add to Enrolment Cart'}
                </button>
              </div>

              {/* Included Checklist */}
              <div className="space-y-2.5 text-[13px] font-title text-[#334155] pt-4 border-t border-[#e2e8f0]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px]">verified</span>
                  <span>Level 7 Postgraduate Accredited Diploma</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px]">cloud</span>
                  <span>Dedicated AWS &amp; Azure Cloud Sandboxes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px]">qr_code_2</span>
                  <span>Cryptographic QR Public Verification Ledger</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px]">published_with_changes</span>
                  <span>14-Day Statutory Cancellation Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SYLLABUS & CURRICULUM BREAKDOWN                                        */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-5 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            {/* What you will learn */}
            <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-8 mb-12">
              <h2 className="font-headline text-[22px] font-bold text-[#090d16] mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0072bc]">school</span>
                What You Will Master in This Programme
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.outcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#0072bc] text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <span className="font-body text-[14px] text-[#334155] leading-relaxed">
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#e2e8f0]">
                <h2 className="font-headline text-[24px] font-bold text-[#090d16]">
                  Detailed Course Curriculum
                </h2>
                <span className="font-title text-[13px] text-[#64748b]">
                  {course.modules.length} Modules • {course.durationHours} Hours
                </span>
              </div>

              <div className="space-y-4">
                {course.modules.map((module) => {
                  const isOpen = expandedModules[module.id];
                  return (
                    <div
                      key={module.id}
                      className="bg-[#f5f9fe] border border-[#e2e8f0] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(module.id)}
                        className="w-full p-4 sm:p-5 flex items-center justify-between text-left bg-[#f5f9fe] hover:bg-[#f0f7fc] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-[#0072bc] text-[20px]">
                            {isOpen ? 'expand_less' : 'expand_more'}
                          </span>
                          <span className="font-headline text-[16px] font-bold text-[#090d16]">
                            {module.title}
                          </span>
                        </div>
                        <span className="font-title text-[12px] text-[#64748b] shrink-0">
                          {module.lessons.length} Lessons
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#e2e8f0] divide-y divide-[#e2e8f0] bg-[#ffffff]">
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="p-3.5 sm:px-6 flex items-center justify-between gap-4 text-[13px] font-title hover:bg-[#f5f9fe] transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[18px] text-[#64748b]">
                                  {lesson.type === 'video'
                                    ? 'play_circle'
                                    : lesson.type === 'quiz'
                                    ? 'quiz'
                                    : lesson.type === 'interactive-lab'
                                    ? 'terminal'
                                    : 'article'}
                                </span>
                                <span className="text-[#090d16]">{lesson.title}</span>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                {lesson.isPreview && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewLessonModal(true)}
                                    className="px-2 py-0.5 bg-[#0072bc]/20 text-[#0072bc] border border-[#0072bc]/40 text-[11px] font-bold uppercase hover:bg-[#0072bc] hover:text-[#ffffff] transition-colors"
                                  >
                                    Preview
                                  </button>
                                )}
                                <span className="text-[#64748b] text-[12px]">
                                  {lesson.durationMinutes} min
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prerequisites */}
            <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-8 mb-12">
              <h3 className="font-headline text-[20px] font-bold text-[#090d16] mb-4">
                Prerequisites &amp; Prior Competencies
              </h3>
              <ul className="space-y-2 font-body text-[14px] text-[#334155]">
                {course.prerequisites.map((req, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0072bc] rounded-full shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            {course.faqs.length > 0 && (
              <div className="mb-12">
                <h3 className="font-headline text-[22px] font-bold text-[#090d16] mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {course.faqs.map((faq, idx) => (
                    <div key={idx} className="p-5 bg-[#f5f9fe] border border-[#e2e8f0]">
                      <h4 className="font-headline text-[16px] font-bold text-[#090d16] mb-2">
                        {faq.question}
                      </h4>
                      <p className="font-body text-[14px] text-[#64748b] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Free Preview Video Modal */}
      {previewLessonModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Course Preview Player"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setPreviewLessonModal(false)}
        >
          <div
            className="w-full max-w-4xl bg-[#f5f9fe] border border-[#0072bc]/40 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-4">
              <div>
                <span className="font-title text-[11px] font-bold text-[#0072bc] uppercase">
                  Sample Lesson Preview
                </span>
                <h3 className="font-headline text-[18px] font-bold text-[#090d16]">
                  1.1 Hybrid Topology Strategy: AWS Direct Connect &amp; Azure ExpressRoute
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLessonModal(false)}
                className="text-[#64748b] hover:text-[#090d16]"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            <div className="relative aspect-video w-full bg-[#f8fcff] flex items-center justify-center overflow-hidden border border-[#e2e8f0]">
              {/* Simulated video playback */}
              <div className="text-center p-8">
                <div className="w-16 h-16 rounded-full bg-[#0072bc] text-[#ffffff] mx-auto flex items-center justify-center mb-4 shadow-xl">
                  <span className="material-symbols-outlined text-[32px]">play_arrow</span>
                </div>
                <h4 className="font-headline text-[16px] font-bold text-[#090d16] mb-1">
                  AWS &amp; Azure Direct Connect Architecture Demonstration
                </h4>
                <p className="font-title text-[13px] text-[#64748b] max-w-md mx-auto">
                  Streamed via Mux / Cloudflare Stream with encrypted WebVTT subtitles &amp; time-coded bookmarks.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-4 border-t border-[#e2e8f0]">
              <span className="font-title text-[13px] text-[#64748b]">
                Full course includes 120 hours of hands-on video, labs &amp; assignments.
              </span>
              <button
                type="button"
                onClick={() => {
                  setPreviewLessonModal(false);
                  handleEnrolNow();
                }}
                className="px-6 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider"
              >
                Enrol to Unlock All Lessons
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
