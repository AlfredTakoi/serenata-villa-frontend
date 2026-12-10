'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useVilla } from '@/context/VillaContext';
import { resolveMediaUrl } from '@/lib/utils/api';

interface FacilityDisplayItem {
  iconClass: string;
  title: string;
  desc: string;
}

const defaultFacilitiesList: FacilityDisplayItem[] = [
  {
    iconClass: 'ph-duotone ph-swimming-pool',
    title: 'Kolam Renang Privat',
    desc: 'Kolam renang pribadi eksklusif untuk kenyamanan seluruh tamu tanpa berbagi dengan tamu lain.',
  },
  {
    iconClass: 'ph-duotone ph-bed',
    title: 'Gratis 10 Extra Bed',
    desc: 'Termasuk sprei, selimut, dan sarung bantal bersih yang selalu diganti baru untuk setiap tamu.',
  },
  {
    iconClass: 'ph-duotone ph-television',
    title: 'Hiburan Lengkap',
    desc: 'Smart TV, Wi-Fi berkecepatan tinggi, serta set karaoke untuk momen seru bersama keluarga.',
  },
  {
    iconClass: 'ph-duotone ph-cooking-pot',
    title: 'Dapur & Peralatan',
    desc: 'Microwave, kulkas besar, dispenser air mineral, rice cooker, dan peralatan makan lengkap.',
  },
  {
    iconClass: 'ph-duotone ph-car',
    title: 'Parkir Luas',
    desc: 'Area parkir luas dan aman yang dapat menampung hingga 6 mobil di dalam area villa.',
  },
];

export default function FacilitiesSection() {
  const { villa, facilities: apiFacilities, images } = useVilla();
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);

  const displayList: FacilityDisplayItem[] = (apiFacilities && apiFacilities.length > 0)
    ? apiFacilities.map((f) => ({
        iconClass: f.icon || 'ph-duotone ph-sparkles',
        title: f.name,
        desc: f.description || `Fasilitas unggulan tersedia eksklusif di ${villa.name || 'Villa Serenata'}.`,
      }))
    : defaultFacilitiesList;

  const bgPool = images && images.length > 0
    ? images.map((img) => resolveMediaUrl(img.url))
    : [resolveMediaUrl(villa.cover_image_url, '/uploads/villa/villa_1789991329_799.webp')];

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(4);
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, displayList.length - cardsPerView);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    if (maxIndex <= 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  const handleOpenBooking = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-online-booking-modal'));
    }
  };

  const totalDots = maxIndex + 1;

  return (
    <section id="facilities" className="py-20 bg-white text-[#18191B] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Slider Viewport */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${(clampedIndex * 100) / cardsPerView}%)`,
              }}
            >
              {displayList.map((item, idx) => {
                const cardBg = bgPool[idx % bgPool.length];
                return (
                  <div
                    key={idx}
                    className="flex-shrink-0 px-2.5"
                    style={{ width: `${100 / cardsPerView}%` }}
                  >
                    <div className="group relative min-h-[260px] sm:min-h-[280px] overflow-hidden bg-[#18191B] flex flex-col justify-center p-7 sm:p-8 shadow-md">
                      {/* Background Photo */}
                      <img
                        src={cardBg}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {/* Dark Translucent Overlay matching screenshot */}
                      <div className="absolute inset-0 bg-[#18191B]/65 group-hover:bg-[#18191B]/75 transition-colors duration-300" />

                      {/* Content + Button grouped closely together */}
                      <div className="relative z-10 space-y-3">
                        <h3 className="font-sans text-lg sm:text-xl font-semibold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed font-light line-clamp-5">
                          {item.desc}
                        </p>
                        <div className="pt-3">
                          <button
                            type="button"
                            onClick={handleOpenBooking}
                            className="w-full py-2.5 px-4 border border-white/40 hover:border-[#BF9156] hover:bg-[#BF9156] text-white text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <span>RESERVASI</span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#BF9156] group-hover:text-white transition-colors" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Prev / Next subtle arrows on hover for desktop */}
          {maxIndex > 0 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))}
                aria-label="Sebelumnya"
                className="hidden md:flex absolute -left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-[#18191B]/80 hover:bg-[#BF9156] text-white items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))}
                aria-label="Berikutnya"
                className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-[#18191B]/80 hover:bg-[#BF9156] text-white items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Pagination Dots Centered Below (Exact match to screenshot) */}
        {totalDots > 1 && (
          <div className="flex items-center justify-center gap-2.5 mt-8">
            {Array.from({ length: totalDots }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setActiveIndex(dotIdx)}
                aria-label={`Slide ${dotIdx + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  clampedIndex === dotIdx
                    ? 'bg-[#BF9156] scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
