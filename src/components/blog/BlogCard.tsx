'use client';

import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/types/blog';
import { resolveMediaUrl } from '@/lib/utils/api';
import { Calendar, User, Eye, ArrowUpRight } from 'lucide-react';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const fallbackImg = resolveMediaUrl('/uploads/villa/villa_1789991329_799.webp');
  const imageUrl = post.cover_image
    ? resolveMediaUrl(post.cover_image)
    : fallbackImg;

  const formattedDate = (() => {
    if (!post.published_at) return '-';
    try {
      const d = new Date(post.published_at);
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return post.published_at;
    }
  })();

  if (featured) {
    return (
      <article className="group relative bg-[#202225] rounded-none overflow-hidden border border-white/10 hover:border-[#BF9156]/60 shadow-xl transition-all duration-300 flex flex-col lg:flex-row">
        <div className="lg:w-7/12 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#111214]">
          <img
            src={imageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = fallbackImg;
            }}
          />
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-block px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] bg-[#111214]/90 text-[#BF9156] border border-[#BF9156]/40">
              {post.category || 'Artikel'}
            </span>
          </div>
        </div>

        <div className="lg:w-5/12 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-xs text-gray-400 font-light">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#BF9156]" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#BF9156]" />
                {post.author || 'Admin'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#BF9156]" />
                {post.views || 0} tayangan
              </span>
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-white leading-snug group-hover:text-[#BF9156] transition-colors">
              <Link href={`/blog/${post.slug}`}>
                {post.title}
              </Link>
            </h2>

            {post.excerpt && (
              <p className="text-gray-300/85 text-sm leading-relaxed line-clamp-3 font-light">
                {post.excerpt}
              </p>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#BF9156] hover:text-white transition-colors"
            >
              <span>Baca Selengkapnya</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-[#202225] rounded-none overflow-hidden border border-white/10 hover:border-[#BF9156]/60 shadow-md transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#111214]">
        <img
          src={imageUrl}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = fallbackImg;
          }}
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] bg-[#111214]/90 text-[#BF9156] border border-[#BF9156]/40">
            {post.category || 'Artikel'}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-xs text-gray-400 font-light">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#BF9156]" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-[#BF9156]" />
              {post.views || 0}
            </span>
          </div>

          <h3 className="font-sans text-lg font-semibold text-white leading-snug group-hover:text-[#BF9156] transition-colors line-clamp-2">
            <Link href={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </h3>

          {post.excerpt && (
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3 font-light">
              {post.excerpt}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-gray-400 font-light">
            Oleh {post.author || 'Admin'}
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#BF9156] hover:text-white transition-colors"
          >
            <span>Baca</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
