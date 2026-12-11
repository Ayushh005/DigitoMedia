import React from 'react';
import { X } from 'lucide-react';
import AuditLeadForm from '../forms/AuditLeadForm';

export default function ContactLeadModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-3 sm:p-6 bg-[rgba(18,18,18,0.4)] backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-[660px] my-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form modal"
          className="absolute right-4 top-4 z-10 p-1.5 bg-transparent border-0 text-white/80 hover:text-white cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <AuditLeadForm isModal />
      </div>
    </div>
  );
}
