"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } },
  item: {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function Categories() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: "#EDE8DF" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-[0.25em] font-medium mb-4"
            style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
          >
            KOLEKSI KAMI
          </p>
          <h2
            className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight"
            style={{ color: "#2C2416" }}
          >
            Temukan Buket yang
            <br />
            Sempurna Untukmu.
          </h2>
        </motion.div>

        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6"
        >
          {categories.map((cat) => (
            <motion.div key={cat.slug} variants={stagger.item}>
              <Link
                href={`/catalog?category=${cat.slug}`}
                className="group block relative overflow-hidden rounded-sm aspect-square"
                style={{ border: "1px solid #DDD5C8" }}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 img-warm"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
                  style={{ background: "linear-gradient(to top, rgba(44,36,22,0.75) 0%, rgba(44,36,22,0.1) 60%, transparent 100%)" }}
                />
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-3xl mb-2">{cat.icon}</span>
                  <h3
                    className="font-playfair text-lg lg:text-xl font-semibold mb-1 text-white"
                  >
                    {cat.name}
                  </h3>
                  <p
                    className="text-xs text-white/70 mb-3 hidden sm:block"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {cat.description}
                  </p>
                  <span
                    className="flex items-center gap-1 text-xs font-medium opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
                  >
                    Lihat Produk
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}