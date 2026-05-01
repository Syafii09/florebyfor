"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

// Leaf SVG logo ornament
function LeafOrnament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("w-4 h-4", className)} fill="#3D5A3E">
      <path d="M12 22C12 22 4 16 4 9C4 5.134 7.582 2 12 2C16.418 2 20 5.134 20 9C20 16 12 22 12 22Z" opacity="0.7" />
      <line x1="12" y1="22" x2="12" y2="2" stroke="#3D5A3E" strokeWidth="0.5" opacity="0.5" />
    </svg>
  );
}

const navLinks = [
  { href: "/#about", label: "Tentang" },
  { href: "/catalog", label: "Katalog" },
  { href: "/#custom", label: "Custom Order" },
  { href: "/#gallery", label: "Galeri" },
  { href: "/#contact", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openCart = useCartStore((s) => s.openCart);
  const cartItems = useCartStore((s) => s.items);
  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
          scrolled
            ? "bg-[#F7F4EF]/95 backdrop-blur-md border-b border-[#DDD5C8] shadow-[0_2px_20px_rgba(44,36,22,0.06)]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1.5 group">
              <LeafOrnament className="transition-transform duration-300 group-hover:rotate-12" />
              <div className="flex items-baseline gap-0.5">
                <span
                  className="font-playfair text-2xl font-bold italic tracking-tight"
                  style={{ color: "#2C2416" }}
                >
                  FLORÈ
                </span>
                <span
                  className="text-[10px] tracking-[0.25em] uppercase hidden sm:inline"
                  style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                >
                  by FOR
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium uppercase tracking-[0.12em] transition-colors duration-200 hover:text-[#3D5A3E] relative group"
                  style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#8B6F47] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Cart */}
              <button
                onClick={openCart}
                aria-label={`Keranjang (${totalItems} item)`}
                className="relative p-2 rounded transition-colors hover:bg-[#EDE8DF]"
              >
                <ShoppingBag className="w-5 h-5" style={{ color: "#2C2416" }} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#3D5A3E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>

              {/* CTA */}
              <Link
                href="/#contact"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded text-sm font-medium transition-all duration-200 hover:opacity-90"
                style={{
                  backgroundColor: "#3D5A3E",
                  color: "#F7F4EF",
                  fontFamily: "var(--font-lato)",
                }}
              >
                Pesan Sekarang
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded hover:bg-[#EDE8DF] transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" style={{ color: "#2C2416" }} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-[#F7F4EF] shadow-2xl p-6 flex flex-col"
            style={{ animation: "slideInRight 0.3s ease forwards" }}
          >
            {/* Decorative botanical */}
            <div className="absolute top-0 right-0 opacity-[0.06] pointer-events-none">
              <svg viewBox="0 0 200 300" className="w-40 h-60" fill="#3D5A3E">
                <path d="M100 10 Q60 60 80 100 Q40 120 70 170 Q30 190 60 240 Q50 280 100 290 Q150 280 140 240 C170 190 210 170 170 150 Q200 120 160 100 Q180 60 100 10Z" />
              </svg>
            </div>

            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-1.5">
                <LeafOrnament />
                <span className="font-playfair text-xl font-bold italic" style={{ color: "#2C2416" }}>
                  FLORÈ
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded hover:bg-[#EDE8DF]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" style={{ color: "#2C2416" }} />
              </button>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-4 text-base font-medium uppercase tracking-[0.1em] rounded transition-colors hover:bg-[#EDE8DF] hover:text-[#3D5A3E]"
                  style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)", animationDelay: `${i * 0.05}s` }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-[#DDD5C8]">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full py-3 rounded text-sm font-medium"
                style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
              >
                Pesan Sekarang
              </Link>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}