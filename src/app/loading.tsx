import FloatingWA from "@/components/shared/FloatingWA";

export default function Loading() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: "#F7F4EF" }}
    >
      {/* Botanical flower spinner */}
      <div className="relative w-16 h-16">
        <svg viewBox="0 0 64 64" className="w-full h-full animate-spin" style={{ animationDuration: "3s" }}>
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="#3D5A3E" opacity="0.8" transform="rotate(0 32 32)" />
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="#3D5A3E" opacity="0.8" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="#3D5A3E" opacity="0.8" transform="rotate(120 32 32)" />
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="#3D5A3E" opacity="0.8" transform="rotate(180 32 32)" />
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="#3D5A3E" opacity="0.8" transform="rotate(240 32 32)" />
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="#3D5A3E" opacity="0.8" transform="rotate(300 32 32)" />
          <circle cx="32" cy="32" r="8" fill="#C4A882" />
        </svg>
      </div>
      <p
        className="font-playfair text-lg italic"
        style={{ color: "#3D5A3E" }}
      >
        Memuat...
      </p>
      <FloatingWA />
    </div>
  );
}
