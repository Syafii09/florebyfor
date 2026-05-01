"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import FloatingPetals from "@/components/shared/FloatingPetals";
import { getWhatsAppUrl } from "@/lib/utils";

const CTA_WA_URL = getWhatsAppUrl(
  "Halo FLORÈ by FOR! 🌿\nSaya tertarik dengan custom order buket.\nBisa bantu konsultasi?"
);

export default function CTAFinal() {
  return (
    <section
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden py-24"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1600&q=80"
          alt="FLORÈ beautiful bouquet"
          fill
          sizes="100vw"
          className="object-cover img-warm"
          priority
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(44,36,22,0.72)" }}
        />
      </div>

      <FloatingPetals count={6} />

      {/* Botanical corner ornaments */}
      <div className="absolute top-0 left-0 opacity-[0.06]">
        <svg viewBox="0 0 200 200" className="w-48 h-48" fill="#F7F4EF">
          <path d="M0 0 Q50 30 60 80 Q40 120 60 160 Q40 180 0 200Z" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 opacity-[0.06]">
        <svg viewBox="0 0 200 200" className="w-48 h-48" fill="#F7F4EF">
          <path d="M200 200 Q150 170 140 120 Q160 80 140 40 Q160 20 200 0Z" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as const }}
        >
          <h2
            className="font-playfair text-4xl md:text-6xl lg:text-[64px] font-bold italic leading-tight mb-6"
            style={{ color: "#F7F4EF" }}
          >
            Jadikan Setiap Momen
            <br />
            Lebih Indah dengan
            <br />
            Bunga Pilihan.
          </h2>
          <p
            className="text-base mb-10 max-w-xl mx-auto"
            style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
          >
            Custom order tersedia, konsultasi gratis, dikerjakan dengan
            sepenuh hati 🌿
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center px-8 py-4 rounded text-sm font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
            >
              Pesan Sekarang
            </Link>
            <a
              href={CTA_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded text-sm font-semibold border transition-all hover:bg-white/10"
              style={{ borderColor: "rgba(247,244,239,0.4)", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
            >
              <MessageCircle className="w-4 h-4" />
              Chat WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}