"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "PILIH PRODUK",
    desc: "Browse katalog atau ceritakan keinginanmu via WhatsApp",
  },
  {
    num: "02",
    title: "KONFIRMASI ORDER",
    desc: "Diskusi detail. Warna, ukuran, dan tanggal pengiriman",
  },
  {
    num: "03",
    title: "PEMBAYARAN",
    desc: "Transfer ke rekening kami, kirim bukti via WhatsApp",
  },
  {
    num: "04",
    title: "TERIMA BUKETMU",
    desc: "Dikemas cantik, dikirim tepat waktu, siap bikin harimu istimewa! 🌸",
  },
];

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } },
  item: {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function HowToOrder() {
  return (
    <section
      id="how-to-order"
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: "#EDE8DF" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-[0.25em] font-medium mb-4"
            style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
          >
            CARA ORDER
          </p>
          <h2
            className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight"
            style={{ color: "#2C2416" }}
          >
            Mudah, Cepat,
            <br />
            dan Menyenangkan.
          </h2>
        </motion.div>

        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, i) => (
            <motion.div key={step.num} variants={stagger.item} className="relative">
              {/* Connector */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 -right-4 z-0"
                  style={{ width: "calc(100% - 0px)" }}
                >
                  <div className="flex items-center">
                    <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, #DDD5C8, #DDD5C8)" }} />
                    <svg viewBox="0 0 20 20" className="w-5 h-5 flex-shrink-0" fill="#C4A882">
                      <ellipse cx="10" cy="10" rx="4" ry="3" opacity="0.5" />
                    </svg>
                    <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, #DDD5C8, #DDD5C8)" }} />
                  </div>
                </div>
              )}

              <div className="relative z-10 text-center p-6 rounded-sm bg-white" style={{ border: "1px solid #DDD5C8" }}>
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#3D5A3E" }}
                >
                  <span
                    className="font-playfair text-xl font-bold"
                    style={{ color: "#F7F4EF" }}
                  >
                    {step.num}
                  </span>
                </div>
                <h3
                  className="font-playfair text-base font-semibold mb-2 uppercase tracking-wider"
                  style={{ color: "#2C2416" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
                >
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}