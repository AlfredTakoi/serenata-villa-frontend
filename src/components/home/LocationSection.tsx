'use client';

import React from 'react';
import { MapPin, Compass } from 'lucide-react';
import { useVilla } from '@/context/VillaContext';

const nearbySpots = [
  { name: 'Cimory Riverside & Dairyland Puncak', time: '~15 Menit', dist: '± 6.2 km' },
  { name: 'Nicole\'s River Park & Brasco Puncak', time: '~16 Menit', dist: '± 6.7 km' },
  { name: 'Taman Safari Indonesia Bogor', time: '~17 Menit', dist: '± 7.2 km' },
  { name: 'Telaga Warna Puncak', time: '~20 Menit', dist: '± 8.3 km' },
  { name: 'Tea Bridge & Agrowisata Gunung Mas', time: '~22 Menit', dist: '± 9.2 km' },
];

export default function LocationSection() {
  const { villa } = useVilla();

  return (
    <section id="location" className="py-24 bg-[#18191B] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Info Kiri */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BF9156] block">
              Lokasi &amp; Akses
            </span>

            <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-white leading-snug">
              Lokasi Strategis di {villa.city || 'Puncak, Bogor'}
            </h2>

            <div className="flex items-start gap-3 p-4 bg-[#202225] border border-white/10">
              <MapPin className="w-5 h-5 text-[#BF9156] mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-white">Alamat Lengkap</h4>
                <p className="text-xs sm:text-sm text-gray-300 mt-1 font-light">
                  {villa.address || 'Jl. Siliwangi Kp. Pasir Madin No.8, RT.001/RW.004, Cisarua, Kabupaten Bogor, Jawa Barat 16750'}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-300 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#BF9156]" />
                Destinasi Wisata Terdekat:
              </h4>
              <div className="space-y-2">
                {nearbySpots.map((spot, i) => (
                  <div key={i} className="flex items-center justify-between text-xs sm:text-sm py-2.5 border-b border-white/10">
                    <span className="text-gray-200 font-light">{spot.name}</span>
                    <span className="text-[#BF9156] font-medium text-xs">
                      {spot.time} &bull; {spot.dist}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Maps Kanan */}
          <div className="lg:col-span-7">
            <div className="w-full h-[420px] sm:h-[460px] overflow-hidden shadow-2xl border border-white/15">
              <iframe
                title={`${villa.name || 'Villa Serenata'} Location Maps`}
                src={villa.maps_embed || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.65!2d106.9353318!3d-6.6766933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69b762b965ab93%3A0xb457f8d014339b0e!2sVILA%20SERENATA!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
