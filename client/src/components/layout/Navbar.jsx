import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar({ onNavigate, currentPath, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'dm' | 'wl' | null
  const [activeDmCat, setActiveDmCat] = useState('nextgen');
  const [activeWlCat, setActiveWlCat] = useState('wl-seo');
  const [mobileSubmenu, setMobileSubmenu] = useState(null); // 'dm' | 'wl' | null
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (e, to) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(to);
    } else {
      window.location.href = to;
    }
  };

  const handleContactAction = (e) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (currentPath === '/' || !onOpenContact) {
      onNavigate('/#audit-form');
    } else {
      onOpenContact();
    }
  };

  const digitalMarketingCategories = [
    {
      id: 'nextgen',
      label: 'Next-Gen SEO',
      href: '/next-gen-seo',
      items: [
        { label: 'AI SEO Services', href: '/next-gen-seo#ai-seo-services' },
        { label: 'AEO (Answer Engine Optimization)', href: '/next-gen-seo#aeo' },
        { label: 'GEO (Generative Engine Optimization)', href: '/next-gen-seo#geo' },
      ],
    },
    {
      id: 'organic',
      label: 'Organic Search',
      href: '/organic-search',
      items: [
        { label: 'Best SEO Company', href: '/organic-search#best-seo-company' },
        { label: 'SEO Services', href: '/organic-search#seo-services' },
        { label: 'Local SEO Services', href: '/organic-search#local-seo-services' },
        { label: 'Ecommerce SEO', href: '/organic-search#ecommerce-seo' },
        { label: 'Amazon SEO', href: '/organic-search#amazon-seo' },
        { label: 'SEO For Small Business', href: '/organic-search#seo-for-small-business' },
        { label: 'Google Map Marketing', href: '/organic-search#google-map-marketing' },
        { label: 'Website Optimization', href: '/organic-search#website-optimization' },
      ],
    },
    {
      id: 'industries',
      label: 'SEO By Industries',
      href: '/seo-by-industries',
      items: [
        { label: 'Real Estate SEO', href: '/seo-by-industries#real-estate-seo' },
        { label: 'Health Care SEO', href: '/seo-by-industries#health-care-seo' },
        { label: 'Dental SEO', href: '/seo-by-industries#dental-seo' },
        { label: 'B2B SEO', href: '/seo-by-industries#b2b-seo' },
        { label: 'Automotive SEO', href: '/seo-by-industries#automotive-seo' },
        { label: 'Law Firm SEO', href: '/seo-by-industries#law-firm-seo' },
      ],
    },
    {
      id: 'paid',
      label: 'Paid Marketing',
      href: '/paid-marketing',
      items: [
        { label: 'Google Ads', href: '/paid-marketing#google-ads' },
        { label: 'Meta Ads', href: '/paid-marketing#meta-ads' },
      ],
    },
    {
      id: 'social',
      label: 'Social Media',
      href: '/social-media',
      items: [
        { label: 'Social Media Marketing', href: '/social-media#social-media-marketing' },
      ],
    },
    {
      id: 'content',
      label: 'Content Marketing',
      href: '/content-marketing',
      items: [
        { label: 'Content Strategy & Copywriting', href: '/content-marketing#content-strategy' },
        { label: 'Link Building', href: '/content-marketing#link-building' },
        { label: 'Guest Posting', href: '/content-marketing#guest-posting' },
      ],
    },
  ];

  const whiteLabelCategories = [
    {
      id: 'wl-seo',
      label: 'White Label SEO',
      href: '/white-label-seo',
      items: [
        { label: 'White Label SEO', href: '/white-label-seo#white-label-seo' },
        { label: 'SEO Reseller', href: '/white-label-seo#seo-reseller' },
        { label: 'Outsource SEO', href: '/white-label-seo#outsource-seo' },
      ],
    },
    {
      id: 'wl-paid-social',
      label: 'White Label PPC & SMO',
      href: '/white-label-ppc-smo',
      items: [
        { label: 'White Label PPC', href: '/white-label-ppc-smo#white-label-ppc' },
        { label: 'White Label SMO', href: '/white-label-ppc-smo#white-label-smo' },
      ],
    },
  ];

  const isDmScreenActive = digitalMarketingCategories.some((c) => c.href === currentPath);
  const isWlScreenActive = whiteLabelCategories.some((c) => c.href === currentPath);

  const renderCategoryFlyout = (categories, activeCatId, setActiveCatId) => {
    const activeCat = categories.find((c) => c.id === activeCatId) || categories[0];
    return (
      <div className="absolute top-full left-0 pt-1 z-50">
        <div
          className="flex rounded-[16px] bg-white border border-[rgba(18,18,18,0.12)] overflow-hidden"
          style={{ boxShadow: '0 24px 48px -24px rgba(18,18,18,0.28)' }}
        >
          <div className="w-[225px] p-2 border-r border-[rgba(18,18,18,0.08)] bg-white space-y-0.5">
            {categories.map((cat) => {
              const isActive = activeCat.id === cat.id;
              const isCurrentRoute = currentPath === cat.href;
              return (
                <a
                  key={cat.id}
                  href={cat.href}
                  onMouseEnter={() => setActiveCatId(cat.id)}
                  onClick={(e) => handleLinkClick(e, cat.href)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-[10px] font-sans text-[13.5px] font-semibold transition-colors text-decoration-none ${isCurrentRoute
                    ? 'bg-[#121212] text-white'
                    : isActive
                      ? 'bg-[#F0EFEA] text-[#121212]'
                      : 'text-[#3A3A36] hover:bg-[#F8F8F6] hover:text-[#121212]'
                    }`}
                >
                  <span>{cat.label}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 ${isCurrentRoute
                      ? 'text-[#F472B6]'
                      : isActive
                        ? 'text-[#121212]'
                        : 'text-[#6F6F68]'
                      }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="w-[275px] p-3 bg-[#F8F8F6] flex flex-col justify-between">
            <div>
              <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6F6F68]">
                {activeCat.label}
              </div>
              <div className="space-y-0.5 mt-1">
                {activeCat.items.map((sub, sIdx) => (
                  <a
                    key={sIdx}
                    href={sub.href}
                    onClick={(e) => handleLinkClick(e, sub.href)}
                    className="flex items-center justify-between px-2.5 py-2 rounded-[8px] font-sans text-[13px] font-medium text-[#3A3A36] hover:bg-white hover:text-[#121212] transition-colors text-decoration-none group"
                  >
                    <span className="truncate">{sub.label}</span>
                    <ArrowRight className="w-3 h-3 text-[#66665F] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <a
              href={activeCat.href}
              onClick={(e) => handleLinkClick(e, activeCat.href)}
              className="mt-3 mx-2 px-3 py-2 rounded-[10px] bg-[#7C3AED] text-white font-mono text-[11px] font-semibold text-center text-decoration-none hover:bg-[#6D28D9] transition-colors"
            >
              Explore {activeCat.label} →
            </a>
          </div>
        </div>
      </div>
    );
  };

  const getNavLinkClass = (isActive) =>
    `relative font-sans text-[13.5px] py-1.5 transition-colors text-decoration-none whitespace-nowrap ${
      isActive
        ? 'text-[#000000] font-bold'
        : 'text-[#5A5A54] font-medium hover:text-[#121212]'
    }`;

  const isPackagesActive =
    currentPath === '/' && typeof window !== 'undefined' && window.location.hash === '#calculator';
  const isHomeActive = currentPath === '/' && !isPackagesActive;

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(18,18,18,0.07)] bg-[#F8F8F6]/85 backdrop-blur-md">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[60px] sm:h-[68px] flex items-center justify-between gap-3 sm:gap-4 relative">
        {/* Brand Logo -> Home */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center text-decoration-none shrink-0"
        >
          <BrandLogo />
        </a>

        {/* Center Clean Navigation */}
        <nav ref={navRef} aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {/* 0. Home */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-current={isHomeActive ? 'page' : undefined}
            className={getNavLinkClass(isHomeActive)}
          >
            Home
          </a>

          {/* 1. Digital Marketing Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => setOpenDropdown('dm')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'dm'}
              onClick={() => setOpenDropdown(openDropdown === 'dm' ? null : 'dm')}
              className={`inline-flex items-center gap-1 font-sans text-[13.5px] py-1.5 bg-transparent border-0 cursor-pointer transition-colors whitespace-nowrap ${
                isDmScreenActive
                  ? 'text-[#000000] font-bold'
                  : openDropdown === 'dm'
                    ? 'text-[#121212] font-semibold'
                    : 'text-[#5A5A54] font-medium hover:text-[#121212]'
              }`}
            >
              <span>Digital Marketing</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isDmScreenActive ? 'text-[#000000]' : 'text-[#66665F]'
                } ${openDropdown === 'dm' ? 'rotate-180 text-[#121212]' : ''}`}
              />
            </button>

            {openDropdown === 'dm' &&
              renderCategoryFlyout(digitalMarketingCategories, activeDmCat, setActiveDmCat)}
          </div>

          {/* 2. Design & Development */}
          <a
            href="/design-development"
            onClick={(e) => handleLinkClick(e, '/design-development')}
            aria-current={currentPath === '/design-development' ? 'page' : undefined}
            className={getNavLinkClass(currentPath === '/design-development')}
          >
            Design &amp; Development
          </a>

          {/* 3. White Label Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => setOpenDropdown('wl')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'wl'}
              onClick={() => setOpenDropdown(openDropdown === 'wl' ? null : 'wl')}
              className={`inline-flex items-center gap-1 font-sans text-[13.5px] py-1.5 bg-transparent border-0 cursor-pointer transition-colors whitespace-nowrap ${
                isWlScreenActive
                  ? 'text-[#000000] font-bold'
                  : openDropdown === 'wl'
                    ? 'text-[#121212] font-semibold'
                    : 'text-[#5A5A54] font-medium hover:text-[#121212]'
              }`}
            >
              <span>White Label</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isWlScreenActive ? 'text-[#000000]' : 'text-[#66665F]'
                } ${openDropdown === 'wl' ? 'rotate-180 text-[#121212]' : ''}`}
              />
            </button>

            {openDropdown === 'wl' &&
              renderCategoryFlyout(whiteLabelCategories, activeWlCat, setActiveWlCat)}
          </div>

          {/* 4. Packages */}
          <a
            href="/#calculator"
            onClick={(e) => handleLinkClick(e, '/#calculator')}
            className={getNavLinkClass(isPackagesActive)}
          >
            Packages
          </a>

          {/* 5. Training & Internship */}
          <a
            href="/training-internship"
            onClick={(e) => handleLinkClick(e, '/training-internship')}
            aria-current={currentPath === '/training-internship' ? 'page' : undefined}
            className={getNavLinkClass(currentPath === '/training-internship')}
          >
            Training &amp; Internship
          </a>
        </nav>

        {/* Right Action Area -> Contact Us Pill Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="/#audit-form"
            onClick={handleContactAction}
            className="hidden sm:inline-flex kx-btn-sm"
          >
            <span>Contact Us</span>
            <span className="kx-ar-sm" aria-hidden="true">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden w-[38px] h-[38px] rounded-full border border-[rgba(18,18,18,0.14)] bg-white text-[#121212] grid place-items-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F8F6] border-b border-[rgba(18,18,18,0.12)] px-5 py-6 space-y-2 max-h-[82vh] overflow-y-auto">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none"
          >
            Home
          </a>

          <div className="border-b border-[rgba(18,18,18,0.07)] pb-2">
            <button
              type="button"
              onClick={() => setMobileSubmenu(mobileSubmenu === 'dm' ? null : 'dm')}
              className="w-full py-2 flex items-center justify-between text-[15px] font-medium text-[#121212] bg-transparent border-0 cursor-pointer"
            >
              <span>Digital Marketing</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu === 'dm' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubmenu === 'dm' && (
              <div className="pl-3 pt-1 pb-2 space-y-2">
                {digitalMarketingCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <a
                      href={cat.href}
                      onClick={(e) => handleLinkClick(e, cat.href)}
                      className="block py-1.5 text-[14px] font-semibold text-[#121212] text-decoration-none"
                    >
                      {cat.label} →
                    </a>
                    <div className="flex flex-wrap gap-1.5 pl-2">
                      {cat.items.map((sub, sIdx) => (
                        <a
                          key={sIdx}
                          href={sub.href}
                          onClick={(e) => handleLinkClick(e, sub.href)}
                          className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,18,18,0.1)] text-[11.5px] font-medium text-[#3A3A36] text-decoration-none"
                        >
                          {sub.label.split('(')[0].trim()}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <a
            href="/design-development"
            onClick={(e) => handleLinkClick(e, '/design-development')}
            className={`block py-2 text-[15px] font-medium border-b border-[rgba(18,18,18,0.07)] text-decoration-none ${
              currentPath === '/design-development' ? 'text-[#7C3AED] font-semibold' : 'text-[#121212]'
            }`}
          >
            Design &amp; Development
          </a>

          <div className="border-b border-[rgba(18,18,18,0.07)] pb-2">
            <button
              type="button"
              onClick={() => setMobileSubmenu(mobileSubmenu === 'wl' ? null : 'wl')}
              className="w-full py-2 flex items-center justify-between text-[15px] font-medium text-[#121212] bg-transparent border-0 cursor-pointer"
            >
              <span>White Label</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu === 'wl' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubmenu === 'wl' && (
              <div className="pl-3 pt-1 pb-2 space-y-2">
                {whiteLabelCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <a
                      href={cat.href}
                      onClick={(e) => handleLinkClick(e, cat.href)}
                      className="block py-1.5 text-[14px] font-semibold text-[#121212] text-decoration-none"
                    >
                      {cat.label} →
                    </a>
                    <div className="flex flex-wrap gap-1.5 pl-2">
                      {cat.items.map((sub, sIdx) => (
                        <a
                          key={sIdx}
                          href={sub.href}
                          onClick={(e) => handleLinkClick(e, sub.href)}
                          className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,18,18,0.1)] text-[11.5px] font-medium text-[#3A3A36] text-decoration-none"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <a
            href="/#calculator"
            onClick={(e) => handleLinkClick(e, '/#calculator')}
            className="block py-2 text-[15px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.07)] text-decoration-none"
          >
            Packages
          </a>
          <a
            href="/training-internship"
            onClick={(e) => handleLinkClick(e, '/training-internship')}
            className={`block py-2 text-[15px] font-medium border-b border-[rgba(18,18,18,0.07)] text-decoration-none ${
              currentPath === '/training-internship' ? 'text-[#7C3AED] font-semibold' : 'text-[#121212]'
            }`}
          >
            Training &amp; Internship
          </a>

          <div className="pt-3">
            <a
              href="/#audit-form"
              onClick={handleContactAction}
              className="kx-btn w-full justify-between"
            >
              <span>Contact Us</span>
              <span className="kx-ar"><ArrowRight className="w-4 h-4" /></span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
