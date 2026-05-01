"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <div
      className="min-h-[60vh] flex items-center justify-center px-4"
      style={{ backgroundColor: "#F7F4EF" }}
    >
      <div className="max-w-sm w-full text-center space-y-5">
        {/* Sad flower illustration */}
        <div className="text-6xl">🌸</div>

        <h2
          className="font-playfair text-2xl font-semibold"
          style={{ color: "#2C2416" }}
        >
          Halaman Tidak Ditemukan
        </h2>

        <p
          className="text-sm leading-relaxed"
          style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
        >
          {error.message?.includes("NEXT_NOT_FOUND")
            ? "Halaman yang kamu cari tidak tersedia atau sudah dipindahkan."
            : "Terjadi kesalahan saat memuat halaman ini."}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center px-5 py-2.5 rounded text-sm font-medium transition-all hover:opacity-90"
            style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
          >
            Coba Lagi
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded text-sm font-medium border transition-all hover:opacity-90"
            style={{ borderColor: "#3D5A3E", color: "#3D5A3E", fontFamily: "var(--font-lato)" }}
          >
            ← Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}