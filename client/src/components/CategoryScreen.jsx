import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, X as XIcon } from 'lucide-react';
import HeroBackdrop from './HeroBackdrop';

export default function CategoryScreen({ screen, activeSectionId, onNavigate, onOpenContact }) {
  const [activePill, setActivePill] = useState(() => {
    const match = screen.subSections.find((s) => s.id === activeSectionId);
    return match ? match.id : screen.subSections[0]?.id || '';
  });

  useEffect(() => {
    const match = screen.subSections.find((s) => s.id === activeSectionId);
    setActivePill(match ? match.id : screen.subSections[0]?.id || '');
  }, [screen.path, activeSectionId, screen.subSections]);

  const handleJump = (id) => {
    setActivePill(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="bg-[#F8F8F6] text-[#121212]">
      {/* Obsidian Black Editorial Hero */}
      <section className="relative bg-[#0E0E0F] text-white overflow-hidden pt-12 sm:pt-16 pb-16 border-b border-white/10">
        <HeroBackdrop />
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center max-w-[920px] mx-auto">
            <h1 className="font-serif font-normal text-[clamp(38px,5.4vw,68px)] leading-[1.05] tracking-[-0.025em] text-white m-0">
              {screen.heroTitlePrefix}
              <em className="kx-hero-shine-dark not-italic inline-block">
                {screen.heroTitleHighlight}
              </em>
            </h1>

            {/* 3-Step Chain */}
            <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3.5 mt-6">
              {screen.steps.map((step, sIdx) => {
                const isLast = sIdx === screen.steps.length - 1;
                const [num, ...rest] = step.split(' ');
                return (
                  <React.Fragment key={sIdx}>
                    {sIdx > 0 && (
                      <span
                        className="w-4 sm:w-8 h-[1px] bg-white/20"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`inline-flex items-center gap-2 font-sans text-[14px] sm:text-[15px] font-medium ${
                        isLast ? 'text-white' : 'text-[#D2D2CB]'
                      }`}
                    >
                      <i
                        className={`not-italic font-mono text-[12px] ${
                          isLast
                            ? 'bg-[#D4FF00] text-[#121212] px-1.5 py-0.5 rounded-[4px] font-semibold'
                            : 'text-[#A8A8A0]'
                        }`}
                      >
                        {num}
                      </i>
                      <span>{rest.join(' ')}</span>
                    </span>
                  </React.Fragment>
                );
              })}
            </div>

            <p className="max-w-[660px] mt-5 mb-0 font-sans text-[16px] sm:text-[17.5px] leading-[1.6] text-[#B8B8B0]">
              {screen.heroSubtitle}
            </p>

            {/* CTAs -> High-Contrast White Pill + Dark Glass Outline Pill */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
              <button
                type="button"
                onClick={onOpenContact}
                className="kx-btn-white"
              >
                <span>Open Strategy Form</span>
                <span className="kx-ar" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="kx-btn-outline-dark"
              >
                <span>← Back to Home</span>
              </button>
            </div>

            {/* Segmented In-Page Jump Pill Bar for All Sub-Elements on Dark Hero */}
            {screen.subSections.length > 1 && (
              <div className="inline-flex flex-wrap justify-center gap-1 mt-10 p-1.5 rounded-[12px] bg-white/[0.07] border border-white/15 backdrop-blur-md max-w-full">
                {screen.subSections.map((sub) => {
                  const isCur = activePill === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleJump(sub.id)}
                      className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] font-sans text-[13px] font-medium transition-all cursor-pointer border-0 ${
                        isCur
                          ? 'bg-white text-[#121212]'
                          : 'bg-transparent text-[#B8B8B0] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <i className={`not-italic font-mono text-[10.5px] ${isCur ? 'text-[#121212]' : 'text-[#8A8A83]'}`}>
                        {sub.num}
                      </i>
                      <span>{sub.title.split('(')[0].trim()}</span>
                      {isCur && (
                        <span className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-[#D4FF00]" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3-Metric Hairline Strip on Obsidian Surface */}
          <div className="mt-12 rounded-[20px] bg-[#161618] border border-white/15 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 max-w-[960px] mx-auto">
            {screen.heroStats.map((st, idx) => (
              <div key={idx} className="p-6 text-center">
                <div className="font-serif text-[38px] leading-none text-white">
                  {st.value}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A8A0] mt-2">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-Elements Rendered on This Same Screen */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          {screen.subSections.length <= 3 ? (
            <div className="divide-y divide-[rgba(18,18,18,0.08)]">
              {screen.subSections.map((sub, idx) => {
                const isFlip = idx % 2 === 1;
                const visualFrame = (
                  <div className="rounded-[20px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] p-3.5">
                    <div className="rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-white">
                      {sub.image ? (
                        <img
                          src={sub.image}
                          alt={sub.title}
                          className="w-full h-[270px] sm:h-[310px] object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="h-[240px] bg-[#F8F8F6] flex flex-col items-center justify-center p-8 text-center">
                          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6F68] mb-2">
                            {sub.badge}
                          </span>
                          <div className="font-serif text-[48px] leading-none text-[#121212]">
                            {sub.metrics.primary}
                          </div>
                          <div className="font-sans text-[14px] text-[#66665F] mt-2">
                            {sub.metrics.label}
                          </div>
                        </div>
                      )}

                      <div className="p-4 bg-white border-t border-[rgba(18,18,18,0.08)] flex items-center justify-between gap-4">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6F6F68] block">
                            {sub.metrics.label}
                          </span>
                          <span className="font-sans text-[14px] font-semibold text-[#121212]">
                            {sub.tagline}
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-[6px] bg-[#D4FF00] text-[#121212] font-mono text-[14px] font-semibold shrink-0">
                          {sub.metrics.primary}
                        </span>
                      </div>
                    </div>
                  </div>
                );

                const textCol = (
                  <div className="flex flex-col">
                    <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
                      {sub.num} · {sub.badge}
                    </span>

                    <h2 className="font-serif font-normal text-[clamp(28px,3.2vw,42px)] leading-[1.12] tracking-[-0.02em] text-[#121212] mt-4 mb-0">
                      {sub.title}
                    </h2>

                    <p className="font-sans text-[15.5px] leading-[1.6] text-[#3A3A36] mt-4 mb-0">
                      {sub.desc}
                    </p>

                    <ul className="list-none p-0 m-0 mt-6 border-t border-[rgba(18,18,18,0.08)]">
                      {sub.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-baseline gap-3.5 py-3 border-b border-[rgba(18,18,18,0.08)] font-sans text-[14.5px] text-[#3A3A36] hover:text-[#121212] hover:pl-1.5 transition-all"
                        >
                          <span className="font-mono text-[11.5px] text-[#6F6F68] shrink-0">
                            0{pIdx + 1}
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="font-sans text-[13.5px] italic text-[#66665F] mt-4 mb-0">
                      <strong className="not-italic text-[#121212]">Impact:</strong> {sub.why}
                    </p>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={onOpenContact}
                        className="kx-btn"
                      >
                        <span>Get Proposal for {sub.title.split('(')[0].trim()}</span>
                        <span className="kx-ar" aria-hidden="true">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>
                    </div>
                  </div>
                );

                return (
                  <div
                    key={sub.id}
                    id={sub.id}
                    className="py-14 lg:py-20 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center scroll-mt-24"
                  >
                    {isFlip ? (
                      <>
                        <div className="order-1 lg:order-1">{textCol}</div>
                        <div className="order-2 lg:order-2">{visualFrame}</div>
                      </>
                    ) : (
                      <>
                        <div className="order-2 lg:order-1">{visualFrame}</div>
                        <div className="order-1 lg:order-2">{textCol}</div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {screen.subSections.map((sub) => (
                <div
                  key={sub.id}
                  id={sub.id}
                  className="bg-white rounded-[22px] border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.32)] transition-colors p-7 sm:p-9 flex flex-col justify-between scroll-mt-24"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#66665F]">
                        {sub.num} · {sub.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-[6px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] font-mono text-[11.5px] font-semibold text-[#121212]">
                        {sub.metrics.primary} {sub.metrics.label}
                      </span>
                    </div>

                    {sub.image && (
                      <div className="rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-[#F0EFEA] h-44 mb-5">
                        <img
                          src={sub.image}
                          alt={sub.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    )}

                    <h2 className="font-serif font-normal text-[28px] leading-[1.15] tracking-[-0.02em] text-[#121212] mb-1">
                      {sub.title}
                    </h2>
                    <div className="font-sans text-[13px] font-semibold text-[#66665F] mb-3">
                      {sub.tagline}
                    </div>
                    <p className="font-sans text-[14.5px] leading-[1.6] text-[#3A3A36] mb-5">
                      {sub.desc}
                    </p>

                    <ul className="list-none p-0 m-0 border-t border-[rgba(18,18,18,0.08)] mb-5">
                      {sub.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-baseline gap-3 py-2.5 border-b border-[rgba(18,18,18,0.08)] font-sans text-[13.5px] text-[#3A3A36]"
                        >
                          <span className="font-mono text-[11px] text-[#6F6F68]">0{pIdx + 1}</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-sans text-[12.5px] text-[#66665F] italic max-w-[34ch]">
                      {sub.why}
                    </span>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="kx-btn-sm shrink-0"
                    >
                      <span>Request Plan</span>
                      <span className="kx-ar-sm" aria-hidden="true">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Optional Comparison Block (e.g. Next-Gen SEO: Traditional vs GEO) */}
          {screen.comparison && (
            <div className="mt-20 pt-16 border-t border-[rgba(18,18,18,0.08)]">
              <div className="text-center mb-10">
                <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#66665F] block mb-2">
                  METHODOLOGY COMPARISON
                </span>
                <h3 className="font-serif font-normal text-[clamp(28px,3.4vw,42px)] text-[#121212] m-0">
                  {screen.comparison.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[980px] mx-auto">
                <div className="bg-white rounded-[20px] border border-[rgba(18,18,18,0.12)] p-7 space-y-4">
                  <div className="font-sans text-[17px] font-semibold text-[#6F6F68]">
                    {screen.comparison.leftTitle}
                  </div>
                  <ul className="list-none p-0 m-0 space-y-3 border-t border-[rgba(18,18,18,0.08)] pt-4">
                    {screen.comparison.leftPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#66665F]">
                        <XIcon className="w-4 h-4 text-[#B3261E] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-[20px] border-2 border-[#121212] p-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[17px] font-semibold text-[#121212]">
                      {screen.comparison.rightTitle}
                    </span>
                    <span className="px-2 py-0.5 rounded-[5px] bg-[#D4FF00] text-[#121212] font-mono text-[10.5px] font-semibold">
                      DIGITOMEDIA
                    </span>
                  </div>
                  <ul className="list-none p-0 m-0 space-y-3 border-t border-[rgba(18,18,18,0.08)] pt-4">
                    {screen.comparison.rightPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#121212]">
                        <Check className="w-4 h-4 text-[#0E9F6E] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Clean Single CTA Button to Open Form (Form stays only on Home bottom) */}
      <section className="py-16 lg:py-24 bg-[#F8F8F6]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center border-t border-[rgba(18,18,18,0.08)] pt-16 relative">
          <div
            className="absolute left-1/2 -top-[1px] -translate-x-1/2 w-[220px] h-[1px]"
            style={{ background: 'linear-gradient(90deg, #4338CA, #7C3AED, #C026D3, #0E9F6E)' }}
            aria-hidden="true"
          />

          <h2 className="font-serif font-normal text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.022em] text-[#121212] m-0">
            Ready to grow with{' '}
            <em className="kx-grad-text">DigitoMedia?</em>
          </h2>
          <p className="font-sans text-[15.5px] text-[#66665F] max-w-[52ch] mx-auto mt-3 mb-7">
            Tell us a bit about your website and goals—our team will reply within 4 hours with a clear, practical plan.
          </p>

          <button
            type="button"
            onClick={onOpenContact}
            className="kx-btn h-[56px] text-[16px]"
          >
            <span>Open Strategy &amp; Audit Form</span>
            <span className="kx-ar" aria-hidden="true">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
