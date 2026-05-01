"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#F7F4EF] flex items-center justify-center">
      {/* Botanical SVG background ornament */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
        <svg viewBox="0 0 400 400" className="w-96 h-96" fill="#3D5A3E">
          <path d="M200 50 Q150 100 180 150 Q130 170 160 220 Q120 240 150 290 Q140 340 200 370 Q260 340 250 290 C280 240 320 220 270 200 Q300 170 250 150 Q280 100 200 50Z" opacity="0.5" />
          <circle cx="200" cy="200" r="80" fill="none" stroke="#3D5A3E" strokeWidth="1" opacity="0.3" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="#3D5A3E" strokeWidth="0.5" opacity="0.2" />
        </svg>
      </div>

      {/* Petal growing animation */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Leaf ornament */}
        <div className="animate-petal-grow">
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="#3D5A3E">
            <path d="M60 75 Q30 60 10 30 Q30 10 60 5 Q90 10 110 30 Q90 60 60 75Z" opacity="0.8" />
            <line x1="60" y1="75" x2="60" y2="5" stroke="#3D5A3E" strokeWidth="1" opacity="0.4" />
          </svg>
        </div>

        {/* Logo */}
        <div className="flex flex-col items-center gap-1 animate-petal-grow" style={{ animationDelay: "0.2s" }}>
          <span
            className="font-playfair text-5xl font-bold italic"
            style={{ color: "#2C2416", letterSpacing: "-0.02em" }}
          >
            FLORÈ
          </span>
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
            by FOR
          </span>
        </div>

        {/* Petal dots growing */}
        <div className="flex gap-2 animate-petal-grow" style={{ animationDelay: "0.4s" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: "#8B6F47",
                opacity: 0.6,
                animation: `petal-grow 0.4s ease forwards`,
                animationDelay: `${0.5 + i * 0.1}s`,
                transform: "scale(0)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}