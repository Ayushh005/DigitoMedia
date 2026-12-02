import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "DIGITO MEDIA's AI-driven approach transformed our online presence. Within 3 months, our organic traffic increased by 240% and qualified leads jumped by 180%. Their predictive analytics helped us stay ahead of market trends we didn't even know existed!",
      author: 'Alex Rivera',
      role: 'VP of Growth, SaaS Cloud Solutions',
      metrics: [
        { label: 'Organic Traffic Growth', value: '240%' },
        { label: 'Qualified Leads Surge', value: '180%' },
        { label: 'Time to Achieve Results', value: '3 Months' },
      ],
    },
    {
      quote:
        "The GEO and AEO strategies implemented by DIGITO MEDIA put us lightyears ahead of our competition. We're now ranking for conversational queries we didn't even target, and our content appears in AI-generated answers across multiple platforms.",
      author: 'Priya Sharma',
      role: 'CMO, EdTech Learning Platforms',
      metrics: [
        { label: 'ROI on Marketing Spend', value: '315%' },
        { label: 'Brand Visibility Increase', value: '95%' },
        { label: 'Key Terms Ranked', value: '25+' },
      ],
    },
    {
      quote:
        "As a SaaS startup, every marketing dollar counts. DIGITO MEDIA's AI-optimized PPC campaigns reduced our CAC by 45% while increasing conversions by 120%. Their data-driven approach eliminated guesswork and delivered measurable results from day one.",
      author: 'David Vance',
      role: 'Founder & CEO, Digital Marketplace',
      metrics: [
        { label: 'Reduction in CAC', value: '45%' },
        { label: 'Increase in Conversions', value: '120%' },
        { label: 'Return on Ad Spend', value: '4.8x' },
      ],
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-[780px] mx-auto text-center mb-14 space-y-3">
          <div className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
            CLIENT ENDORSEMENTS · VERIFIED OUTCOMES
          </div>
          <h2 className="font-serif font-normal text-[clamp(34px,4.2vw,54px)] leading-[1.06] tracking-[-0.022em] text-[#121212] m-0">
            Trusted by brands demanding{' '}
            <em className="kx-grad-text">measurable growth</em>
          </h2>
        </div>

        {/* 3 Hairline Editorial Endorsement Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[20px] border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.3)] transition-colors p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6F68]">
                    CASE 0{idx + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded-[5px] bg-[#D4FF00] text-[#121212] font-mono text-[10.5px] font-semibold">
                    VERIFIED
                  </span>
                </div>

                <blockquote className="font-serif text-[20px] leading-[1.4] text-[#121212] m-0 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <div>
                {/* Crisp Metrics Row */}
                <div className="grid grid-cols-3 gap-2 py-4 mb-5 border-t border-b border-[rgba(18,18,18,0.08)]">
                  {t.metrics.map((m, mIdx) => (
                    <div key={mIdx}>
                      <span className="font-serif text-[22px] text-[#121212] block leading-none">
                        {m.value}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#66665F] block mt-1.5 leading-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#121212] text-[#D4FF00] font-mono text-[12px] font-semibold grid place-items-center shrink-0">
                    {t.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <div className="font-sans text-[14px] font-semibold text-[#121212]">
                      {t.author}
                    </div>
                    <div className="font-sans text-[12px] text-[#66665F]">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
