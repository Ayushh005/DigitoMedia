import React, { useState } from 'react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What makes DigitoMedia different from a typical marketing agency?',
      a: 'Many agencies send copy-paste checklists and wait months to adjust. We combine proven SEO tools, fast campaign updates, and custom strategies tailored to your exact market so every rupee goes toward real leads and sales.',
    },
    {
      q: 'How long does it take to see results with SEO?',
      a: 'Weeks 1–4: We audit your site, fix technical issues, and lock in the best buyer keywords. Months 1–3: Early ranking lifts and steady organic traffic growth. Months 3–6: Stronger page-one rankings and consistent enquiries.',
    },
    {
      q: 'What kind of return can we expect from your marketing campaigns?',
      a: 'Most clients see 3–5x return within 6 months, lower cost per lead (up to 45% savings on ads), and steady improvement in website enquiry rates compared to unoptimized campaigns.',
    },
    {
      q: 'What is GEO (Generative Engine Optimization) and why does it matter?',
      a: 'People increasingly ask ChatGPT, Google Gemini, and Copilot for business recommendations instead of clicking 10 blue links. GEO makes sure your business is trusted and mentioned right inside those AI answers.',
    },
    {
      q: 'How do you keep us updated on campaign progress?',
      a: 'You never have to guess where your budget goes. We share plain-English monthly reports showing your keyword rankings, website traffic, leads, and return on ad spend—plus regular check-in calls whenever you need.',
    },
    {
      q: 'Do you work with businesses in specific industries?',
      a: 'Yes! We have hands-on experience helping startups, SaaS companies, online stores, clinics & dentists, real estate developers, automotive dealerships, and law firms grow.',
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
