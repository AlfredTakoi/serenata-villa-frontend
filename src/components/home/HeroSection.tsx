'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, AlertCircle, ShieldCheck, MapPin, Headphones } from 'lucide-react';
import { useVilla } from '@/context/VillaContext';
import CustomDatePicker from '@/components/ui/CustomDatePicker';
import { buildApiUrl, resolveMediaUrl } from '@/lib/utils/api';

export default function HeroSection() {
  const { villa, facilities, isLoading } = useVilla();
  const highlightedFacilities = facilities.filter((f) => f.is_highlight);
  const today = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrowDate);
  const [guests] = useState('2');
  const [dailyRates, setDailyRates] = useState<Record<string, any>>({});
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const maxGuests = villa.max_guests || 20;
  const bedroomsCount = villa.bedrooms || 3;

  const [shouldRenderLoader, setShouldRenderLoader] = useState(isLoading);
  const [isLoaderFadingOut, setIsLoaderFadingOut] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setIsLoaderFadingOut(true);
      const timer = setTimeout(() => {
        setShouldRenderLoader(false);
      }, 650);
      return () => clearTimeout(timer);
    } else {
      setShouldRenderLoader(true);
      setIsLoaderFadingOut(false);
    }
  }, [isLoading]);

  useEffect(() => {
    let isMounted = true;
    async function fetchAvailability() {
      try {
        const todayObj = new Date();
        const startOfMonth = `${todayObj.getFullYear()}-${String(todayObj.getMonth() + 1).padStart(2, '0')}-01`;
        const res = await fetch(buildApiUrl(`/api/villa/availability?start_date=${startOfMonth}`));
        const result = await res.json();
        if (isMounted && result.success && result.data?.daily_rates) {
          setDailyRates(result.data.daily_rates);
        }
      } catch (err) {
        console.error('Gagal memuat data ketersediaan tanggal:', err);
      }
    }
    fetchAvailability();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMessage(null);

    if (!checkIn) {
      setAlertMessage('Silakan pilih tanggal check-in terlebih dahulu.');
      return;
    }

    if (checkOut && checkOut <= checkIn) {
      setAlertMessage('Tanggal check-out harus setelah tanggal check-in.');
      return;
    }

    let hasBlocked = false;
    let blockedDateStr = '';

    if (dailyRates[checkIn]?.is_blocked) {
      hasBlocked = true;
      blockedDateStr = checkIn;
    } else if (checkOut && dailyRates[checkOut]?.is_blocked) {
      hasBlocked = true;
      blockedDateStr = checkOut;
    } else if (checkOut) {
      const cur = new Date(checkIn);
      const endD = new Date(checkOut);
      cur.setDate(cur.getDate() + 1);
      while (cur < endD) {
        const dStr = cur.toISOString().split('T')[0];
        if (dailyRates[dStr]?.is_blocked) {
          hasBlocked = true;
          blockedDateStr = dStr;
          break;
        }
        cur.setDate(cur.getDate() + 1);
      }
    }

    if (hasBlocked) {
      setAlertMessage(`Tanggal yang dipilih (${blockedDateStr}) sudah dipesan atau tidak tersedia. Silakan pilih tanggal lain.`);
      return;
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-online-booking-modal', {
          detail: { checkIn, checkOut, guests },
        })
      );
    }
  };

  const heroFeatures = highlightedFacilities.length >= 3
    ? highlightedFacilities.slice(0, 3).map((f) => ({
        title: f.name,
        desc: f.description || `Tersedia eksklusif di ${villa.name || 'Villa Serenata'}.`,
      }))
    : [
        {
          title: '100% Properti Privat',
          desc: `Seluruh area villa eksklusif untuk 1 rombongan (${bedroomsCount} kamar, maks. ${maxGuests} tamu).`,
        },
        {
          title: 'Lokasi Strategis',
          desc: `Akses mudah di ${villa.city || 'Puncak, Bogor'} dekat berbagai destinasi wisata.`,
        },
        {
          title: 'Layanan & Bantuan',
          desc: 'Respon cepat admin via WhatsApp untuk reservasi dan kebutuhan selama menginap.',
        },
      ];

  return (
    <section className="relative min-h-[96vh] bg-[#111214] flex flex-col justify-between pt-28 overflow-hidden">
      {/* Loader */}
      {shouldRenderLoader && (
        <div
          className={`fixed inset-0 z-[200] bg-[#111214] flex flex-col items-center justify-center text-center p-6 transition-all duration-700 ease-in-out ${
            isLoaderFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          <div className="relative mb-6">
            <div className="w-16 h-16 rounded-full border-2 border-[#BF9156]/30 border-t-[#BF9156] animate-spin" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BF9156] block mb-2">
            {(villa.name || 'Villa Serenata').toUpperCase()} &bull; {(villa.city || 'Puncak, Bogor').toUpperCase()}
          </span>
          <p className="text-xs text-white/50 font-light max-w-xs">
            Menyelaraskan informasi ketersediaan &amp; profil villa...
          </p>
        </div>
      )}

      {/* Background Image + Archi Diagonal Geometric Facet Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={resolveMediaUrl(villa.cover_image_url, '/images/villa/villa_1789991329_799.webp')}
          alt={`${villa.name || 'Serenata Villa'}`}
          onError={(e) => {
            e.currentTarget.src = '/images/villa/villa_1789991329_799.webp';
          }}
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111214]/70 via-[#111214]/55 to-[#18191B]/95" />
        {/* Archi signature subtle diagonal geometric facets */}
        <div
          className="absolute inset-0 bg-white/[0.04] pointer-events-none"
          style={{ clipPath: 'polygon(20% 0, 52% 0, 28% 100%, 0 100%)' }}
        />
        <div
          className="absolute inset-0 bg-white/[0.03] pointer-events-none"
          style={{ clipPath: 'polygon(58% 0, 82% 0, 62% 100%, 38% 100%)' }}
        />
      </div>

      {/* Main Centered Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white my-auto py-12">
        <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white mb-5 leading-[1.15]">
          {villa.tagline || 'A Luxury Private Sanctuary in Puncak, Bogor'}
        </h1>

        <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          {villa.short_description || `Nikmati pengalaman menginap privat di ${villa.name || 'Villa Serenata'} dengan suasana asri, kolam renang pribadi, dan fasilitas lengkap untuk keluarga.`}
        </p>

        {alertMessage && (
          <div className="max-w-2xl mx-auto mb-4 p-3 bg-red-500/20 border border-red-500/40 text-red-200 text-xs sm:text-sm flex items-center justify-center gap-2 backdrop-blur-md">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span className="font-medium">{alertMessage}</span>
          </div>
        )}

        {/* Booking Bar Widget */}
        <div className="mx-auto bg-[#18191B]/90 backdrop-blur-xl border border-white/15 p-4 sm:p-5 rounded-none shadow-2xl max-w-3xl">
          <form onSubmit={handleCheckAvailability} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="text-left px-4 py-2.5 bg-[#111214]/85 border border-white/10">
              <label className="block text-[10px] font-semibold text-[#BF9156] uppercase tracking-[0.2em] mb-1">
                Check-in
              </label>
              <CustomDatePicker
                value={checkIn}
                minDate={today}
                onChange={(val) => {
                  setAlertMessage(null);
                  setCheckIn(val);
                }}
                dailyRates={dailyRates}
                placeholder="Pilih Tanggal"
              />
            </div>

            <div className="text-left px-4 py-2.5 bg-[#111214]/85 border border-white/10">
              <label className="block text-[10px] font-semibold text-[#BF9156] uppercase tracking-[0.2em] mb-1">
                Check-out
              </label>
              <CustomDatePicker
                value={checkOut}
                minDate={checkIn || today}
                onChange={(val) => {
                  setAlertMessage(null);
                  setCheckOut(val);
                }}
                dailyRates={dailyRates}
                placeholder="Pilih Tanggal"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-full min-h-[54px] bg-[#BF9156] hover:bg-[#9A6F3B] text-white font-semibold uppercase text-[11px] tracking-[0.18em] rounded-none flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Cek Ketersediaan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Hero 3-Column Feature Strip (Matches Archi 11_index-interior-design.html) */}
      <div className="relative z-10 w-full bg-[#18191B]/75 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {heroFeatures.map((feat, idx) => {
              const IconComp = idx === 0 ? ShieldCheck : idx === 1 ? MapPin : Headphones;
              return (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-none border border-[#BF9156]/50 text-[#BF9156] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] text-white/65 leading-relaxed line-clamp-2">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
