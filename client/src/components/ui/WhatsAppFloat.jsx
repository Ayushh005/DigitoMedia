import React from 'react';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 flex flex-col items-center gap-3 z-40">
      {/* WhatsApp Floating Circle Button */}
      <a
        href="https://wa.me/918320368785?text=Hello%20DigitoMedia,%20I%20would%20like%20to%20discuss%20scaling%20our%20growth"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+91 83203 68785)"
        title="Chat with DigitoMedia on WhatsApp (+91 83203 68785)"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white grid place-items-center shadow-lg hover:scale-105 transition-transform text-decoration-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-6 h-6 block" aria-hidden="true">
          <path
            fill="#FFFFFF"
            d="M16 4.5C9.65 4.5 4.5 9.65 4.5 16c0 2.09.56 4.13 1.62 5.91L4.6 27.4l5.64-1.48A11.44 11.44 0 0 0 16 27.5c6.35 0 11.5-5.15 11.5-11.5S22.35 4.5 16 4.5zm0 20.9c-1.8 0-3.57-.49-5.11-1.41l-.37-.22-3.35.88.89-3.26-.24-.38A9.4 9.4 0 0 1 6.6 16c0-5.19 4.21-9.4 9.4-9.4s9.4 4.21 9.4 9.4-4.21 9.4-9.4 9.4zm5.16-7.03c-.28-.14-1.67-.82-1.93-.92-.26-.09-.45-.14-.64.14-.19.28-.73.92-.89 1.11-.16.19-.33.21-.61.07-.28-.14-1.2-.44-2.28-1.41-.84-.75-1.41-1.68-1.58-1.96-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.36s1.01 2.74 1.15 2.93c.14.19 1.99 3.04 4.82 4.26.67.29 1.2.46 1.61.59.67.21 1.29.18 1.77.11.54-.08 1.67-.68 1.9-1.34.23-.66.23-1.22.16-1.34-.07-.12-.26-.19-.54-.33z"
          />
        </svg>
      </a>

      {/* Instagram Floating Circle Button */}
      <a
        href="https://www.instagram.com/digitomedia.co?cnvx=eDBoejcyeXc2bDlh&utm_source=qr"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow DigitoMedia on Instagram"
        title="Follow DigitoMedia on Instagram"
        className="w-12 h-12 rounded-full text-white grid place-items-center shadow-lg hover:scale-105 transition-transform text-decoration-none"
        style={{
          background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 block" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>
    </div>
  );
}
