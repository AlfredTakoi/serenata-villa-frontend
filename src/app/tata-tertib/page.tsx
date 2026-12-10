'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import { BackToTop } from '@/components/ui/ScrollReveal';
import { useVilla } from '@/context/VillaContext';
import { buildApiUrl } from '@/lib/utils/api';
import {
  ShieldCheck,
  ArrowLeft,
  Info,
  PhoneCall,
} from 'lucide-react';

export default function TataTertibPage() {
  const { villa } = useVilla();
  const [termsHtml, setTermsHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchTerms() {
      try {
        const res = await fetch(buildApiUrl('/api/villa'));
        const data = await res.json();
        if (data.success && (data.data?.terms_conditions || data.data?.villa?.policies)) {
          setTermsHtml(data.data.terms_conditions || data.data.villa.policies);
        }
      } catch (err) {
        console.error('Gagal memuat tata tertib:', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTerms();
  }, []);

  const rawPhone = (villa.phone || '').replace(/[^0-9]/g, '');
  const waPhone = rawPhone.startsWith('0') ? '62' + rawPhone.slice(1) : (rawPhone || '6281382667801');

  return (
    <div className="min-h-screen bg-[#18191B] flex flex-col font-sans text-white">
      <Navbar />

      {/* Archi Hero Header */}
      <section className="relative pt-32 pb-20 bg-[#111214] text-white overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-white/[0.03] pointer-events-none"
          style={{ clipPath: 'polygon(18% 0, 50% 0, 26% 100%, 0 100%)' }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BF9156] mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Panduan, Kebijakan &amp; Aturan Menginap</span>
          </div>
          <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 leading-tight">
            Tata Tertib, Ketentuan &amp; Cara Booking
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Demi kenyamanan, keamanan, dan keasrian bersama selama menginap di {villa.name || 'Serenata Villa'}, mohon memperhatikan seluruh ketentuan pemesanan dan tata tertib berikut.
          </p>
        </div>
      </section>

      {/* Main Content Body */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 relative z-20 space-y-8">
        <div className="flex items-center justify-between px-1">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#BF9156] transition-colors uppercase tracking-[0.18em]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <span className="text-xs text-[#BF9156] uppercase tracking-widest font-medium">
            Ketentuan Resmi Villa
          </span>
        </div>

        {/* Content Card */}
        <div className="bg-[#202225] rounded-none p-6 sm:p-10 md:p-12 shadow-2xl border border-white/10">
          {isLoading ? (
            <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#BF9156] border-t-transparent rounded-full animate-spin" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-[0.2em]">
                Memuat Informasi Tata Tertib...
              </span>
            </div>
          ) : termsHtml ? (
            <div
              className="wysiwyg-content wysiwyg-dark max-w-none"
              dangerouslySetInnerHTML={{ __html: termsHtml }}
            />
          ) : (
            <div className="wysiwyg-content wysiwyg-dark max-w-none">
              <div className="p-4 bg-[#18191B] border border-[#BF9156]/40 flex items-start gap-3 mb-6">
                <Info className="w-5 h-5 text-[#BF9156] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm mb-1" style={{ margin: 0 }}>Tata Tertib Standar Villa</h4>
                  <p className="text-xs leading-relaxed" style={{ margin: 0 }}>
                    Berikut adalah panduan keselamatan &amp; kenyamanan menginap di {villa.name || 'Serenata Villa'}.
                  </p>
                </div>
              </div>
              <p>Silakan hubungi pengelola untuk informasi tata tertib terbaru.</p>
            </div>
          )}

          {/* Bottom Help Box */}
          <div className="mt-12 p-6 bg-[#18191B] text-white border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-[#BF9156]/15 border border-[#BF9156]/40 flex items-center justify-center text-[#BF9156] flex-shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-semibold text-sm text-white">Ada Pertanyaan Seputar Aturan atau Reservasi?</h5>
                <p className="text-xs text-white/65 mt-0.5">Hubungi customer service kami: {villa.phone || '0813-8266-7801'} (Dewi)</p>
              </div>
            </div>
            <a
              href={`https://wa.me/${waPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#BF9156] hover:bg-[#9A6F3B] text-white font-semibold px-6 py-3 text-[11px] uppercase tracking-[0.18em] transition-colors flex-shrink-0"
            >
              Hubungi WhatsApp
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
