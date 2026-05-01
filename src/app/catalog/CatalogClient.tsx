"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { formatPrice, getBadgeColor } from "@/lib/utils";
import type { CategorySlug, Product, Category } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import FloatingWA from "@/components/shared/FloatingWA";

const PRICE_RANGES = [
  { label: "Semua", min: 0, max: Infinity },
  { label: "Di bawah Rp 150rb", min: 0, max: 150000 },
  { label: "Rp 150rb s/d 300rb", min: 150000, max: 300000 },
  { label: "Rp 300rb s/d 500rb", min: 300000, max: 500000 },
  { label: "Di atas Rp 500rb", min: 500000, max: Infinity },
];

const OCCASIONS = ["Semua", "Wisuda", "Ulang Tahun", "Pernikahan", "Valentine", "Anniversary", "Just Because"];
const STOCK_FILTERS = ["Semua", "Tersedia", "Hampir Habis", "PO"];

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="group block rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_8px_32px_rgba(44,36,22,0.1)]"
      style={{ backgroundColor: "#FFFFFF", border: "1px solid #DDD5C8" }}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 img-warm"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold ${getBadgeColor(product.badge)}`}
            style={{ fontFamily: "var(--font-lato)" }}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-wider mb-1" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
          {product.category.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
        </p>
        <h3 className="font-playfair text-base font-semibold mb-1 group-hover:text-[#3D5A3E] transition-colors" style={{ color: "#2C2416" }}>
          {product.name}
        </h3>
        <p className="text-xs mb-2" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
          {product.sizes.join(", ")}
        </p>
        <div className="flex items-center justify-between">
          <p className="font-playfair text-lg font-bold" style={{ color: "#3D5A3E" }}>
            {formatPrice(product.price)}
          </p>
          <div className="flex items-center gap-1">
            <span style={{ color: "#C4A882" }}>⭐</span>
            <span className="text-xs" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
              {product.rating} ({product.reviewCount})
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

interface Props {
  products: Product[];
  categories: Category[];
}

export default function CatalogClient({ products, categories }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "Semua">("Semua");
  const [selectedOccasion, setSelectedOccasion] = useState("Semua");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [selectedStock, setSelectedStock] = useState("Semua");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc" | "popular">("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.includes(q)
      );
    }

    if (selectedCategory !== "Semua") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedOccasion !== "Semua") {
      result = result.filter((p) => p.occasion.includes(selectedOccasion as any));
    }

    const range = PRICE_RANGES[selectedPrice];
    result = result.filter((p) => p.price >= range.min && p.price < range.max);

    if (selectedStock !== "Semua") {
      result = result.filter((p) => p.stockStatus === selectedStock);
    }

    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "popular": result.sort((a, b) => b.rating - a.rating); break;
      default: result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [products, search, selectedCategory, selectedOccasion, selectedPrice, selectedStock, sortBy]);

  const hasActiveFilters =
    search !== "" ||
    selectedCategory !== "Semua" ||
    selectedOccasion !== "Semua" ||
    selectedPrice !== 0 ||
    selectedStock !== "Semua";

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20" style={{ backgroundColor: "#F7F4EF" }}>
        {/* Header */}
        <div className="py-12 px-4 text-center" style={{ backgroundColor: "#EDE8DF" }}>
          <h1 className="font-playfair text-4xl font-semibold mb-2" style={{ color: "#2C2416" }}>
            Katalog Buket
          </h1>
          <p className="text-sm" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
            {products.length} produk tersedia
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#A89880" }} />
              <input
                type="text"
                placeholder="Cari buket..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-sm text-sm outline-none transition-all"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #DDD5C8",
                  color: "#2C2416",
                  fontFamily: "var(--font-lato)",
                }}
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4" style={{ color: "#A89880" }} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm border transition-all lg:hidden"
              style={{
                borderColor: showFilters ? "#3D5A3E" : "#DDD5C8",
                color: showFilters ? "#3D5A3E" : "#6B5E4E",
                fontFamily: "var(--font-lato)",
              }}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter {hasActiveFilters && "•"}
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-2.5 rounded-sm text-sm outline-none cursor-pointer"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #DDD5C8",
                color: "#2C2416",
                fontFamily: "var(--font-lato)",
              }}
            >
              <option value="newest">Terbaru</option>
              <option value="popular">Terpopuler</option>
              <option value="price-asc">Harga: Rendah → Tinggi</option>
              <option value="price-desc">Harga: Tinggi → Rendah</option>
            </select>
          </div>

          <div className="flex gap-8">
            {/* Sidebar filters — desktop */}
            <aside
              className="hidden lg:block w-48 flex-shrink-0"
              style={{ display: showFilters ? "block" : undefined }}
            >
              <FilterSidebar
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedOccasion={selectedOccasion}
                onOccasionChange={setSelectedOccasion}
                selectedPrice={selectedPrice}
                onPriceChange={setSelectedPrice}
                selectedStock={selectedStock}
                onStockChange={setSelectedStock}
                hasActiveFilters={hasActiveFilters}
                onClear={() => {
                  setSelectedCategory("Semua");
                  setSelectedOccasion("Semua");
                  setSelectedPrice(0);
                  setSelectedStock("Semua");
                  setSearch("");
                }}
              />
            </aside>

            {/* Mobile filter drawer */}
            {showFilters && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
                <div className="absolute bottom-0 left-0 right-0 bg-[#F7F4EF] rounded-t-2xl p-6 max-h-[85vh] overflow-y-auto">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-playfair text-xl font-semibold" style={{ color: "#2C2416" }}>Filter</h2>
                    <button onClick={() => setShowFilters(false)}>
                      <X className="w-5 h-5" style={{ color: "#6B5E4E" }} />
                    </button>
                  </div>
                  <FilterSidebar
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={(c) => { setSelectedCategory(c); }}
                    selectedOccasion={selectedOccasion}
                    onOccasionChange={setSelectedOccasion}
                    selectedPrice={selectedPrice}
                    onPriceChange={setSelectedPrice}
                    selectedStock={selectedStock}
                    onStockChange={setSelectedStock}
                    hasActiveFilters={hasActiveFilters}
                    onClear={() => {
                      setSelectedCategory("Semua");
                      setSelectedOccasion("Semua");
                      setSelectedPrice(0);
                      setSelectedStock("Semua");
                      setSearch("");
                    }}
                  />
                </div>
              </div>
            )}

            {/* Product grid */}
            <div className="flex-1 min-w-0">
              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <p className="font-playfair text-xl mb-2" style={{ color: "#2C2416" }}>Tidak ada produk ditemukan</p>
                  <p className="text-sm" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                    Coba ubah filter atau kata kunci pencarian
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-xs mb-4" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                    Menampilkan {filtered.length} dari {products.length} produk
                  </p>
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
                    className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
                  >
                    {filtered.map((product) => (
                      <motion.div
                        key={product.id}
                        variants={{ hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWA />
    </>
  );
}

interface FilterSidebarProps {
  categories: Category[];
  selectedCategory: CategorySlug | "Semua";
  onCategoryChange: (c: CategorySlug | "Semua") => void;
  selectedOccasion: string;
  onOccasionChange: (o: string) => void;
  selectedPrice: number;
  onPriceChange: (p: number) => void;
  selectedStock: string;
  onStockChange: (s: string) => void;
  hasActiveFilters: boolean;
  onClear: () => void;
}

function FilterSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedOccasion,
  onOccasionChange,
  selectedPrice,
  onPriceChange,
  selectedStock,
  onStockChange,
  hasActiveFilters,
  onClear,
}: FilterSidebarProps) {
  return (
    <div className="space-y-6">
      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 text-xs font-medium hover:text-[#3D5A3E] transition-colors"
          style={{ color: "#C17B7B", fontFamily: "var(--font-lato)" }}
        >
          <X className="w-3 h-3" />
          Hapus semua filter
        </button>
      )}

      <div>
        <p className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
          Kategori
        </p>
        <div className="space-y-1">
          {(["Semua", ...categories.map((c) => c.slug)] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className="block w-full text-left px-3 py-1.5 rounded-sm text-xs transition-all"
              style={{
                backgroundColor: selectedCategory === cat ? "#3D5A3E" : "transparent",
                color: selectedCategory === cat ? "#F7F4EF" : "#6B5E4E",
                fontFamily: "var(--font-lato)",
              }}
            >
              {cat === "Semua" ? "Semua Kategori" : cat.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
          Occasion
        </p>
        <div className="space-y-1">
          {OCCASIONS.map((occ) => (
            <button
              key={occ}
              onClick={() => onOccasionChange(occ)}
              className="block w-full text-left px-3 py-1.5 rounded-sm text-xs transition-all"
              style={{
                backgroundColor: selectedOccasion === occ ? "#3D5A3E" : "transparent",
                color: selectedOccasion === occ ? "#F7F4EF" : "#6B5E4E",
                fontFamily: "var(--font-lato)",
              }}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
          Harga
        </p>
        <div className="space-y-1">
          {PRICE_RANGES.map((range, i) => (
            <button
              key={i}
              onClick={() => onPriceChange(i)}
              className="block w-full text-left px-3 py-1.5 rounded-sm text-xs transition-all"
              style={{
                backgroundColor: selectedPrice === i ? "#3D5A3E" : "transparent",
                color: selectedPrice === i ? "#F7F4EF" : "#6B5E4E",
                fontFamily: "var(--font-lato)",
              }}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
          Stok
        </p>
        <div className="space-y-1">
          {STOCK_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => onStockChange(s)}
              className="block w-full text-left px-3 py-1.5 rounded-sm text-xs transition-all"
              style={{
                backgroundColor: selectedStock === s ? "#3D5A3E" : "transparent",
                color: selectedStock === s ? "#F7F4EF" : "#6B5E4E",
                fontFamily: "var(--font-lato)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}