"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowLeft } from "lucide-react";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, getBadgeColor } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/shared/FloatingWA";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = (productId: string, name: string, price: number, images: string[], slug: string) => {
    addItem(
      {
        id: productId,
        name,
        slug,
        description: "",
        fullDescription: "",
        price,
        category: "hand-bouquet",
        sizes: ["M"],
        colors: [],
        images,
        isFeatured: false,
        isActive: true,
        rating: 0,
        reviewCount: 0,
        occasion: [],
        stockStatus: "Tersedia",
      },
      "M",
      1
    );
    openCart();
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F7F4EF" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center px-4"
          >
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "#EDE8DF" }}
            >
              <Heart className="w-10 h-10" style={{ color: "#C17B7B" }} />
            </div>
            <h1
              className="font-playfair text-3xl font-semibold mb-3"
              style={{ color: "#2C2416" }}
            >
              Wishlist Kamu Kosong
            </h1>
            <p
              className="text-base mb-8 max-w-md mx-auto"
              style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
            >
              Belum ada produk yang kamu simpan. Yuk, jelajahi katalog dan
              temukan buket yang kamu suka!
            </p>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
            >
              <Heart className="w-4 h-4" />
              Jelajahi Katalog
            </Link>
          </motion.div>
        </main>
        <Footer />
        <FloatingWA />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen" style={{ backgroundColor: "#F7F4EF" }}>
        {/* Header */}
        <div className="py-12 px-4" style={{ backgroundColor: "#EDE8DF" }}>
          <div className="max-w-4xl mx-auto">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 text-xs mb-4 transition-colors hover:text-[#3D5A3E]"
              style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Lanjut Belanja
            </Link>
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8" style={{ color: "#C17B7B" }} />
              <div>
                <h1
                  className="font-playfair text-4xl font-semibold"
                  style={{ color: "#2C2416" }}
                >
                  Wishlist
                </h1>
                <p
                  className="text-sm"
                  style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                >
                  {items.length} produk disimpan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="max-w-4xl mx-auto px-4 py-10">
          <div className="space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex gap-4 p-4 rounded-sm bg-white"
                style={{ border: "1px solid #DDD5C8" }}
              >
                {/* Image */}
                <Link href={`/catalog/${item.product.slug}`} className="flex-shrink-0">
                  <div className="relative w-28 aspect-[3/4] rounded-sm overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="112px"
                      className="object-cover img-warm"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {item.product.badge && (
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold mb-1 ${getBadgeColor(item.product.badge)}`}
                            style={{ fontFamily: "var(--font-lato)" }}
                          >
                            {item.product.badge}
                          </span>
                        )}
                        <Link href={`/catalog/${item.product.slug}`}>
                          <h3
                            className="font-playfair text-base font-semibold hover:text-[#3D5A3E] transition-colors"
                            style={{ color: "#2C2416" }}
                          >
                            {item.product.name}
                          </h3>
                        </Link>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                        >
                          {item.product.sizes.join(", ")}
                        </p>
                      </div>
                      <p
                        className="font-playfair text-lg font-bold flex-shrink-0"
                        style={{ color: "#3D5A3E" }}
                      >
                        {formatPrice(item.product.price)}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() =>
                        handleAddToCart(
                          item.product.id,
                          item.product.name,
                          item.product.price,
                          item.product.images,
                          item.product.slug
                        )
                      }
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-sm text-xs font-semibold transition-all hover:opacity-90"
                      style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Tambah ke Keranjang
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2.5 rounded-sm border transition-all hover:bg-red-50 hover:border-red-300 hover:text-red-500"
                      style={{ borderColor: "#DDD5C8", color: "#A89880" }}
                      aria-label="Hapus dari wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#3D5A3E]"
              style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Lanjut Jelajahi Katalog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}