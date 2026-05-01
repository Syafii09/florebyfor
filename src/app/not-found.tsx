import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: "#F7F4EF" }}
      >
        <div className="text-center max-w-md">
          {/* Botanical ornament */}
          <div className="flex justify-center mb-8">
            <svg viewBox="0 0 120 80" className="w-32 h-20" fill="#3D5A3E" opacity="0.4">
              <path d="M60 75 Q30 60 10 30 Q30 10 60 5 Q90 10 110 30 Q90 60 60 75Z" />
              <line x1="60" y1="75" x2="60" y2="5" stroke="#3D5A3E" strokeWidth="1" opacity="0.3" />
            </svg>
          </div>

          <p
            className="text-xs uppercase tracking-[0.25em] font-medium mb-4"
            style={{ color: "#8B6F47", fontFamily: "var(--font-lato)" }}
          >
            404 | Halaman Tidak Ditemukan
          </p>

          <h1
            className="font-playfair text-4xl lg:text-5xl font-bold italic mb-4"
            style={{ color: "#2C2416" }}
          >
            Sepertinya
            <br />
            Bunga ini
            <br />
            <span style={{ color: "#3D5A3E" }}>Sudah Layu.</span>
          </h1>

          <p
            className="text-base mb-8"
            style={{ color: "#6B5E4E", fontFamily: "var(--font-lato)" }}
          >
            Halaman yang kamu cari tidak ditemukan. Mungkin sudah dipetik
            atau belum kami tanam di sini.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 rounded text-sm font-medium transition-all hover:opacity-90"
              style={{ backgroundColor: "#3D5A3E", color: "#F7F4EF", fontFamily: "var(--font-lato)" }}
            >
              Kembali ke Home
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center px-6 py-3 rounded text-sm font-medium border transition-all"
              style={{ borderColor: "#3D5A3E", color: "#3D5A3E", fontFamily: "var(--font-lato)" }}
            >
              Lihat Katalog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}