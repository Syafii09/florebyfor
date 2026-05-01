export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  fullDescription: string;
  price: number;
  comparePrice?: number;
  category: CategorySlug;
  sizes: Size[];
  colors: string[];
  images: string[];
  badge?: Badge;
  occasion: Occasion[];
  stockStatus: StockStatus;
  isFeatured: boolean;
  isActive: boolean;
  rating: number;
  reviewCount: number;
  composition?: string;
  careInfo?: string;
  tags?: string[];
}

export type CategorySlug =
  | "hand-bouquet"
  | "wisuda"
  | "flower-box"
  | "dried-flower"
  | "wedding"
  | "event";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
  image: string;
  productCount: number;
}

export type Size = "S" | "M" | "L" | "XL";
export type Badge = "Terlaris" | "Baru" | "Custom" | "Ready" | "PO" | "Habis";
export type Occasion =
  | "Wisuda"
  | "Ulang Tahun"
  | "Pernikahan"
  | "Valentine"
  | "Anniversary"
  | "Just Because";
export type StockStatus = "Tersedia" | "Hampir Habis" | "Habis" | "PO";

export interface Testimonial {
  id: string;
  name: string;
  purchaseInfo: string;
  content: string;
  rating: number;
  productImage: string;
  isFeatured: boolean;
  isVisible: boolean;
  date: string;
  avatar?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: "Tips" | "Inspirasi" | "DIY" | "Care";
  readTime: number;
  publishedAt: string;
  isPublished: boolean;
  author: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  size: Size;
  quantity: number;
  color?: string;
}

export interface OrderFormData {
  customerName: string;
  phone: string;
  email?: string;
  orderType: CategorySlug | "Custom" | "Lainnya";
  productInterest?: string;
  neededDate: string;
  deliveryMethod: "Pickup" | "Delivery";
  budgetRange: string;
  message: string;
  referenceImages?: string[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category?: CategorySlug | "custom" | "all";
  productName?: string;
}
