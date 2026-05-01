import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const orderSchema = z.object({
  customerName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  orderType: z.string(),
  productInterest: z.string().optional().or(z.literal("")),
  neededDate: z.string(),
  deliveryMethod: z.enum(["Pickup", "Delivery"]),
  budgetRange: z.string(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = orderSchema.parse(body);

    // ── 1. Insert to Supabase (orders table) ───────────────────
    let supabaseError: string | null = null;

    if (supabase) {
      const { error } = await supabase.from("orders").insert({
        customer_name: data.customerName,
        phone: data.phone,
        email: data.email || null,
        order_type: data.orderType,
        product_interest: data.productInterest || null,
        needed_date: data.neededDate,
        delivery_method: data.deliveryMethod,
        budget_range: data.budgetRange,
        message: data.message,
        status: "pending",
      });

      if (error) {
        supabaseError = error.message;
        console.error("[FLORÈ Order] Supabase insert error:", error);
      }
    } else {
      // Dev fallback: log to console when Supabase is not configured
      console.log("[FLORÈ Order] Supabase not configured — logging order locally:");
      console.log("  Customer:", data.customerName);
      console.log("  Phone   :", data.phone);
      console.log("  Type    :", data.orderType);
      console.log("  Date    :", data.neededDate);
      console.log("  Message :", data.message);
    }

    // ── 2. Send confirmation email via Resend ───────────────────
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(process.env.RESEND_API_KEY);

        const htmlBody = buildOrderEmailHtml(data);

        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "FLORÈ Orders <orders@florebyfore.com>",
          to: "hello@florebyfore.com",
          replyTo: data.email || undefined,
          subject: `🌸 New Order dari ${data.customerName} — ${data.orderType}`,
          html: htmlBody,
        });

        console.log("[FLORÈ Order] Email sent successfully.");
      } catch (emailError) {
        // Non-fatal: don't fail the order if email fails
        console.error("[FLORÈ Order] Resend email error:", emailError);
      }
    } else {
      console.log("[FLORÈ Order] RESEND_API_KEY not set — skipping email.");
    }

    // ── 3. Respond to client ───────────────────────────────────
    if (supabaseError) {
      return NextResponse.json(
        {
          success: false,
          message: "Pesanan tersimpan tapi gagal sync ke database. Kami akan tetap menghubungi kamu.",
        },
        { status: 207 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Pesanan berhasil dikirim ✿" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[FLORÈ Order] Fatal error:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan. Silakan coba lagi." },
      { status: 400 }
    );
  }
}

function buildOrderEmailHtml(data: z.infer<typeof orderSchema>): string {
  const deliveryLabel = data.deliveryMethod === "Pickup" ? "📍 Pickup" : "🚚 Delivery";

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: 'Segoe UI', Helvetica, Arial, sans-serif; color: #2C2416; background: #F7F4EF; margin: 0; padding: 20px; }
    .card { background: #fff; border-radius: 8px; padding: 32px; max-width: 560px; margin: auto; border: 1px solid #EDE8DF; }
    .header { text-align: center; margin-bottom: 24px; }
    .logo { font-size: 28px; font-weight: 700; color: #3D5A3E; letter-spacing: 0.05em; }
    .tagline { color: #8B6F47; font-size: 13px; margin-top: 4px; }
    .section { margin-bottom: 20px; border-bottom: 1px solid #EDE8DF; padding-bottom: 16px; }
    .section:last-child { border: none; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: #A89880; margin-bottom: 4px; }
    .value { font-size: 15px; color: #2C2416; }
    .message-box { background: #F7F4EF; border-radius: 6px; padding: 12px; font-size: 14px; line-height: 1.6; white-space: pre-wrap; }
    .badge { display: inline-block; background: #3D5A3E; color: #F7F4EF; border-radius: 4px; padding: 4px 10px; font-size: 12px; font-weight: 600; }
    .footer { text-align: center; margin-top: 24px; font-size: 12px; color: #A89880; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="logo">FLORÈ by FOR</div>
      <div class="tagline">Bloomed with Love, Crafted for You.</div>
    </div>

    <div class="badge">🛒 Pesanan Baru</div>

    <div class="section">
      <div class="label">Nama Pelanggan</div>
      <div class="value">${escapeHtml(data.customerName)}</div>
    </div>

    <div class="section">
      <div class="label">Kontak</div>
      <div class="value">
        📱 ${escapeHtml(data.phone)}<br/>
        ${data.email ? `📧 ${escapeHtml(data.email)}` : ""}
      </div>
    </div>

    <div class="section">
      <div class="label">Detail Pesanan</div>
      <div class="value">
        <strong>Jenis:</strong> ${escapeHtml(data.orderType)}<br/>
        <strong>Tanggal Dibutuhkan:</strong> ${escapeHtml(data.neededDate)}<br/>
        <strong>Metode:</strong> ${deliveryLabel}<br/>
        ${data.productInterest ? `<strong>Produk Diminati:</strong> ${escapeHtml(data.productInterest)}<br/>` : ""}
        <strong>Budget:</strong> ${escapeHtml(data.budgetRange)}
      </div>
    </div>

    <div class="section">
      <div class="label">Pesan dari Pelanggan</div>
      <div class="message-box">${escapeHtml(data.message)}</div>
    </div>

    <div class="footer">
      🌿 FLORÈ by FOR — Bloomed with Love, Crafted for You.<br/>
      Diterima via website · ${new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
