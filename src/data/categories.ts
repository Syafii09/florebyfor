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
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80",
    productCount: 5,
  },
  {
    id: "2",
    slug: "wisuda",
    name: "Buket Wisuda",
    description: "Spesial untuk hari kelulusan terbaik",
    icon: "🎓",
    // Category image: 600×600px, JPG/WebP
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
    productCount: 3,
  },
  {
    id: "3",
    slug: "flower-box",
    name: "Flower Box",
    description: "Bunga dalam kotak elegan premium",
    icon: "📦",
    // Category image: 600×600px, JPG/WebP
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55964?w=600&q=80",
    productCount: 3,
  },
  {
    id: "4",
    slug: "dried-flower",
    name: "Dried Flower",
    description: "Buket bunga kering awet & estetik",
    icon: "🌾",
    // Category image: 600×600px, JPG/WebP
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    productCount: 2,
  },
  {
    id: "5",
    slug: "wedding",
    name: "Wedding Floral",
    description: "Dekorasi pernikahan yang tak terlupakan",
    icon: "💍",
    // Category image: 600×600px, JPG/WebP
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    productCount: 2,
  },
  {
    id: "6",
    slug: "event",
    name: "Event Decoration",
    description: "Floral arrangement untuk acara spesial",
    icon: "🎉",
    // Category image: 600×600px, JPG/WebP
    image: "https://images.unsplash.com/photo-1469371670807-01300f33fc7a?w=600&q=80",
    productCount: 2,
  },
];