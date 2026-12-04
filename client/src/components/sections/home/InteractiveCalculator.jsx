import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function InteractiveCalculator() {
  const [traffic, setTraffic] = useState(15000);
  const [adSpend, setAdSpend] = useState(3500);

  const projectedTraffic = Math.round(traffic * 2.8);
  const projectedLeads = Math.round(projectedTraffic * 0.042);
  const projectedRevenue = Math.round(projectedLeads * 380 + adSpend * 4.2);

  return (
    <section className="py-20 lg:py-24 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="calculator">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-[24px] bg-white border border-[rgba(18,18,18,0.12)] p-5 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
          {/* Left Sliders */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#66665F]">
              ROI GROWTH SIMULATOR
            </span>

            <h2 className="font-serif font-normal text-[clamp(30px,3.4vw,42px)] leading-[1.1] tracking-[-0.022em] text-[#121212] m-0">
              See your 6-month{' '}
              <em className="kx-grad-text">growth potential</em>
            </h2>

            <p className="font-sans text-[15px] leading-[1.6] text-[#66665F] m-0">
              Slide your monthly website visitors and ad budget to see what consistent SEO and Google/Meta Ads can bring to your business.
            </p>

            {/* Slider 1 */}
            <div className="space-y-2 pt-1">
              <div className="flex justify-between items-baseline">
                <span className="font-sans text-[14px] font-medium text-[#121212]">
                  Monthly Website Visitors
                </span>
                <span className="font-mono text-[14px] font-semibold text-[#121212]">
                  {Number(traffic).toLocaleString()} /mo
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={traffic}
                onChange={(e) => setTraffic(Number(e.target.value))}
                className="w-full h-1.5 bg-[#F0EFEA] rounded-lg appearance-none cursor-pointer accent-[#121212]"
              />
              <div className="flex justify-between font-mono text-[11px] text-[#6F6F68]">
                <span>1,000</span>
                <span>50,000</span>
                <span>100,000+</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="space-y-2 pt-1">
              <div className="flex justify-between items-baseline">
                <span className="font-sans text-[14px] font-medium text-[#121212]">
                  Monthly PPC Ad Budget
                </span>
                <span className="font-mono text-[14px] font-semibold text-[#121212]">
                  ${Number(adSpend).toLocaleString()} /mo
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="500"
                value={adSpend}
                onChange={(e) => setAdSpend(Number(e.target.value))}
                className="w-full h-1.5 bg-[#F0EFEA] rounded-lg appearance-none cursor-pointer accent-[#121212]"
              />
              <div className="flex justify-between font-mono text-[11px] text-[#6F6F68]">
                <span>$500</span>
                <span>$12,500</span>
                <span>$25,000+</span>
              </div>
            </div>
          </div>

          {/* Right Recessed #F0EFEA Output Deck */}
          <div className="lg:col-span-6 rounded-[20px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] p-4 sm:p-7 space-y-4 sm:space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(18,18,18,0.08)]">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-[#66665F]">
                PROJECTED 6-MONTH RUN RATE
              </span>
              <span className="px-2 py-0.5 rounded-[5px] bg-[#7C3AED] text-white font-mono text-[10px] sm:text-[10.5px] font-semibold shrink-0">
                LIVE MODEL
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="p-3 sm:p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                <span className="font-sans text-[11.5px] sm:text-[12.5px] text-[#66665F] block">Projected Visitors</span>
                <div className="font-serif text-[24px] sm:text-[32px] leading-tight text-[#121212] mt-1">
                  {projectedTraffic.toLocaleString()}
                </div>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-[#0E9F6E]">+240% velocity</span>
              </div>

              <div className="p-3 sm:p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                <span className="font-sans text-[11.5px] sm:text-[12.5px] text-[#66665F] block">Qualified Leads</span>
                <div className="font-serif text-[24px] sm:text-[32px] leading-tight text-[#121212] mt-1">
                  {projectedLeads.toLocaleString()}
                </div>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-[#4338CA]">Real enquiries</span>
              </div>

              <div className="p-3 sm:p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                <span className="font-sans text-[11.5px] sm:text-[12.5px] text-[#66665F] block">Cost Per Lead</span>
                <div className="font-serif text-[24px] sm:text-[32px] leading-tight text-[#121212] mt-1">
                  -45%
                </div>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-[#0E9F6E]">Lower ad waste</span>
              </div>

              <div className="p-3 sm:p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                <span className="font-sans text-[11.5px] sm:text-[12.5px] text-[#66665F] block">Estimated Revenue</span>
                <div className="font-serif text-[24px] sm:text-[32px] leading-tight text-[#121212] mt-1">
                  ${projectedRevenue.toLocaleString()}
                </div>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-[#121212]">4.8x avg ROAS</span>
              </div>
            </div>

            <a href="#audit-form" className="kx-btn w-full justify-between">
              <span>Claim Custom Growth Roadmap</span>
              <span className="kx-ar" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
