'use client';

import React from 'react';
import { Bed, Bath, Users, Maximize2, ArrowUpRight } from 'lucide-react';
import { useVilla } from '@/context/VillaContext';

export default function AboutSection() {
  const { villa } = useVilla();

  const specs = [
    { icon: Bed, label: `${villa.bedrooms || 3} Kamar Tidur` },
    { icon: Bath, label: `${villa.bathrooms || 2} Kamar Mandi` },
    { icon: Users, label: `Maks. ${villa.max_guests || 20} Tamu` },
    { icon: Maximize2, label: `Luas ${villa.area_sqm || 450} m²` },
  ];

  const descriptionParagraphs = villa.description
    ? villa.description.split(/\r?\n\r?\n/).map(p => p.trim()).filter(Boolean)
    : [];

  return (
    <section id="about" className="py-24 bg-[#18191B] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Column Archi Intro Layout matching 11_index-interior-design.html */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Col 1: Framed Architectural Stat Box */}
          <div className="lg:col-span-4">
            <div className="border border-white/25 p-10 text-center max-w-xs mx-auto lg:mx-0">
              <div className="text-6xl sm:text-7xl font-semibold text-white tracking-tight leading-none mb-3">
                {villa.area_sqm || 450}
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/75 font-medium">
                m² Luas Area Privat
              </div>
            </div>
          </div>

          {/* Col 2: Eyebrow + Bold Heading */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BF9156] block">
              Selamat Datang
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-white leading-snug">
              {villa.name || 'Villa Serenata'} — Hunian Privat di {villa.city || 'Puncak, Bogor'}
            </h2>
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              {specs.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-white/75">
                  <item.icon className="w-3.5 h-3.5 text-[#BF9156] flex-shrink-0" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Narrative from Admin Panel + CTA */}
          <div className="lg:col-span-4 space-y-4">
            {descriptionParagraphs.length > 0 ? (
              descriptionParagraphs.slice(0, 2).map((para, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                  {para}
                </p>
              ))
            ) : (
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                Dirancang dengan perpaduan selaras antara arsitektur elegan dan ketenangan alam, {villa.name || 'Villa Serenata'} didedikasikan murni untuk satu rombongan tamu dalam satu waktu tanpa berbagi area dengan tamu lain.
              </p>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('open-online-booking-modal'));
                  }
                }}
                className="inline-flex items-center gap-2 bg-[#BF9156] hover:bg-[#9A6F3B] text-white px-6 py-3 rounded-none text-[11px] font-semibold tracking-[0.18em] uppercase transition-all cursor-pointer"
              >
                <span>Lihat Ketersediaan</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
