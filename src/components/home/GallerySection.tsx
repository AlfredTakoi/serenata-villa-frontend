'use client';

import React, { useState, useEffect } from 'react';
import { Maximize2, X, Quote } from 'lucide-react';
import { useVilla } from '@/context/VillaContext';
import { resolveMediaUrl } from '@/lib/utils/api';

interface ImageItem {
  url: string;
  caption: string;
  category: string;
}

export default function GallerySection({ images }: { images?: ImageItem[] }) {
  const { villa, images: apiImages, galleryCategories } = useVilla();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [activeImage, setActiveImage] = useState<ImageItem | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (selectedImage) {
      setActiveImage(selectedImage);
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setIsAnimating(true);
      }, 20);
      document.body.style.overflow = 'hidden';
      return () => clearTimeout(timer);
    } else if (activeImage) {
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setActiveImage(null);
      }, 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [selectedImage]);

  const handleClose = () => {
    setSelectedImage(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedImage) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  const fallbackSerenata: ImageItem[] = [
    {
      url: villa.cover_image_url || '/uploads/villa/villa_1789991329_799.webp',
      caption: villa.name || 'Villa Serenata',
      category: 'exterior',
    },
  ];

  const dynamicImages: ImageItem[] = (apiImages && apiImages.length > 0)
    ? apiImages.map((img) => ({
        url: img.url,
        caption: img.caption || villa.name || 'Villa Serenata',
        category: img.category || 'exterior',
      }))
    : fallbackSerenata;

  const displayImages = (images && images.length > 0) ? images : dynamicImages;

  const filtered = activeTab === 'all'
    ? displayImages
    : displayImages.filter((img) => img.category === activeTab);

  const categoryTabs = [
    { id: 'all', label: 'Semua Foto' },
    ...(galleryCategories && galleryCategories.length > 0
      ? galleryCategories.map((c) => ({ id: c.code, label: c.name }))
      : [
          { id: 'exterior', label: 'Kolam Renang & Luar' },
          { id: 'interior', label: 'Ruang Santai' },
          { id: 'bedroom', label: 'Kamar Tidur' },
        ]),
  ];

  const getCategoryLabel = (catCode: string) => {
    const found = galleryCategories?.find((c) => c.code === catCode);
    if (found) return found.name;
    return catCode;
  };

  const bannerBg = displayImages[1]?.url || displayImages[0]?.url || villa.cover_image_url || '/uploads/villa/villa_1789991329_799.webp';

  return (
    <>
      {/* Archi Full-Bleed Quote & 4-Stat Counters Band (Matches Screenshot Section 4) */}
      <section className="relative py-24 bg-[#111214] text-white overflow-hidden">
        <img
          src={resolveMediaUrl(bannerBg)}
          alt={villa.name || 'Villa Serenata'}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#111214]/70" />
        <div
          className="absolute inset-0 bg-white/[0.04] pointer-events-none"
          style={{ clipPath: 'polygon(18% 0, 50% 0, 28% 100%, 0 100%)' }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote className="w-8 h-8 text-[#BF9156] mx-auto mb-5 opacity-80" />
          <h3 className="font-sans text-xl sm:text-2xl font-semibold text-white mb-4">
            Kenyamanan &amp; Privasi Terbaik untuk Keluarga Anda
          </h3>
          <p className="text-xs sm:text-sm text-white/80 max-w-2xl mx-auto leading-relaxed font-light mb-14">
            &ldquo;{villa.short_description || `Suasana tenang, bersih, dan nyaman di ${villa.name || 'Villa Serenata'} menjadikannya pilihan ideal untuk liburan keluarga maupun acara kebersamaan.`}&rdquo;
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/15 pt-10">
            <div>
              <div className="text-3xl sm:text-4xl font-semibold text-white mb-1">{villa.bedrooms || 3}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-white/65">Kamar Tidur</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold text-white mb-1">{villa.bathrooms || 2}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-white/65">Kamar Mandi</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold text-white mb-1">{villa.max_guests || 20}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-white/65">Kapasitas Tamu</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold text-white mb-1">{villa.area_sqm || 450}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-white/65">Luas Area (m²)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Archi Portfolio / Gallery Grid (Matches Screenshot Section 5) */}
      <section id="gallery" className="py-20 bg-[#18191B] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs - Solid #BF9156 Active Pill */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-10">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#BF9156] text-white'
                    : 'bg-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 4-Column Tight Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filtered.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(img)}
                className="group relative aspect-[4/3] overflow-hidden cursor-pointer bg-[#111214]"
              >
                <img
                  src={resolveMediaUrl(img.url)}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#111214]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4">
                  <span className="text-[#BF9156] text-[10px] uppercase tracking-[0.2em] font-semibold mb-1">
                    {getCategoryLabel(img.category)}
                  </span>
                  <p className="text-white font-sans text-sm font-semibold mb-2">
                    {img.caption}
                  </p>
                  <Maximize2 className="w-4 h-4 text-[#BF9156]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {activeImage && (
          <div
            className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300 ease-out ${
              isAnimating ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={handleClose}
          >
            <div
              className={`relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center transition-all duration-300 ease-out transform ${
                isAnimating ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleClose}
                className="absolute -top-4 right-0 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
                aria-label="Tutup"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={resolveMediaUrl(activeImage.url)}
                alt={activeImage.caption}
                className="max-w-full max-h-[80vh] object-contain shadow-2xl"
              />
              <div className="text-center mt-4 text-white">
                <h3 className="font-sans text-lg font-semibold">{activeImage.caption}</h3>
                <p className="text-xs text-[#BF9156] uppercase tracking-widest mt-1">
                  {villa.name || 'Villa Serenata'} {villa.city ? `• ${villa.city}` : ''}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
