"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, generateWhatsAppMessage, getWhatsAppUrl, cn } from "@/lib/utils";
import type { Size } from "@/types";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();

  const handleWhatsApp = () => {
    const lines = items.map((item) => ({
      name: item.product.name,
      size: item.size,
      quantity: item.quantity,
      price: item.product.price,
    }));
    const msg = generateWhatsAppMessage(lines);
    window.open(getWhatsAppUrl(msg), "_blank");
  };

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0" style={{ backgroundColor: "#F7F4EF" }}>
        <SheetHeader className="px-6 py-5 border-b" style={{ borderColor: "#DDD5C8" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" style={{ color: "#3D5A3E" }} />
              <SheetTitle
                className="font-playfair text-xl font-bold italic"
                style={{ color: "#2C2416" }}
              >
                Keranjang
              </SheetTitle>
              {items.length > 0 && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF" }}
                >
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded hover:bg-[#EDE8DF] transition-colors"
            >
              <X className="w-4 h-4" style={{ color: "#6B5E4E" }} />
            </button>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: "#EDE8DF" }}>
              <ShoppingBag className="w-8 h-8" style={{ color: "#A89880" }} />
            </div>
            <div className="text-center">
              <p className="font-playfair text-lg font-semibold mb-1" style={{ color: "#2C2416" }}>
                Keranjang masih kosong
              </p>
              <p className="text-sm mb-6" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
                Temukan buket impianmu di katalog
              </p>
            </div>
            <Link
              href="/catalog"
              onClick={closeCart}
              className="inline-flex items-center px-5 py-2.5 rounded text-sm font-medium transition-all"
              style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
            >
              Lihat Katalog
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 p-3 rounded-sm"
                  style={{ backgroundColor: "#FFFFFF", border: "1px solid #DDD5C8" }}
                >
                  <div className="w-20 h-20 rounded-sm overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover img-warm"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-playfair text-sm font-semibold mb-0.5 truncate"
                      style={{ color: "#2C2416" }}
                    >
                      {item.product.name}
                    </p>
                    <p
                      className="text-xs mb-2"
                      style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
                    >
                      Ukuran: {item.size}
                    </p>
                    <p
                      className="font-playfair text-sm font-bold"
                      style={{ color: "#3D5A3E" }}
                    >
                      {formatPrice(item.product.price)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.product.id, item.size as Size)}
                      className="p-1 rounded hover:bg-[#EDE8DF]"
                    >
                      <X className="w-3.5 h-3.5" style={{ color: "#A89880" }} />
                    </button>
                    <div
                      className="flex items-center gap-1 rounded"
                      style={{ border: "1px solid #DDD5C8" }}
                    >
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size as Size, item.quantity - 1)}
                        className="p-1 hover:bg-[#EDE8DF] transition-colors"
                      >
                        <Minus className="w-3 h-3" style={{ color: "#6B5E4E" }} />
                      </button>
                      <span
                        className="w-6 text-center text-sm font-medium"
                        style={{ color: "#2C2416", fontFamily: "var(--font-lato)" }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size as Size, item.quantity + 1)}
                        className="p-1 hover:bg-[#EDE8DF] transition-colors"
                      >
                        <Plus className="w-3 h-3" style={{ color: "#6B5E4E" }} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t space-y-4" style={{ borderColor: "#DDD5C8" }}>
              <div className="flex items-center justify-between">
                <span
                  className="text-sm font-medium"
                  style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
                >
                  Subtotal
                </span>
                <span
                  className="font-playfair text-xl font-bold"
                  style={{ color: "#2C2416" }}
                >
                  {formatPrice(total)}
                </span>
              </div>
              <p
                className="text-xs"
                style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}
              >
                *Bel termasuk ongkir (dihitung saat konfirmasi)
              </p>
              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-3 rounded text-sm font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#25D366", color: "#FFFFFF", fontFamily: "var(--font-lato)" }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Checkout via WhatsApp
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}