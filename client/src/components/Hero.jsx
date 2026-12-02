import React from 'react';
import { ArrowRight, Phone, Mail, TrendingUp, Zap, Target, ShieldCheck } from 'lucide-react';

export default function Hero({ onOpenAudit }) {
  const showcaseCards = [
    {
      title: "SEO & Organic Growth",
      tag: "SEARCH ENGINE OPTIMIZATION",
      metric: "+240%",
      sub: "Organic Traffic Growth in 90 days",
      image: "/assets/images/4.png",
      href: "#services",
    },
    {
      title: "PPC Paid Advertising",
      tag: "GOOGLE & META ADS",
      metric: "4.8x",
      sub: "Return on Ad Spend (ROAS) • -45% CAC",
      image: "/assets/images/5.png",
      href: "#services",
    },
    {
      title: "Custom Web Design",
      tag: "WORDPRESS & E-COMMERCE",
      metric: "<0.5s",
      sub: "Core Web Vitals Speed & Conversion UX",
      image: "/assets/images/6.png",
      href: "#services",
    },
    {
      title: "Dedicated Growth Team",
      tag: "500+ BRANDS SCALED",
      metric: "+180%",
      sub: "Qualified Lead Pipeline Velocity",
      image: "/assets/images/abt.jpg",
      href: "#about",
    },
    {
      title: "GEO & AEO Dominance",
      tag: "CHATGPT · GEMINI · COPILOT",
      metric: "95%",
      sub: "AI Search Citation & Brand Visibility",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      href: "#tech-suite",
    },
  ];

  const partnerBadges = [
    { name: "Google Partner", src: "/assets/images/google-partner.png" },
    { name: "Semrush Certified", src: "/assets/images/semrush.png" },
    { name: "Clutch Top Agency", src: "/assets/images/clutch.png" },
    { name: "UpCity Agency", src: "/assets/images/upcity.png" },
    { name: "Top Rated Agency", src: "/assets/images/top-rated.png" },
  ];

  return (
    <section className="relative bg-[#F8F8F6] text-[#121212] overflow-hidden pt-10 sm:pt-14 pb-12">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Editorial Hero Stack (KudexaOS Look8 Architecture) */}
        <div className="flex flex-col items-center text-center">
          {/* Animated Top Eyebrow Chip */}
          <a
            href="#services"
            className="inline-flex items-center gap-2.5 h-[34px] pl-2 pr-1.5 rounded-full border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.32)] bg-white text-[13px] font-medium text-[#3A3A36] text-decoration-none transition-colors group"
          >
            <span className="klk-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>
              AI-driven digital marketing focused on <b className="font-semibold text-[#121212]">measurable results</b>
            </span>
            <span className="w-[22px] h-[22px] rounded-full bg-[#121212] text-[#D4FF00] grid place-items-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3 h-3" />
            </span>
          </a>

          {/* Editorial Serif Headline with Animated Gradient Shimmer */}
          <h1 className="font-serif font-normal text-[clamp(42px,6vw,78px)] leading-[1.03] tracking-[-0.025em] text-[#121212] mt-5 mb-0 max-w-[14.5em]">
            Digital Marketing Focused on{' '}
            <em className="kx-hero-shine not-italic inline-block">Measurable Growth</em>
          </h1>

          {/* 3-Step Horizontal Pill Chain (01 Audit -> 02 Optimize -> 03 Scale ROI) */}
          <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3.5 mt-6">
            <span className="inline-flex items-center gap-2 font-sans text-[14px] sm:text-[15px] font-medium text-[#3A3A36]">
              <i className="not-italic font-mono text-[12px] text-[#6F6F68]">01</i>
              <span>SEO &amp; GEO</span>
            </span>
            <span className="w-4 sm:w-9 h-[1px] bg-[rgba(18,18,18,0.12)]" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 font-sans text-[14px] sm:text-[15px] font-medium text-[#3A3A36]">
              <i className="not-italic font-mono text-[12px] text-[#6F6F68]">02</i>
              <span>Paid Ads &amp; Web</span>
            </span>
            <span className="w-4 sm:w-9 h-[1px] bg-[rgba(18,18,18,0.12)]" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 font-sans text-[14px] sm:text-[15px] font-medium text-[#121212]">
              <i className="not-italic font-mono text-[12px] bg-[#D4FF00] text-[#121212] px-1.5 py-0.5 rounded-[4px]">
                03
              </i>
              <span>Predictable ROI</span>
            </span>
          </div>

          {/* Subheadline with Inline Platform Marks */}
          <p className="max-w-[780px] mt-5 mb-0 font-sans text-[16px] sm:text-[18px] leading-[1.6] text-[#66665F]">
            DigitoMedia helps startups and businesses rank higher on{' '}
            <span className="inline-flex items-center gap-1 align-middle mx-1">
              <span title="Google Search & Ads" className="w-[22px] h-[22px] rounded-[6px] bg-white border border-[rgba(18,18,18,0.12)] inline-grid place-items-center text-[11px] font-bold text-[#4285F4]">G</span>
              <span title="Meta Ads & Instagram" className="w-[22px] h-[22px] rounded-[6px] bg-[#0668E1] inline-grid place-items-center text-[10px] font-bold text-white">M</span>
              <span title="ChatGPT & GEO Search" className="w-[22px] h-[22px] rounded-[6px] bg-[#10A37F] inline-grid place-items-center text-[10px] font-bold text-white">AI</span>
              <span title="WordPress & Custom Web" className="w-[22px] h-[22px] rounded-[6px] bg-[#121212] inline-grid place-items-center text-[10px] font-bold text-[#D4FF00]">W</span>
            </span>{' '}
            scale organic traffic, manage high-converting Google &amp; Meta Ads, and build fast websites that convert visitors into leads.
          </p>

          {/* Dual CTA Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7 w-full sm:w-auto">
            <button
              type="button"
              onClick={onOpenAudit}
              className="kx-btn w-full sm:w-auto justify-between sm:justify-center"
            >
              <span>Get Free Website Audit</span>
              <span className="kx-ar" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <a href="#audit-form" className="kx-btn-outline w-full sm:w-auto justify-center">
              <span className="w-5 h-5 rounded-[5px] bg-[#121212] text-[#D4FF00] font-serif text-[13px] grid place-items-center">
                D
              </span>
              <span>Book a Strategy Call</span>
            </a>
          </div>

          {/* Direct Contact & Affordability Micro-line */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-[#6F6F68]">
            <span>
              Affordable SEO &amp; PPC packages for startups &amp; enterprises
            </span>
            <span className="hidden sm:inline">·</span>
            <a href="tel:+1234567890" className="inline-flex items-center gap-1 text-[#121212] font-medium text-decoration-none hover:underline">
              <Phone className="w-3 h-3" /> +1 (234) 567-890
            </a>
            <span className="hidden sm:inline">·</span>
            <a href="mailto:hello@digitomedia.com" className="inline-flex items-center gap-1 text-[#121212] font-medium text-decoration-none hover:underline">
              <Mail className="w-3 h-3" /> hello@digitomedia.com
            </a>
          </div>

          {/* Social Proof Strip with Overlapping Client Faces */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[14px] text-[#66665F]">
            <span className="flex items-center" aria-hidden="true">
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#F8F8F6] bg-[#121212] text-[#D4FF00] font-mono text-[10px] font-bold grid place-items-center">AR</span>
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#F8F8F6] bg-[#4338CA] text-white font-mono text-[10px] font-bold grid place-items-center -ml-2">PS</span>
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#F8F8F6] bg-[#0E9F6E] text-white font-mono text-[10px] font-bold grid place-items-center -ml-2">DV</span>
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#F8F8F6] bg-[#3A3A36] text-white font-mono text-[10px] font-bold grid place-items-center -ml-2">+</span>
            </span>
            <span>
              <b className="font-semibold text-[#121212]">500+ campaigns</b> managed across SEO, Paid Ads &amp; GEO ·{' '}
              <a
                href="#case-studies"
                className="font-medium text-[#121212] border-b border-[rgba(18,18,18,0.18)] hover:border-[#121212] transition-colors text-decoration-none pb-[1px]"
              >
                See verified results →
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Signature KudexaOS Masked Horizontal Showcase Strip with Real DigitoMedia Imagery */}
      <div className="mt-10 pb-6 overflow-hidden kx-strip-mask">
        <div className="kx-marquee-track px-4">
          {[...showcaseCards, ...showcaseCards].map((card, idx) => (
            <a
              key={idx}
              href={card.href}
              className="w-[320px] sm:w-[390px] flex-none rounded-[16px] bg-white border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.34)] transition-colors overflow-hidden text-decoration-none group"
            >
              {/* Image Window */}
              <div className="h-[190px] bg-[#F0EFEA] border-b border-[rgba(18,18,18,0.07)] overflow-hidden relative">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[#121212]/90 text-[#D4FF00] font-mono text-[10px] tracking-[0.06em] uppercase">
                  {card.tag}
                </span>
              </div>

              {/* Crisp Metric Footer */}
              <div className="p-4 flex items-center justify-between gap-3 bg-white">
                <div className="min-w-0">
                  <div className="font-sans text-[15px] font-semibold text-[#121212] truncate">
                    {card.title}
                  </div>
                  <div className="font-sans text-[12.5px] text-[#66665F] truncate mt-0.5">
                    {card.sub}
                  </div>
                </div>
                <div className="font-serif text-[26px] leading-none text-[#121212] shrink-0 pl-3 border-l border-[rgba(18,18,18,0.07)]">
                  {card.metric}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Accredited Platform Partnerships (Clean Hairline Strip) */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 border-t border-[rgba(18,18,18,0.07)]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6F68] shrink-0">
            CERTIFIED &amp; ACCREDITED BY
          </span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-6 sm:gap-10">
            {partnerBadges.map((badge, i) => (
              <div
                key={i}
                className="px-3 py-1.5 rounded-[10px] bg-white border border-[rgba(18,18,18,0.08)] flex items-center justify-center"
              >
                <img
                  src={badge.src}
                  alt={badge.name}
                  className="h-7 sm:h-8 w-auto object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
