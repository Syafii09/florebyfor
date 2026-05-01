"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Share2, Star, MessageCircle, ShoppingBag } from "lucide-react";
import { formatPrice, getBadgeColor, getStockColor, generateProductWhatsAppMessage, getWhatsAppUrl } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import type { Product, Size } from "@/types";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "care" | "shipping">("description");
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = () => {
    addItem(product, selectedSize, quantity);
    openCart();
  };

  const handleWhatsApp = () => {
    const msg = generateProductWhatsAppMessage({ name: product.name });
    window.open(getWhatsAppUrl(msg), "_blank");
  };

  const tabs = [
    { key: "description", label: "Deskripsi" },
    { key: "care", label: "Perawatan" },
    { key: "shipping", label: "Pengiriman" },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-4" style={{ border: "1px solid #DDD5C8" }}>
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover img-warm"
                priority
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className="relative aspect-square rounded-sm overflow-hidden"
                    style={{ border: `2px solid ${selectedImage === i ? "#3D5A3E" : "#DDD5C8"}` }}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="flex items-center gap-2 mb-3">
              <Link
                href={`/catalog?category=${product.category}`}
                className="text-xs uppercase tracking-wider font-medium hover:text-[#3D5A3E]"
                style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
              >
                {product.category}
              </Link>
              {product.badge && (
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold ${getBadgeColor(product.badge)}`}
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="font-playfair text-3xl lg:text-4xl font-bold mb-3" style={{ color: "#2C2416" }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4" style={{ color: "#C4A882", fill: i < Math.round(product.rating) ? "#C4A882" : "none" }} />
                ))}
              </div>
              <span className="text-sm font-medium" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                {product.rating}
              </span>
              <span className="text-sm" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                ({product.reviewCount} review)
              </span>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="font-playfair text-3xl font-bold" style={{ color: "#3D5A3E" }}>
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <span className="font-playfair text-lg line-through" style={{ color: "#A89880" }}>
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mb-6">
              <span className={`text-sm font-medium ${getStockColor(product.stockStatus)}`} style={{ fontFamily: "var(--font-lato)" }}>
                ● {product.stockStatus}
              </span>
            </div>

            <p className="text-sm leading-relaxed mb-8" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
              {product.description}
            </p>

            {/* Size */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                Ukuran
              </p>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="w-12 h-12 rounded-sm border text-sm font-medium transition-all"
                    style={{
                      backgroundColor: selectedSize === size ? "#3D5A3E" : "white",
                      color: selectedSize === size ? "#F7F4EF" : "#6B5E4E",
                      borderColor: selectedSize === size ? "#3D5A3E" : "#DDD5C8",
                      fontFamily: "var(--font-lato)",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                Jumlah
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-sm" style={{ border: "1px solid #DDD5C8" }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-[#EDE8DF] transition-colors">
                    <Minus className="w-4 h-4" style={{ color: "#6B5E4E" }} />
                  </button>
                  <span className="w-12 text-center text-sm font-medium" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                    {quantity}
                  </span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-[#EDE8DF] transition-colors">
                    <Plus className="w-4 h-4" style={{ color: "#6B5E4E" }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Info pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["Bisa custom warna", "Handcrafted", "Same day tersedia"].map((info) => (
                <span key={info} className="flex items-center gap-1 px-3 py-1 rounded-full text-xs" style={{ backgroundColor: "#EDE8DF", color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                  ✿ {info}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-sm text-sm font-semibold transition-all hover:opacity-90"
                style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
              >
                <ShoppingBag className="w-4 h-4" />
                Tambah ke Keranjang
              </button>
              <button
                onClick={handleWhatsApp}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-sm text-sm font-semibold border transition-all"
                style={{ borderColor: "#3D5A3E", color: "#3D5A3E", fontFamily: "var(--font-lato)" }}
              >
                <MessageCircle className="w-4 h-4" />
                Order via WhatsApp
              </button>
            </div>

            <button className="flex items-center gap-1.5 text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                <Share2 className="w-4 h-4" />
                Bagikan
              </button>

            {product.composition && (
              <div className="mt-8 p-5 rounded-sm" style={{ backgroundColor: "#EDE8DF", border: "1px solid #DDD5C8" }}>
                <p className="text-xs uppercase tracking-wider font-semibold mb-2" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
                  Komposisi
                </p>
                <p className="text-sm" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                  {product.composition}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex border-b" style={{ borderColor: "#DDD5C8" }}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className="px-6 py-3 text-sm font-medium border-b-2 transition-colors"
                style={{
                  borderColor: activeTab === tab.key ? "#3D5A3E" : "transparent",
                  color: activeTab === tab.key ? "#3D5A3E" : "#A89880",
                  fontFamily: "var(--font-lato)",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="py-8">
            {activeTab === "description" && (
              <div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                  {product.fullDescription}
                </p>
                {product.composition && (
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold mb-2" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                      Komposisi:
                    </p>
                    <p className="text-sm" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                      {product.composition}
                    </p>
                  </div>
                )}
              </div>
            )}
            {activeTab === "care" && (
              <p className="text-sm leading-relaxed" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                {product.careInfo ?? "Simpan di tempat sejuk dan kering. Ganti air vase setiap hari. Hindari sinar matahari langsung dan buah matang."}
              </p>
            )}
            {activeTab === "shipping" && (
              <div className="space-y-3 text-sm" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                <p>📦 Packing aman dengan bahan pelindung khusus bunga</p>
                <p>🚚 Same day delivery untuk order sebelum jam 10 (area tertentu)</p>
                <p>📍 Pickup tersedia di studio FLORÈ</p>
                <p>⏱️ Estimasi pengerjaan: 1 s/d 2 hari untuk produk custom</p>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-playfair text-2xl font-semibold mb-6" style={{ color: "#2C2416" }}>
              Produk Serupa
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/catalog/${p.slug}`}
                  className="group block rounded-sm overflow-hidden bg-white transition-all duration-300 hover:shadow-[0_8px_32px_rgba(44,36,22,0.1)]"
                  style={{ border: "1px solid #DDD5C8" }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105 img-warm" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-playfair text-sm font-semibold mb-1" style={{ color: "#2C2416" }}>{p.name}</h3>
                    <p className="font-playfair text-base font-bold" style={{ color: "#3D5A3E" }}>{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}