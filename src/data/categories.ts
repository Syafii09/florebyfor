import type { Category } from "@/types";

// ═══════════════════════════════════════════════════════════════════
// IMAGE SPECS — FLORÈ by FOR
// Each category image: 600×600px, JPG/WebP, warm floral photography
// ═══════════════════════════════════════════════════════════════════

export const categories: Category[] = [
  {
    id: "1",
    slug: "hand-bouquet",
    name: "Hand Bouquet",
    description: "Buket tangan untuk semua momen",
    icon: "🌸",
    // Category image: 600×600px, JPG/WebP
    image:
      "https://images.unsplash.com/photo-1644297794109-f72951477f40?q=80&w=987",
    productCount: 5,
  },
  {
    id: "2",
    slug: "wisuda",
    name: "Buket Wisuda",
    description: "Spesial untuk hari kelulusan terbaik",
    icon: "🎓",
    // Category image: 600×600px, JPG/WebP
    image:
      "https://images.unsplash.com/photo-1622658641561-fe2ca339b039?q=80&w=987",
    productCount: 3,
  },
  {
    id: "3",
    slug: "flower-box",
    name: "Flower Box",
    description: "Bunga dalam kotak elegan premium",
    icon: "📦",
    // Category image: 600×600px, JPG/WebP
    image:
      "https://images.unsplash.com/photo-1660885900184-fe13ca69392c?q=80&w=1065",
    productCount: 3,
  },
  {
    id: "4",
    slug: "dried-flower",
    name: "Dried Flower",
    description: "Buket bunga kering awet & estetik",
    icon: "🌾",
    // Category image: 600×600px, JPG/WebP
    image:
      "https://images.unsplash.com/photo-1607500105153-2da3f8c83050?q=80&w=987",
    productCount: 2,
  },
  {
    id: "5",
    slug: "wedding",
    name: "Wedding Floral",
    description: "Dekorasi pernikahan yang tak terlupakan",
    icon: "💍",
    // Category image: 600×600px, JPG/WebP
    image:
      "https://images.unsplash.com/photo-1731994710373-849feb905390?q=80&w=987",
    productCount: 2,
  },
  {
    id: "6",
    slug: "event",
    name: "Event Decoration",
    description: "Floral arrangement untuk acara spesial",
    icon: "🎉",
    // Category image: 600×600px, JPG/WebP
    image:
      "https://images.unsplash.com/photo-1747115276395-607f2e5dc269?q=80&w=2231",
    productCount: 2,
  },
];
