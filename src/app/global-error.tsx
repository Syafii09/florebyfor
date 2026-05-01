"use client";

import { useEffect } from "react";
import Link from "next/link";
import FloatingWA from "@/components/shared/FloatingWA";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col">
        <div
          className="flex-1 flex items-center justify-center px-4"
          style={{ backgroundColor: "#F7F4EF" }}
        >
          <div className="max-w-md w-full text-center space-y-6">
            {/* Botanical illustration */}
            <div className="w-24 h-24 mx-auto">
              <svg viewBox="0 0 96 96" className="w-full h-full">
                <ellipse cx="48" cy="24" rx="12" ry="20" fill="#3D5A3E" opacity="0.6" transform="rotate(0 48 48)" />
                <ellipse cx="48" cy="24" rx="12" ry="20" fill="#3D5A3E" opacity="0.6" transform="rotate(60 48 48)" />
                <ellipse cx="48" cy="24" rx="12" ry="20" fill="#3D5A3E" opacity="0.6" transform="rotate(120 48 48)" />
                <ellipse cx="48" cy="24" rx="12" ry="20" fill="#3D5A3E" opacity="0.6" transform="rotate(180 48 48)" />
                <ellipse cx="48" cy="24" rx="12" ry="20" fill="#3D5A3E" opacity="0.6" transform="rotate(240 48 48)" />
                <ellipse cx="48" cy="24" rx="12" ry="20" fill="#3D5A3E" opacity="0.6" transform="rotate(300 48 48)" />
                <circle cx="48" cy="48" r="10" fill="#C4A882" />
                <line x1="48" y1="58" x2="48" y2="88" stroke="#3D5A3E" strokeWidth="2" stroke-linecap="round" opacity="0.4" />
              </svg>
            </div>

            <h1
              className="font-playfair text-4xl font-bold"
              style={{ color: "#2C2416" }}
            >
              Oops, Something Went Wrong
            </h1>

            <p
              className="text-sm leading-relaxed"
              style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
            >
              Maaf, terjadi kesalahan tak terduga. Tim FLORÈ sudah diberitahu dan akan segera memperbaikinya.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={reset}
                className="inline-flex items-center px-6 py-3 rounded text-sm font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
              >
                Coba Lagi
              </button>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 rounded text-sm font-medium border transition-all hover:opacity-90"
                style={{ borderColor: "#3D5A3E", color: "#3D5A3E", fontFamily: "var(--font-lato)" }}
              >
                Halaman Utama
              </Link>
            </div>

            {process.env.NODE_ENV === "development" && (
              <details className="text-left mt-6">
                <summary className="text-xs cursor-pointer" style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}>
                  Error details (development only)
                </summary>
                <pre className="text-xs mt-2 p-3 rounded overflow-auto" style={{ backgroundColor: "#EDE8DF", color: "#6B5E4E" }}>
                  {error.message}
                  {error.stack}
                </pre>
              </details>
            )}
          </div>
        </div>
        <FloatingWA />
      </body>
    </html>
  );
}
