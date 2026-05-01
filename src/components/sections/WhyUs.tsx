"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    title: "Bunga Segar Pilihan",
    desc: "Dipilih langsung setiap pagi dari supplier terpercaya kami",
  },
  {
    title: "100% Handcrafted",
    desc: "Dikerjakan tangan oleh florist berpengalaman 5+ tahun",
  },
  {
    title: "Custom Tanpa Batas",
    desc: "Warna, jenis, tema. Semua bisa disesuaikan dengan keinginanmu",
  },
  {
    title: "Packaging Premium",
    desc: "Dikemas cantik, aman, dan estetik. Siap untuk difoto!",
  },
  {
    title: "Same Day Delivery",
    desc: "Order sebelum jam 10, terima hari yang sama (area tertentu)",
  },
  {
    title: "Eco-Friendly",
    desc: "Packaging ramah lingkungan, mendukung petani bunga lokal",
  },
];

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } },
  item: {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function WhyUs() {
  return (
    <section className="py-24 relative" style={{ backgroundColor: "#F7F4EF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] font-medium mb-4" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
            KEUNGGULAN KAMI
          </p>
          <h2 className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight" style={{ color: "#2C2416" }}>
            Mengapa Pilih
            <br />
            FLORÈ by FOR?
          </h2>
        </motion.div>

        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={stagger.item}
              className="group p-6 rounded-sm bg-white transition-all duration-300 hover:border-[#3D5A3E] hover:shadow-[0_8px_32px_rgba(44,36,22,0.08)]"
              style={{ border: "1px solid #DDD5C8" }}
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 text-[#3D5A3E]">✿</div>
              <h3 className="font-playfair text-base font-semibold mb-2 group-hover:text-[#3D5A3E] transition-colors" style={{ color: "#2C2416" }}>
                {r.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
                {r.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}