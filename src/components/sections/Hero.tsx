"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import FloatingPetals from "@/components/shared/FloatingPetals";
import { getWhatsAppUrl } from "@/lib/utils";

const HERO_WA_URL = getWhatsAppUrl(
  "Halo FLORÈ by FOR! 🌿\nSaya ingin tanya-tanya soal buket.\nBisa dibantu? ✿"
);

function LeafBranch({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" className={className} fill="none">
      <path
        d="M5 35 Q20 20 40 25 Q60 30 75 15"
        stroke="#3D5A3E"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <ellipse cx="20" cy="22" rx="8" ry="5" fill="#6B8F6C" opacity="0.4" transform="rotate(-20 20 22)" />
      <ellipse cx="40" cy="25" rx="6" ry="4" fill="#6B8F6C" opacity="0.35" transform="rotate(10 40 25)" />
      <ellipse cx="60" cy="18" rx="7" ry="4.5" fill="#6B8F6C" opacity="0.3" transform="rotate(-15 60 18)" />
      <circle cx="28" cy="20" r="2" fill="#C17B7B" opacity="0.5" />
      <circle cx="50" cy="22" r="1.5" fill="#C4A882" opacity="0.5" />
    </svg>
  );
}

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } },
  item: {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ backgroundColor: "#F7F4EF" }}
    >
      <FloatingPetals count={8} />

      {/* Background botanical SVG corner ornaments */}
      <div className="absolute top-0 right-0 opacity-[0.05] pointer-events-none">
        <svg viewBox="0 0 400 400" className="w-96 h-96" fill="#3D5A3E">
          <path d="M400 0 Q350 50 360 100 Q320 120 340 180 Q300 200 320 260 Q280 280 300 340 Q280 380 200 380 Q250 360 240 300 C280 260 320 240 300 200 Q340 170 300 150 Q340 120 280 100 Q320 50 250 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 300 300" className="w-64 h-64" fill="#8B6F47">
          <circle cx="150" cy="150" r="140" fill="none" stroke="#8B6F47" strokeWidth="0.5" />
          <circle cx="150" cy="150" r="100" fill="none" stroke="#8B6F47" strokeWidth="0.5" />
          <circle cx="150" cy="150" r="60" fill="none" stroke="#8B6F47" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-[45fr_55fr] gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            variants={stagger.container}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.div variants={stagger.item} className="mb-4">
              <LeafBranch className="w-20" />
            </motion.div>

            <motion.p
              variants={stagger.item}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-medium mb-6"
              style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
            >
              <span>✿</span>
              <span>Artisan Floral Studio</span>
              <span>✿</span>
            </motion.p>

            <motion.h1
              variants={stagger.item}
              className="font-playfair text-5xl sm:text-6xl lg:text-[88px] font-bold leading-[1.05] mb-6"
              style={{ color: "#2C2416" }}
            >
              Bunga yang
              <br />
              <span
                className="italic"
                style={{ color: "#3D5A3E" }}
              >
                Berbicara
              </span>
              <br />
              dari Hati.
            </motion.h1>

            <motion.p
              variants={stagger.item}
              className="text-lg leading-relaxed mb-8 max-w-md"
              style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
            >
              Setiap buket FLORÈ dirancang dengan tangan, penuh perhatian, dan
              cinta. Untuk setiap momen berharga dalam hidupmu.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={stagger.item}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <Link
                href="/catalog"
                className="inline-flex items-center px-7 py-3.5 rounded text-sm font-semibold transition-all hover:opacity-90"
                style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
              >
                Pesan Custom Buket
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center px-7 py-3.5 rounded text-sm font-semibold border transition-all hover:bg-[#6B8F6C]/10"
                style={{
                  borderColor: "#3D5A3E",
                  color: "#3D5A3E",
                  fontFamily: "var(--font-lato)",
                }}
              >
                Lihat Katalog
              </Link>
              <a
                href={HERO_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#3D5A3E]"
                style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
              >
                Chat via WhatsApp
              </a>
            </motion.div>

            {/* Trust mini */}
            <motion.div
              variants={stagger.item}
              className="flex flex-wrap items-center gap-6"
            >
              {[
                { text: "1000+ Buket Terkirim" },
                { text: "Custom 100%" },
                { text: "Same Day Available" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2"
                >
                  <span className="text-sm text-[#3D5A3E]">✿</span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="relative z-10"
          >
            {/* Main photo frame */}
            <div className="relative">
              {/* Frame border ornament */}
              <div
                className="absolute -inset-3 rounded-sm"
                style={{ border: "2px solid #C4A882", opacity: 0.3 }}
              />
              {/* Corner ornaments */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 rounded-sm" style={{ borderColor: "#8B6F47" }} />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 rounded-sm" style={{ borderColor: "#8B6F47" }} />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 rounded-sm" style={{ borderColor: "#8B6F47" }} />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 rounded-sm" style={{ borderColor: "#8B6F47" }} />

              <div className="relative rounded-sm overflow-hidden aspect-[4/5]" style={{ backgroundColor: "#EDE8DF" }}>
                <Image
                  src="https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800&q=80"
                  alt="FLORÈ Premium Bouquet"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover img-warm"
                  priority
                />
                {/* Warm overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg, rgba(139,111,71,0.05) 0%, transparent 60%)" }}
                />
              </div>
            </div>

            {/* Floating card: available today */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute -left-4 top-12 bg-white rounded-sm shadow-[0_8px_32px_rgba(44,36,22,0.12)] px-4 py-3 max-w-[150px]"
              style={{ border: "1px solid #DDD5C8" }}
            >
              <p
                className="font-playfair text-sm font-semibold mb-0.5 text-[#3D5A3E]"
              >
                Order hari ini
              </p>
              <p
                className="text-xs font-medium"
                style={{ color: "#4A7C59", fontFamily: "var(--font-lato)" }}
              >
                Siap besok!
              </p>
            </motion.div>

            {/* Floating card: rating */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="absolute -right-3 bottom-16 bg-white rounded-sm shadow-[0_8px_32px_rgba(44,36,22,0.12)] px-4 py-3 max-w-[160px]"
              style={{ border: "1px solid #DDD5C8" }}
            >
              <div className="flex items-center gap-1 mb-1">
                <span
                  className="font-playfair text-lg font-bold"
                  style={{ color: "#2C2416" }}
                >
                  4.9
                </span>
                <span className="text-sm" style={{ color: "#C4A882" }}>★</span>
              </div>
              <p
                className="text-xs"
                style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
              >
                &ldquo;Buketnya cantik banget!&rdquo;
              </p>
            </motion.div>

            {/* Botanical ring behind photo */}
            <div className="absolute -inset-8 -z-10 pointer-events-none opacity-[0.06]">
              <svg viewBox="0 0 400 500" className="w-full h-full" fill="#3D5A3E">
                <path d="M200 20 Q100 80 120 160 Q80 200 120 280 Q80 320 120 400 Q100 460 200 480 Q300 460 280 400 C320 320 360 280 320 260 Q360 200 320 160 Q340 80 200 20Z" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}