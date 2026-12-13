'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUp, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const pathname = usePathname();

  // Standalone full-screen pages: course player & admin console do not use the public academy footer
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/learn/')) {
    return null;
  }

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#090d16] text-slate-300 overflow-hidden border-t border-slate-800/80">
      {/* Subtle architectural watermark matching SuffixIT */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden opacity-[0.04]"
      >
        <span className="text-[18vw] font-black tracking-tighter leading-none text-white whitespace-nowrap translate-y-1/4">
          EDUHEAVEN
        </span>
      </div>

      {/* Top Accreditation Strip */}
      <div className="relative z-10 border-b border-slate-800/80 bg-[#0d1424]/70">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3cb4f0] to-[#0072bc] p-1.5 flex items-center justify-center shrink-0">
              <Image
                src="/assets/logo_crest.png"
                alt="EduHeaven Crest"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[15px] font-bold text-white">
                UK Academic Excellence &amp; Digital Leadership
              </p>
              <p className="text-[12px] text-slate-400">
                Regulated Qualifications Framework (RQF) Level 7 Aligned • Canary Wharf, London
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[12px] font-semibold text-[#3cb4f0]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} />
              Ofqual Framework Aligned
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} />
              UK GDPR &amp; DPA 2018
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} />
              Verifiable Public Ledger
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Col 1: Brand & Contact Info */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2.5 w-fit">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3cb4f0] to-[#0072bc] p-1.5 flex items-center justify-center">
              <Image
                src="/assets/logo_crest.png"
                alt="EduHeaven Crest"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>
            <span className="font-extrabold text-[20px] tracking-tight text-white">
              Edu<span className="text-[#3cb4f0]">Heaven</span>
            </span>
          </Link>

          <p className="text-[13px] text-slate-400 leading-relaxed max-w-sm">
            London&apos;s premier executive digital academy delivering verified diplomas, self-paced masterclasses, and corporate team training for modern technology and finance leaders.
          </p>

          <div className="flex flex-col gap-2.5 mt-1 text-[12.5px] text-slate-400">
            <div className="flex items-start gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-slate-800/80 text-[#3cb4f0] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={14} />
              </span>
              <span>Canary Wharf Tower, Level 38, 1 Canada Square, London E14 5AB, United Kingdom</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-slate-800/80 text-[#3cb4f0] flex items-center justify-center shrink-0">
                <Mail size={14} />
              </span>
              <a href="mailto:admissions@eduheaven.ac.uk" className="hover:text-white transition-colors">
                admissions@eduheaven.ac.uk
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-slate-800/80 text-[#3cb4f0] flex items-center justify-center shrink-0">
                <Phone size={14} />
              </span>
              <a href="tel:+442079460912" className="hover:text-white transition-colors">
                +44 (0) 20 7946 0912
              </a>
            </div>
          </div>
        </div>

        {/* Col 2: Academic Disciplines */}
        <div className="flex flex-col gap-2.5 text-[13px]">
          <h4 className="text-[12px] font-bold text-white uppercase tracking-widest mb-2">
            Academic Disciplines
          </h4>
          <Link href="/courses?category=Technology" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Cloud Architecture &amp; DevOps
          </Link>
          <Link href="/courses?category=Cyber" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Cyber Threat Intelligence
          </Link>
          <Link href="/courses?category=FinTech" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Executive FinTech &amp; AI
          </Link>
          <Link href="/courses?level=Level%207" className="text-[#3cb4f0] font-semibold hover:text-white transition-colors">
            Level 7 Postgraduate Diplomas
          </Link>
          <Link href="/business-training" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Enterprise Multi-Seat Cohorts
          </Link>
        </div>

        {/* Col 3: Institutional */}
        <div className="flex flex-col gap-2.5 text-[13px]">
          <h4 className="text-[12px] font-bold text-white uppercase tracking-widest mb-2">
            Institutional
          </h4>
          <Link href="/instructors/dr-alistair-vance" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Faculty Senate &amp; Fellows
          </Link>
          <Link href="/verify" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Verify Credential Ledger
          </Link>
          <Link href="/blog" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Academic Insights &amp; Papers
          </Link>
          <Link href="/contact" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Canary Wharf Admissions
          </Link>
          <Link href="/dashboard" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Learner Student Portal
          </Link>
          <Link href="/admin" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Admin Operations Console
          </Link>
        </div>

        {/* Col 4: Statutory & Compliance */}
        <div className="flex flex-col gap-2.5 text-[13px]">
          <h4 className="text-[12px] font-bold text-white uppercase tracking-widest mb-2">
            Compliance
          </h4>
          <Link href="/contact" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            UK GDPR &amp; Privacy Notice
          </Link>
          <Link href="/contact" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Data Subject Access Request
          </Link>
          <Link href="/contact" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Terms of Academic Enrolment
          </Link>
          <Link href="/contact" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Consumer Contracts Policy
          </Link>
          <Link href="/contact" className="text-slate-400 hover:text-[#3cb4f0] transition-colors">
            Modern Slavery Act Statement
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-slate-400">
          <p>
            © {new Date().getFullYear()} EduHeaven London Academy Ltd. Registered in England &amp; Wales. All rights reserved.
          </p>
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-800/90 hover:bg-[#0072bc] text-white font-semibold transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
