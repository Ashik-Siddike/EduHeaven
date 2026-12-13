'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { SearchModal } from './SearchModal';
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowUpRight,
} from 'lucide-react';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { itemsCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Standalone full-screen pages: course player & admin console do not use the public academy header
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/learn/')) {
    return null;
  }

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-[#0072bc]/15 shadow-[0_10px_34px_-12px_rgba(0,114,188,0.2)]'
            : 'bg-white/75 backdrop-blur-lg border-[#0072bc]/10 shadow-[0_4px_20px_-14px_rgba(0,114,188,0.12)]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-[72px] px-5 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="EduHeaven London Academy Homepage"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#3cb4f0] to-[#0072bc] p-1.5 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
              <Image
                src="/assets/logo_crest.png"
                alt="EduHeaven Crest"
                width={26}
                height={26}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-[19px] tracking-tight text-[#090d16]">
                Edu<span className="text-[#0072bc]">Heaven</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-[#64748b] mt-0.5">
                London Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 text-[14px] font-semibold text-[#334155]"
            aria-label="Main Navigation"
          >
            {/* Courses Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCoursesDropdownOpen(true)}
              onMouseLeave={() => setCoursesDropdownOpen(false)}
            >
              <Link
                href="/courses"
                className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap ${
                  isActive('/courses')
                    ? 'text-[#0072bc] font-bold'
                    : 'text-[#334155] hover:text-[#0072bc]'
                }`}
              >
                <span>Courses</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    coursesDropdownOpen ? 'rotate-180 text-[#0072bc]' : ''
                  }`}
                />
              </Link>

              {coursesDropdownOpen && (
                <div className="absolute top-full left-0 pt-2 w-72 z-50">
                  <div className="bg-white/95 backdrop-blur-xl border border-[#e2e8f0] rounded-2xl p-2 shadow-[0_20px_50px_-15px_rgba(0,114,188,0.2)] flex flex-col gap-0.5">
                    <Link
                      href="/courses?category=Technology"
                      className="px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#334155] hover:bg-[#f0f7fc] hover:text-[#0072bc] transition-colors flex items-center gap-2.5"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#0072bc]">
                        terminal
                      </span>
                      <span>Technology &amp; Computing</span>
                    </Link>
                    <Link
                      href="/courses?category=Cyber"
                      className="px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#334155] hover:bg-[#f0f7fc] hover:text-[#0072bc] transition-colors flex items-center gap-2.5"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#0072bc]">
                        security
                      </span>
                      <span>Cyber Defense &amp; Forensics</span>
                    </Link>
                    <Link
                      href="/courses?category=FinTech"
                      className="px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#334155] hover:bg-[#f0f7fc] hover:text-[#0072bc] transition-colors flex items-center gap-2.5"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#0072bc]">
                        currency_pound
                      </span>
                      <span>Executive FinTech &amp; AI</span>
                    </Link>
                    <div className="my-1 border-t border-[#e2e8f0]" />
                    <Link
                      href="/courses?level=Level%207"
                      className="px-3.5 py-2.5 rounded-xl text-[13px] font-bold text-[#0072bc] bg-[#f0f7fc]/70 hover:bg-[#e6f1fa] transition-colors flex items-center justify-between"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      <span className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">
                          workspace_premium
                        </span>
                        UK Accredited Level 7
                      </span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/business-training"
              className={`py-2 transition-colors whitespace-nowrap ${
                isActive('/business-training')
                  ? 'text-[#0072bc] font-bold'
                  : 'hover:text-[#0072bc]'
              }`}
            >
              Corporate Training
            </Link>

            <Link
              href="/instructors/dr-alistair-vance"
              className={`py-2 transition-colors whitespace-nowrap ${
                isActive('/instructors')
                  ? 'text-[#0072bc] font-bold'
                  : 'hover:text-[#0072bc]'
              }`}
            >
              Instructors
            </Link>

            <Link
              href="/blog"
              className={`py-2 transition-colors whitespace-nowrap ${
                isActive('/blog')
                  ? 'text-[#0072bc] font-bold'
                  : 'hover:text-[#0072bc]'
              }`}
            >
              Insights
            </Link>

            <Link
              href="/verify"
              className={`py-2 transition-colors whitespace-nowrap ${
                isActive('/verify')
                  ? 'text-[#0072bc] font-bold'
                  : 'hover:text-[#0072bc]'
              }`}
            >
              Verify Credential
            </Link>

            <Link
              href="/contact"
              className={`py-2 transition-colors whitespace-nowrap ${
                isActive('/contact')
                  ? 'text-[#0072bc] font-bold'
                  : 'hover:text-[#0072bc]'
              }`}
            >
              Admissions
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Search courses"
              className="w-10 h-10 rounded-full border border-[#e2e8f0] bg-white text-[#334155] hover:border-[#0072bc] hover:text-[#0072bc] flex items-center justify-center transition-colors"
            >
              <Search size={17} />
            </button>

            <Link
              href="/cart"
              aria-label="View enrolment cart"
              className="relative w-10 h-10 rounded-full border border-[#e2e8f0] bg-white text-[#334155] hover:border-[#0072bc] hover:text-[#0072bc] flex items-center justify-center transition-colors"
            >
              <ShoppingBag size={17} />
              {itemsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0072bc] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {itemsCount}
                </span>
              )}
            </Link>

            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0072bc] text-white text-[13px] font-bold shadow-[0_10px_24px_-10px_rgba(0,114,188,0.65)] hover:bg-[#005fa0] hover:-translate-y-0.5 transition-all"
            >
              <span>Student Portal</span>
              <ArrowUpRight size={14} />
            </Link>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-10 h-10 rounded-full border border-[#e2e8f0] bg-white text-[#090d16] flex items-center justify-center"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#e2e8f0] px-5 py-5 shadow-xl">
            <div className="flex flex-col gap-2 text-[14px] font-semibold text-[#090d16]">
              <Link
                href="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl hover:bg-[#f0f7fc] hover:text-[#0072bc]"
              >
                All Courses &amp; Diplomas
              </Link>
              <Link
                href="/business-training"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl hover:bg-[#f0f7fc] hover:text-[#0072bc]"
              >
                Corporate Training
              </Link>
              <Link
                href="/instructors/dr-alistair-vance"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl hover:bg-[#f0f7fc] hover:text-[#0072bc]"
              >
                Distinguished Faculty
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl hover:bg-[#f0f7fc] hover:text-[#0072bc]"
              >
                Academic Insights
              </Link>
              <Link
                href="/verify"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl hover:bg-[#f0f7fc] hover:text-[#0072bc]"
              >
                Verify Credential
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl hover:bg-[#f0f7fc] hover:text-[#0072bc]"
              >
                Canary Wharf Admissions
              </Link>
              <div className="pt-3 mt-2 border-t border-[#e2e8f0]">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-pill-primary w-full"
                >
                  <span>Student Portal</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {searchModalOpen && (
        <SearchModal onClose={() => setSearchModalOpen(false)} />
      )}
    </>
  );
};
