"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center px-4"
      style={{ backgroundColor: "#F7F4EF" }}
    >
      <div className="max-w-sm w-full text-center space-y-5">
        <div className="text-6xl">🌸</div>
        <h2 className="font-playfair text-2xl font-semibold" style={{ color: "#2C2416" }}>
          Halaman Tidak Ditemukan
        </h2>
        <p className="text-sm" style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}>
          Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={reset}
            className="px-5 py-2.5 rounded text-sm font-medium"
            style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
          >
            Coba Lagi
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded text-sm font-medium border"
            style={{ borderColor: "#3D5A3E", color: "#3D5A3E", fontFamily: "var(--font-lato)" }}
          >
            ← Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}