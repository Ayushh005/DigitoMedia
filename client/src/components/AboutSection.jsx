import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      num: '01',
      title: 'Measurable Results & ROI Attribution',
      desc: 'Every SEO, PPC, and social campaign is anchored to clear KPIs—tracking organic traffic velocity, MQLs, and blended ROAS with complete 24/7 transparency.',
      statLabel: 'AVG TRAFFIC GROWTH',
      statValue: '+240%',
    },
    {
      num: '02',
      title: 'Cost-Efficiency & Remarkable Flexibility',
      desc: 'Affordable SEO and PPC management packages in India & globally—giving startups and scaling brands senior execution without bloated agency retainers.',
      statLabel: 'CAC REDUCTION',
      statValue: '-45%',
    },
    {
      num: '03',
      title: 'Custom Strategy (Never One-Size-Fits-All)',
      desc: 'Every business has distinct goals, audiences, and competition. We craft tailored search, content, and paid funnels calibrated strictly to your market niche.',
      statLabel: 'BLENDED ROAS',
      statValue: '4.8x',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="about">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Editorial Header */}
        <div className="max-w-[780px] mx-auto text-center mb-16 space-y-3">
          <div className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
            ABOUT DIGITOMEDIA · OUR CORE PHILOSOPHY
          </div>
          <h2 className="font-serif font-normal text-[clamp(34px,4.2vw,54px)] leading-[1.06] tracking-[-0.022em] text-[#121212] m-0">
            A Digital Marketing Agency Focused on{' '}
            <em className="kx-grad-text">Measurable Results</em>
          </h2>
          <p className="font-sans text-[16px] sm:text-[17px] leading-[1.6] text-[#66665F] max-w-[58ch] mx-auto pt-2 m-0">
            At DigitoMedia, we combine proven SEO tools, high-intent paid advertising, creative social media, and fast web engineering to turn digital visibility into qualified leads and sales.
          </p>
        </div>

        {/* KudexaOS 2-Column Alternating Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 lg:gap-16 items-center">
          {/* Left: Recessed #F0EFEA Hairline Frame with Team & Live Philosophy Preview */}
          <div className="rounded-[20px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] p-3.5 hover:border-[rgba(18,18,18,0.2)] transition-colors">
            {/* Inner Tab Strip */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {pillars.map((pil, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className={`px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium transition-colors cursor-pointer border ${
                    activePillar === idx
                      ? 'bg-[#121212] text-white border-[#121212]'
                      : 'bg-white text-[#3A3A36] border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.3)]'
                  }`}
                >
                  <span className="font-mono text-[11px] mr-1.5 opacity-75">{pil.num}</span>
                  {pil.title.split('&')[0].trim()}
                </button>
              ))}
            </div>

            {/* Framed Image Window */}
            <div className="relative rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-white">
              <img
                src="/assets/images/abt.jpg"
                alt="DigitoMedia digital marketing team and strategic growth center"
                className="w-full h-[340px] sm:h-[380px] object-cover"
                onError={(e) => {
                  e.target.src = 'https://digitomedia.in/assets/images/abt.jpg';
                }}
              />
              {/* Bottom Crisp Editorial Caption Bar inside Frame */}
              <div className="p-4 sm:p-5 bg-white border-t border-[rgba(18,18,18,0.08)] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#6F6F68] block">
                    {pillars[activePillar].statLabel}
                  </span>
                  <div className="font-sans text-[14px] font-semibold text-[#121212] truncate mt-0.5">
                    {pillars[activePillar].title}
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-[8px] bg-[#121212] text-[#D4FF00] font-mono text-[16px] font-semibold shrink-0">
                  {pillars[activePillar].statValue}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Numbered Hairline Stack */}
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
              <i
                className="w-2 h-2 rounded-full bg-[#D4FF00] inline-block"
                style={{ boxShadow: '0 0 0 1.5px #121212' }}
              />
              <span>Why Your Business Should Choose Us</span>
            </span>

            <h3 className="font-serif font-normal text-[clamp(28px,3vw,40px)] leading-[1.12] tracking-[-0.02em] text-[#121212] mt-4 mb-0">
              Built for startups and brands demanding{' '}
              <em className="kx-grad-text">predictable scale</em>
            </h3>

            {/* KudexaOS Signature Numbered Hairline Feature Rows */}
            <ul className="list-none p-0 m-0 mt-7 border-t border-[rgba(18,18,18,0.08)]">
              {pillars.map((item, idx) => (
                <li
                  key={idx}
                  onMouseEnter={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                  className={`py-4 border-b border-[rgba(18,18,18,0.08)] cursor-pointer transition-all duration-300 ${
                    activePillar === idx ? 'pl-2' : 'hover:pl-1.5'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-[11.5px] shrink-0 px-1.5 py-0.5 rounded-[4px] ${
                        activePillar === idx
                          ? 'bg-[#D4FF00] text-[#121212] font-semibold'
                          : 'text-[#6F6F68]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div>
                      <div className="font-sans text-[15.5px] font-semibold text-[#121212]">
                        {item.title}
                      </div>
                      <p className="font-sans text-[14px] leading-[1.55] text-[#66665F] mt-1 mb-0">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a href="#audit-form" className="kx-btn">
                <span>Discuss Your Business Goals</span>
                <span className="kx-ar" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Hairline 4-Metric Ribbon */}
        <div className="mt-16 rounded-[20px] bg-white border border-[rgba(18,18,18,0.12)] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[rgba(18,18,18,0.08)]">
          <div className="p-6 sm:p-8 text-center">
            <div className="font-serif text-[40px] sm:text-[48px] font-normal leading-none tracking-[-0.02em] text-[#121212]">
              500+
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#66665F] mt-2">
              Campaigns Managed
            </div>
          </div>
          <div className="p-6 sm:p-8 text-center">
            <div className="font-serif text-[40px] sm:text-[48px] font-normal leading-none tracking-[-0.02em] text-[#121212]">
              240%
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#66665F] mt-2">
              Avg. Organic Growth
            </div>
          </div>
          <div className="p-6 sm:p-8 text-center">
            <div className="font-serif text-[40px] sm:text-[48px] font-normal leading-none tracking-[-0.02em] text-[#121212]">
              4.8x
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#66665F] mt-2">
              Average Paid ROAS
            </div>
          </div>
          <div className="p-6 sm:p-8 text-center">
            <div className="font-serif text-[40px] sm:text-[48px] font-normal leading-none tracking-[-0.02em] text-[#121212]">
              &lt;0.5s
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#66665F] mt-2">
              Core Web Vitals Speed
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
