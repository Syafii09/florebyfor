"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/shared/FloatingWA";
import type { BlogPost } from "@/types";

// ═══════════════════════════════════════════════════════════════════
// IMAGE SPECS — FLORÈ by FOR
// Blog post hero: 1200×514px (aspect-[21/9]), JPG/WebP
// ═══════════════════════════════════════════════════════════════════

export default function BlogPostClient({ post }: { post: BlogPost }) {
  return (
    <>
      <Navbar />
      <main className="pt-20" style={{ backgroundColor: "#F7F4EF", minHeight: "100vh" }}>
        {/* Hero */}
        <div className="relative aspect-[21/9] overflow-hidden" style={{ backgroundColor: "#2C2416" }}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="100vw"
            className="object-cover img-warm opacity-60"
            priority
          />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-4xl mx-auto px-4 pb-12 w-full">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wider font-semibold mb-4"
                style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
              >
                {post.category}
              </span>
              <h1
                className="font-playfair text-3xl lg:text-5xl font-bold leading-tight"
                style={{ color: "#F7F4EF" }}
              >
                {post.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 py-12">
          {/* Meta */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b" style={{ borderColor: "#DDD5C8" }}>
            <span className="text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              {post.author}
            </span>
            <span style={{ color: "#DDD5C8" }}>·</span>
            <span className="text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              {new Date(post.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span style={{ color: "#DDD5C8" }}>·</span>
            <span className="text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              {post.readTime} menit baca
            </span>
          </div>

          {/* Article body */}
          <article className="prose-flore">
            {post.content.trim().split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed mb-6 ${paragraph.startsWith("**") ? "font-semibold" : ""}`}
                style={{
                  color: "#6B5E4E",
                  fontFamily: "var(--font-lato)",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                {paragraph.replace(/\*\*(.*?)\*\*/g, "$1")}
              </p>
            ))}
          </article>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t" style={{ borderColor: "#DDD5C8" }}>
            <Link
              href="/blog"
              className="text-sm font-medium hover:text-[#3D5A3E] transition-colors"
              style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
            >
              ← Kembali ke Blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}