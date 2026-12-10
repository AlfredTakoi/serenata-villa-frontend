import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import BlogCard from '@/components/blog/BlogCard';
import { BlogPost, BlogDetailResponse } from '@/types/blog';
import { resolveMediaUrl } from '@/lib/utils/api';

import {
  Calendar,
  User,
  Eye,
  ArrowLeft,
  Share2,
  Tag,
  PhoneCall,
  CalendarCheck,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const backendBase =
    process.env.SIPKK_BACKEND_BASE_URL ||
    process.env.NEXT_PUBLIC_SIPKK_BACKEND_BASE_URL ||
    'http://localhost/booking-app-serenata-villa';

  try {
    const res = await fetch(`${backendBase}/api/blogs/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const json: BlogDetailResponse = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch (error) {
    // Graceful fallback
  }
  return null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: 'Artikel Tidak Ditemukan | Serenata Villa',
      description: 'Halaman artikel blog yang Anda tuju tidak ditemukan.',
    };
  }

  const title = post.meta_title || `${post.title} | Serenata Villa`;
  const description =
    post.meta_description ||
    post.excerpt ||
    'Baca artikel informatif dan tips wisata terbaru dari Serenata Villa.';
  const keywords = post.meta_keywords
    ? post.meta_keywords.split(',').map((k) => k.trim())
    : ['Villa Puncak', 'Villa Serenata', post.category];

  const coverUrl = post.cover_image
    ? resolveMediaUrl(post.cover_image)
    : '/villa-logo.png';

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: post.published_at || undefined,
      authors: [post.author || 'Villa Serenata'],
      tags: post.tags ? post.tags.split(',').map((t) => t.trim()) : undefined,
      images: [
        {
          url: coverUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [coverUrl],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const coverUrl = post.cover_image
    ? resolveMediaUrl(post.cover_image)
    : 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80';

  const formattedDate = (() => {
    if (!post.published_at) return '-';
    try {
      const d = new Date(post.published_at);
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return post.published_at;
    }
  })();

  const tagsList = post.tags
    ? post.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  // JSON-LD structured data for SEO rich results
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || post.meta_description,
    image: [coverUrl],
    datePublished: post.published_at,
    author: {
      '@type': 'Person',
      name: post.author || 'Admin Villa Serenata',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Vila Villa Serenata',
      logo: {
        '@type': 'ImageObject',
        url: 'https://alfredtakoi.net/villa-admin/uploads/villa/villa-logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://alfredtakoi.net/villa/blog/${post.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-[#18191B] flex flex-col font-sans text-white">
      <Navbar />

      {/* JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header */}
      <header className="relative pt-32 pb-20 bg-[#111214] text-white overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-white/[0.03] pointer-events-none"
          style={{ clipPath: 'polygon(18% 0, 50% 0, 26% 100%, 0 100%)' }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-white/80 font-light">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#BF9156]" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-2">
              <User className="w-4 h-4 text-[#BF9156]" />
              {post.author || 'Admin'}
            </span>
            <span className="inline-flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#BF9156]" />
              {post.views || 0} Kali Dibaca
            </span>
            <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] bg-[#BF9156]/20 text-[#BF9156] border border-[#BF9156]/40">
              {post.category || 'Umum'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 relative z-20 space-y-10">

        {/* Back Link */}
        <div className="flex items-center justify-between px-1">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#BF9156] transition-colors uppercase tracking-[0.18em]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Blog</span>
          </Link>
          <span className="text-xs text-gray-400 font-light">
            Kategori: <strong className="text-[#BF9156]">{post.category}</strong>
          </span>
        </div>

        {/* Article Card */}
        <article className="bg-[#202225] rounded-none p-6 sm:p-10 md:p-12 shadow-2xl border border-white/10 space-y-8">
          
          {/* Featured Cover Image */}
          {coverUrl && (
            <div className="overflow-hidden aspect-[16/9] bg-[#111214] border border-white/10">
              <img
                src={coverUrl}
                alt={post.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          )}

          {/* Excerpt Lead Paragraph */}
          {post.excerpt && (
            <div className="p-5 sm:p-6 bg-[#18191B] border-l-4 border-[#BF9156] text-gray-200 text-base sm:text-lg italic leading-relaxed font-light">
              &ldquo;{post.excerpt}&rdquo;
            </div>
          )}

          {/* Rich HTML Content */}
          <div
            className="wysiwyg-content wysiwyg-dark max-w-none pt-2"
            dangerouslySetInnerHTML={{ __html: post.content || '' }}
          />

          {/* Tags */}
          {tagsList.length > 0 && (
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider mr-2">
                  <Tag className="w-3.5 h-3.5 text-[#BF9156]" />
                  Topik:
                </span>
                {tagsList.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-3 py-1 text-xs font-medium bg-[#18191B] text-gray-300 border border-white/10 hover:border-[#BF9156] transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share Section */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Share2 className="w-4 h-4 text-[#BF9156]" />
              Bagikan Artikel Ini:
            </span>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${post.title} - Baca selengkapnya di: https://alfredtakoi.net/villa/blog/${post.slug}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <i className="ph-duotone ph-whatsapp-logo text-lg"></i>
                
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  `https://alfredtakoi.net/villa/blog/${post.slug}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
              >
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  `https://alfredtakoi.net/villa/blog/${post.slug}`
                )}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-charcoal-900 hover:bg-charcoal-950 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
              >
                X (Twitter)
              </a>
            </div>
          </div>

          {/* Bottom CTA Box inside article */}
          <div className="mt-8 p-6 sm:p-8 bg-[#18191B] text-white border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#BF9156]/15 border border-[#BF9156]/40 flex items-center justify-center text-[#BF9156] flex-shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-sans text-lg font-semibold text-white">
                  Ingin Merasakan Pengalaman Menginap di Serenata Villa?
                </h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed font-light">
                  Nikmati kenyamanan villa privat, kolam renang pribadi, dan fasilitas lengkap untuk keluarga Anda.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
              <Link
                href="/cek-booking"
                className="w-full sm:w-auto text-center bg-[#BF9156] hover:bg-[#9A6F3B] text-white font-semibold px-6 py-3 text-[11px] uppercase tracking-[0.18em] transition-all"
              >
                Cek Reservasi
              </Link>
            </div>
          </div>

        </article>

        {/* Related Articles Section */}
        {post.related && post.related.length > 0 && (
          <div className="space-y-6 pt-6">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-sans text-2xl font-semibold text-white">
                Artikel Terkait Lainnya
              </h3>
              <Link
                href="/blog"
                className="text-xs font-semibold text-[#BF9156] hover:text-white uppercase tracking-[0.18em]"
              >
                Lihat Semua &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {post.related.map((rel) => (
                <BlogCard key={rel.id} post={rel} />
              ))}
            </div>
          </div>
        )}

      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
