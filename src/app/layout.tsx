import type { Metadata } from "next";
import "./globals.css";
import { VillaProvider } from "@/context/VillaContext";

export async function generateMetadata(): Promise<Metadata> {
  const backendBase =
    process.env.SIPKK_BACKEND_BASE_URL ||
    process.env.NEXT_PUBLIC_SIPKK_BACKEND_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost/booking-app-serenata-villa';
  let title = "Villa Serenata | Luxury Private Villa & Sanctuary";
  let description = "Villa Serenata - pengalaman menginap privat berdesain arsitektur modern dan elegan, dilengkapi kolam renang pribadi dan fasilitas lengkap.";
  let favicon = "/favicon.png";
  let ogLogo = "/villa-logo.png";

  try {
    const res = await fetch(`${backendBase}/api/settings`, { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      const s = json.settings || {};
      if (s.meta_title) title = s.meta_title;
      if (s.meta_description) description = s.meta_description;
      if (s.favicon) {
        favicon = s.favicon.startsWith('//') ? `http:${s.favicon}` : s.favicon;
      }
      if (s.dashboard_header_logo) {
        ogLogo = s.dashboard_header_logo.startsWith('//') ? `http:${s.dashboard_header_logo}` : s.dashboard_header_logo;
      }
    }
  } catch (e) {
    // fallback to defaults if server initializing
  }

  return {
    title,
    description,
    keywords: ["Villa Serenata", "Sewa Villa", "Private Villa", "Luxury Villa", "Villa Kolam Renang Pribadi"],
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: ogLogo,
          width: 800,
          height: 800,
          alt: title,
        },
      ],
    },
    icons: {
      icon: [{ url: favicon }],
      shortcut: favicon,
      apple: favicon,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#18191B] text-[#E5E7EB]" suppressHydrationWarning>
        <VillaProvider>
          {children}
        </VillaProvider>
      </body>
    </html>
  );
}
