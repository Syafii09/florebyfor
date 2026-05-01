import type { Metadata } from "next";
import type { Product, BlogPost } from "@/types";

const SITE_URL = "https://florebyfore.com";
const SITE_NAME = "FLORÈ by FOR";
const DEFAULT_OG_IMAGE = "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1200&q=80";
const LOCALE = "id_ID";

// ── Base ────────────────────────────────────────────────────────────────────

export function baseMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} — Custom Bouquet & Floral Arrangement Premium`,
      template: `%s | ${SITE_NAME}`,
    },
    description:
      "Buket bunga custom handcrafted untuk setiap momen berharga. Hand bouquet, flower box, buket wisuda, wedding. Bloomed with Love, Crafted for You.",
    keywords: [
      "buket bunga custom",
      "florist bandung",
      "hand bouquet",
      "buket wisuda",
      "flower box",
      "dried flower",
      "wedding floral",
      "custom bouquet jakarta",
    ],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    openGraph: {
      type: "website",
      locale: LOCALE,
      url: SITE_URL,
      siteName: SITE_NAME,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [DEFAULT_OG_IMAGE],
    },
    robots: { index: true, follow: true },
    ...overrides,
  };
}

// ── Page-specific ─────────────────────────────────────────────────────────────

export function homeMetadata(): Metadata {
  return baseMetadata({
    title: `${SITE_NAME} — Custom Bouquet & Floral Arrangement Premium`,
    description:
      "Bloomed with Love, Crafted for You. Buket bunga custom untuk setiap momen berharga — hand bouquet, buket wisuda, flower box, dried flower, wedding.",
    openGraph: {
      type: "website",
      locale: LOCALE,
      url: SITE_URL,
      siteName: SITE_NAME,
      title: `${SITE_NAME} — Custom Bouquet & Floral Arrangement Premium`,
      description: "Bloomed with Love, Crafted for You.",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
  });
}

export function catalogMetadata(): Metadata {
  return baseMetadata({
    title: "Katalog — Koleksi Lengkap FLORÈ",
    description:
      "Jelajahi koleksi lengkap buket bunga FLORÈ: hand bouquet, flower box, buket wisuda, dried flower, dan wedding. Filter berdasarkan kategori, harga, dan momen.",
    openGraph: {
      type: "website",
      locale: LOCALE,
      url: `${SITE_URL}/catalog`,
      siteName: SITE_NAME,
      title: "Katalog FLORÈ — Koleksi Lengkap Buket Bunga",
      description: "Hand bouquet, flower box, buket wisuda & lebih banyak lagi.",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
  });
}

export function productMetadata(product: Product): Metadata {
  const image = product.images[0];
  return baseMetadata({
    title: product.name,
    description: product.description,
    openGraph: {
      type: "website",
      locale: LOCALE,
      url: `${SITE_URL}/catalog/${product.slug}`,
      siteName: SITE_NAME,
      title: `${product.name} | ${SITE_NAME}`,
      description: product.description,
      images: [{ url: image, width: 800, height: 1000 }],
    },
    alternates: {
      canonical: `${SITE_URL}/catalog/${product.slug}`,
    },
  });
}

export function blogListMetadata(): Metadata {
  return baseMetadata({
    title: "Blog — Tips & Inspirasi Bunga dari FLORÈ",
    description:
      "Baca tips merawat bunga, inspirasi dekorasi, ide hadiah, dan cerita di balik setiap buket dari FLORÈ by FOR.",
    openGraph: {
      type: "website",
      locale: LOCALE,
      url: `${SITE_URL}/blog`,
      siteName: SITE_NAME,
      title: "Blog FLORÈ — Tips & Inspirasi Bunga",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
  });
}

export function blogPostMetadata(post: BlogPost): Metadata {
  return baseMetadata({
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      locale: LOCALE,
      url: `${SITE_URL}/blog/${post.slug}`,
      siteName: SITE_NAME,
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, width: 1200, height: 630 }],
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
  });
}

// ── Structured Data ──────────────────────────────────────────────────────────

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: SITE_NAME,
    description: "Custom bouquet & floral arrangement premium untuk setiap momen berharga.",
    url: SITE_URL,
    logo: `${SITE_URL}/icon-192.svg`,
    image: DEFAULT_OG_IMAGE,
    telephone: process.env.NEXT_PUBLIC_WA_NUMBER
      ? `+${process.env.NEXT_PUBLIC_WA_NUMBER}`
      : undefined,
    email: "hello@florebyfore.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      // Fill with actual coordinates if known
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:00",
        closes: "17:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/florebyfore",
      // Add actual Instagram URL when available
    ],
    priceRange: "$$",
  };
}

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "IDR",
      availability:
        product.stockStatus === "Habis"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: `${SITE_URL}/catalog/${product.slug}`,
    },
    aggregateRating:
      product.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
          }
        : undefined,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
