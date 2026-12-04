import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/1234567890?text=Hello%20DigitoMedia,%20I%20would%20like%20to%20discuss%20scaling%20our%20growth"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 w-11 h-11 sm:w-auto sm:h-12 px-0 sm:px-4 rounded-full bg-[#121212] text-white border border-[rgba(255,255,255,0.16)] inline-flex items-center justify-center gap-2.5 z-40 text-decoration-none hover:bg-black transition-colors shadow-lg"
      title="Chat with DigitoMedia Strategist on WhatsApp"
    >
      <MessageCircle className="w-4 h-4 text-[#F472B6]" />
      <span className="font-sans text-[13px] font-medium hidden sm:inline">Ask DigitoMedia</span>
    </a>
  );
}
