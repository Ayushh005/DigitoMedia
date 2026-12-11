import React, { useState } from 'react';
import { ArrowRight, Clock, BookOpen, Briefcase, Sparkles, X } from 'lucide-react';
import HeroBackdrop from '../components/ui/HeroBackdrop';
import TrainingWaitlistForm from '../components/forms/TrainingWaitlistForm';

export default function TrainingComingSoonPage({ onNavigate }) {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const highlights = [
    {
      num: '01',
      icon: BookOpen,
      title: 'Practical SEO & AI Search Training',
      desc: 'Learn keyword research, technical site audits, Google Maps ranking, AEO, and GEO inside real tools instead of outdated slides.',
    },
    {
      num: '02',
      icon: Sparkles,
      title: 'Google Ads, Meta Ads & Social Campaigns',
      desc: 'Understand how real client ad budgets, creatives, targeting, and conversion tracking work day-to-day.',
    },
    {
      num: '03',
      icon: Briefcase,
      title: 'Guided Agency Internship Projects',
      desc: 'Work alongside DigitoMedia strategists on practical assignments and build measurable portfolio case work.',
    },
  ];

  return (
    <div className="bg-[#F8F8F6] text-[#121212]">
      {/* Obsidian Black Editorial Coming Soon Hero */}
      <section className="relative bg-[#0E0E0F] text-white overflow-hidden pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-white/10">
        <HeroBackdrop />
        <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/20 font-mono text-[11px] uppercase tracking-[0.08em] text-[#E6E6E0] mb-6">
            <Clock className="w-3.5 h-3.5 text-[#C4B5FD]" />
            <span>DIGITOMEDIA ACADEMY · COMING SOON</span>
          </div>

          <h1 className="font-serif font-normal text-[clamp(34px,5.6vw,68px)] leading-[1.06] tracking-[-0.025em] text-white m-0">
            Training &amp; Internship{' '}
            <em className="kx-hero-shine-dark not-italic inline-block">Coming Soon</em>
          </h1>

          <p className="max-w-[640px] mt-5 mb-0 font-sans text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#B8B8B0]">
            We are putting together a practical digital marketing training and internship program focused on real campaign skills—not dry theory. Register below to get notified as soon as the next batch opens.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsWaitlistOpen(true)}
              className="kx-btn-white w-full sm:w-auto justify-between sm:justify-center"
            >
              <span>Join Early Access Waitlist</span>
              <span className="kx-ar" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="kx-btn-outline-dark w-full sm:w-auto justify-center"
            >
              <span>← Back to Home</span>
            </button>
          </div>
        </div>
      </section>

      {/* Clean Alabaster Program Preview */}
      <section className="py-16 lg:py-24 bg-[#F8F8F6]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[660px] mx-auto mb-12 space-y-2.5">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#66665F] block">
              WHAT TO EXPECT
            </span>
            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,44px)] leading-[1.1] tracking-[-0.02em] text-[#121212] m-0">
              Built for hands-on <em className="kx-grad-text">agency experience</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlights.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white rounded-[20px] border border-[rgba(18,18,18,0.12)] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6F68]">
                        TRACK {item.num}
                      </span>
                      <span className="w-9 h-9 rounded-[10px] bg-[#F0EFEA] text-[#7C3AED] grid place-items-center">
                        <IconComp className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-serif font-normal text-[24px] leading-[1.18] tracking-[-0.015em] text-[#121212] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[14.5px] leading-[1.6] text-[#66665F] m-0">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[rgba(18,18,18,0.08)] flex items-center justify-between">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#6F6F68]">
                      STATUS
                    </span>
                    <span className="px-2.5 py-0.5 rounded-[5px] bg-[#7C3AED] text-white font-mono text-[10.5px] font-semibold">
                      COMING SOON
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {isWaitlistOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setIsWaitlistOpen(false)}
        >
          <div
            className="relative w-full max-w-[600px] my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsWaitlistOpen(false)}
              aria-label="Close waitlist form"
              className="absolute top-4 right-4 z-10 p-1.5 bg-transparent border-0 text-white/80 hover:text-white cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <TrainingWaitlistForm onClose={() => setIsWaitlistOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
