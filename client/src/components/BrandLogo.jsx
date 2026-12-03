import React from 'react';

export default function BrandLogo({ dark = false }) {
  const titleColor = dark ? '#FFFFFF' : '#121212';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      {/* Client Official Logo Mark (Transparent RGBA) */}
      <img
        src="/assets/images/client-logo-icon.png"
        alt="DigitoMedia Logo"
        className="h-[28px] sm:h-[32px] w-auto object-contain shrink-0 block"
        onError={(e) => {
          e.target.src = '/assets/images/logo2.png';
        }}
      />

      <span
        className="font-serif text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] leading-none translate-y-[2px] inline-block"
        style={{ color: titleColor }}
      >
        DigitoMedia
      </span>

      {/*
      === PREVIOUS CUSTOM KINETIC ASCENT SVG LOGO (Commented out — ready to restore anytime) ===
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="2 2 36 36"
        className="w-8 h-8 shrink-0 block"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="36" height="36" rx="9" fill={dark ? '#F8F8F6' : '#121212'} />
        <rect x="10" y="18" width="4.2" height="12" rx="2.1" fill={dark ? '#121212' : '#FFFFFF'} opacity="0.55" />
        <rect x="17" y="13" width="4.2" height="17" rx="2.1" fill={dark ? '#121212' : '#FFFFFF'} opacity="0.85" />
        <path
          d="M24 10.5c3.8 1.2 6.5 4.8 6.5 9.5s-2.7 8.3-6.5 9.5v-4.3c1.6-.9 2.5-2.8 2.5-5.2s-.9-4.3-2.5-5.2v-4.3z"
          fill={dark ? '#121212' : '#FFFFFF'}
        />
        <circle cx="12.1" cy="12.5" r="2.6" fill="#D4FF00" />
      </svg>
      */}
    </span>
  );
}
