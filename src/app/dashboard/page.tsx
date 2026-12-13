'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { COURSES } from '@/data/courses';
import { VERIFIED_CERTIFICATES } from '@/data/certificates';

export default function LearnerDashboardPage() {
  const [activeTab, setActiveTab] = useState<'courses' | 'certificates' | 'invoices' | 'settings'>('courses');
  const [gdprExportMessage, setGdprExportMessage] = useState(false);

  const enrolledCourse = COURSES[0]; // AWS & Azure Hybrid Cloud Diploma
  const cert = VERIFIED_CERTIFICATES['EH-2026-882190'];

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen py-10 pb-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        {/* Welcome Top Banner */}
        <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-6 lg:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-5">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#0072bc]">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
                alt="Learner Avatar"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-headline text-[22px] sm:text-[26px] font-bold text-[#090d16]">
                  Welcome back, Jonathan Sterling
                </h1>
                <span className="px-2 py-0.5 bg-[#0072bc] text-[#ffffff] font-title text-[10px] font-bold uppercase">
                  Candidate Active
                </span>
              </div>
              <p className="font-title text-[13px] text-[#64748b]">
                Candidate ID: <strong className="text-[#334155]">EH-STU-882109</strong> • Michaelmas Term 2026 • 2FA Active
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/learn/${enrolledCourse.id}`}
              className="px-6 py-3 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">play_arrow</span>
              <span>Resume Current Lesson</span>
            </Link>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex border-b border-[#e2e8f0] mb-8 font-title text-[14px]">
          <button
            type="button"
            onClick={() => setActiveTab('courses')}
            className={`py-3 px-6 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'courses'
                ? 'border-[#0072bc] text-[#0072bc]'
                : 'border-transparent text-[#64748b] hover:text-[#0072bc]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">school</span>
            <span>My Enrolments (1 Active)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('certificates')}
            className={`py-3 px-6 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'certificates'
                ? 'border-[#0072bc] text-[#0072bc]'
                : 'border-transparent text-[#64748b] hover:text-[#0072bc]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
            <span>Accredited Certificates (1 Verified)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('invoices')}
            className={`py-3 px-6 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'invoices'
                ? 'border-[#0072bc] text-[#0072bc]'
                : 'border-transparent text-[#64748b] hover:text-[#0072bc]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">receipt</span>
            <span>Orders &amp; VAT Invoices</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-6 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'border-[#0072bc] text-[#0072bc]'
                : 'border-transparent text-[#64748b] hover:text-[#0072bc]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">settings</span>
            <span>Profile &amp; UK GDPR</span>
          </button>
        </div>

        {/* Tab 1: Enrolled Courses */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-6 lg:p-8 shadow-xl flex flex-col md:flex-row gap-6 items-start justify-between">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative w-48 h-32 shrink-0 border border-[#e2e8f0] overflow-hidden">
                  <Image
                    src={enrolledCourse.thumbnailUrl}
                    alt={enrolledCourse.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-[#ffffff]/90 px-2 py-0.5 text-[10px] font-title font-bold text-[#0072bc] uppercase">
                    Level 7 Postgraduate
                  </div>
                </div>

                <div>
                  <h3 className="font-headline text-[18px] font-bold text-[#090d16] mb-2">
                    {enrolledCourse.title}
                  </h3>
                  <p className="font-title text-[13px] text-[#64748b] mb-4">
                    Tutor: {enrolledCourse.instructor.name} • AWS/Azure Sandboxes Active
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full max-w-md">
                    <div className="flex items-center justify-between text-[12px] font-title mb-1.5">
                      <span className="text-[#334155]">Curriculum Progress</span>
                      <span className="text-[#0072bc] font-bold">68% Complete</span>
                    </div>
                    <div className="w-full h-2 bg-[#f8fcff] rounded-full overflow-hidden border border-[#e2e8f0]">
                      <div className="h-full bg-gradient-to-r from-[#0072bc] to-[#005fa0] w-[68%]" />
                    </div>
                    <span className="text-[11px] text-[#64748b] block mt-1">
                      Module 2: Zero-Trust Enclaves &amp; KMS • Next: Lesson 2.3
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col gap-2 w-full md:w-auto shrink-0 justify-end">
                <Link
                  href={`/learn/${enrolledCourse.id}`}
                  className="px-6 py-3 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors text-center"
                >
                  Continue Lesson
                </Link>
                <Link
                  href={`/courses/${enrolledCourse.slug}`}
                  className="px-4 py-2 border border-[#cbd5e1] text-[#334155] hover:border-[#0072bc] font-title text-[12px] text-center"
                >
                  Syllabus Overview
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Certificates */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <div className="bg-[#f5f9fe] border border-[#0072bc]/40 p-6 lg:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-[#f8fcff] border-2 border-[#0072bc] flex items-center justify-center p-2 shrink-0 shadow-[0_0_15px_rgba(233,195,73,0.25)]">
                  <Image
                    src="/assets/logo_crest.png"
                    alt="Official EduHeaven Seal"
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-[#0072bc] text-[#ffffff] font-title text-[10px] font-bold uppercase">
                      Official Distinction
                    </span>
                    <span className="text-[12px] font-mono text-[#64748b]">{cert.certificateNumber}</span>
                  </div>
                  <h3 className="font-headline text-[18px] font-bold text-[#090d16] mb-1">
                    {cert.courseTitle}
                  </h3>
                  <p className="font-title text-[12px] text-[#64748b]">
                    Conferred on {cert.issueDate} • Grade: <strong className="text-[#0072bc]">{cert.grade} ({cert.completionScore}%)</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/verify/${cert.certificateNumber}`}
                  className="px-5 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[12px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">qr_code_2</span>
                  <span>View Public Ledger</span>
                </Link>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.print();
                  }}
                  className="px-4 py-2.5 border border-[#cbd5e1] text-[#090d16] hover:border-[#0072bc] font-title text-[12px] flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Invoices */}
        {activeTab === 'invoices' && (
          <div className="bg-[#f5f9fe] border border-[#e2e8f0] overflow-hidden shadow-xl">
            <div className="p-6 border-b border-[#e2e8f0]">
              <h3 className="font-headline text-[18px] font-bold text-[#090d16]">
                Order Invoices &amp; UK VAT Receipts
              </h3>
            </div>
            <div className="divide-y divide-[#e2e8f0] font-title text-[13px]">
              <div className="p-4 sm:px-6 flex items-center justify-between">
                <div>
                  <strong className="text-[#090d16] block">INV-2026-881920 (Paid)</strong>
                  <span className="text-[12px] text-[#64748b]">Issued 14 October 2026 • Card ending •••• 4242</span>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div>
                    <span className="text-[#0072bc] font-headline font-bold block">£1,740.00</span>
                    <span className="text-[10px] text-[#64748b] uppercase">inc. 20% UK VAT</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="p-2 border border-[#cbd5e1] text-[#334155] hover:border-[#0072bc]"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: UK GDPR Profile & Settings */}
        {activeTab === 'settings' && (
          <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-8 space-y-8">
            <div>
              <h3 className="font-headline text-[20px] font-bold text-[#090d16] mb-2">
                Security &amp; Multi-Factor Authentication
              </h3>
              <p className="font-title text-[13px] text-[#64748b] mb-4">
                Staff and candidate accounts adhere strictly to UK National Cyber Security Centre (NCSC) guidance.
              </p>
              <div className="p-4 bg-[#f8fcff] border border-[#e2e8f0] flex items-center justify-between font-title text-[13px]">
                <div>
                  <span className="text-[#090d16] font-semibold block">Authenticator App (TOTP 2FA)</span>
                  <span className="text-[11px] text-[#0072bc]">Active &amp; Verified</span>
                </div>
                <span className="px-3 py-1 bg-[#e2e8f0] text-[#64748b] text-[11px]">Enforced</span>
              </div>
            </div>

            <div className="border-t border-[#e2e8f0] pt-6">
              <h3 className="font-headline text-[20px] font-bold text-[#090d16] mb-2">
                UK GDPR Data Subject Rights (Section 11 Compliance)
              </h3>
              <p className="font-title text-[13px] text-[#64748b] mb-4">
                Under the UK Data Protection Act 2018, you maintain full authority to export your learning records or request account erasure.
              </p>

              {gdprExportMessage && (
                <div className="p-3 bg-[#ffffff] border border-[#0072bc] text-[#0072bc] font-title text-[12px] mb-4">
                  ✓ GDPR Machine-readable archive generated (JSON/CSV). Download initiated.
                </div>
              )}

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setGdprExportMessage(true)}
                  className="px-5 py-2.5 bg-[#e2e8f0] text-[#090d16] font-title text-[13px] hover:bg-[#0072bc] hover:text-[#ffffff] transition-colors"
                >
                  Download My Data (GDPR Portability)
                </button>
                <button
                  type="button"
                  onClick={() => alert('Account deletion request queued under UK GDPR Article 17. Our Data Protection Officer will confirm within 72 hours.')}
                  className="px-5 py-2.5 border border-[#ffb4ab]/40 text-[#ffb4ab] font-title text-[13px] hover:bg-[#ffb4ab] hover:text-[#690005] transition-colors"
                >
                  Delete My Account (Right to Erasure)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
