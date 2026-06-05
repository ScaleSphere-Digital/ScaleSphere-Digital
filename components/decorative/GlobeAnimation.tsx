"use client";
import Image from "next/image";

export default function GlobeAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Radial glow behind globe */}
      <div
        className="absolute inset-0 animate-pulse-glow"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(30,207,196,0.18) 0%, rgba(30,207,196,0.06) 50%, transparent 80%)",
        }}
        aria-hidden
      />

      {/* Outer orbital ring */}
      <div
        className="absolute w-[420px] h-[420px] border border-dashed border-teal/20 rounded-full animate-spin-slow"
        aria-hidden
      />
      {/* Inner orbital ring */}
      <div
        className="absolute w-[300px] h-[300px] border border-dashed border-teal/15 rounded-full animate-spin-reverse"
        aria-hidden
      />

      {/* Equator ellipse */}
      <div
        className="absolute"
        style={{ width: 320, height: 90 }}
        aria-hidden
      >
        <svg viewBox="0 0 320 90" width="320" height="90">
          <ellipse
            cx="160"
            cy="45"
            rx="158"
            ry="43"
            fill="none"
            stroke="#1ecfc4"
            strokeWidth="1"
            strokeDasharray="6 8"
            opacity="0.2"
          />
        </svg>
      </div>

      {/* Logo icon */}
      <div className="relative z-10 w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64">
        <Image
          src="/images/ScaleSphere_logo_T.png"
          alt="ScaleSphere Digital"
          fill
          className="object-contain drop-shadow-[0_0_40px_rgba(30,207,196,0.4)]"
          priority
        />
      </div>

      {/* Corner coordinate decorations */}
      {["-top-4 -left-4", "-top-4 -right-4", "-bottom-4 -left-4", "-bottom-4 -right-4"].map(
        (pos, i) => (
          <span
            key={i}
            className={`absolute ${pos} text-teal/30 text-xs font-mono`}
            aria-hidden
          >
            {["51.5°N", "0.1°W", "51.4°N", "0.2°E"][i]}
          </span>
        )
      )}
    </div>
  );
}
