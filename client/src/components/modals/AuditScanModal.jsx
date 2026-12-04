import React, { useState } from 'react';
import { X, ArrowRight, AlertTriangle } from 'lucide-react';

const GOALS = ['SEO Traffic', 'PPC ROAS', 'GEO & ChatGPT', 'Web Speed', 'Leads & Sales'];

export default function AuditScanModal({ isOpen, onClose }) {
  const [modalUrl, setModalUrl] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('SEO Traffic');
  const [auditScanning, setAuditScanning] = useState(false);
  const [auditDone, setAuditDone] = useState(false);

  if (!isOpen) return null;

  const handleRunScan = (e) => {
    e?.preventDefault();
    if (!modalUrl) return;
    setAuditScanning(true);
    setAuditDone(false);

    setTimeout(() => {
      setAuditScanning(false);
      setAuditDone(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-[rgba(18,18,18,0.38)] backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-[960px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.14)] rounded-[24px] overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-white border border-[rgba(18,18,18,0.12)] text-[#121212] grid place-items-center cursor-pointer hover:border-[#121212] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Pane: Interactive Goal & Domain Audit Box */}
        <div className="p-6 sm:p-9 flex flex-col justify-between bg-[#F8F8F6]">
          <div>
            <h3 className="font-serif font-normal text-[28px] sm:text-[32px] leading-[1.1] tracking-[-0.02em] text-[#121212] pr-8 m-0">
              Start with a free audit of your website
            </h3>
            <p className="font-sans text-[14.5px] text-[#66665F] mt-2 mb-5">
              DigitoMedia scans your rankings, Core Web Vitals speed &amp; AI citations—and shows what to fix first.
            </p>

            <div className="bg-white border border-[rgba(18,18,18,0.12)] rounded-[18px] p-4 space-y-3.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-[7px] bg-[#7C3AED] text-white font-serif text-[13px] grid place-items-center shrink-0">
                  D
                </span>
                <span className="font-sans text-[14px] font-medium text-[#121212]">
                  What do you want DigitoMedia to grow?
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSelectedGoal(g)}
                    className={`px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium border cursor-pointer transition-colors ${
                      selectedGoal === g
                        ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                        : 'bg-white text-[#3A3A36] border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.32)]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <form onSubmit={handleRunScan} className="flex items-center gap-2 pt-2 border-t border-[rgba(18,18,18,0.08)]">
                <input
                  type="url"
                  required
                  value={modalUrl}
                  onChange={(e) => setModalUrl(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="flex-1 min-w-0 py-2 px-1 bg-transparent border-0 text-[14.5px] text-[#121212] placeholder-[#6F6F68] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={auditScanning || !modalUrl}
                  className="w-9 h-9 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white grid place-items-center border-0 cursor-pointer shrink-0 disabled:opacity-40"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {auditScanning && (
              <div className="mt-4 p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.1)] space-y-2">
                <div className="flex justify-between font-mono text-[11px] text-[#121212]">
                  <span>SCANNING {selectedGoal.toUpperCase()} SIGNALS...</span>
                  <span>82%</span>
                </div>
                <div className="w-full h-1.5 bg-[#F0EFEA] rounded-full overflow-hidden">
                  <div className="h-1.5 bg-[#7C3AED] w-4/5 animate-pulse rounded-full" />
                </div>
              </div>
            )}

            {auditDone && (
              <div className="mt-4 p-4 rounded-[16px] bg-white border border-[rgba(18,18,18,0.14)] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[rgba(18,18,18,0.08)]">
                  <span className="font-sans text-[13px] font-semibold text-[#121212] truncate max-w-[200px]">
                    {modalUrl}
                  </span>
                  <span className="px-2 py-0.5 rounded-[5px] bg-[#7C3AED] text-white font-mono text-[11px] font-semibold">
                    SCORE: 68/100
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded-[10px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)]">
                    <span className="font-mono text-[9.5px] text-[#6F6F68] block">SERP INDEX</span>
                    <span className="font-sans text-[12px] font-semibold text-[#B45309]">Needs Tuning</span>
                  </div>
                  <div className="p-2 rounded-[10px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)]">
                    <span className="font-mono text-[9.5px] text-[#6F6F68] block">GEO CITATIONS</span>
                    <span className="font-sans text-[12px] font-semibold text-[#B3261E]">Low (14%)</span>
                  </div>
                  <div className="p-2 rounded-[10px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)]">
                    <span className="font-mono text-[9.5px] text-[#6F6F68] block">CWV SPEED</span>
                    <span className="font-sans text-[12px] font-semibold text-[#0E9F6E]">1.2s</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-[12px] text-[#3A3A36]">
                  <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>
                    Missing Generative Engine schema for <b>{selectedGoal}</b>—blocking ChatGPT &amp; Gemini visibility.
                  </span>
                </div>

                <a
                  href="#audit-form"
                  onClick={onClose}
                  className="kx-btn w-full justify-between"
                >
                  <span>Claim Full Remediation Plan</span>
                  <span className="kx-ar"><ArrowRight className="w-4 h-4" /></span>
                </a>
              </div>
            )}
          </div>

          <a
            href="#audit-form"
            onClick={onClose}
            className="inline-block mt-5 font-sans text-[13.5px] font-medium text-[#3A3A36] underline underline-offset-4 hover:text-[#121212]"
          >
            or schedule a consultation call →
          </a>
        </div>

        {/* Right Pane: Sample Preview & 3 Numbered Steps */}
        <div className="hidden md:flex flex-col justify-center gap-4 p-8 bg-[#F0EFEA] border-l border-[rgba(18,18,18,0.08)]">
          <span className="self-start font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#66665F] border border-[rgba(18,18,18,0.12)] rounded-full px-3 py-1">
            BUILT BY DIGITOMEDIA · SAMPLE AUDIT
          </span>

          <div className="rounded-[14px] overflow-hidden border border-[rgba(18,18,18,0.1)] bg-white">
            <img
              src="/assets/images/4.png"
              alt="DigitoMedia SEO Growth Sample"
              className="w-full h-[180px] object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>

          <ol className="list-none p-0 m-0 space-y-2.5">
            <li className="flex items-start gap-3 p-3 rounded-[12px] bg-white border border-[rgba(18,18,18,0.1)]">
              <i className="w-6 h-6 rounded-full bg-[#7C3AED] text-white font-mono text-[11px] font-bold not-italic grid place-items-center shrink-0">
                1
              </i>
              <div>
                <b className="block font-sans text-[13.5px] text-[#121212]">Free audit</b>
                <span className="font-sans text-[12px] text-[#66665F]">
                  Your search score &amp; speed fixes that matter
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-[12px] bg-white/70 border border-[rgba(18,18,18,0.07)]">
              <i className="w-6 h-6 rounded-full bg-white text-[#3A3A36] border border-[rgba(18,18,18,0.12)] font-mono text-[11px] font-bold not-italic grid place-items-center shrink-0">
                2
              </i>
              <div>
                <b className="block font-sans text-[13.5px] text-[#121212]">Custom SEO &amp; PPC Plan</b>
                <span className="font-sans text-[12px] text-[#66665F]">
                  Keywords, ad strategy &amp; GEO schema mapped
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-[12px] bg-white/70 border border-[rgba(18,18,18,0.07)]">
              <i className="w-6 h-6 rounded-full bg-white text-[#3A3A36] border border-[rgba(18,18,18,0.12)] font-mono text-[11px] font-bold not-italic grid place-items-center shrink-0">
                3
              </i>
              <div>
                <b className="block font-sans text-[13.5px] text-[#121212]">Predictable Pipeline</b>
                <span className="font-sans text-[12px] text-[#66665F]">
                  +240% organic traffic &amp; 4.8x paid ROAS
                </span>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
