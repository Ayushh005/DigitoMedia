import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ServicesBento() {
  const [activePill, setActivePill] = useState('seo');

  const navItems = [
    { id: 'seo', num: '01', label: 'SEO' },
    { id: 'ppc', num: '02', label: 'PPC Ads' },
    { id: 'webdev', num: '03', label: 'Web Design' },
    { id: 'smm', num: '04', label: 'Social Media' },
    { id: 'content', num: '05', label: 'Content' },
    { id: 'email', num: '06', label: 'Email' },
    { id: 'branding', num: '07', label: 'Branding' },
  ];

  const flagshipServices = [
    {
      id: 'svc-seo',
      key: 'seo',
      tag: '01 · SEARCH ENGINE OPTIMIZATION',
      flip: false,
      titlePrefix: 'Rank higher on Google with ',
      titleHighlight: 'proven SEO strategies',
      desc: 'DigitoMedia is an SEO company in India that helps businesses rank higher on Google with the help of proven SEO tools. We provide affordable SEO services for startups focused on qualified organic traffic.',
      whyChoose: "We don't believe in one-size-fits-all SEO. Every business has different goals, audiences, and competition—so we build custom strategies for measurable growth.",
      image: '/assets/images/4.png',
      imageAlt: 'SEO Keyword Growth and Search Analytics Chart',
      tabs: ['Organic Growth', 'Technical SEO', 'Local SEO'],
      tabMetrics: [
        { kpi: '20,400+ /mo', note: 'High-intent non-brand clicks within 90 days' },
        { kpi: '100/100 Crawl', note: 'Schema markup, Core Web Vitals & index hygiene' },
        { kpi: 'Top 3 Map Pack', note: 'Google Business Profile & local search authority' },
      ],
      items: [
        'Keyword research & high-intent commercial mapping',
        'On-page SEO, technical SEO & crawl architecture',
        'SEO content strategy, Local SEO & off-page authority',
        'Continuous SEO analytics, rank tracking & reporting',
      ],
    },
    {
      id: 'svc-ppc',
      key: 'ppc',
      tag: '02 · PPC – PAID ADVERTISING',
      flip: true,
      titlePrefix: 'Generate qualified leads & sales via ',
      titleHighlight: 'Google & Meta Ads',
      desc: 'We are a Google Ads agency that creates and manages paid ads to generate immediate traffic and sales through rigorous PPC campaign optimization and affordable management packages in India.',
      whyChoose: 'We focus on reaching the exact high-intent buyer, lowering customer acquisition cost (CAC), and maximizing conversions across Search and Social.',
      image: '/assets/images/5.png',
      imageAlt: 'Google Search Ads and Meta Paid Advertising Performance',
      tabs: ['Google Search Ads', 'Meta Ads', 'ROAS Bidding'],
      tabMetrics: [
        { kpi: '4.8x ROAS', note: 'High-intent search capture with negative keyword sculpting' },
        { kpi: '-45% Lower CAC', note: 'Scroll-stopping ad creatives & precision retargeting' },
        { kpi: '+120% Conversions', note: 'Continuous A/B landing page & bid optimization' },
      ],
      items: [
        'Google Search Ads, Shopping & display campaign engineering',
        'Meta Ads (Facebook & Instagram full-funnel retargeting)',
        'Affordable PPC management packages in India & globally',
        'Conversion tracking, A/B testing & ROI attribution',
      ],
    },
    {
      id: 'svc-webdev',
      key: 'webdev',
      tag: '03 · WEB DESIGN & DEVELOPMENT',
      flip: false,
      titlePrefix: 'Responsive websites engineered to ',
      titleHighlight: 'convert visitors into leads',
      desc: 'We provide web design services that make businesses look authoritative and generate consistent enquiries—including custom website design, WordPress development, and SEO-friendly e-commerce stores.',
      whyChoose: "We don't believe a website should simply look good; it should strengthen your brand, build instant credibility, and drive sales across every device.",
      image: '/assets/images/6.png',
      imageAlt: 'Custom Responsive Web Design and WordPress Development',
      tabs: ['Custom Design', 'WordPress & E-Com', 'Sub-0.5s Speed'],
      tabMetrics: [
        { kpi: '+40% Leads', note: 'Conversion-focused UI architecture across mobile & desktop' },
        { kpi: 'SEO-Friendly', note: 'Clean semantic structure built for WordPress & Shopify' },
        { kpi: '<0.5s Load', note: 'Passes Google Core Web Vitals out of the box' },
      ],
      items: [
        'Custom responsive web design & corporate brand sites',
        'WordPress website development & modular landing pages',
        'High-converting e-commerce stores with SEO architecture',
        'Mobile, tablet & desktop UX built for speed & enquiries',
      ],
    },
  ];

  const [tabSelections, setTabSelections] = useState({ seo: 0, ppc: 0, webdev: 0 });

  const secondaryServices = [
    {
      id: 'svc-smm',
      badge: '04 · SOCIAL MEDIA MARKETING',
      badgeColor: 'bg-[#F3EEFF] text-[#6D3FD8]',
      title: 'Social Media Marketing (SMM)',
      desc: 'We design content, draft strategic content calendars, and run proven SMM strategies helping you grow Instagram followers organically. Your social channels should tell your brand story, build trust, and drive business goals.',
      why: 'Strategy + creativity + data to keep your brand relevant and recognizable.',
      widgetType: 'social',
    },
    {
      id: 'svc-content',
      badge: '05 · CONTENT MARKETING',
      badgeColor: 'bg-[#E0F2FE] text-[#0369A1]',
      title: 'Content Marketing & Copywriting',
      desc: 'We develop a relevant digital content strategy to attract potential customers—covering blog writing, website content, SEO articles, social media copy, and email sequences aligned with business goals.',
      why: 'Stand out in endless feeds with authoritative, SEO-driven storytelling.',
      widgetType: 'content',
    },
    {
      id: 'svc-email',
      badge: '06 · EMAIL MARKETING',
      badgeColor: 'bg-[#DCFCE7] text-[#15803D]',
      title: 'Email Marketing & Automation',
      desc: 'Build relationships and earn customer trust with email automation, newsletter marketing, persuasive email copywriting, and drip sequences designed to promote products and generate repeat leads.',
      why: 'Strategic messaging, clear CTAs, and personalized automation that converts.',
      widgetType: 'email',
    },
    {
      id: 'svc-branding',
      badge: '07 · BRANDING & IDENTITY',
      badgeColor: 'bg-[#FCE7F3] text-[#BE185D]',
      title: 'Branding and Visual Identity',
      desc: 'At DigitoMedia, we craft a distinct personality for your business so customers remember your brand—spanning brand strategy, logo design, brand voice & messaging, and social media branding.',
      why: "Brands that don't just look good—they communicate your value effortlessly.",
      widgetType: 'branding',
    },
  ];

  const handleNavClick = (id) => {
    setActivePill(id);
    const el = document.getElementById(`svc-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="services">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* KudexaOS Intro Header + Segmented Pill Navigation Bar */}
        <div className="flex flex-col items-center text-center mb-10">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F] mb-3">
            OUR SERVICES · FULL-SPECTRUM EXECUTION
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.2vw,56px)] leading-[1.06] tracking-[-0.022em] text-[#121212] max-w-[18ch] m-0">
            The digital marketing system behind{' '}
            <em className="kx-grad-text">your business growth</em>
          </h2>

          {/* Recessed Segmented Pill Bar (kn-osnav) */}
          <div className="inline-flex flex-wrap justify-center gap-1 mt-7 p-1.5 rounded-[12px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.07)] max-w-full">
            {navItems.map((nav) => {
              const isCur = activePill === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleNavClick(nav.id)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] font-sans text-[13.5px] font-medium transition-all cursor-pointer border-0 ${
                    isCur
                      ? 'bg-white text-[#121212] shadow-[0_0_0_1px_rgba(18,18,18,0.12)]'
                      : 'bg-transparent text-[#66665F] hover:bg-white/70 hover:text-[#121212]'
                  }`}
                >
                  <i className={`not-italic font-mono text-[11px] ${isCur ? 'text-[#121212]' : 'text-[#6F6F68]'}`}>
                    {nav.num}
                  </i>
                  <span>{nav.label}</span>
                  {isCur && (
                    <span className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-[#D4FF00]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship 3 Alternating OS Showcases (SEO, PPC, Web Design) */}
        <div className="divide-y divide-[rgba(18,18,18,0.07)]">
          {flagshipServices.map((svc) => {
            const currentTab = tabSelections[svc.key] || 0;
            const currentMetric = svc.tabMetrics[currentTab];

            const visualPanel = (
              <div className="rounded-[20px] bg-[#F0EFEA] border border-[rgba(18,18,18,0.08)] p-3.5 hover:border-[rgba(18,18,18,0.22)] transition-colors">
                {/* Tab Switcher inside Visual Panel */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {svc.tabs.map((tabName, tIdx) => (
                    <button
                      key={tIdx}
                      type="button"
                      onClick={() => setTabSelections((prev) => ({ ...prev, [svc.key]: tIdx }))}
                      className={`px-3 py-1.5 rounded-full font-sans text-[12px] font-medium transition-all cursor-pointer border ${
                        currentTab === tIdx
                          ? 'bg-[#121212] text-white border-[#121212]'
                          : 'bg-white text-[#3A3A36] border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.3)]'
                      }`}
                    >
                      {tabName}
                    </button>
                  ))}
                </div>

                {/* Framed Image Stage */}
                <div className="rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-white">
                  <img
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="w-full h-[270px] sm:h-[310px] object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="p-4 bg-white border-t border-[rgba(18,18,18,0.08)] flex items-center justify-between gap-4">
                    <p className="font-sans text-[13px] text-[#3A3A36] m-0">
                      {currentMetric.note}
                    </p>
                    <span className="px-2.5 py-1 rounded-[6px] bg-[#D4FF00] text-[#121212] font-mono text-[13px] font-semibold shrink-0">
                      {currentMetric.kpi}
                    </span>
                  </div>
                </div>
              </div>
            );

            const textColumn = (
              <div className="flex flex-col">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
                  <i
                    className="w-2 h-2 rounded-full bg-[#D4FF00] inline-block"
                    style={{ boxShadow: '0 0 0 1.5px #121212' }}
                  />
                  <span>{svc.tag}</span>
                </span>

                <h3 className="font-serif font-normal text-[clamp(28px,3vw,40px)] leading-[1.12] tracking-[-0.02em] text-[#121212] mt-4 mb-0">
                  {svc.titlePrefix}
                  <em className="kx-grad-text">{svc.titleHighlight}</em>
                </h3>

                <p className="font-sans text-[15.5px] leading-[1.6] text-[#3A3A36] mt-4 mb-0">
                  {svc.desc}
                </p>

                {/* Numbered Feature List (01..04) */}
                <ul className="list-none p-0 m-0 mt-6 border-t border-[rgba(18,18,18,0.08)]">
                  {svc.items.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-baseline gap-3.5 py-3.5 border-b border-[rgba(18,18,18,0.08)] font-sans text-[14.5px] text-[#3A3A36] hover:text-[#121212] hover:pl-1.5 transition-all"
                    >
                      <span className="font-mono text-[11.5px] text-[#6F6F68] shrink-0">
                        0{pIdx + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-sans text-[13.5px] italic text-[#66665F] mt-4 mb-0">
                  <strong className="not-italic text-[#121212]">Why choose DigitoMedia:</strong> {svc.whyChoose}
                </p>

                <div className="mt-7">
                  <a href="#audit-form" className="kx-btn">
                    <span>Get Custom Proposal</span>
                    <span className="kx-ar" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>
            );

            return (
              <div
                key={svc.id}
                id={svc.id}
                className="py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center scroll-mt-24"
              >
                {svc.flip ? (
                  <>
                    <div className="order-1 lg:order-1">{textColumn}</div>
                    <div className="order-2 lg:order-2">{visualPanel}</div>
                  </>
                ) : (
                  <>
                    <div className="order-2 lg:order-1">{visualPanel}</div>
                    <div className="order-1 lg:order-2">{textColumn}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* KudexaOS 2-Column Editorial White Cards Grid (SMM, Content, Email, Branding) */}
        <div className="pt-12 border-t border-[rgba(18,18,18,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {secondaryServices.map((card) => (
              <div
                key={card.id}
                id={card.id}
                className="bg-white rounded-[20px] border border-[rgba(18,18,18,0.1)] p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_210px] gap-6 items-center hover:border-[rgba(18,18,18,0.28)] transition-colors scroll-mt-24"
              >
                {/* Left Content */}
                <div>
                  <span
                    className={`inline-block font-mono text-[10.5px] font-semibold tracking-[0.07em] uppercase px-2.5 py-1 rounded-full ${card.badgeColor}`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="font-serif font-normal text-[26px] leading-[1.14] tracking-[-0.02em] text-[#121212] mt-4 mb-2.5">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[14.5px] leading-[1.55] text-[#3A3A36] mb-3">
                    {card.desc}
                  </p>
                  <p className="font-sans text-[12.5px] text-[#66665F] mb-4">
                    <b className="text-[#121212]">Edge:</b> {card.why}
                  </p>
                  <a
                    href="#audit-form"
                    className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-semibold text-[#121212] border-b border-[rgba(18,18,18,0.2)] hover:border-[#121212] pb-0.5 text-decoration-none transition-colors"
                  >
                    <span>Explore package</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Right Bespoke Mini UI Widget (KudexaOS `.kn-gxv` style) */}
                <div className="flex justify-center">
                  {card.widgetType === 'social' && (
                    <div className="w-full max-w-[210px] space-y-2">
                      <div className="p-2.5 rounded-[12px] bg-white border border-[rgba(18,18,18,0.1)] flex items-center gap-2.5 text-[12px] font-medium text-[#121212]">
                        <span className="w-6 h-6 rounded-[6px] bg-[#E1306C] text-white font-mono text-[10px] grid place-items-center font-bold">IG</span>
                        <span>Reels &amp; Carousels</span>
                      </div>
                      <div className="p-2.5 rounded-[12px] bg-white border border-[rgba(18,18,18,0.1)] flex items-center gap-2.5 text-[12px] font-medium text-[#121212]">
                        <span className="w-6 h-6 rounded-[6px] bg-[#0A66C2] text-white font-mono text-[10px] grid place-items-center font-bold">IN</span>
                        <span>Authority Calendar</span>
                      </div>
                      <div className="p-2.5 rounded-[12px] bg-[#121212] text-white text-[12px]">
                        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#D4FF00] block">ORGANIC REACH</span>
                        <span className="font-serif text-[16px]">+190% Follower Growth</span>
                      </div>
                    </div>
                  )}

                  {card.widgetType === 'content' && (
                    <div className="w-full max-w-[210px] space-y-2">
                      <div className="p-2.5 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)] text-[11.5px] text-[#6F6F68]">
                        <s>Generic AI Filler</s>
                      </div>
                      <div className="p-3.5 rounded-[12px] bg-[#121212] text-white">
                        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#D4FF00] block mb-1">
                          SEO + BRAND VOICE
                        </span>
                        <span className="font-serif text-[14px] leading-snug block">
                          Long-form blogs, web copy &amp; pillar guides built to rank #1.
                        </span>
                      </div>
                    </div>
                  )}

                  {card.widgetType === 'email' && (
                    <div className="w-full max-w-[210px] space-y-2">
                      <div className="p-2.5 rounded-[12px] bg-white border border-[rgba(18,18,18,0.1)] relative pr-11">
                        <span className="font-sans text-[12px] font-semibold text-[#121212] block">Welcome Sequence</span>
                        <small className="text-[10.5px] text-[#6F6F68]">Day 0 · Lead magnet</small>
                        <em className="not-italic absolute right-2.5 top-2.5 font-mono text-[10px] font-bold text-[#15803D]">58% Open</em>
                      </div>
                      <div className="p-2.5 rounded-[12px] bg-white border border-[rgba(18,18,18,0.1)] relative pr-11">
                        <span className="font-sans text-[12px] font-semibold text-[#121212] block">Drip Conversion</span>
                        <small className="text-[10.5px] text-[#6F6F68]">Automated nurture</small>
                        <em className="not-italic absolute right-2.5 top-2.5 font-mono text-[10px] font-bold text-[#4338CA]">3.4x ROI</em>
                      </div>
                    </div>
                  )}

                  {card.widgetType === 'branding' && (
                    <div className="w-full max-w-[210px] p-4 rounded-[14px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.1)] space-y-2.5">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#BE185D] font-bold block">
                        BRAND SYSTEM
                      </span>
                      <div className="font-serif text-[18px] text-[#121212] leading-tight">
                        Logo, Voice &amp; Visual Kit
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-[#121212]" />
                        <span className="w-5 h-5 rounded-full bg-[#D4FF00] border border-[rgba(18,18,18,0.2)]" />
                        <span className="w-5 h-5 rounded-full bg-[#4338CA]" />
                        <span className="ml-auto font-mono text-[10px] text-[#66665F]">100% Custom</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
