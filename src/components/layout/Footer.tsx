"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";

function LeafOrnament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("w-4 h-4", className)} fill="#6B8F6C" opacity="0.6">
      <path d="M12 22C12 22 4 16 4 9C4 5.134 7.582 2 12 2C16.418 2 20 5.134 20 9C20 16 12 22 12 22Z" />
      <line x1="12" y1="22" x2="12" y2="2" stroke="#6B8F6C" strokeWidth="0.5" opacity="0.5" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative mt-auto"
      style={{ backgroundColor: "#1E1810", color: "#F7F4EF" }}
    >
      {/* Botanical corner ornament */}
      <div className="absolute top-0 right-0 opacity-[0.05] pointer-events-none">
        <svg viewBox="0 0 300 200" className="w-64 h-48" fill="#6B8F6C">
          <path d="M300 0 Q250 40 260 80 Q220 100 240 150 Q200 170 220 200 Q250 180 280 200 C290 160 320 140 300 100 Q330 80 300 0Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <LeafOrnament />
              <span
                className="font-playfair text-2xl font-bold italic"
                style={{ color: "#F7F4EF" }}
              >
                FLORÈ
              </span>
            </div>
            <p
              className="font-cormorant italic text-lg mb-2"
              style={{ color: "#C4A882" }}
            >
              Bloomed with Love, Crafted for You.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              Custom floral arrangement & bouquet premium untuk setiap momen
              berharga dalam hidupmu.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/florebyfore"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full border border-[rgba(255,255,255,0.15)] hover:border-[#C4A882] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#C4A882">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890"}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-full border border-[rgba(255,255,255,0.15)] hover:border-[#C4A882] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#C4A882">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] mb-5 font-medium"
              style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
            >
              Produk
            </h4>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/catalog?category=${cat.slug}`}
                    className="text-sm transition-colors hover:text-[#C4A882]"
                    style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] mb-5 font-medium"
              style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
            >
              Informasi
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Tentang", href: "/#about" },
                { label: "Cara Order", href: "/#how-to-order" },
                { label: "FAQ", href: "/#faq" },
                { label: "Kontak", href: "/#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors hover:text-[#C4A882]"
                    style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] mb-5 font-medium"
              style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
            >
              Kontak
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              <li>+62 812 3456 7890</li>
              <li>hello@florebyfore.com</li>
              <li>Kota Bandung, Indonesia</li>
              <li>
                <div>
                  <p>Senin - Sabtu: 08.00 - 20.00</p>
                  <p>Minggu: 09.00 - 17.00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="my-10 border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs"
            style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
          >
            © {currentYear} FLORÈ by FOR. All rights reserved.
          </p>
          <p
            className="text-xs flex items-center gap-1"
            style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
          >
            Dibuat dengan ✿ dan ♥ di Indonesia
          </p>
        </div>
      </div>

      {/* Bottom ornament */}
      <div className="absolute bottom-0 left-0 opacity-[0.04]">
        <svg viewBox="0 0 200 60" className="w-48 h-16" fill="#6B8F6C">
          <path d="M0 30 Q30 10 60 30 Q90 50 120 30 Q150 10 180 30 Q200 45 200 60 L0 60Z" />
        </svg>
      </div>
    </footer>
  );
}