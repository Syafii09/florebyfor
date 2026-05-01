"use client";

import { motion } from "framer-motion";
import { faqs } from "@/data/faq";

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } },
  item: {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

function FAQItem({ faq }: { faq: (typeof faqs)[0] }) {
  return (
    <details className="group bg-white rounded-sm" style={{ border: "1px solid #DDD5C8" }}>
      <summary
        className="flex items-center justify-between gap-3 py-4 px-5 cursor-pointer list-none select-none"
        style={{ fontFamily: "var(--font-lato)" }}
      >
        <span className="flex-1 text-sm font-semibold" style={{ color: "#2C2416" }}>
          {faq.question}
        </span>
        <span
          className="flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
          style={{ color: "#3D5A3E" }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </summary>
      <div className="px-5 pb-4">
        <p className="text-sm leading-relaxed" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
          {faq.answer}
        </p>
      </div>
    </details>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative overflow-hidden" style={{ backgroundColor: "#F7F4EF" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] font-medium mb-4" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
            FAQ
          </p>
          <h2 className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight" style={{ color: "#2C2416" }}>
            Pertanyaan yang
            <br />
            Sering Ditanyakan.
          </h2>
        </motion.div>

        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-2"
        >
          {faqs.map((faq) => (
            <motion.div key={faq.id} variants={stagger.item}>
              <FAQItem faq={faq} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}