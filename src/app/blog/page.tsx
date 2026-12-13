'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/data/blogs';

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const tags = ['All', 'Cloud Governance', 'UK GDPR', 'FCA Resilience', 'FinTech', 'AI Agents'];

  const filteredPosts = selectedTag === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.tags.includes(selectedTag));

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubmitted(true);
    }
  };

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        {/* Header */}
        <div className="border-b border-[#e2e8f0] pb-8 mb-12">
          <span className="font-title text-[11px] font-bold text-[#0072bc] tracking-widest uppercase block mb-2">
            Academic Research &amp; Field Reports
          </span>
          <h1 className="font-headline text-[32px] sm:text-[44px] font-bold text-[#090d16] mb-3">
            Academic Insights &amp; Technology Policy
          </h1>
          <p className="font-body text-[16px] text-[#334155] max-w-3xl leading-relaxed">
            Peer-reviewed perspectives, sovereign cloud architecture monographs, and UK regulatory analysis from our Canary Wharf faculty and visiting research fellows.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#e2e8f0]">
          <span className="font-title text-[12px] font-bold text-[#64748b] uppercase mr-2">
            Filter Topics:
          </span>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 font-title text-[12px] font-semibold transition-colors ${
                selectedTag === tag
                  ? 'bg-[#0072bc] text-[#ffffff]'
                  : 'bg-[#f5f9fe] text-[#334155] hover:text-[#0072bc]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Featured Post (First one) */}
        {filteredPosts.length > 0 && (
          <div className="bg-[#f5f9fe] border border-[#e2e8f0] mb-12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl hover:border-[#0072bc]/50 transition-all">
            <div className="lg:col-span-6 relative min-h-[320px]">
              <Image
                src={filteredPosts[0].featuredImageUrl}
                alt={filteredPosts[0].title}
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-[12px] font-title mb-3">
                  <span className="text-[#0072bc] font-bold uppercase">{filteredPosts[0].category}</span>
                  <span className="text-[#64748b]">•</span>
                  <span className="text-[#64748b]">{filteredPosts[0].publishedAt}</span>
                  <span className="text-[#64748b]">•</span>
                  <span className="text-[#64748b]">{filteredPosts[0].readTimeMinutes} min read</span>
                </div>
                <h2 className="font-headline text-[24px] sm:text-[30px] font-bold text-[#090d16] mb-4 leading-tight">
                  {filteredPosts[0].title}
                </h2>
                <p className="font-body text-[15px] text-[#334155] leading-relaxed mb-6">
                  {filteredPosts[0].excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-[#e2e8f0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#0072bc]/40">
                    <Image
                      src={filteredPosts[0].author.avatarUrl}
                      alt={filteredPosts[0].author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-title text-[13px] font-bold text-[#090d16]">
                      {filteredPosts[0].author.name}
                    </p>
                    <p className="font-title text-[11px] text-[#64748b]">
                      {filteredPosts[0].author.title}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-2 bg-[#e2e8f0] text-[#090d16] font-title text-[12px] font-bold uppercase hover:bg-[#0072bc] hover:text-[#ffffff] transition-colors">
                  Read Full Paper
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Newsletter Subscription Box (UK GDPR Compliant) */}
        <div className="bg-[#f5f9fe] border border-[#0072bc]/30 p-8 lg:p-12 mb-16 text-center max-w-4xl mx-auto">
          <span className="material-symbols-outlined text-[#0072bc] text-[36px] mb-2 block">
            mark_email_read
          </span>
          <h3 className="font-headline text-[24px] font-bold text-[#090d16] mb-2">
            Subscribe to Canary Wharf Technology Briefings
          </h3>
          <p className="font-body text-[14px] text-[#64748b] max-w-xl mx-auto mb-6">
            Weekly executive summaries on UK sovereign cloud policy, cyber threat bulletins, and Level 7 curriculum releases. Strictly opt-in with one-click unsubscribe.
          </p>

          {newsletterSubmitted ? (
            <div className="p-4 bg-[#f8fcff] border border-[#0072bc] text-[#0072bc] font-title text-[14px]">
              ✓ Confirmation link dispatched. Please verify your email under UK GDPR double opt-in protocol.
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter corporate work email (e.g. name@bank.co.uk)"
                className="flex-1 px-4 py-3 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] text-[14px] font-body focus:outline-none focus:border-[#0072bc]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-md"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
