import type { Metadata } from 'next';
import BlogIndexClient from '@/components/blog/BlogIndexClient';
import { BlogListResponse } from '@/types/blog';

export const metadata: Metadata = {
  title: 'Blog & Artikel Liburan | Serenata Villa',
  description:
    'Temukan inspirasi liburan eksklusif, tips menginap nyaman di villa private pool, rekomendasi wisata alam Cisarua Puncak, dan berita terbaru seputar Serenata Villa.',
  keywords: [
    'Blog Villa Puncak',
    'Tips Liburan Puncak',
    'Wisata Puncak Bogor',
    'Villa Cisarua Bogor',
    'Sewa Villa Private Pool',
    'Serenata Villa',
    'Rekomendasi Villa Puncak',
  ],
  openGraph: {
    title: 'Blog & Panduan Wisata Puncak | Serenata Villa',
    description:
      'Inspirasi liburan keluarga, tips wisata, dan informasi terlengkap seputar menginap di villa privat Cisarua, Puncak Bogor.',
    url: '/blog',
    type: 'website',
    images: [
      {
        url: '/villa-logo.png',
        width: 1200,
        height: 630,
        alt: 'Blog Serenata Villa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog & Panduan Wisata Puncak | Serenata Villa',
    description:
      'Inspirasi liburan keluarga, tips wisata, dan informasi terlengkap seputar menginap di villa privat Cisarua, Puncak Bogor.',
  },
};

async function getInitialBlogs(): Promise<BlogListResponse | null> {
  const backendBase =
    process.env.SIPKK_BACKEND_BASE_URL ||
    process.env.NEXT_PUBLIC_SIPKK_BACKEND_BASE_URL ||
    'http://localhost/booking-app-serenata-villa';

  try {
    const res = await fetch(`${backendBase}/api/blogs?page=1&limit=9`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (error) {
    // Graceful fallback
  }
  return null;
}

export default async function BlogPage() {
  const initialData = await getInitialBlogs();

  return <BlogIndexClient initialData={initialData} />;
}
