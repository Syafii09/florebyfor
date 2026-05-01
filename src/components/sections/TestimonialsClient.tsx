"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Testimonial } from "@/types";

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } },
  item: {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

interface Props {
  testimonials: Testimonial[];
}

export default function TestimonialsClient({ testimonials }: Props) {
  const featured = testimonials.filter((t) => t.isFeatured);
  const rest = testimonials.filter((t) => !t.isFeatured);

  return (
    <section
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
          <p className="text-xs uppercase tracking-[0.25em] font-medium mb-4" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
            KATA MEREKA
          </p>
          <h2 className="font-playfair text-4xl lg:text-[52px] font-semibold leading-tight" style={{ color: "#2C2416" }}>
            Kebahagiaan Mereka
            <br />
            adalah Inspirasi Kami.
          </h2>
        </motion.div>

        {/* Featured review */}
        {featured[0] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 p-8 lg:p-10 rounded-sm bg-white relative overflow-hidden"
            style={{ border: "1px solid #DDD5C8" }}
          >
            <div
              className="absolute top-4 left-6 font-playfair text-[80px] leading-none select-none"
              style={{ color: "#3D5A3E", opacity: 0.1 }}
            >
              &ldquo;
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <Image
                  src={featured[0].productImage}
                  alt={featured[0].purchaseInfo}
                  width={160}
                  height={200}
                  className="rounded-sm img-warm"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="flex-1">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: featured[0].rating }).map((_, i) => (
                    <span key={i} style={{ color: "#C4A882" }}>⭐</span>
                  ))}
                </div>
                <blockquote
                  className="font-cormorant italic text-xl lg:text-2xl leading-relaxed mb-6"
                  style={{ color: "#2C2416" }}
                >
                  &ldquo;{featured[0].content}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  {featured[0].avatar && (
                    <Image
                      src={featured[0].avatar}
                      alt={featured[0].name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                      {featured[0].name}
                    </p>
                    <p className="text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                      {featured[0].purchaseInfo}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid */}
        <motion.div
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {rest.map((t) => (
            <motion.div
              key={t.id}
              variants={stagger.item}
              className="bg-white rounded-sm p-5"
              style={{ border: "1px solid #DDD5C8" }}
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} style={{ color: "#C4A882" }}>⭐</span>
                ))}
              </div>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
              >
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                {t.avatar && (
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                )}
                <div>
                  <p className="text-xs font-semibold" style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}>
                    {t.name}
                  </p>
                  <p className="text-[11px]" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                    {t.purchaseInfo}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}