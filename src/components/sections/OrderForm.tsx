"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const orderSchema = z.object({
  customerName: z.string().min(2, "Nama minimal 2 karakter"),
  phone: z.string().min(10, "Nomor WhatsApp minimal 10 digit"),
  email: z.string().email("Email tidak valid").optional().or(z.literal("")),
  orderType: z.string().min(1, "Pilih jenis pesanan"),
  productInterest: z.string().optional(),
  neededDate: z.string().min(1, "Pilih tanggal dibutuhkan"),
  deliveryMethod: z.enum(["Pickup", "Delivery"]),
  budgetRange: z.string().min(1, "Pilih estimasi budget"),
  message: z.string().min(10, "Ceritakan keinginanmu minimal 10 karakter"),
});

type OrderFormValues = z.infer<typeof orderSchema>;

const orderTypes = [
  "Hand Bouquet",
  "Flower Box",
  "Buket Wisuda",
  "Dried Flower",
  "Wedding",
  "Custom",
  "Lainnya",
];

const budgetRanges = [
  "< Rp 100.000",
  "Rp 100.000 s/d 250.000",
  "Rp 250.000 s/d 500.000",
  "Rp 500.000 s/d 1.000.000",
  "> Rp 1.000.000",
  "Custom (diskusi)",
];

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } },
  item: {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
  },
};

export default function OrderForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
  });

  const onSubmit = async (data: OrderFormValues) => {
    setLoading(true);
    // Simulate API call (replace with real Resend + Supabase integration)
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Order submitted:", data);
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: "#2C2416" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <p className="text-xs uppercase tracking-[0.25em] font-medium mb-4" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
              HUBUNGI KAMI
            </p>
            <h2 className="font-playfair text-4xl lg:text-[48px] font-semibold leading-tight mb-4" style={{ color: "#F7F4EF" }}>
              Mari Wujudkan
              <br />
              Buket Impianmu.
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              Tim FLORÈ siap membantu setiap langkahnya. Konsultasi gratis. Ceritakan imajinasimu dan kami yang wujudkan.
            </p>

            <div className="space-y-5 text-sm" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              {[
                { label: "WhatsApp", value: "+62 812-3456-7890" },
                { label: "Email", value: "hello@florebyfore.com" },
                { label: "Lokasi", value: "Kota Bandung, Indonesia" },
                { label: "Jam Operasional", value: "Senin - Sabtu: 08.00 - 20.00" },
                { label: "Same Day", value: "Order sebelum jam 10" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="text-[#3D5A3E] font-medium" style={{ minWidth: "100px" }}>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 p-8 rounded-sm"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center gap-4"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(74,124,89,0.2)" }}
                >
                  <CheckCircle className="w-8 h-8" style={{ color: "#4A7C59" }} />
                </div>
                <h3 className="font-playfair text-2xl font-semibold" style={{ color: "#F7F4EF" }}>
                  Pesanan Terkirim! ✿
                </h3>
                <p className="text-sm max-w-sm" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                  Terima kasih sudah memilih FLORÈ. Kami akan segera menghubungi
                  kamu via WhatsApp dalam 1x24 jam.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm underline mt-2"
                  style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}
                >
                  Kirim pesanan lagi
                </button>
              </motion.div>
            ) : (
              <motion.form
                variants={stagger.container}
                initial="hidden"
                animate="visible"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
              >
                <motion.div variants={stagger.item} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                      Nama lengkap *
                    </label>
                    <Input
                      {...register("customerName")}
                      placeholder="Nama kamu"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-sm rounded-sm"
                      style={{ fontFamily: "var(--font-lato)" }}
                    />
                    {errors.customerName && <p className="text-xs text-red-400 mt-1">{errors.customerName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                      Nomor WhatsApp *
                    </label>
                    <Input
                      {...register("phone")}
                      placeholder="08xxxxxxxxxx"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-sm rounded-sm"
                      style={{ fontFamily: "var(--font-lato)" }}
                    />
                    {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>}
                  </div>
                </motion.div>

                <motion.div variants={stagger.item}>
                  <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                    Email (opsional)
                  </label>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="email@contoh.com"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-sm rounded-sm"
                    style={{ fontFamily: "var(--font-lato)" }}
                  />
                </motion.div>

                <motion.div variants={stagger.item} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                      Jenis Pesanan *
                    </label>
                    <select
                      {...register("orderType")}
                      className="w-full px-3 py-2 text-sm rounded-sm bg-[#2C2416] border border-white/10 text-white"
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      <option value="">Pilih jenis...</option>
                      {orderTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.orderType && <p className="text-xs text-red-400 mt-1">{errors.orderType.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                      Tanggal Dibutuhkan *
                    </label>
                    <Input
                      {...register("neededDate")}
                      type="date"
                      className="bg-white/5 border-white/10 text-white/70 text-sm rounded-sm [&::-webkit-calendar-picker-indicator]:invert"
                      style={{ fontFamily: "var(--font-lato)" }}
                    />
                    {errors.neededDate && <p className="text-xs text-red-400 mt-1">{errors.neededDate.message}</p>}
                  </div>
                </motion.div>

                <motion.div variants={stagger.item} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                      Metode Pengiriman *
                    </label>
                    <select
                      {...register("deliveryMethod")}
                      className="w-full px-3 py-2 text-sm rounded-sm bg-[#2C2416] border border-white/10 text-white"
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      <option value="Pickup">Pickup</option>
                      <option value="Delivery">Delivery (area tertentu)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                      Estimasi Budget *
                    </label>
                    <select
                      {...register("budgetRange")}
                      className="w-full px-3 py-2 text-sm rounded-sm bg-[#2C2416] border border-white/10 text-white"
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      <option value="">Pilih budget...</option>
                      {budgetRanges.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    {errors.budgetRange && <p className="text-xs text-red-400 mt-1">{errors.budgetRange.message}</p>}
                  </div>
                </motion.div>

                <motion.div variants={stagger.item}>
                  <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                    Produk yang Diminati (opsional)
                  </label>
                  <Input
                    {...register("productInterest")}
                    placeholder="Contoh: Bouquet Rosé, Flower Box Pastel"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-sm rounded-sm"
                    style={{ fontFamily: "var(--font-lato)" }}
                  />
                </motion.div>

                <motion.div variants={stagger.item}>
                  <label className="block text-xs mb-1.5 font-medium" style={{ color: "#C4A882", fontFamily: "var(--font-lato)" }}>
                    Ceritakan Keinginanmu *
                  </label>
                  <Textarea
                    {...register("message")}
                    placeholder="Warna, jenis bunga, tema, untuk siapa, momen apa..."
                    rows={4}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-sm rounded-sm resize-none"
                    style={{ fontFamily: "var(--font-lato)" }}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
                </motion.div>

                <motion.div variants={stagger.item}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-sm text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ backgroundColor: "#8B6F47", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      "Kirim Pesanan ✿"
                    )}
                  </button>
                </motion.div>
              </motion.form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}