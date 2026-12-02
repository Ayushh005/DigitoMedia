import React, { useState } from 'react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What makes your AI-driven approach different from traditional digital marketing?',
      a: 'Traditional digital marketing relies on historical data and manual analysis, while our AI-driven approach predicts trends early, optimizes bids and rankings in real time, scales personalization, provides deep competitive intelligence, and aligns every action around data-driven revenue decisions.',
    },
    {
      q: 'How long does it take to see results with AI-powered SEO?',
      a: '1-4 Weeks: Initial setup, technical audit, website fixes, and AI model training specific to your business. 1-3 Months: Early ranking improvements, 20-50% organic traffic increase, and initial lead generation. 3-6 Months: Sustainable dominance with 100-300% traffic growth and measurable ROI.',
    },
    {
      q: "What's the typical ROI with your AI marketing services?",
      a: 'Clients typically achieve 3-5x average ROI within 6 months, a 40-60% reduction in customer acquisition cost (CAC), and 2.8x higher conversion rates compared to traditional marketing methods across SaaS, E-commerce, and B2B services.',
    },
    {
      q: 'What is GEO (Generative Engine Optimization) and how does it work?',
      a: 'GEO (Generative Engine Optimization) optimizes your digital presence for AI assistants and generative search platforms like ChatGPT, Google Gemini, and Microsoft Copilot—ensuring your brand is directly cited in conversational answers, unlike traditional SEO which focuses only on blue-link rankings.',
    },
    {
      q: 'How do you measure and report success?',
      a: 'We deliver transparent tracking via a 24/7 Real-Time Dashboard, detailed Monthly Performance Reports covering organic traffic growth, keyword velocity, CAC, ROAS, and MQLs, plus Quarterly Business Reviews with senior growth strategists.',
    },
    {
      q: 'Do you work with businesses in specific industries?',
      a: 'Yes! Our digital marketing frameworks adapt across verticals with specialized expertise in SaaS & Technology, E-commerce, Healthcare & Wellness, Education & EdTech, B2B & Professional Services, and Real Estate & Construction.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="faq">
      <div className="max-w-[760px] mx-auto px-4 sm:px-6">
        {/* KudexaOS Centered FAQ Header */}
        <div className="text-center mb-10 space-y-2.5">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F] block">
            QUESTIONS
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.2vw,52px)] leading-[1.06] tracking-[-0.022em] text-[#121212] m-0">
            Before you <em className="kx-grad-text">begin</em>
          </h2>
        </div>

        {/* Signature Clean Hairline Accordion Rows (No Boxes, Just Sharp Lines + / –) */}
        <div className="border-t border-[rgba(18,18,18,0.12)]">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="border-b border-[rgba(18,18,18,0.12)]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer"
                >
                  <span className="font-sans text-[16.5px] sm:text-[17px] font-medium text-[#121212]">
                    {faq.q}
                  </span>
                  <span className="font-sans text-[22px] font-normal leading-none text-[#6F6F68] shrink-0">
                    {isOpen ? '–' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="font-sans text-[15px] leading-[1.6] text-[#66665F] m-0 pb-5 pr-6">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
