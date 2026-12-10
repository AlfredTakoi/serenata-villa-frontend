'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Calendar, ArrowRight, ShieldCheck, Clock, Sparkles, Home, Waves, Car } from 'lucide-react';
import { useVilla } from '@/context/VillaContext';
import { resolveMediaUrl } from '@/lib/utils/api';

function formatRupiah(amount: number | string): string {
  const num = Math.round(Number(amount) || 0);
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export default function PricingRatesSection() {
  const { villa, rateSeasons, facilities, images } = useVilla();

  const maxGuests = villa.max_guests || 20;

  const hasWeekdayInSeasons = rateSeasons.some(r => {
    const sName = (r.name || r.season_name || '').toLowerCase();
    return sName.includes('senin') || sName.includes('weekday');
  });

  const displayRateSeasons = [
    ...(!hasWeekdayInSeasons
      ? [
          {
            id: 'base-weekday',
            name: 'Senin – Jumat & Minggu',
            price: Number(villa.base_price || 3800000),
            notes: '',
          },
        ]
      : []),
    ...rateSeasons.map((r, idx) => ({
      id: r.id || `rs-${idx}`,
      name: r.name || r.season_name || 'Tarif Khusus',
      price: Number(r.price || 0),
      notes: r.notes || '',
    })),
  ];

  const rateInclusions = facilities.filter(f => f.is_included_in_rate);

  const defaultInclusions = [
    'Akses privat 100% untuk seluruh area villa (tanpa tamu lain)',
    'Kolam renang pribadi eksklusif dengan view alam pegunungan',
    'Gratis 10 Extra Bed lengkap dengan sprei & selimut',
    'Meja billiard dan ruang bermain lengkap',
    'Smart TV, Wi-Fi berkecepatan tinggi, dan set karaoke',
    'Dapur lengkap dengan kulkas, microwave, rice cooker & dispenser',
    'Kamar mandi bersih modern dengan water heater',
    'Area parkir luas dapat menampung hingga 6 mobil',
  ];

  const inclusions = rateInclusions.length > 0
    ? rateInclusions.map(f => f.name)
    : defaultInclusions;

  const whiteHighlights = [
    {
      icon: Home,
      title: '100% Properti Privat',
      desc: 'Seluruh area villa eksklusif hanya untuk rombongan Anda tanpa berbagi dengan tamu lain.',
    },
    {
      icon: Waves,
      title: 'Kolam Renang Pribadi',
      desc: 'Nikmati kolam renang privat yang bersih dan nyaman kapan saja selama menginap.',
    },
    {
      icon: Sparkles,
      title: 'Fasilitas Keluarga Lengkap',
      desc: 'Tersedia Smart TV, Wi-Fi, karaoke, dapur lengkap, serta gratis extra bed.',
    },
    {
      icon: Car,
      title: 'Parkir Luas & Aman',
      desc: `Area parkir luas untuk rombongan hingga kapasitas maksimal ${maxGuests} tamu.`,
    },
  ];

  const handleOpenCalendar = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-online-booking-modal'));
    }
  };

  const previewPhoto = images[0]?.url || villa.cover_image_url || '/uploads/villa/villa_1789991329_799.webp';

  return (
    <>
      {/* Crisp White 4-Column Contrast Section (Matches Archi Section 6) */}
      <section className="py-20 bg-white text-[#18191B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {whiteHighlights.map((item, idx) => (
              <div key={idx} className="space-y-3">
                <div className="w-11 h-11 border border-[#BF9156]/40 text-[#BF9156] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="font-sans text-base font-semibold text-[#18191B]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Photo-Overlay Pricing & Stay Info Split (Matches Archi Section 7) */}
      <section id="pricing" className="relative py-24 bg-[#111214] text-white overflow-hidden">
        <img
          src={resolveMediaUrl(previewPhoto)}
          alt={villa.name || 'Villa Serenata'}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-[#111214]/80" />
        <div
          className="absolute inset-0 bg-white/[0.03] pointer-events-none"
          style={{ clipPath: 'polygon(15% 0, 48% 0, 26% 100%, 0 100%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Tarif & Daftar Harga Dinamis dari Admin Panel */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BF9156] block mb-2">
                  Tarif &amp; Harga Resmi
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl font-semibold text-white mb-3">
                  Paket Menginap {villa.name || 'Villa Serenata'}
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 font-light">
                  Harga transparan sesuai pengaturan pengelola untuk kapasitas hingga {maxGuests} tamu.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {displayRateSeasons.map((season) => {
                  const hasPrice = Number(season.price) > 0;
                  return (
                    <div key={season.id} className="bg-[#18191B]/90 border border-white/15 p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#BF9156] block mb-1.5">
                        {season.name}
                      </span>
                      {hasPrice ? (
                        <div className="text-xl font-semibold text-white" suppressHydrationWarning>
                          IDR {formatRupiah(season.price)}{' '}
                          <span className="text-xs font-normal text-white/60">/ Malam</span>
                        </div>
                      ) : (
                        <div className="text-xs text-white/80">
                          {season.notes || 'Menyesuaikan Periode'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Inclusions */}
              <div className="pt-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-3">
                  Sudah Termasuk dalam Tarif:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {inclusions.slice(0, 6).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-[#BF9156] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Framed Villa Serenata Photo + Stay Rules */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative border border-white/20 overflow-hidden shadow-2xl">
                <img
                  src={resolveMediaUrl(previewPhoto)}
                  alt={`${villa.name || 'Villa Serenata'} Preview`}
                  className="w-full h-[300px] sm:h-[340px] object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#18191B]/90 border border-white/15 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#BF9156]" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Check-in</span>
                    <span className="text-sm font-semibold text-white">{villa.checkin_time || '14:00'} WIB</span>
                  </div>
                </div>
                <div className="p-4 bg-[#18191B]/90 border border-white/15 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#BF9156]" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Check-out</span>
                    <span className="text-sm font-semibold text-white">{villa.checkout_time || '12:00'} WIB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Bronze-Gold CTA Banner Strip (Exact Match to Bottom Strip in Screenshot) */}
      <section className="bg-[#BF9156] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="font-sans text-base sm:text-lg font-medium text-white text-center sm:text-left">
            Siap Menikmati Liburan Privat Bersama Keluarga di {villa.name || 'Villa Serenata'}?
          </h3>
          <Link
            href="/booking"
            onClick={handleOpenCalendar}
            className="inline-flex items-center gap-2 border border-white/80 hover:bg-white hover:text-[#18191B] text-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer text-decoration-none flex-shrink-0"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reservasi Sekarang</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
