import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import HeroBackdrop from '../../ui/HeroBackdrop';

export default function Hero({ onOpenAudit, onNavigate }) {
  const showcaseCards = [
    {
      title: "SEO & Organic Growth",
      tag: "SEARCH ENGINE OPTIMIZATION",
      metric: "+240%",
      sub: "Organic Traffic Growth in 90 days",
      image: "/assets/images/4.png",
      href: "/organic-search",
    },
    {
      title: "PPC Paid Advertising",
      tag: "GOOGLE & META ADS",
      metric: "4.8x",
      sub: "Return on Ad Spend (ROAS) • -45% CAC",
      image: "/assets/images/5.png",
      href: "/paid-marketing",
    },
    {
      title: "Custom Web Design",
      tag: "WORDPRESS & E-COMMERCE",
      metric: "<0.5s",
      sub: "Core Web Vitals Speed & Conversion UX",
      image: "/assets/images/6.png",
      href: "/design-development",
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
      href: "/next-gen-seo",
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
    <section className="relative bg-[#0E0E0F] text-white overflow-hidden pt-10 sm:pt-14 pb-12 border-b border-white/10">
      <HeroBackdrop />
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Editorial Hero Stack on Obsidian Black */}
        <div className="flex flex-col items-center text-center">
          {/* Animated Top Eyebrow Chip */}
          <a
            href="#services"
            className="inline-flex items-center gap-2 sm:gap-2.5 min-h-[34px] py-1.5 sm:py-0 px-2.5 sm:pl-2 sm:pr-1.5 rounded-full border border-white/20 hover:border-white/40 bg-white/[0.07] backdrop-blur-md text-[11.5px] sm:text-[13px] font-medium text-[#E6E6E0] text-decoration-none transition-colors group max-w-full"
          >
            <span className="klk-dots shrink-0" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="text-left sm:text-center">
              Digital marketing focused on <b className="font-semibold text-white">measurable results</b>
            </span>
            <span className="w-[22px] h-[22px] rounded-full bg-[#7C3AED] text-white grid place-items-center shrink-0 group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3 h-3" />
            </span>
          </a>

          {/* Editorial Serif Headline with Bright Luminous Gradient Shimmer */}
          <h1 className="font-serif font-normal text-[clamp(32px,5.6vw,74px)] leading-[1.06] sm:leading-[1.03] tracking-[-0.025em] text-white mt-5 mb-0 max-w-[15.5em]">
            Where Businesses Grow and{' '}
            <em className="kx-hero-shine-dark not-italic inline-block">Digital Skills Begin.</em>
          </h1>

          {/* Dual Positioning Cards: For Businesses + For Learners */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-7 max-w-[820px] w-full text-left">
            <a
              href="#services"
              className="group p-4 sm:p-5 rounded-[16px] bg-white/[0.05] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 transition-all text-decoration-none"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C4B5FD]">
                  For Businesses
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-white/60 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="font-sans text-[14px] sm:text-[14.5px] leading-[1.5] text-[#D2D2CB] m-0">
                Digital solutions to strengthen your online presence and grow your brand.
              </p>
            </a>

            <a
              href="/training-internship"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/training-internship');
                }
              }}
              className="group p-4 sm:p-5 rounded-[16px] bg-white/[0.05] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 transition-all text-decoration-none"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F472B6]">
                  For Learners
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-white/60 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="font-sans text-[14px] sm:text-[14.5px] leading-[1.5] text-[#D2D2CB] m-0">
                Practical digital marketing education to develop skills and explore opportunities.
              </p>
            </a>
          </div>

          {/* Subheadline with One Brand. Two Growth Opportunities + Platform Marks */}
          <p className="max-w-[820px] mt-6 mb-0 font-sans text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#B8B8B0]">
            <b className="text-white font-semibold">One Brand. Two Growth Opportunities.</b>{' '}
            DigitoMedia helps startups and growing businesses rank higher on{' '}
            <span className="inline-flex items-center gap-1 align-middle mx-1">
              <span title="Google Search & Ads" className="w-[22px] h-[22px] rounded-[6px] bg-white inline-grid place-items-center text-[11px] font-bold text-[#4285F4]">G</span>
              <span title="Meta Ads & Instagram" className="w-[22px] h-[22px] rounded-[6px] bg-[#0668E1] inline-grid place-items-center text-[10px] font-bold text-white">M</span>
              <span title="ChatGPT & GEO Search" className="w-[22px] h-[22px] rounded-[6px] bg-[#7C3AED] inline-grid place-items-center text-[10px] font-bold text-white">AI</span>
              <span title="WordPress & Custom Web" className="w-[22px] h-[22px] rounded-[6px] bg-[#7C3AED] inline-grid place-items-center text-[10px] font-bold text-white">W</span>
            </span>{' '}
            bring in qualified traffic with Google &amp; Meta Ads, and build websites designed to turn visitors into enquiries and sales.
          </p>

          {/* Dual CTAs (High-Contrast White Pill + Dark Glass Outline Pill) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7 w-full sm:w-auto">
            <button
              type="button"
              onClick={onOpenAudit}
              className="kx-btn-white w-full sm:w-auto justify-between sm:justify-center"
            >
              <span>Get Free Website Audit</span>
              <span className="kx-ar" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <a href="#audit-form" className="kx-btn-outline-dark w-full sm:w-auto justify-center">
              <span className="w-5 h-5 rounded-[5px] bg-[#7C3AED] text-white font-serif text-[13px] font-bold grid place-items-center">
                D
              </span>
              <span>Book a Strategy Call</span>
            </a>
          </div>

          {/* Direct Contact & Affordability Micro-line */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-[#A8A8A0]">
            <span>
              Affordable SEO &amp; PPC packages for startups &amp; enterprises
            </span>
            <span className="hidden sm:inline">·</span>
            <a href="tel:+918320368785" className="inline-flex items-center gap-1 text-white font-medium text-decoration-none hover:underline">
              <Phone className="w-3 h-3 text-[#F472B6]" /> +91 83203 68785
            </a>
            <span className="hidden sm:inline">·</span>
            <a href="mailto:digitomedia99@gmail.com" className="inline-flex items-center gap-1 text-white font-medium text-decoration-none hover:underline">
              <Mail className="w-3 h-3 text-[#60A5FA]" /> digitomedia99@gmail.com
            </a>
          </div>

          {/* Social Proof Strip with Overlapping Client Faces */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[14px] text-[#A8A8A0]">
            <span className="flex items-center" aria-hidden="true">
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#0E0E0F] bg-[#F97316] text-white font-mono text-[10px] font-bold grid place-items-center">AR</span>
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#0E0E0F] bg-[#C026D3] text-white font-mono text-[10px] font-bold grid place-items-center -ml-2">PS</span>
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#0E0E0F] bg-[#2563EB] text-white font-mono text-[10px] font-bold grid place-items-center -ml-2">DV</span>
              <span className="w-[30px] h-[30px] rounded-full border-2 border-[#0E0E0F] bg-[#2A2A2C] text-white font-mono text-[10px] font-bold grid place-items-center -ml-2">+</span>
            </span>
            <span>
              <b className="font-semibold text-white">500+ campaigns</b> managed across SEO, Paid Ads &amp; GEO ·{' '}
              <a
                href="#case-studies"
                className="font-medium text-white border-b border-white/30 hover:border-[#C084FC] hover:text-[#C084FC] transition-colors text-decoration-none pb-[1px]"
              >
                See verified results →
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Signature KudexaOS Masked Horizontal Showcase Strip */}
      <div className="relative z-10 mt-10 pb-6 overflow-hidden kx-strip-mask">
        <div className="kx-marquee-track px-4">
          {[...showcaseCards, ...showcaseCards].map((card, idx) => (
            <a
              key={idx}
              href={card.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(card.href);
                }
              }}
              className="w-[270px] sm:w-[390px] flex-none rounded-[16px] bg-white border border-white/20 hover:border-[#C084FC] transition-colors overflow-hidden text-decoration-none group"
            >
              {/* Image Window */}
              <div className="h-[152px] sm:h-[190px] bg-[#161618] border-b border-[rgba(18,18,18,0.08)] overflow-hidden relative">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[#121212]/90 text-[#E9D5FF] border border-white/15 font-mono text-[10px] tracking-[0.06em] uppercase">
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

      {/* Accredited Platform Partnerships Strip */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8A8A83] shrink-0">
            CERTIFIED &amp; ACCREDITED BY
          </span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-10">
            {partnerBadges.map((badge, i) => (
              <div
                key={i}
                className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[10px] bg-white border border-white/15 flex items-center justify-center"
              >
                <img
                  src={badge.src}
                  alt={badge.name}
                  className="h-6 sm:h-8 w-auto object-contain"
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
