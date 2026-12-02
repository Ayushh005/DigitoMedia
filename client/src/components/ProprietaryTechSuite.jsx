import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ProprietaryTechSuite() {
  const pillars = [
    {
      num: '01',
      title: 'DIGITO AI Engine',
      desc: 'Our proprietary AI platform that analyzes billions of data points to predict market trends and optimize campaigns in real-time.',
      items: ['Predictive Analytics', 'Real-time Optimization', 'Competitor Intelligence'],
    },
    {
      num: '02',
      title: 'Generative Engine Optimization (GEO)',
      desc: 'Advanced AI technology that optimizes your content for generative search engines and AI assistants like ChatGPT, Gemini, and Copilot.',
      items: ['AI Assistant Optimization', 'Conversational SEO', 'Voice Search Ready'],
    },
    {
      num: '03',
      title: 'Answer Engine Optimization (AEO)',
      desc: 'Specialized AI that positions your content as the definitive answer to user queries across all AI-powered search platforms.',
      items: ['Featured Snippets', 'Knowledge Panel Optimization', 'Q&A Dominance'],
    },
  ];

  const platforms = [
    'Google Analytics 4',
    'Looker Studio',
    'Google Ads',
    'Meta Ads',
    'Ahrefs',
    'Surfer SEO',
    'HubSpot',
    'Salesforce',
    'TikTok Ads',
    'WordPress',
    'Shopify',
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="tech-suite">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-[780px] mx-auto text-center mb-14 space-y-3">
          <div className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
            PROPRIETARY TECHNOLOGY STACK · GEO &amp; AEO
          </div>
          <h2 className="font-serif font-normal text-[clamp(34px,4.2vw,54px)] leading-[1.06] tracking-[-0.022em] text-[#121212] m-0">
            Engineered to dominate <em className="kx-grad-text">AI search &amp; Google</em>
          </h2>
          <p className="font-sans text-[16px] sm:text-[17px] leading-[1.6] text-[#66665F] max-w-[58ch] mx-auto pt-1 m-0">
            Beyond traditional search rankings, we position your brand inside ChatGPT, Google Gemini, and Microsoft Copilot answers.
          </p>
        </div>

        {/* 3 Clean Hairline Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14">
          {pillars.map((pil) => (
            <div
              key={pil.num}
              className="bg-white rounded-[20px] border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.3)] transition-colors p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#66665F]">
                    <i
                      className="w-2 h-2 rounded-full bg-[#D4FF00] inline-block"
                      style={{ boxShadow: '0 0 0 1.5px #121212' }}
                    />
                    MODULE {pil.num}
                  </span>
                </div>

                <h3 className="font-serif font-normal text-[26px] leading-[1.16] tracking-[-0.018em] text-[#121212] mb-3">
                  {pil.title}
                </h3>

                <p className="font-sans text-[14.5px] leading-[1.6] text-[#3A3A36] mb-6">
                  {pil.desc}
                </p>
              </div>

              <ul className="list-none p-0 m-0 border-t border-[rgba(18,18,18,0.08)]">
                {pil.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 py-2.5 border-b border-[rgba(18,18,18,0.08)] font-sans text-[14px] text-[#3A3A36]"
                  >
                    <span className="font-mono text-[11px] text-[#6F6F68]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* KudexaOS Style Inline Integration Chips */}
        <div className="text-center max-w-[920px] mx-auto pt-4">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#6F6F68] mb-4">
            Integrated with Leading Marketing Platforms
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {platforms.map((name, idx) => (
              <span
                key={idx}
                className="bg-white border border-[rgba(18,18,18,0.12)] rounded-full px-3.5 py-1.5 font-sans text-[13px] font-medium text-[#3A3A36]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
