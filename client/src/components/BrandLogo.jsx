import React, { useId } from 'react';

export default function BrandLogo({ dark = false }) {
  const uid = useId().replace(/:/g, '');
  const titleColor = dark ? '#FFFFFF' : '#121212';
  const dotColor = dark ? '#C084FC' : '#7C3AED';
  const starGradId = `dm-nexus-star-${uid}`;

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      {/* DM Nexus — Peak & Funnel Monogram */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        className="w-[30px] h-[30px] sm:w-[34px] sm:h-[34px] shrink-0 block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={starGradId} x1="35" y1="4" x2="44" y2="13" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#C026D3" />
          </linearGradient>
        </defs>
        <path
          d="M9.5 39.5V10.5C9.5 8.8 11.6 8 12.8 9.2L21.8 19.8L29 11C35.2 12.8 39.4 17.9 39.4 24.4C39.4 33 32.6 39.5 23.2 39.5H9.5Z"
          fill="none"
          stroke={titleColor}
          strokeWidth="5.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M39.5 4.2C39.9 6.9 41.1 8.1 43.8 8.5C41.1 8.9 39.9 10.1 39.5 12.8C39.1 10.1 37.9 8.9 35.2 8.5C37.9 8.1 39.1 6.9 39.5 4.2Z"
          fill={`url(#${starGradId})`}
        />
        <circle cx="21.8" cy="29.6" r="2.9" fill={dotColor} />
      </svg>

      <span
        className="font-serif text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] leading-none translate-y-[2px] inline-block"
        style={{ color: titleColor }}
      >
        DigitoMedia
      </span>
    </span>
  );
}
