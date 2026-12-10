import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import GallerySection from '@/components/home/GallerySection';
import FacilitiesSection from '@/components/home/FacilitiesSection';
import PricingRatesSection from '@/components/home/PricingRatesSection';
import LocationSection from '@/components/home/LocationSection';
import { ScrollReveal, BackToTop } from '@/components/ui/ScrollReveal';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#18191B] text-white">
      <Navbar />
      <HeroSection />
      <ScrollReveal>
        <AboutSection />
      </ScrollReveal>
      <ScrollReveal>
        <FacilitiesSection />
      </ScrollReveal>
      <ScrollReveal>
        <GallerySection />
      </ScrollReveal>
      <ScrollReveal>
        <PricingRatesSection />
      </ScrollReveal>
      <ScrollReveal>
        <LocationSection />
      </ScrollReveal>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </main>
  );
}
