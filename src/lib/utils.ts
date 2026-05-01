import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatPriceShort(price: number): string {
  if (price >= 1_000_000) return `Rp ${(price / 1_000_000).toFixed(1)}jt`
  if (price >= 1000) return `Rp ${(price / 1000).toFixed(0)}rb`
  return `Rp ${price}`
}

export function generateWhatsAppMessage(items: {
  name: string
  size: string
  quantity: number
  price: number
}[]): string {
  const lines = items.map(
    (item) =>
      `🌸 ${item.name} (${item.size}) × ${item.quantity} = Rp ${item.price.toLocaleString("id-ID")}`
  )
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  return `Halo FLORÈ by FOR! 🌿

Saya ingin memesan:

🌸 Detail Pesanan:
${lines.join("\n")}

💰 Total: Rp ${total.toLocaleString("id-ID")}

Mohon konfirmasi ketersediaan & rekening untuk pembayaran.
Terima kasih! ✿`
}

export function generateProductWhatsAppMessage(product: {
  name: string
}): string {
  return `Halo FLORÈ by FOR! 🌿

Saya tertarik dengan produk ini:

🌸 Detail Pesanan:
Produk  : ${product.name}
Ukuran  : [ukuran]
Warna   : [preferensi warna]
Qty     : [jumlah]

📅 Informasi Pengiriman:
Tanggal : [tanggal dibutuhkan]
Jam     : [jam dibutuhkan]

📝 Catatan Custom:
[catatan khusus jika ada]

Mohon konfirmasi ketersediaan.
Terima kasih! ✿`
}

export function getBadgeColor(badge: string): string {
  const map: Record<string, string> = {
    Terlaris: "bg-[#3D5A3E] text-white",
    Baru: "bg-[#C4A882] text-[#2C2416]",
    Custom: "bg-[#8B6F47] text-white",
    Ready: "bg-[#6B8F6C] text-white",
    PO: "bg-[#DDD5C8] text-[#2C2416]",
    Habis: "bg-[#E8E0D5] text-[#A89880]",
  }
  return map[badge] ?? "bg-[#EDE8DF] text-[#2C2416]"
}

export function getWhatsAppNumber(): string {
  return process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890";
}

export function getWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber();
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function getStockColor(status: string): string {
  const map: Record<string, string> = {
    Tersedia: "text-[#4A7C59]",
    "Hampir Habis": "text-[#C17B7B]",
    Habis: "text-[#A89880]",
    PO: "text-[#8B6F47]",
  }
  return map[status] ?? "text-[#6B5E4E]"
}
