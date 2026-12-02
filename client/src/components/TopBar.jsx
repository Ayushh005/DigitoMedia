import React from 'react';

export default function TopBar() {
  return (
    <div class="bg-surface-dark text-on-primary-container text-body-sm font-body-sm">
      <div class="max-w-7xl mx-auto px-6 lg:px-12 h-10 flex items-center justify-between">
        <div class="flex items-center gap-space-lg">
          <a class="flex items-center gap-space-xs text-on-primary-container hover:text-white transition-colors" href="tel:+1234567890">
            <span class="material-symbols-outlined text-[16px] text-neon-cyan">call</span>
            <span>+1 (234) 567-890</span>
          </a>
          <a class="flex items-center gap-space-xs text-on-primary-container hover:text-white transition-colors" href="mailto:hello@digitomedia.com">
            <span class="material-symbols-outlined text-[16px] text-coral-glow">mail</span>
            <span>hello@digitomedia.com</span>
          </a>
        </div>
        <div class="hidden md:flex items-center gap-space-md">
          <span class="inline-flex items-center gap-space-xs px-2.5 py-0.5 rounded-full bg-surface-dark-elevated text-neon-cyan font-label-md text-label-md">
            <span class="w-1.5 h-1.5 rounded-full bg-metric-positive animate-pulse"></span>
            AI ENGINE V3.2 LIVE
          </span>
          <span class="text-outline-variant">|</span>
          <span class="text-on-primary-container">Global Growth &amp; Performance Infrastructure</span>
        </div>
      </div>
    </div>
  );
}
