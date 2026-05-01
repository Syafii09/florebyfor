"use client";

import { useState, useEffect } from "react";

interface FloatingPetalsProps {
  count?: number;
  className?: string;
}

const COLORS = [
  "#C17B7B",
  "#E8B4B8",
  "#F5D7DA",
  "#D4A5A5",
  "#C4A882",
  "#6B8F6C",
];

function generatePetals(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${5 + Math.random() * 85}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${8 + Math.random() * 6}s`,
    size: 12 + Math.random() * 10,
    color: COLORS[i % COLORS.length],
  }));
}

export default function FloatingPetals({
  count = 6,
  className = "",
}: FloatingPetalsProps) {
  // Generate petals only on client to avoid SSR/hydration mismatch
  const [petals, setPetals] = useState<ReturnType<typeof generatePetals>>([]);

  useEffect(() => {
    setPetals(generatePetals(count));
  }, [count]);

  // Render placeholder petals during SSR to prevent layout shift
  if (petals.length === 0) return null;

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {petals.map((p) => (
        <svg
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
          }}
          viewBox="0 0 20 20"
          fill={p.color}
        >
          <ellipse cx="10" cy="10" rx="5" ry="9" />
        </svg>
      ))}
    </div>
  );
}