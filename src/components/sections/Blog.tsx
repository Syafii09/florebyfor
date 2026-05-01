"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { blogPosts } from "@/data/blog";

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } },
  item: {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function Blog() {
  return (
    <section id="blog" className="py-24 relative" style={{ backgroundColor: "#F7F4EF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.25em] font-medium mb-4" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
              FLORAL JOURNAL
            </p>
            <h2 className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight" style={{ color: "#2C2416" }}>
              Tips & Inspirasi
              <br />
              Dunia Bunga.
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium transition-colors hover:text-[#3D5A3E]"
            style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
          >
            Baca Semua Artikel →
          </Link>
        </motion.div>

        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={stagger.item}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-sm overflow-hidden bg-white transition-all duration-300 hover:shadow-[0_8px_32px_rgba(44,36,22,0.1)]"
                style={{ border: "1px solid #DDD5C8" }}
              >
                {/* Cover */}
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

                {/* Content */}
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
                    <span>{post.readTime} menit baca</span>
                    <span>{new Date(post.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}