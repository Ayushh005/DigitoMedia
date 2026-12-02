import React from 'react';

export default function AiProcessPipeline() {
  const steps = [
    {
      num: '1',
      title: 'Understand Your Market',
      sub: 'We study your website, competitors, and what your ideal customers search for.',
    },
    {
      num: '2',
      title: 'Build a Custom Strategy',
      sub: 'We map out the right mix of keywords, ad campaigns, and pages to fit your goals.',
    },
    {
      num: '3',
      title: 'Launch & Optimize Daily',
      sub: 'Our team runs your SEO, Google Ads, and social content and improves results every week.',
    },
    {
      num: '4',
      title: 'Clear Progress & ROI',
      sub: 'Track your website visitors, leads, and return on ad spend with straightforward monthly reports.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-12 space-y-2">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#66665F] block">
            HOW WE WORK
          </span>
          <h2 className="font-serif font-normal text-[clamp(30px,3.6vw,44px)] leading-[1.1] tracking-[-0.02em] text-[#121212] m-0">
            Four simple steps to <em className="kx-grad-text">steady growth</em>
          </h2>
        </div>

        {/* KudexaOS Connected Timeline Strip (kn-tl3) */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
          {/* Desktop Connecting Hairline */}
          <div
            className="hidden md:block absolute left-[12%] right-[12%] top-[15px] h-[1px] bg-[rgba(18,18,18,0.12)]"
            aria-hidden="true"
          />

          {steps.map((st, idx) => (
            <div
              key={idx}
              className="relative flex md:flex-col items-start md:items-center md:text-center gap-4 md:gap-3"
            >
              <i
                className={`relative z-10 w-[30px] h-[30px] rounded-full grid place-items-center font-mono text-[12px] not-italic shrink-0 ${
                  idx === 0
                    ? 'bg-[#121212] text-[#D4FF00] border border-[#121212]'
                    : 'bg-[#F8F8F6] text-[#3A3A36] border border-[rgba(18,18,18,0.16)]'
                }`}
              >
                {st.num}
              </i>
              <div>
                <b className="block font-sans text-[15px] font-semibold text-[#121212] mb-1">
                  {st.title}
                </b>
                <p className="font-sans text-[13.5px] leading-[1.55] text-[#66665F] m-0">
                  {st.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
