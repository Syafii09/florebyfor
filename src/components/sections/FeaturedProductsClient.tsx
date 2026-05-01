"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { formatPrice, getBadgeColor } from "@/lib/utils";
import type { Product } from "@/types";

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
        <h3
          className="font-playfair text-base font-semibold mb-1 group-hover:text-[#3D5A3E] transition-colors"
          style={{ color: "#2C2416" }}
        >
          {product.name}
        </h3>
        <p
          className="text-xs mb-2"
          style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
        >
          {product.sizes.join(", ")}
        </p>
        <div className="flex items-center justify-between">
          <p
            className="font-playfair text-lg font-bold"
            style={{ color: "#3D5A3E" }}
          >
            {formatPrice(product.price)}
          </p>
          <div className="flex items-center gap-1">
            <span style={{ color: "#C4A882" }}>⭐</span>
            <span
              className="text-xs"
              style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
            >
              {product.rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } },
  item: {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function FeaturedProductsClient({ products }: { products: Product[] }) {
  return (
    <section className="py-24 relative" style={{ backgroundColor: "#F7F4EF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <p
              className="text-xs uppercase tracking-[0.25em] font-medium mb-3"
              style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
            >
              PRODUK UNGGULAN
            </p>
            <h2
              className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight"
              style={{ color: "#2C2416" }}
            >
              Buket Favorit
              <br />
              yang Banyak Dicari.
            </h2>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-sm font-medium group"
            style={{ color: "#3D5A3E", fontFamily: "var(--font-lato)" }}
          >
            Lihat Semua Katalog →
          </Link>
        </motion.div>

        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {products.map((p) => (
            <motion.div key={p.id} variants={stagger.item}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}