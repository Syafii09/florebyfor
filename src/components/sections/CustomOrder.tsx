"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

const CUSTOM_WA_URL = getWhatsAppUrl(
  "Halo FLORÈ by FOR! 🌿\nSaya ingin custom order buket.\nBisa diskusi? ✿"
);

const steps = [
  {
    num: "01",
    title: "Konsultasi",
    desc: "Ceritakan kebutuhanmu via WhatsApp atau form. Warna, jenis bunga, ukuran, budget, dan tanggal dibutuhkan.",
  },
  {
    num: "02",
    title: "Desain",
    desc: "Tim FLORÈ kirim mockup dan referensi yang cocok dengan imajinasimu.",
  },
  {
    num: "03",
    title: "Konfirmasi",
    desc: "Setuju dengan desain? Lanjut ke pembayaran DP, dan kami mulai pengerjaan.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Terima buket impianmu. Dikemas cantik, dikirim tepat waktu, siap membuat harimu istimewa! 🌸",
  },
];

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } },
  item: {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function CustomOrder() {
  return (
    <section
      id="custom"
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: "#2C2416" }}
    >
      {/* Botanical ornament overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 600 400" className="w-full h-full" fill="none">
          <path d="M300 50 Q200 100 220 180 Q180 220 220 300 Q180 340 300 360 Q420 340 380 300 C420 220 460 180 420 160 Q460 100 300 50Z" stroke="#F7F4EF" strokeWidth="1" />
          <circle cx="300" cy="200" r="100" stroke="#F7F4EF" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            variants={stagger.container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p
              variants={stagger.item}
              className="text-xs uppercase tracking-[0.25em] font-medium mb-4"
              style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
            >
              CUSTOM ORDER
            </motion.p>

            <motion.h2
              variants={stagger.item}
              className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight mb-4"
              style={{ color: "#F7F4EF" }}
            >
              Ceritakan Imajinasimu,
              <br />
              Kami yang Wujudkan.
            </motion.h2>

            <motion.p
              variants={stagger.item}
              className="text-base leading-relaxed mb-10"
              style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
            >
              Mau buket dengan warna, jenis bunga, tema, dan ukuran sesuai
              keinginanmu? Ceritakan saja! Dari budget Rp 100rb sampai premium,
              semua bisa kami rangkai jadi buket impian.
            </motion.p>

            {/* Steps */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  variants={stagger.item}
                  className="relative"
                >
                  {/* Connection line */}
                  {i < steps.length - 1 && i % 2 === 0 && (
                    <div
                      className="hidden lg:block absolute top-4 left-20 w-20 border-t border-dashed opacity-20"
                      style={{ borderColor: "#C4A882" }}
                    />
                  )}
                  <div className="flex items-start gap-3">
                    <span
                      className="font-playfair text-2xl font-bold flex-shrink-0"
                      style={{ color: "#8B6F47" }}
                    >
                      {step.num}
                    </span>
                    <div>
                      <p
                        className="font-playfair text-base font-semibold mb-1"
                        style={{ color: "#F7F4EF" }}
                      >
                        {step.title}
                      </p>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={stagger.item} className="flex flex-wrap gap-3">
              <a
                href={CUSTOM_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded text-sm font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#25D366", color: "#FFFFFF", fontFamily: "var(--font-lato)" }}
              >
                <MessageCircle className="w-4 h-4" />
                Mulai Custom via WhatsApp
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded text-sm font-medium border transition-all hover:bg-white/5"
                style={{ borderColor: "rgba(196,168,130,0.4)", color: "#C4A882", fontFamily: "var(--font-lato)" }}
              >
                Isi Form Custom Order
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=80"
                alt="Florist crafting custom bouquet"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover img-warm"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(135deg, rgba(44,36,22,0.2) 0%, transparent 60%)" }}
              />
            </div>
            {/* Decorative frame */}
            <div
              className="absolute -bottom-4 -right-4 -z-10 w-full h-full rounded-sm"
              style={{ border: "1px solid rgba(196,168,130,0.2)" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}