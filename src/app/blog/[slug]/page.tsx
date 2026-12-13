import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data/blogs';
import { Clock, Calendar, ArrowLeft, Tag, Share2, Bookmark, CheckCircle2 } from 'lucide-react';

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    return { title: 'Article Not Found | EduHeaven London Academy' };
  }
  return {
    title: `${post.title} | EduHeaven London Academy`,
    description: post.excerpt,
  };
}

export default function BlogPostDetailPage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#090d16] pt-6 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#0072bc] hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Academic Insights</span>
        </Link>

        {/* Category & Date */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748b] uppercase tracking-wider mb-4">
          <span className="px-2.5 py-1 bg-[#f0f7fc] text-[#0072bc] border border-[#0072bc]/30 font-bold">
            {post.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#0072bc]" />
            {post.publishedAt}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#0072bc]" />
            {post.readTimeMinutes} min read
          </span>
        </div>

        {/* Title & Excerpt */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white font-['Syne'] leading-tight mb-6">
          {post.title}
        </h1>
        <p className="text-base sm:text-xl text-[#b9c7e4] leading-relaxed mb-8 font-light border-l-2 border-[#0072bc] pl-4">
          {post.excerpt}
        </p>

        {/* Author Byline */}
        <div className="flex items-center justify-between flex-wrap gap-4 py-4 border-y border-[#cbd5e1]/30 mb-8">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatarUrl}
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover border border-[#0072bc]/40"
            />
            <div>
              <div className="text-sm font-bold text-white">{post.author.name}</div>
              <div className="text-xs text-[#0072bc]">{post.author.title}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="p-2 bg-[#f0f7fc] hover:bg-[#e2e8f0] text-[#334155] hover:text-[#0072bc] border border-[#cbd5e1]/40 transition-colors"
              title="Share Article"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-2 bg-[#f0f7fc] hover:bg-[#e2e8f0] text-[#334155] hover:text-[#0072bc] border border-[#cbd5e1]/40 transition-colors"
              title="Bookmark"
            >
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full mb-10 overflow-hidden border border-[#cbd5e1]/40 shadow-2xl">
          <img
            src={post.featuredImageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Content Body */}
        <div className="prose prose-invert max-w-none text-[#090d16] leading-relaxed font-['Space_Grotesk'] text-sm sm:text-base space-y-6">
          {post.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('# ')) {
              return null; // Skip redundant H1
            }
            if (paragraph.startsWith('## ')) {
              return (
                <h2
                  key={index}
                  className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white font-['Syne'] mt-8 pt-4 border-t border-[#cbd5e1]/20"
                >
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.startsWith('### ')) {
              return (
                <h3
                  key={index}
                  className="text-lg font-bold text-[#0072bc] font-['Syne'] mt-6"
                >
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            return (
              <p key={index} className="text-[#334155] leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        <div className="mt-10 pt-6 border-t border-[#cbd5e1]/30 flex flex-wrap items-center gap-2">
          <Tag className="w-4 h-4 text-[#0072bc] mr-2" />
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-[#f5f9fe] border border-[#cbd5e1]/40 text-xs text-[#334155]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Academic Citation Box */}
        <div className="mt-10 p-5 bg-[#f8fcff] border border-[#0072bc]/30 text-xs">
          <div className="text-[10px] text-[#0072bc] font-bold uppercase tracking-widest mb-1">
            Official Academic Citation (Harvard Style)
          </div>
          <div className="font-mono text-[#64748b]">
            {post.author.name} (2026) '{post.title}', <em>EduHeaven London Academy Insights</em>. Available at: https://eduheaven.ac.uk/blog/{post.slug} (Accessed 25 November 2026).
          </div>
        </div>

        {/* Related Insights */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-[#cbd5e1]/30">
            <h3 className="text-xl font-bold uppercase text-white font-['Syne'] mb-6">
              Further Academic Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="bg-[#f5f9fe] border border-[#cbd5e1]/30 hover:border-[#0072bc] p-5 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] text-[#0072bc] font-bold uppercase tracking-wider">
                      {related.category}
                    </span>
                    <h4 className="text-base font-bold text-white group-hover:text-[#0072bc] transition-colors mt-1 font-['Syne']">
                      {related.title}
                    </h4>
                    <p className="text-xs text-[#64748b] mt-2 line-clamp-2">
                      {related.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#64748b] mt-4 pt-3 border-t border-[#cbd5e1]/20">
                    <span>{related.author.name}</span>
                    <span>{related.readTimeMinutes} min read →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
