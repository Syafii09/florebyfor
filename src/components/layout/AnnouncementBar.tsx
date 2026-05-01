"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "relative bg-[#3D5A3E] text-white py-2 px-4",
        "flex items-center justify-center"
      )}
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <p className="text-xs text-center">
        Free ongkir untuk pembelian di atas Rp 300.000
      </p>
      <button
        onClick={() => setVisible(false)}
        aria-label="Tutup pengumuman"
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}