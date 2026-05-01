"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-xs uppercase tracking-[0.25em] font-medium mb-4"
      style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
    >
      {children}
    </p>
  );
}

function OrnamentDivider() {
  return (
    <div className="flex items-center gap-3 my-6">
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #DDD5C8)" }} />
      <svg viewBox="0 0 24 16" className="w-6 h-4" fill="#C4A882">
        <ellipse cx="12" cy="8" rx="4" ry="3" opacity="0.6" />
        <line x1="12" y1="2" x2="12" y2="14" stroke="#C4A882" strokeWidth="0.5" opacity="0.4" />
      </svg>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, #DDD5C8)" }} />
    </div>
  );
}

const values = [
  {
    title: "Fresh & Natural",
    desc: "Bunga segar pilihan langsung dari supplier terpercaya kami",
  },
  {
    title: "Handcrafted",
    desc: "Setiap buket dikerjakan tangan oleh florist berpengalaman kami",
  },
  {
    title: "Sustainable",
    desc: "Packaging ramah lingkungan, mendukung petani bunga lokal",
  },
];

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } },
  item: {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: "#EDE8DF" }}
    >
      {/* Background ornament */}
      <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 300 500" className="w-64 h-96" fill="#3D5A3E">
          <path d="M150 10 Q80 60 90 130 Q50 170 90 240 Q50 280 80 350 Q60 400 150 420 Q240 400 220 350 C260 280 300 240 260 220 Q300 170 260 130 Q280 60 150 10Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo grid */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=500&q=80",
              "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&q=80",
              "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500&q=80",
              "https://images.unsplash.com/photo-1518882605630-8e0a1ee24f8c?w=500&q=80",
            ].map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-sm aspect-square"
                style={{ border: "1px solid #DDD5C8" }}
              >
                <Image
                  src={src}
                  alt={`FLORÈ workshop ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className={`object-cover ${i === 0 ? "img-warm" : ""}`}
                  priority={i === 0}
                />
              </div>
            ))}
          </motion.div>

          {/* Text */}
          <motion.div
            variants={stagger.container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={stagger.item}>
              <SectionLabel>TENTANG KAMI</SectionLabel>
            </motion.div>

            <motion.h2
              variants={stagger.item}
              className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight mb-6"
              style={{ color: "#2C2416" }}
            >
              Dibuat dengan Tangan,
              <br />
              Dikirim dengan Cinta.
            </motion.h2>

            <motion.div variants={stagger.item} className="space-y-4 mb-8">
              <p
                className="text-base leading-relaxed"
                style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
              >
                FLORÈ by FOR lahir dari kecintaan kami pada keindahan bunga
                dan seni merangkai florist. Setiap hari, tim florist kami
                menciptakan buket unik yang membawa kebahagiaan untuk momen
                spesial kalian.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
              >
                Kami hanya menggunakan bunga segar pilihan dari supplier
                terpercaya, dikombinasikan dengan teknik handcrafted yang
                menghasilkan buket dengan karakter dan cerita. Bukan sekadar
                hadiah, tapi sebuah karya seni yang bermakna.
              </p>
            </motion.div>

            <OrnamentDivider />

            {/* Values */}
            <motion.div
              variants={stagger.container}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10"
            >
              {values.map((v) => (
                <motion.div
                  key={v.title}
                  variants={stagger.item}
                  className="p-4 rounded-sm"
                  style={{ backgroundColor: "#FFFFFF", border: "1px solid #DDD5C8" }}
                >
                  <div className="text-2xl mb-2 text-[#3D5A3E]">✿</div>
                  <p
                    className="font-playfair text-base font-semibold mb-1"
                    style={{ color: "#2C2416" }}
                  >
                    {v.title}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                  >
                    {v.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={stagger.item} className="flex items-center gap-6">
              <Link
                href="/#contact"
                className="inline-flex items-center px-6 py-3 rounded text-sm font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
              >
                Kenali Lebih Jauh
              </Link>
              <div className="text-right">
                <p
                  className="font-playfair text-sm italic"
                  style={{ color: "#2C2416" }}
                >
                  — Tim FLORÈ
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}