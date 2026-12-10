import React from 'react';

export default function BrandLogo({ dark = false }) {
  const titleColor = dark ? '#FFFFFF' : '#121212';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <img
        src="/assets/images/client-dm-icon.png"
        alt="DigitoMedia Logo"
        className="h-[30px] sm:h-[34px] w-auto object-contain shrink-0 block"
      />
      <span
        className="font-serif text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] leading-none translate-y-[2px] inline-block"
        style={{ color: titleColor }}
      >
        DigitoMedia
      </span>
    </span>
  );
}
