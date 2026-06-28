"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import type { GalleryImage } from "@/types";

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80",
    alt: "Hand bouquet pink",
    category: "hand-bouquet",
    productName: "Bouquet Rosé",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&q=80",
    alt: "Flower box",
    category: "flower-box",
    productName: "Pastel Dream Box",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80",
    alt: "Graduation bouquet",
    category: "wisuda",
    productName: "Graduation Classic",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80",
    alt: "Dried flowers",
    category: "dried-flower",
    productName: "Pampas & Cotton",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80",
    alt: "Bridal bouquet",
    category: "wedding",
    productName: "Bridal Bouquet",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80",
    alt: "Wildflower bouquet",
    category: "hand-bouquet",
    productName: "Wildflower Dream",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1469371670807-01300f33fc7a?w=600&q=80",
    alt: "Event decoration",
    category: "event",
    productName: "Table Centerpiece",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80",
    alt: "Florist crafting",
    category: "custom",
    productName: "Custom Order",
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1529364824721-c64c1b06b9f8?w=600&q=80",
    alt: "Graduation luxe",
    category: "wisuda",
    productName: "Graduation Luxe",
  },
  {
    id: "10",
    src: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80",
    alt: "Mixed bouquet",
    category: "hand-bouquet",
    productName: "Sage & Bloom",
  },
  {
    id: "11",
    src: "https://images.unsplash.com/photo-1561181286-d3fee7d55964?w=600&q=80",
    alt: "Rose garden box",
    category: "flower-box",
    productName: "Rose Garden Box",
  },
  {
    id: "12",
    src: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80",
    alt: "Peony premium",
    category: "custom",
    productName: "Premium Peony Box",
  },
  {
    id: "13",
    src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80",
    alt: "Sunflower",
    category: "hand-bouquet",
    productName: "Sunflower Delight",
  },
  {
    id: "14",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "Dried wildflower",
    category: "dried-flower",
    productName: "Dried Wildflower",
  },
  {
    id: "15",
    src: "https://images.unsplash.com/photo-1596436188035-aee5f94e201b?w=600&q=80",
    alt: "Flower arrangement",
    category: "custom",
    productName: "Custom Arrangement",
  },
];

const filters = [
  "Semua",
  "Hand Bouquet",
  "Flower Box",
  "Wisuda",
  "Dried",
  "Wedding",
  "Custom",
];
const filterMap: Record<string, string | undefined> = {
  Semua: undefined,
  "Hand Bouquet": "hand-bouquet",
  "Flower Box": "flower-box",
  Wisuda: "wisuda",
  Dried: "dried-flower",
  Wedding: "wedding",
  Custom: "custom",
};

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } },
  item: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  },
};

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filtered =
    activeFilter === "Semua"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filterMap[activeFilter]);

  return (
    <section
      id="gallery"
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: "#F7F4EF" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p
            className="text-xs uppercase tracking-[0.25em] font-medium mb-4"
            style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
          >
            GALERI KARYA
          </p>
          <h2
            className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight"
            style={{ color: "#2C2416" }}
          >
            Setiap Buket
            <br />
            Adalah Sebuah Seni.
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200"
              style={{
                backgroundColor: activeFilter === f ? "#3D5A3E" : "transparent",
                color: activeFilter === f ? "#F7F4EF" : "#6B5E4E",
                borderColor: activeFilter === f ? "#3D5A3E" : "#DDD5C8",
                fontFamily: "var(--font-lato)",
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4"
        >
          {filtered.map((img) => (
            <motion.div
              key={img.id}
              variants={stagger.item}
              className="group relative overflow-hidden rounded-sm aspect-square cursor-pointer"
              style={{ border: "1px solid #DDD5C8" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110 img-warm"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: "rgba(44,36,22,0.5)" }}
              >
                {img.productName && (
                  <p
                    className="font-playfair text-sm font-semibold text-white mb-1"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {img.productName}
                  </p>
                )}
                <span
                  className="text-white/60 text-xs"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  🔍
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-12 flex flex-col items-center gap-3"
        >
          <p
            className="text-sm"
            style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
          >
            Tag kami @florebyfore 🌿
          </p>
        </motion.div>
      </div>
    </section>
  );
}
