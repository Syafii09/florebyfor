import type { Metadata, Viewport } from "next";
import { Playfair_Display, Lato, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#3D5A3E",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://florebyfore.com"),
  title: {
    default: "FLORÈ by FOR | Custom Bouquet & Floral Arrangement Premium",
    template: "%s | FLORÈ by FOR",
  },
  description:
    "Buket bunga custom handcrafted untuk setiap momen berharga. Hand bouquet, flower box, wisuda, wedding. Order via WA!",
  keywords: [
    "buket bunga",
    "florist bandung",
    "hand bouquet",
    "custom bouquet",
    "buket wisuda",
    "wedding floral",
    "flower box",
    "dried flower",
    "florist jakarta",
    "bouquet gift",
  ],
  authors: [{ name: "FLORÈ by FOR" }],
  creator: "FLORÈ by FOR",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://florebyfore.com",
    siteName: "FLORÈ by FOR",
    title: "FLORÈ by FOR | Custom Bouquet & Floral Arrangement Premium",
    description:
      "Bloomed with Love, Crafted for You. Buket bunga custom untuk setiap momen berharga.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "FLORÈ by FOR | Premium Floral Arrangement",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FLORÈ by FOR | Custom Bouquet & Floral Arrangement Premium",
    description: "Bloomed with Love, Crafted for You.",
    images: ["https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
  manifest: "/manifest.json",
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "FLORÈ by FOR",
    "msapplication-TileColor": "#3D5A3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${lato.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}