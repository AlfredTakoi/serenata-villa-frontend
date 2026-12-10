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
  cover_image_url: resolveMediaUrl('/images/villa/serenata_01.webp'),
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
  { id: 1, url: '/images/villa/serenata_01.webp', caption: 'Tampak Samping & Pintu Kaca Eksterior', category: 'exterior' },
  { id: 2, url: '/images/villa/serenata_02.webp', caption: 'Sudut Santai Jendela Kaca', category: 'interior' },
  { id: 3, url: '/images/villa/serenata_03.webp', caption: 'Kolam Renang & Payung Santai', category: 'exterior' },
  { id: 4, url: '/images/villa/serenata_04.webp', caption: 'Kolam Renang Utama & Fasad Villa', category: 'exterior' },
  { id: 5, url: '/images/villa/serenata_05.webp', caption: 'Taman, Sungai Alami & Jalur Setapak', category: 'garden' },
  { id: 6, url: '/images/villa/serenata_06.webp', caption: 'Ruang Keluarga Utama & Mezanin', category: 'interior' },
  { id: 7, url: '/images/villa/serenata_07.webp', caption: 'Fasad Utama Serenata Villa', category: 'exterior' },
  { id: 8, url: '/images/villa/serenata_08.webp', caption: 'Kamar Tidur #1', category: 'bedroom' },
  { id: 9, url: '/images/villa/serenata_09.webp', caption: 'Kamar Tidur #1 – View Taman', category: 'bedroom' },
  { id: 10, url: '/images/villa/serenata_10.webp', caption: 'Kamar Mandi Dalam #1', category: 'bathroom' },
  { id: 11, url: '/images/villa/serenata_11.webp', caption: 'Kamar Tidur #1 – Lemari & Meja Rias', category: 'bedroom' },
  { id: 12, url: '/images/villa/serenata_12.webp', caption: 'Kamar Tidur #2', category: 'bedroom' },
  { id: 13, url: '/images/villa/serenata_13.webp', caption: 'Kamar Tidur #2 – Meja Kerja & Jendela', category: 'bedroom' },
  { id: 14, url: '/images/villa/serenata_14.webp', caption: 'Kamar Mandi Dalam #2', category: 'bathroom' },
  { id: 15, url: '/images/villa/serenata_15.webp', caption: 'Kamar Tidur #2 – Lemari & Meja Rias', category: 'bedroom' },
  { id: 16, url: '/images/villa/serenata_16.webp', caption: 'Kamar Tidur #3', category: 'bedroom' },
  { id: 17, url: '/images/villa/serenata_17.webp', caption: 'Kamar Tidur #3 – Detail Tempat Tidur', category: 'bedroom' },
  { id: 18, url: '/images/villa/serenata_18.webp', caption: 'Kamar Tidur #3 – Sofa Bed & Cermin', category: 'bedroom' },
  { id: 19, url: '/images/villa/serenata_19.webp', caption: 'Kamar Tidur #3 – Area Santai Jendela', category: 'bedroom' },
  { id: 20, url: '/images/villa/serenata_20.webp', caption: 'Kamar Tidur #4', category: 'bedroom' },
  { id: 21, url: '/images/villa/serenata_21.webp', caption: 'Kamar Tidur #4 – Meja Rias & View Taman', category: 'bedroom' },
  { id: 22, url: '/images/villa/serenata_22.webp', caption: 'View Mezanin ke Ruang Keluarga', category: 'mezanin' },
  { id: 23, url: '/images/villa/serenata_23.webp', caption: 'Kamar Tidur #4 – Jendela View Taman & Kolam', category: 'bedroom' },
  { id: 24, url: '/images/villa/serenata_24.webp', caption: 'Lounge Santai Jendela Kaca', category: 'interior' },
  { id: 25, url: '/images/villa/serenata_25.webp', caption: 'Aviary, Taman & Mini Golf', category: 'garden' },
  { id: 26, url: '/images/villa/serenata_26.webp', caption: 'Tangga Taman & Pencahayaan Malam', category: 'garden' },
  { id: 27, url: '/images/villa/serenata_27.webp', caption: 'Ruang Bermain Anak (Playroom)', category: 'playing-group' },
  { id: 28, url: '/images/villa/serenata_28.webp', caption: 'Tangga Kayu Menuju Mezanin', category: 'mezanin' },
  { id: 29, url: '/images/villa/serenata_29.webp', caption: 'Ruang Santai Sofa Lantai Atas', category: 'mezanin' },
  { id: 30, url: '/images/villa/serenata_30.webp', caption: 'Balkon Lantai Atas View Kolam', category: 'exterior' },
  { id: 31, url: '/images/villa/serenata_31.webp', caption: 'Koridor & Ruang Cahaya Alami', category: 'interior' },
  { id: 32, url: '/images/villa/serenata_32.webp', caption: 'Foyer & Meja Konsol Interior', category: 'interior' },
];

const defaultGalleryCategories: GalleryCategoryItem[] = [
  { code: 'exterior', name: 'Eksterior & Kolam' },
  { code: 'interior', name: 'Ruang Keluarga & Interior' },
  { code: 'bedroom', name: 'Kamar Tidur' },
  { code: 'bathroom', name: 'Kamar Mandi' },
  { code: 'mezanin', name: 'Mezanin' },
  { code: 'playing-group', name: 'Ruang Bermain Anak' },
  { code: 'garden', name: 'Taman, Aviary & Mini Golf' },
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
