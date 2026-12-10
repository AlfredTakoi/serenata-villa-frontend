'use client';

import React, { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import BlogCard from '@/components/blog/BlogCard';
import { BlogPost, BlogListResponse } from '@/types/blog';
import { buildApiUrl } from '@/lib/utils/api';
import {
  BookOpen,
  ArrowLeft,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  Sparkles,
  Calendar,
} from 'lucide-react';

interface BlogIndexClientProps {
  initialData?: BlogListResponse | null;
}

export default function BlogIndexClient({ initialData }: BlogIndexClientProps) {
  const [posts, setPosts] = useState<BlogPost[]>(initialData?.data || []);
  const [categories, setCategories] = useState<string[]>(
    initialData?.categories || ['Umum', 'Tips & Trik', 'Destinasi', 'Info Villa', 'Promo', 'Galeri']
  );
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(initialData?.pagination?.page || 1);
  const [totalPages, setTotalPages] = useState<number>(initialData?.pagination?.total_pages || 1);
  const [totalPosts, setTotalPosts] = useState<number>(initialData?.pagination?.total || 0);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [isPending, startTransition] = useTransition();

  const fetchBlogs = async (page: number, category: string, search: string) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '9',
      });
      if (category) params.append('category', category);
      if (search) params.append('search', search);

      const res = await fetch(buildApiUrl(`/api/blogs?${params.toString()}`));
      const data: BlogListResponse = await res.json();

      if (data.success) {
        setPosts(data.data || []);
        if (data.pagination) {
          setCurrentPage(data.pagination.page);
          setTotalPages(data.pagination.total_pages);
          setTotalPosts(data.pagination.total);
        }
        if (data.categories && data.categories.length > 0) {
          setCategories(data.categories);
        }
      }
    } catch (err) {
      console.error('Gagal mengambil data blog:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger search / filter with debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      fetchBlogs(currentPage, activeCategory, searchQuery);
    }, 250);

    return () => clearTimeout(handler);
  }, [currentPage, activeCategory, searchQuery]);

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat === activeCategory ? '' : cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
  };

  const featuredPost = currentPage === 1 && !searchQuery && !activeCategory && posts.length > 0 ? posts[0] : null;
  const regularPosts = featuredPost ? posts.slice(1) : posts;

  return (
    <div className="min-h-screen bg-[#18191B] flex flex-col font-sans text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-[#111214] text-white overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-white/[0.03] pointer-events-none"
          style={{ clipPath: 'polygon(18% 0, 50% 0, 26% 100%, 0 100%)' }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BF9156] mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Inspirasi Liburan &amp; Cerita Puncak</span>
          </div>

          <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 leading-tight">
            Kabar, Panduan &amp; Artikel Eksklusif
          </h1>

          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Dapatkan tips liburan keluarga terbaik, eksplorasi wisata menawan di sekitar Cisarua Puncak, serta informasi terbaru dari Serenata Villa.
          </p>

          {/* Search Box in Hero */}
          <div className="mt-8 max-w-xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Cari artikel, tips liburan, atau destinasi..."
                className="w-full bg-[#18191B] text-white placeholder-white/40 pl-12 pr-12 py-3.5 rounded-none border border-white/15 focus:border-[#BF9156] focus:outline-none text-sm transition-all"
              />
              <Search className="w-5 h-5 text-[#BF9156] absolute left-4 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 relative z-20 space-y-10">

        {/* Navigation & Category Filter Bar */}
        <div className="bg-[#202225] rounded-none p-5 sm:p-6 shadow-xl border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#BF9156] transition-colors uppercase tracking-[0.18em]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Beranda</span>
              </Link>
              <span className="text-white/30">/</span>
              <span className="text-xs font-semibold text-[#BF9156] uppercase tracking-[0.18em]">
                Blog &amp; Artikel
              </span>
            </div>

            <div className="text-xs text-gray-400 font-light flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#BF9156]" />
              <span>
                Menampilkan <strong className="text-white">{totalPosts}</strong> artikel
                {activeCategory ? ` dalam "${activeCategory}"` : ''}
              </span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 scrollbar-none">
            <button
              type="button"
              onClick={() => handleCategorySelect('')}
              className={`px-4 py-2 rounded-none text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === ''
                  ? 'bg-[#BF9156] text-white'
                  : 'bg-[#18191B] text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              Semua Kategori
            </button>

            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className={`px-4 py-2 rounded-none text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#BF9156] text-white'
                    : 'bg-[#18191B] text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="py-24 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-10 h-10 border-2 border-[#BF9156] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-[0.2em]">
              Memuat Artikel Terbaru...
            </span>
          </div>
        ) : posts.length === 0 ? (
          /* Empty State */
          <div className="bg-[#202225] rounded-none p-12 text-center border border-white/10 shadow-xl space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 bg-[#BF9156]/15 text-[#BF9156] flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="font-sans text-2xl font-semibold text-white">
              Belum Ada Artikel
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              {searchQuery || activeCategory
                ? 'Tidak ditemukan artikel yang sesuai dengan filter atau kata kunci pencarian Anda.'
                : 'Saat ini belum ada artikel yang dipublikasikan. Silakan kembali lagi nanti.'}
            </p>
            {(searchQuery || activeCategory) && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('');
                }}
                className="inline-flex items-center gap-2 bg-[#BF9156] text-white px-6 py-2.5 rounded-none text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#9A6F3B] transition-colors cursor-pointer"
              >
                <span>Reset Pencarian</span>
              </button>
            )}
          </div>
        ) : (
          /* Posts Section */
          <div className="space-y-10">
            {/* Featured Post */}
            {featuredPost && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#BF9156]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Artikel Utama Pilihan</span>
                </div>
                <BlogCard post={featuredPost} featured={true} />
              </div>
            )}

            {/* Grid Posts */}
            {regularPosts.length > 0 && (
              <div className="space-y-4">
                {featuredPost && (
                  <h3 className="font-sans text-xl sm:text-2xl font-semibold text-white px-1">
                    Artikel Terkait &amp; Terbaru
                  </h3>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2.5 rounded-none border border-white/15 bg-[#202225] text-gray-300 hover:text-white hover:border-[#BF9156] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Sebelumnya</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-none text-xs font-semibold transition-all ${
                        pageNum === currentPage
                          ? 'bg-[#BF9156] text-white'
                          : 'bg-[#202225] border border-white/15 text-gray-300 hover:text-white'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 py-2.5 rounded-none border border-white/15 bg-[#202225] text-gray-300 hover:text-white hover:border-[#BF9156] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-all"
                >
                  <span className="hidden sm:inline">Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
