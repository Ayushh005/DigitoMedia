import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ChevronDown, Menu, X, Search, Share2, DollarSign, PenTool, Layout, MailCheck, Award } from 'lucide-react';

export default function Navbar({ onOpenAudit }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const servicesList = [
    { title: "SEO (Search Engine Optimization)", desc: "Keyword research, technical SEO & organic traffic", href: "#services", icon: Search, tag: "CORE" },
    { title: "Social Media Marketing (SMM)", desc: "Reels, calendars & organic Instagram growth", href: "#services", icon: Share2, tag: "BRAND" },
    { title: "PPC – Paid Advertising", desc: "Google Search Ads & Meta Ads (4.8x ROAS)", href: "#services", icon: DollarSign, tag: "ADS" },
    { title: "Content Marketing", desc: "Blogs, website copywriting & SEO strategy", href: "#services", icon: PenTool, tag: "GROWTH" },
    { title: "Web Design & Development", desc: "WordPress, custom & eCommerce (<0.5s CWV)", href: "#services", icon: Layout, tag: "WEB" },
    { title: "Email Marketing", desc: "Automation, newsletters & drip sequences", href: "#services", icon: MailCheck, tag: "FLOW" },
    { title: "Branding and Identity", desc: "Logos, brand voice & social visual identity", href: "#services", icon: Award, tag: "ID" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(18,18,18,0.07)] bg-[#F8F8F6]/85 backdrop-blur-md">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] flex items-center justify-between gap-4 relative">
        {/* Kudexa-style Brand Lockup */}
        <a href="#" className="flex items-center gap-2.5 text-decoration-none shrink-0 group">
          <span className="relative w-7 h-7 rounded-[7px] bg-[#121212] flex items-center justify-center p-1">
            <img
              src="/assets/images/logo2.png"
              alt="DigitoMedia"
              className="w-full h-full object-contain brightness-0 invert"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span
              className="absolute -right-[2px] -bottom-[2px] w-[7px] h-[7px] rounded-[2px] bg-[#D4FF00]"
              style={{ boxShadow: '0 0 0 2px #F8F8F6' }}
            />
          </span>
          <span className="flex items-center gap-2.5">
            <span className="font-serif text-[22px] font-normal tracking-[-0.02em] text-[#121212] leading-none">
              DigitoMedia
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] font-normal tracking-[0.08em] uppercase text-[#6F6F68] border-l border-[rgba(18,18,18,0.12)] pl-2.5 leading-none">
              AI GROWTH AGENCY
            </span>
          </span>
        </a>

        {/* Center Clean Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          <a
            href="#about"
            className="relative font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] py-1.5 transition-colors text-decoration-none after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-[#121212] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
          >
            Philosophy
          </a>

          <a
            href="#case-studies"
            className="relative inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] py-1.5 transition-colors text-decoration-none after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-[#121212] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
          >
            <i className="klk-live" aria-hidden="true" />
            <span>Results &amp; Cases</span>
          </a>

          {/* Dropdown Menu */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="inline-flex items-center gap-1 font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] py-1.5 bg-transparent border-0 cursor-pointer transition-colors"
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[#66665F] transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#121212]' : ''}`} />
            </button>

            {servicesOpen && (
              <div
                className="absolute top-full -left-24 mt-2 w-[390px] p-2 rounded-[18px] bg-white border border-[rgba(18,18,18,0.12)] z-50"
                style={{ boxShadow: '0 24px 48px -24px rgba(18,18,18,0.28)' }}
              >
                <div className="space-y-0.5">
                  {servicesList.map((svc, i) => {
                    const IconComp = svc.icon;
                    return (
                      <a
                        key={i}
                        href={svc.href}
                        onClick={() => setServicesOpen(false)}
                        className="grid grid-cols-[40px_minmax(0,1fr)_16px] items-center gap-3.5 p-2.5 rounded-[12px] hover:bg-[#F0EFEA] transition-colors group text-decoration-none"
                      >
                        <span className="w-10 h-10 rounded-[11px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.07)] group-hover:bg-white group-hover:border-[rgba(18,18,18,0.12)] grid place-items-center text-[#121212] transition-colors">
                          <IconComp className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 font-sans text-[14px] font-semibold text-[#121212]">
                            <span className="truncate">{svc.title}</span>
                            <em className="not-italic px-1.5 py-0.5 rounded-[5px] bg-[#D4FF00] text-[#121212] font-mono text-[10px] font-medium uppercase tracking-[0.06em] shrink-0">
                              {svc.tag}
                            </em>
                          </span>
                          <small className="block text-[12.5px] text-[#66665F] truncate mt-0.5">
                            {svc.desc}
                          </small>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#66665F] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#121212] transition-all" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <a
            href="#calculator"
            className="relative font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] py-1.5 transition-colors text-decoration-none after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-[#121212] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
          >
            ROI Simulator
          </a>

          <a
            href="#tech-suite"
            className="relative font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] py-1.5 transition-colors text-decoration-none after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-[#121212] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
          >
            AI Engine
          </a>

          <a
            href="#faq"
            className="relative font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] py-1.5 transition-colors text-decoration-none after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-[#121212] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
          >
            FAQ
          </a>
        </nav>

        {/* Right Action Area */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAudit}
            className="hidden sm:inline-block font-sans text-[14px] font-medium text-[#3A3A36] hover:text-[#121212] bg-transparent border-0 cursor-pointer px-2 py-1 transition-colors"
          >
            Free Audit
          </button>

          <a href="#audit-form" className="kx-btn-sm">
            <span>Book a Call</span>
            <span className="kx-ar-sm" aria-hidden="true">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden w-[34px] h-[34px] rounded-full border border-[rgba(18,18,18,0.12)] bg-transparent text-[#121212] grid place-items-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F8F6] border-b border-[rgba(18,18,18,0.12)] px-5 py-6 space-y-3">
          <a onClick={() => setMobileMenuOpen(false)} href="#services" className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none">
            Digital Marketing Services (7)
          </a>
          <a onClick={() => setMobileMenuOpen(false)} href="#about" className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none">
            Our Philosophy &amp; Team
          </a>
          <a onClick={() => setMobileMenuOpen(false)} href="#case-studies" className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none">
            Before vs After Results
          </a>
          <a onClick={() => setMobileMenuOpen(false)} href="#calculator" className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none">
            ROI Growth Simulator
          </a>
          <a onClick={() => setMobileMenuOpen(false)} href="#tech-suite" className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none">
            DIGITO AI Engine &amp; GEO
          </a>
          <a onClick={() => setMobileMenuOpen(false)} href="#faq" className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none">
            Questions &amp; Answers
          </a>
          <div className="pt-3 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); onOpenAudit(); }}
              className="kx-btn-outline w-full justify-center"
            >
              Get Free Website Audit
            </button>
            <a
              onClick={() => setMobileMenuOpen(false)}
              href="#audit-form"
              className="kx-btn w-full justify-between"
            >
              <span>Book Free Consultation</span>
              <span className="kx-ar"><ArrowRight className="w-4 h-4" /></span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
