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
          className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] grid place-items-center cursor-pointer hover:border-[#121212] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <AuditLeadForm isModal />
      </div>
    </div>
  );
}
