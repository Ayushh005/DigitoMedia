import React from 'react';
import { ArrowRight, Check, X as XIcon } from 'lucide-react';

export default function GrowthCaseStudies() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="case-studies">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="max-w-[780px] mx-auto text-center mb-14 space-y-3">
          <div className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
            VISIBILITY BOOSTED · REAL CLIENT RESULTS
          </div>
          <h2 className="font-serif font-normal text-[clamp(34px,4.2vw,54px)] leading-[1.06] tracking-[-0.022em] text-[#121212] m-0">
            Turning SEO Traffic into{' '}
            <em className="kx-grad-text">Real Conversions</em>
          </h2>
          <p className="font-sans text-[16px] sm:text-[17px] leading-[1.6] text-[#66665F] max-w-[56ch] mx-auto pt-1 m-0">
            See how our SEO and digital marketing strategies help websites grow from quiet traffic to consistent daily enquiries.
          </p>
        </div>

        {/* KudexaOS Twin Comparison Cards: Before SEO vs After DigitoMedia SEO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[1040px] mx-auto mb-16">
          {/* Card 1: Before SEO */}
          <div className="bg-white rounded-[24px] border border-[rgba(18,18,18,0.12)] p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-sans text-[18px] font-semibold text-[#121212]">
                  Before SEO
                </span>
                <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.06em] text-[#66665F] border border-[rgba(18,18,18,0.12)] rounded-[6px] px-2.5 py-1">
                  TRADITIONAL BASELINE
                </span>
              </div>

              <div className="flex items-baseline gap-2.5 mt-4 flex-wrap">
                <b className="font-serif font-normal text-[40px] sm:text-[54px] leading-none tracking-[-0.02em] text-[#6F6F68]">
                  1,200
                </b>
                <span className="font-sans text-[14px] sm:text-[15px] text-[#66665F]">visitors / month</span>
              </div>
              <p className="font-sans text-[13.5px] text-[#66665F] mt-2 mb-0">
                Stagnant organic visibility and high dependence on rising ad spend.
              </p>

              <ul className="list-none p-0 m-0 mt-6 pt-5 border-t border-[rgba(18,18,18,0.08)] space-y-3">
                <li className="flex items-center justify-between text-[14.5px] text-[#3A3A36]">
                  <span className="flex items-center gap-2.5">
                    <XIcon className="w-4 h-4 text-[#B3261E] shrink-0" />
                    Page Speed Load Time
                  </span>
                  <span className="font-mono text-[13px] text-[#B3261E]">8.5s (Slow)</span>
                </li>
                <li className="flex items-center justify-between text-[14.5px] text-[#3A3A36]">
                  <span className="flex items-center gap-2.5">
                    <XIcon className="w-4 h-4 text-[#B3261E] shrink-0" />
                    Overall Bounce Rate
                  </span>
                  <span className="font-mono text-[13px] text-[#66665F]">76.4% Drop</span>
                </li>
                <li className="flex items-center justify-between text-[14.5px] text-[#3A3A36]">
                  <span className="flex items-center gap-2.5">
                    <XIcon className="w-4 h-4 text-[#B3261E] shrink-0" />
                    Lead Conversion Rate
                  </span>
                  <span className="font-mono text-[13px] text-[#66665F]">1.1% Avg</span>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <a href="#audit-form" className="kx-btn-outline w-full justify-center">
                <span>Audit My Current Baseline</span>
              </a>
            </div>
          </div>

          {/* Card 2: After DigitoMedia SEO (Highlighted with Black Border & Violet Tag) */}
          <div className="relative bg-white rounded-[24px] border-2 border-[#121212] p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-sans text-[18px] font-semibold text-[#121212]">
                  After SEO
                </span>
                <span className="bg-[#7C3AED] text-white font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] rounded-[6px] px-2.5 py-1">
                  +240% GROWTH
                </span>
              </div>

              <div className="flex items-baseline gap-2.5 mt-4 flex-wrap">
                <s className="font-serif font-normal text-[20px] sm:text-[22px] text-[#6F6F68]">1,200</s>
                <b className="font-serif font-normal text-[40px] sm:text-[54px] leading-none tracking-[-0.02em] text-[#121212]">
                  20,400+
                </b>
                <span className="font-sans text-[14px] sm:text-[15px] text-[#66665F]">visitors / month</span>
              </div>
              <p className="font-sans text-[13.5px] text-[#3A3A36] mt-2 mb-0">
                Steady non-branded visitors within 90 days from Google &amp; AI search.
              </p>

              <ul className="list-none p-0 m-0 mt-6 pt-5 border-t border-[rgba(18,18,18,0.08)] space-y-3">
                <li className="flex items-center justify-between text-[14.5px] text-[#121212]">
                  <span className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0E9F6E] shrink-0" />
                    Fast Page Loading Time
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-[#0E9F6E]">0.5s</span>
                </li>
                <li className="flex items-center justify-between text-[14.5px] text-[#121212]">
                  <span className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0E9F6E] shrink-0" />
                    Bounce Rate Reduction
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-[#0E9F6E]">-30%</span>
                </li>
                <li className="flex items-center justify-between text-[14.5px] text-[#121212]">
                  <span className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0E9F6E] shrink-0" />
                    Lead Conversion Lift
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-[#0E9F6E]">+40%</span>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <a href="#audit-form" className="kx-btn w-full justify-between">
                <span>Achieve These Results</span>
                <span className="kx-ar" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Real Industry Sector Case Studies (SaaS & E-Learning) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-[1160px] mx-auto">
          {/* Case 1: SaaS Solutions */}
          <div className="rounded-[20px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] p-4 flex flex-col justify-between">
            <div className="rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-white mb-5">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80"
                alt="SaaS Solutions Analytics and User Acquisition"
                className="w-full h-[200px] object-cover"
              />
            </div>

            <div className="px-2 pb-2 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,18,18,0.1)] font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#121212]">
                  SaaS Solutions
                </span>
                <span className="font-mono text-[11px] text-[#66665F]">Security SEO · Lead Gen</span>
              </div>

              <h3 className="font-serif text-[26px] font-normal leading-tight text-[#121212] m-0">
                Enterprise User Acquisition &amp; Pipeline Growth
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                  <div className="font-serif text-[34px] leading-none text-[#121212]">+120%</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#66665F] mt-1.5">
                    User Acquisition
                  </div>
                </div>
                <div className="p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                  <div className="font-serif text-[34px] leading-none text-[#121212]">+35%</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#66665F] mt-1.5">
                    Retention Rate
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Case 2: E-learning Platforms */}
          <div className="rounded-[20px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] p-4 flex flex-col justify-between">
            <div className="rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-white mb-5">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                alt="E-learning Platforms Course Enrollments Growth"
                className="w-full h-[200px] object-cover"
              />
            </div>

            <div className="px-2 pb-2 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,18,18,0.1)] font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#121212]">
                  E-learning Platforms
                </span>
                <span className="font-mono text-[11px] text-[#66665F]">Local SEO · Content Mkt</span>
              </div>

              <h3 className="font-serif text-[26px] font-normal leading-tight text-[#121212] m-0">
                Course Enrollments &amp; Organic Demand Scaling
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                  <div className="font-serif text-[34px] leading-none text-[#121212]">+250%</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#66665F] mt-1.5">
                    Course Enrollments
                  </div>
                </div>
                <div className="p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                  <div className="font-serif text-[34px] leading-none text-[#121212]">+85%</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#66665F] mt-1.5">
                    Completion Rate
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
