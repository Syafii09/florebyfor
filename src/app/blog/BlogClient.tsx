"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/shared/FloatingWA";
import type { BlogPost } from "@/types";

// ═══════════════════════════════════════════════════════════════════
// IMAGE SPECS — FLORÈ by FOR
// Blog post cards: 800×450px (aspect-[16/9]), JPG/WebP
// Blog post hero: 1200×514px (aspect-[21/9]), JPG/WebP
// ═══════════════════════════════════════════════════════════════════

export default function BlogClient({ posts }: { posts: BlogPost[] }) {
  return (
    <>
      <Navbar />
      <main className="pt-20" style={{ backgroundColor: "#F7F4EF", minHeight: "100vh" }}>
        {/* Header */}
        <div className="py-16 px-4 text-center" style={{ backgroundColor: "#EDE8DF" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs uppercase tracking-[0.25em] font-medium mb-3" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
              FLORAL JOURNAL
            </p>
            <h1 className="font-playfair text-4xl lg:text-[52px] font-semibold mb-3" style={{ color: "#2C2416" }}>
              Tips & Inspirasi Dunia Bunga
            </h1>
            <p className="text-base" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
              Artikel, panduan, dan inspirasi untuk para pecinta bunga
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-sm overflow-hidden bg-white transition-all duration-300 hover:shadow-[0_8px_32px_rgba(44,36,22,0.1)]"
                  style={{ border: "1px solid #DDD5C8" }}
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 img-warm"
                    />
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold"
                      style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
                    >
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3
                      className="font-playfair text-base font-semibold mb-2 group-hover:text-[#3D5A3E] transition-colors"
                      style={{ color: "#2C2416" }}
                    >
                      {post.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-4 line-clamp-2"
                      style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
                    >
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                      <span>{post.author}</span>
                      <span>{post.readTime} menit baca</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}