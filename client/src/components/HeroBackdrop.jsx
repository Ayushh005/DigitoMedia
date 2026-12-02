import React from 'react';

export default function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Top Indigo & Violet Atmospheric Glow on Obsidian Black */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 55% at 50% 0%, rgba(124, 58, 237, 0.28) 0%, rgba(67, 56, 202, 0.14) 45%, rgba(14, 14, 15, 0) 80%)',
        }}
      />

      {/* Left Soft Atmospheric Halo */}
      <div
        className="absolute -top-20 -left-24 w-[440px] h-[440px] rounded-full blur-3xl opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(99, 102, 241, 0) 70%)',
        }}
      />

      {/* Right Soft Indigo/Emerald Halo */}
      <div
        className="absolute top-12 -right-20 w-[460px] h-[460px] rounded-full blur-3xl opacity-50"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.26) 0%, rgba(192, 38, 211, 0.14) 45%, rgba(14, 14, 15, 0) 75%)',
        }}
      />

      {/* Crisp Light Architectural Grid Masked Softly at Edges */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.065) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 30%, #000 35%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 80% 75% at 50% 30%, #000 35%, transparent 100%)',
        }}
      />

      {/* Concentric Orbital Rings Behind Headline (Clean Lines, Zero Dots) */}
      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[54%] w-[980px] max-w-none opacity-75"
        viewBox="0 0 980 560"
        fill="none"
      >
        <circle cx="490" cy="280" r="190" stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" />
        <circle cx="490" cy="280" r="290" stroke="rgba(255,255,255,0.055)" />
        <circle cx="490" cy="280" r="410" stroke="rgba(167,139,250,0.1)" strokeDasharray="6 8" />
      </svg>

      {/* Bottom Seamless Fade into Obsidian Black Hero Edge */}
      <div
        className="absolute inset-x-0 bottom-0 h-24"
        style={{
          background: 'linear-gradient(to bottom, rgba(14, 14, 15, 0), #0E0E0F)',
        }}
      />
    </div>
  );
}
