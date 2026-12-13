'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { COURSES } from '@/data/courses';
import { INSTRUCTORS } from '@/data/instructors';
import { formatGBP } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import EduHeavenSpatialHero from '@/components/sections/EduHeavenSpatialHero';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Star,
} from 'lucide-react';

export default function HomePage() {
  const { addToCart, isInCart } = useCart();

  const flagshipCourse = COURSES[0];
  const featuredCourses = COURSES.slice(1, 4);

  return (
    <div className="flex flex-col w-full bg-white text-[#090d16]">
      {/* ========================================================================= */}
      {/* 1. SPATIAL HERO SECTION (Exact SuffixIT SpatialRebuildHero Architecture)  */}
      {/* ========================================================================= */}
      <EduHeavenSpatialHero />

      {/* Institutional Metrics Bar (SuffixIT Soft Sky-Mint Tinted Strip) */}
      <div className="relative z-10 w-full bg-gradient-to-r from-[#eef6ff] via-[#f8fbff] to-[#eefaf6] border-y border-[#d4e6f9] py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0072bc]/45 to-transparent"
        />
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="text-[32px] sm:text-[38px] font-extrabold text-[#0072bc] tracking-tight block leading-none mb-1.5">
              94.6%
            </span>
            <span className="text-[12px] font-semibold text-[#475569]">
              Career Progression Post-Graduation
            </span>
          </div>
          <div>
            <span className="text-[32px] sm:text-[38px] font-extrabold text-[#090d16] tracking-tight block leading-none mb-1.5">
              120+
            </span>
            <span className="text-[12px] font-semibold text-[#475569]">
              Accredited Enterprise Modules
            </span>
          </div>
          <div>
            <span className="text-[32px] sm:text-[38px] font-extrabold text-[#0072bc] tracking-tight block leading-none mb-1.5">
              45+
            </span>
            <span className="text-[12px] font-semibold text-[#475569]">
              London CTOs &amp; Visiting Fellows
            </span>
          </div>
          <div>
            <span className="text-[32px] sm:text-[38px] font-extrabold text-[#090d16] tracking-tight block leading-none mb-1.5">
              £0 Upfront
            </span>
            <span className="text-[12px] font-semibold text-[#475569]">
              Klarna &amp; Employer Sponsorship
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FLAGSHIP PROGRAMME SPOTLIGHT: AWS & Azure Level 7 Diploma              */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden w-full bg-white py-16 lg:py-24 border-b border-[#e2e8f0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-gradient-to-bl from-[#e6f3ff] via-[#f4f9ff] to-transparent blur-3xl opacity-80"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="suffix-tag mb-3">
                <Sparkles size={13} className="text-[#0072bc]" />
                <span>Featured Flagship Qualification</span>
              </div>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#090d16] leading-tight">
                Level 7 Postgraduate{' '}
                <span className="brand-gradient-text serif-italic font-normal text-[1.12em]">
                  Cloud Diploma
                </span>
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-[14px] font-bold text-[#0072bc] hover:text-[#005fa0] flex items-center gap-1.5 group"
            >
              <span>View All 15+ Accredited Courses</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

          <div className="relative rounded-3xl bg-gradient-to-br from-[#eaf4ff] via-white to-[#f4f9ff] border border-[#0072bc]/20 grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-[0_22px_52px_-20px_rgba(0,114,188,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[3px] z-20 bg-gradient-to-r from-[#0072bc] via-[#38bdf8] to-[#0072bc]"
            />
            {/* Visual Column */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
              <Image
                src={flagshipCourse.thumbnailUrl}
                alt={flagshipCourse.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#0072bc] text-[11px] font-bold uppercase tracking-wider shadow-md">
                Ofqual Level 7 Aligned
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e6f1fa] text-[#0072bc] font-bold uppercase tracking-wider">
                    {flagshipCourse.category}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[#475569]">{flagshipCourse.format}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[#475569]">
                    {flagshipCourse.durationWeeks} Weeks ({flagshipCourse.durationHours} Hours)
                  </span>
                </div>

                <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#090d16] mb-3 leading-snug">
                  {flagshipCourse.title}
                </h3>
                <p className="text-[14.5px] text-[#334155] mb-6 leading-relaxed">
                  {flagshipCourse.subtitle}
                </p>

                {/* Key Skills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {flagshipCourse.skillsGained.slice(0, 4).map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 text-[13px] font-semibold text-[#090d16]"
                    >
                      <CheckCircle2 size={16} className="text-[#25b787] shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-6 border-t border-[#e2e8f0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[28px] font-extrabold text-[#0072bc]">
                      {formatGBP(flagshipCourse.salePrice || flagshipCourse.price)}
                    </span>
                    {flagshipCourse.salePrice && (
                      <span className="text-[14px] text-[#64748b] line-through">
                        {formatGBP(flagshipCourse.price)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11.5px] font-medium text-[#64748b]">
                    Including 20% UK VAT • Instalments from £120/mo
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <Link
                    href={`/courses/${flagshipCourse.slug}`}
                    className="btn-pill-ghost flex-1 sm:flex-none !py-3 !px-5"
                  >
                    View Syllabus
                  </Link>
                  <button
                    type="button"
                    onClick={() => addToCart(flagshipCourse)}
                    className="btn-pill-primary flex-1 sm:flex-none !py-3 !px-6"
                  >
                    {isInCart(flagshipCourse.id) ? 'In Cart' : 'Enrol Now'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. DISCIPLINE HUBS: Technology, Cyber, FinTech & Leadership               */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden w-full bg-gradient-to-b from-[#edf5fd] via-[#f6faff] to-[#ebf4fc] py-16 lg:py-24 border-y border-[#d4e6f9]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0072bc]/40 to-transparent"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="suffix-tag mb-3">
              <span className="suffix-tag-dot" />
              <span>Academic Architecture</span>
            </div>
            <h2 className="text-[30px] sm:text-[40px] font-extrabold text-[#090d16] mb-3 leading-tight">
              Explore Our Core{' '}
              <span className="brand-gradient-text serif-italic font-normal text-[1.12em]">
                Academic Disciplines
              </span>
            </h2>
            <p className="text-[15px] text-[#334155]">
              Curriculum formulated directly alongside London CTOs, FinTech algorithmic quants, and government cyber defence advisors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'cloud',
                title: 'Cloud & DevOps',
                desc: 'Multi-cloud enterprise patterns across AWS and Azure, Terraform IaC, Kubernetes fabrics, and UK data sovereignty.',
                href: '/courses?category=Technology',
                cta: 'Browse Cloud Courses',
                iconBg: 'bg-[#e6f1fa] text-[#0072bc] group-hover:bg-[#0072bc] group-hover:text-white',
                topBar: 'from-[#0072bc] to-[#38bdf8]',
              },
              {
                icon: 'security',
                title: 'Cyber Defense & Threat',
                desc: 'Advanced Threat Intelligence, MITRE ATT&CK frameworks, incident crisis orchestration, and digital forensics.',
                href: '/courses?category=Cyber',
                cta: 'Browse Cyber Courses',
                iconBg: 'bg-[#e6f8f1] text-[#17966d] group-hover:bg-[#25b787] group-hover:text-white',
                topBar: 'from-[#25b787] to-[#34d399]',
              },
              {
                icon: 'currency_pound',
                title: 'FinTech & Algorithmic AI',
                desc: 'Micro-second execution pipelines, order book modeling, algorithmic liquidity, and FCA Market Abuse compliance.',
                href: '/courses?category=FinTech',
                cta: 'Browse FinTech Courses',
                iconBg: 'bg-[#f1edfe] text-[#7c5ce6] group-hover:bg-[#8b6cf0] group-hover:text-white',
                topBar: 'from-[#8b6cf0] to-[#a78bfa]',
              },
              {
                icon: 'leaderboard',
                title: 'Executive Tech Leadership',
                desc: 'C-suite boardroom governance, IT P&L capital allocation, high-performing culture scaling, and M&A tech auditing.',
                href: '/courses?category=Leadership',
                cta: 'Browse Leadership',
                iconBg: 'bg-[#fef6e6] text-[#d98a12] group-hover:bg-[#f5a623] group-hover:text-white',
                topBar: 'from-[#f5a623] to-[#fbbf24]',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden bg-white/95 rounded-2xl border border-[#d6e7f7] p-6 hover:border-[#0072bc]/45 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(0,114,188,0.22)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${item.topBar} opacity-75 group-hover:opacity-100 transition-opacity`}
                />
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${item.iconBg}`}>
                    <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                  </div>
                  <h3 className="text-[18px] font-bold text-[#090d16] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed mb-5">
                    {item.desc}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="text-[13px] font-bold text-[#0072bc] flex items-center gap-1.5 group-hover:gap-2 transition-all"
                >
                  <span>{item.cta}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FEATURED CATALOGUE ROW                                                 */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden w-full bg-[#f8fafc] py-16 lg:py-24 border-b border-slate-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#e0e7ff]/60 via-[#e0f2fe]/50 to-transparent blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="suffix-tag mb-3">
                <Sparkles size={13} className="text-[#0072bc]" />
                <span>Curated Syllabi</span>
              </div>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#090d16] leading-tight">
                Trending Executive{' '}
                <span className="brand-gradient-text serif-italic font-normal text-[1.12em]">
                  Diplomas &amp; Masterclasses
                </span>
              </h2>
            </div>
            <Link href="/courses" className="btn-pill-ghost !py-2.5 !px-5">
              <span>View Full Catalogue</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden flex flex-col justify-between hover:border-[#0072bc]/40 hover:-translate-y-1 hover:shadow-[0_20px_45px_-18px_rgba(0,114,188,0.2)] transition-all duration-300 group"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={course.thumbnailUrl}
                      alt={course.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-[#0072bc] uppercase shadow-sm">
                      {course.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-[12px] font-semibold text-[#64748b] mb-2">
                      <span>{course.level}</span>
                      <span className="flex items-center gap-1 text-[#090d16] font-bold">
                        <Star size={13} className="text-[#f5a623] fill-[#f5a623]" />
                        {course.rating}
                      </span>
                    </div>

                    <h3 className="text-[18px] font-bold text-[#090d16] mb-2 line-clamp-2 group-hover:text-[#0072bc] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-[13px] text-[#475569] line-clamp-2 mb-4 leading-relaxed">
                      {course.subtitle}
                    </p>

                    <div className="flex items-center gap-2 pt-3 border-t border-[#e2e8f0] text-[12.5px] font-medium text-[#334155]">
                      <span className="material-symbols-outlined text-[16px] text-[#0072bc]">
                        person
                      </span>
                      <span>{course.instructor.name}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#f8fcff] border-t border-[#e2e8f0] flex items-center justify-between">
                  <div>
                    <span className="text-[20px] font-extrabold text-[#0072bc] block leading-none">
                      {formatGBP(course.salePrice || course.price)}
                    </span>
                    <span className="text-[10.5px] font-medium text-[#64748b]">inc. UK VAT</span>
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="px-4 py-2 rounded-full bg-[#090d16] text-white hover:bg-[#0072bc] text-[12px] font-bold transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FACULTY SPOTLIGHT: Dr. Alistair Vance, PhD, CISSP                      */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden w-full bg-gradient-to-br from-[#f4f9ff] via-[#ffffff] to-[#eefaf6] py-16 lg:py-24 border-b border-[#d4e6f9]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-bl from-[#e6f3ff] via-[#f4f9ff] to-transparent blur-3xl opacity-80"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -left-4 right-8 top-6 max-w-md mx-auto rounded-[30px] bg-gradient-to-br from-[#0072bc]/18 via-[#38bdf8]/12 to-[#e8f3fc] border border-[#0072bc]/15"
            />
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden border-4 border-white shadow-[0_25px_60px_-20px_rgba(0,114,188,0.28)] bg-white">
              <Image
                src={INSTRUCTORS[0].avatarUrl}
                alt={INSTRUCTORS[0].name}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] font-bold text-[#0072bc] shadow-sm">
                FBCS FELLOW
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="suffix-tag mb-3">
              <span className="suffix-tag-dot" />
              <span>Distinguished Faculty</span>
            </div>
            <h2 className="text-[32px] sm:text-[38px] font-extrabold text-[#090d16] mb-2">
              {INSTRUCTORS[0].name}
            </h2>
            <p className="text-[16px] text-[#0072bc] mb-3 font-bold">
              {INSTRUCTORS[0].title}
            </p>
            <p className="text-[13.5px] font-semibold text-[#64748b] mb-5">
              {INSTRUCTORS[0].institution}
            </p>
            <p className="text-[15px] text-[#334155] mb-8 leading-relaxed">
              {INSTRUCTORS[0].bio}
            </p>

            <div className="grid grid-cols-3 gap-4 bg-white rounded-2xl border border-[#e2e8f0] p-5 mb-8 text-center shadow-sm">
              <div>
                <span className="text-[24px] font-extrabold text-[#090d16] block">22+</span>
                <span className="text-[11px] font-semibold text-[#64748b] uppercase">
                  Years Industry Lead
                </span>
              </div>
              <div className="border-x border-[#e2e8f0]">
                <span className="text-[24px] font-extrabold text-[#0072bc] block">8,900+</span>
                <span className="text-[11px] font-semibold text-[#64748b] uppercase">
                  Alumni Mentored
                </span>
              </div>
              <div>
                <span className="text-[24px] font-extrabold text-[#090d16] block">4.96</span>
                <span className="text-[11px] font-semibold text-[#64748b] uppercase">
                  Faculty Rating
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/instructors/dr-alistair-vance"
                className="btn-pill-primary"
              >
                <span>View Full Faculty Dossier</span>
                <ArrowRight size={15} />
              </Link>
              <Link href="/business-training" className="btn-pill-ghost">
                Book Enterprise Keynote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CALL TO ACTION / CAMPUS ADMISSIONS (SuffixIT Deep Sapphire Card)       */}
      {/* ========================================================================= */}
      <section className="w-full bg-gradient-to-b from-white to-[#f0f7fc] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="relative rounded-3xl overflow-hidden border border-[#0ea5e9]/25 bg-gradient-to-br from-[#061c32] via-[#093258] to-[#005796] px-6 py-14 sm:px-12 sm:py-20 text-center text-white shadow-[0_26px_60px_-20px_rgba(6,28,50,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15 suffix-dot-grid"
            />
            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[12px] font-bold uppercase tracking-wider mb-5">
                Canary Wharf Admissions Open
              </span>
              <h2 className="text-[30px] sm:text-[42px] font-extrabold leading-tight mb-5">
                Take Your Position at the Forefront of British Tech &amp; Finance
              </h2>
              <p className="text-[15.5px] sm:text-[17px] text-sky-50 mb-9 max-w-2xl mx-auto leading-relaxed">
                Apply today for our next executive cohort or consult directly with our admissions advisors for employer-sponsored tuition assistance.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0072bc] font-bold text-[14px] shadow-lg hover:bg-sky-50 hover:-translate-y-0.5 transition-all"
                >
                  <span>Explore Course Catalogue</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white font-bold text-[14px] hover:bg-white/25 transition-all"
                >
                  <span>Speak with Admissions</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
