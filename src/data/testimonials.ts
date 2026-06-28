import type { Testimonial } from "@/types";

// ═══════════════════════════════════════════════════════════════════
// IMAGE SPECS — FLORÈ by FOR
// productImage (testimonial): 400×500px, JPG/WebP
// avatar: 100×100px, JPG/WebP (circular crop)
// ═══════════════════════════════════════════════════════════════════

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rizky A.",
    purchaseInfo: "Anniversary Bouquet",
    content:
      "Buketnya melebihi ekspektasi! Mawar-nya fresh banget dan packagingnya super cantik. Pacar gue langsung nangis haru 😭🌹",
    rating: 5,
    productImage:
      // Recommended: 400×500px, JPG/WebP
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80",
    isFeatured: true,
    isVisible: true,
    date: "2025-02-14",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
  {
    id: "2",
    name: "Sinta M.",
    purchaseInfo: "Graduation Bouquet",
    content:
      "Pesan buat wisuda adek, hasilnya gorgeous banget! Tim FLORÈ responsif dan sabar bantu pilih warna yang cocok sama toga. Recommended banget!",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80",
    isFeatured: true,
    isVisible: true,
    date: "2025-01-20",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
  },
  {
    id: "3",
    name: "Amanda L.",
    purchaseInfo: "Bridal Bouquet",
    content:
      "Hari Pernikahanku terasa lebih lengkap dengan bridal bouquet dari FLORÈ. Warnanya persis banget kayak yang aku mau. Terima kasih! 💍",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&q=80",
    isFeatured: false,
    isVisible: true,
    date: "2024-12-15",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80",
  },
  {
    id: "4",
    name: "Dimas H.",
    purchaseInfo: "Flower Box - Pastel Dream",
    content:
      "Beli buat ulang tahun mama. Mama suka banget, sampai nggak mau buang box-nya! Warna pastel-nya cantik banget di foto.",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55964?w=400&q=80",
    isFeatured: false,
    isVisible: true,
    date: "2025-03-08",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
  {
    id: "5",
    name: "Yuniarti P.",
    purchaseInfo: "Dried Flower - Pampas & Cotton",
    content:
      "Buket dried flowernya cantik dan awet! Sudah 3 bulan tetap bagus di ruang tamu. Harganya worth it banget untuk kualitas segitu.",
    rating: 4,
    productImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    isFeatured: false,
    isVisible: true,
    date: "2025-01-05",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&q=80",
  },
  {
    id: "6",
    name: "Bayu R.",
    purchaseInfo: "Custom Bouquet - Ulang Tahun",
    content:
      "Aku custom warnanya sesuai permintaan, dan hasilnya persis seperti referensi yang aku kasih. Florist-nya sabar banget ngertiin request aku yangribet 😅",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&q=80",
    isFeatured: false,
    isVisible: true,
    date: "2025-02-28",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
];