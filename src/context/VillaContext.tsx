'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { resolveMediaUrl, buildApiUrl } from '@/lib/utils/api';

export interface VillaProfileData {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  short_description?: string;
  description: string;
  address: string;
  city: string;
  country: string;
  lat: number | string;
  long: number | string;
  maps_embed: string;
  base_price: number | string;
  phone: string;
  email: string;
  max_guests: number;
  bedrooms: number;
  bathrooms: number;
  area_sqm: number;
  checkin_time: string;
  checkout_time: string;
  cover_image_url: string;
  policies: string;
  allow_guest_selection?: boolean;
  payment_expiry_hours?: number;
  logo_url?: string;
  system_title?: string;
  meta_title?: string;
  meta_description?: string;
  favicon_url?: string;
  frontend_footer_text?: string;
  booking_instructions?: string;
  social_links?: SocialLinkItem[];
}

export interface SocialLinkItem {
  platform: string;
  label: string;
  url: string;
  is_active?: boolean | number;
}

export interface VillaImageItem {
  id?: number;
  url: string;
  caption?: string;
  category?: string;
}

export interface FacilityItem {
  id?: number;
  name: string;
  icon?: string;
  description?: string;
  category?: string;
  is_highlight?: boolean;
  is_included_in_rate?: boolean;
}

export interface BankAccountItem {
  id: number;
  bank_name: string;
  account_number: string;
  account_holder: string;
  qr_image_url?: string;
}

export interface RateSeasonItem {
  id: number;
  name?: string;
  season_name?: string;
  price: number | string;
  start_date?: string;
  end_date?: string;
  is_weekend?: boolean;
  notes?: string;
}

export interface GalleryCategoryItem {
  id?: number;
  code: string;
  name: string;
  sort_order?: number;
  is_active?: boolean;
}

export interface VillaContextType {
  villa: VillaProfileData;
  images: VillaImageItem[];
  facilities: FacilityItem[];
  bankAccounts: BankAccountItem[];
  rateSeasons: RateSeasonItem[];
  galleryCategories: GalleryCategoryItem[];
  socialLinks: SocialLinkItem[];
  isLoading: boolean;
  refreshVilla: () => Promise<void>;
}

const defaultVilla: VillaProfileData = {
  id: 1,
  name: 'Serenata Villa',
  slug: 'villa-serenata',
  tagline: 'Villa Premium yang Indah, Nyaman & Hangat',
  short_description: 'Serenata Villa merupakan villa premium yang indah, nyaman dan hangat yang didesain dari hati dan penuh cinta. Terletak di lokasi strategis dengan akses mudah, ramah anak dan lansia.',
  description: 'Serenata Villa merupakan villa premium yang indah, nyaman dan hangat yang didesain dari hati dan penuh cinta.\n\nSerenata Villa cocok untuk melepas penat dari riuh dan hiruk pikuk berbagai aktivitas dan kesibukan, berkumpul bersama orang-orang tercinta dan menciptakan kenangan indah.',
  address: 'Jl. Siliwangi Kp. Pasir Madin No.8, RT.001/RW.004, Cisarua, Kabupaten Bogor, Jawa Barat 16750',
  city: 'Cisarua, Bogor, Jawa Barat',
  country: 'Indonesia',
  lat: -6.6766933,
  long: 106.9353318,
  maps_embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.65!2d106.9353318!3d-6.6766933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69b762b965ab93%3A0xb457f8d014339b0e!2sVILA%20SERENATA!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid',
  base_price: 3800000,
  phone: '0813-8266-7801',
  email: 'reservasi@villaserenata.com',
  max_guests: 25,
  bedrooms: 4,
  bathrooms: 4,
  area_sqm: 450,
  checkin_time: '14:00',
  checkout_time: '12:00',
  cover_image_url: resolveMediaUrl('/images/villa/villa_1789991329_799.webp'),
  policies: '- Check-in pukul 14:00 WIB & Check-out maksimal pukul 12:00 WIB.\n- Kapasitas maksimal 25 orang termasuk anak-anak.\n- Menerima rombongan keluarga/kantor/lembaga/arisan/reuni keluarga/pertemuan keagamaan. Tidak menerima tamu pasangan non-mahram.\n- Dilarang membawa alkohol, narkoba, hewan peliharaan, serta makanan non-halal (denda Rp 15.000.000).',
  allow_guest_selection: true,
  payment_expiry_hours: 24,
  logo_url: resolveMediaUrl('/villa-logo.png'),
  system_title: 'Serenata Villa',
  meta_title: 'Serenata Villa | Villa Premium yang Indah, Nyaman & Hangat',
  meta_description: 'Serenata Villa merupakan villa premium yang indah, nyaman dan hangat yang didesain dari hati dan penuh cinta. Terletak di lokasi strategis dengan akses mudah, ramah anak dan lansia.',
  favicon_url: resolveMediaUrl('/favicon.png'),
  frontend_footer_text: '© 2026 Serenata Villa. All rights reserved.',
  booking_instructions:
    'Setelah pilih tanggal tersedia, isi form pemesanan dan lakukan pembayaran DP IDR 1.000.000 / malam.\nTransfer pembayaran HANYA ke rekening BCA 6630616822 a.n. Dewi Pertimah.\nPelunasan paling lambat H-3 tanggal kedatangan.\nInfo ketersediaan & pemesanan: 0813-8266-7801 (Dewi).',
};

const defaultImages: VillaImageItem[] = [
  { id: 1, url: '/images/villa/villa_1789991329_799.webp', caption: 'Kolam Renang', category: 'exterior' },
  { id: 2, url: '/images/villa/villa_1789992098_717.webp', caption: 'Ruang Tamu 1', category: 'interior' },
  { id: 3, url: '/images/villa/villa_1789992135_356.webp', caption: 'Ruang Tamu 2', category: 'interior' },
  { id: 4, url: '/images/villa/villa_1789992194_523.webp', caption: 'Ruang Tamu 3', category: 'interior' },
  { id: 5, url: '/images/villa/villa_1789992242_299.webp', caption: 'Kamar Tidur #1', category: 'bedroom' },
  { id: 6, url: '/images/villa/villa_1789992650_882.webp', caption: 'Kamar Tidur #2', category: 'bedroom' },
  { id: 7, url: '/images/villa/villa_1789992673_738.webp', caption: 'Kamar Tidur #3', category: 'bedroom' },
  { id: 8, url: '/images/villa/villa_1789992731_394.webp', caption: 'Kamar Tidur #4', category: 'bedroom' },
  { id: 9, url: '/images/villa/villa_1789992814_628.webp', caption: 'Kolam Renang & Taman', category: 'exterior' },
  { id: 10, url: '/images/villa/villa_1789992859_760.webp', caption: 'Area Outdoor & Kolam', category: 'exterior' },
  { id: 11, url: '/images/villa/villa_1789992931_941.webp', caption: 'Mezanin 1', category: 'mezanin' },
  { id: 12, url: '/images/villa/villa_1789993482_465.webp', caption: 'Mezanin 2', category: 'mezanin' },
  { id: 13, url: '/images/villa/villa_1789993505_633.webp', caption: 'Mezanin 3', category: 'mezanin' },
  { id: 14, url: '/images/villa/villa_1789993539_127.webp', caption: 'Area Bermain Anak 1', category: 'playing-group' },
  { id: 15, url: '/images/villa/villa_1789993560_562.webp', caption: 'Area Bermain Anak 2', category: 'playing-group' },
  { id: 16, url: '/images/villa/villa_1789993578_370.webp', caption: 'Area Bermain Anak 3', category: 'playing-group' },
];

const defaultGalleryCategories: GalleryCategoryItem[] = [
  { code: 'exterior', name: 'Kolam Renang & Luar' },
  { code: 'interior', name: 'Ruang Santai' },
  { code: 'bedroom', name: 'Kamar Tidur' },
  { code: 'mezanin', name: 'Mezanin' },
  { code: 'playing-group', name: 'Area Bermain Anak' },
];

const defaultRateSeasons: RateSeasonItem[] = [
  { id: 1, name: 'Senin – Jumat & Minggu', price: 3800000, is_weekend: false },
  { id: 2, name: 'Sabtu & Hari Libur Nasional', price: 5800000, is_weekend: true },
  { id: 3, name: 'Peak Season (Desember & Idul Fitri)', price: 0, is_weekend: true },
];

const VillaContext = createContext<VillaContextType>({
  villa: defaultVilla,
  images: defaultImages,
  facilities: [],
  bankAccounts: [],
  rateSeasons: defaultRateSeasons,
  galleryCategories: defaultGalleryCategories,
  socialLinks: [],
  isLoading: false,
  refreshVilla: async () => {},
});

export function VillaProvider({ children }: { children: ReactNode }) {
  const [villa, setVilla] = useState<VillaProfileData>(defaultVilla);
  const [images, setImages] = useState<VillaImageItem[]>(defaultImages);
  const [facilities, setFacilities] = useState<FacilityItem[]>([]);
  const [bankAccounts, setBankAccounts] = useState<BankAccountItem[]>([]);
  const [rateSeasons, setRateSeasons] = useState<RateSeasonItem[]>(defaultRateSeasons);
  const [galleryCategories, setGalleryCategories] = useState<GalleryCategoryItem[]>(defaultGalleryCategories);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Dynamic Browser Tab Title, Meta Description, & Favicon Icon update
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (villa.meta_title) {
        document.title = villa.meta_title;
      }
      if (villa.meta_description) {
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.setAttribute('name', 'description');
          document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', villa.meta_description);
      }
      if (villa.favicon_url) {
        let linkIcon = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
        if (!linkIcon) {
          linkIcon = document.createElement('link');
          linkIcon.setAttribute('rel', 'icon');
          document.head.appendChild(linkIcon);
        }
        let favUrl = villa.favicon_url.startsWith('//') ? `http:${villa.favicon_url}` : villa.favicon_url;
        if (!favUrl.includes('?')) {
          favUrl += '?v=20260923';
        }
        linkIcon.href = favUrl;
      }
    }
  }, [villa.meta_title, villa.meta_description, villa.favicon_url]);

  const fetchVillaData = async () => {
    try {
      const res = await fetch(buildApiUrl('/api/villa'));
      const json = await res.json();
      if (json.success && json.data) {
        if (json.data.villa) {
          setVilla({
            ...defaultVilla,
            ...json.data.villa,
            logo_url: resolveMediaUrl(json.data.logo_url || json.data.villa.logo_url, defaultVilla.logo_url),
            cover_image_url: resolveMediaUrl(json.data.villa.cover_image_url, defaultVilla.cover_image_url),
            system_title: json.data.system_title || json.data.villa.system_title || defaultVilla.system_title,
            meta_title: json.data.meta_title || json.data.villa.meta_title || defaultVilla.meta_title,
            meta_description: json.data.meta_description || json.data.villa.meta_description || defaultVilla.meta_description,
            favicon_url: resolveMediaUrl(json.data.favicon_url || json.data.villa.favicon_url, defaultVilla.favicon_url),
            base_price: Number(json.data.villa.base_price || defaultVilla.base_price),
            max_guests: Number(json.data.villa.max_guests || defaultVilla.max_guests),
            bedrooms: Number(json.data.villa.bedrooms || defaultVilla.bedrooms),
            bathrooms: Number(json.data.villa.bathrooms || defaultVilla.bathrooms),
            area_sqm: Number(json.data.villa.area_sqm || defaultVilla.area_sqm),
            allow_guest_selection:
              json.data.villa.allow_guest_selection === true ||
              json.data.villa.allow_guest_selection === 1 ||
              json.data.villa.allow_guest_selection === '1' ||
              json.data.villa.allow_guest_selection === 't',
            booking_instructions:
              json.data.booking_instructions ||
              json.data.villa.booking_instructions ||
              defaultVilla.booking_instructions,
          });
        }
        if (Array.isArray(json.data.images)) {
          setImages(
            json.data.images.map((img: any) => ({
              id: img.id,
              url: resolveMediaUrl(img.image_url || img.url),
              caption: img.caption,
              category: img.category,
            }))
          );
        }
        if (Array.isArray(json.data.facilities)) {
          setFacilities(
            json.data.facilities.map((f: any) => ({
              id: f.id,
              name: f.name,
              icon: f.icon,
              description: f.description,
              category: f.category,
              is_highlight: Boolean(f.is_highlight),
              is_included_in_rate: f.is_included_in_rate !== undefined ? Boolean(f.is_included_in_rate) : true,
            }))
          );
        }
        if (Array.isArray(json.data.bank_accounts)) {
          setBankAccounts(json.data.bank_accounts);
        }
        if (Array.isArray(json.data.rate_seasons)) {
          setRateSeasons(json.data.rate_seasons);
        }
        if (Array.isArray(json.data.gallery_categories)) {
          setGalleryCategories(json.data.gallery_categories);
        }
        if (Array.isArray(json.data.social_links)) {
          setSocialLinks(json.data.social_links);
        } else if (Array.isArray(json.data.villa?.social_links)) {
          setSocialLinks(json.data.villa.social_links);
        }
      }
    } catch (err) {
      console.error('Gagal mengambil profil villa dari API:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVillaData();
  }, []);

  return (
    <VillaContext.Provider
      value={{
        villa,
        images,
        facilities,
        bankAccounts,
        rateSeasons,
        galleryCategories,
        socialLinks,
        isLoading,
        refreshVilla: fetchVillaData,
      }}
    >
      {children}
    </VillaContext.Provider>
  );
}

export function useVilla() {
  return useContext(VillaContext);
}
