import React, { useState, useEffect, useLayoutEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesBento from './components/ServicesBento';
import InteractiveCalculator from './components/InteractiveCalculator';
import GrowthCaseStudies from './components/GrowthCaseStudies';
import AiProcessPipeline from './components/AiProcessPipeline';
import ProprietaryTechSuite from './components/ProprietaryTechSuite';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import AuditLeadForm from './components/AuditLeadForm';
import InsightsBlog from './components/InsightsBlog';
import Footer from './components/Footer';
import CategoryScreen from './components/CategoryScreen';
import TrainingComingSoon from './components/TrainingComingSoon';
import { allCategoryScreens } from './data/digitalMarketingScreens';
import { X, ArrowRight, MessageCircle, AlertTriangle } from 'lucide-react';

export default function App() {
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname.replace(/\/+$/, '') || '/'
  );
  const [currentHash, setCurrentHash] = useState(
    () => window.location.hash.replace(/^#/, '')
  );
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [modalUrl, setModalUrl] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('SEO Traffic');
  const [auditScanning, setAuditScanning] = useState(false);
  const [auditDone, setAuditDone] = useState(false);

  const goals = ['SEO Traffic', 'PPC ROAS', 'GEO & ChatGPT', 'Web Speed', 'Leads & Sales'];

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname.replace(/\/+$/, '') || '/');
      setCurrentHash(window.location.hash.replace(/^#/, ''));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [currentPath]);

  const navigate = (to) => {
    if (to.startsWith('#')) {
      const hashId = to.slice(1);
      setCurrentHash(hashId);
      const targetEl = document.getElementById(hashId);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const [rawPath, hash] = to.split('#');
    const cleanPath = (rawPath || '/').replace(/\/+$/, '') || '/';
    const isRouteChange = cleanPath !== currentPath;
    setCurrentHash(hash || '');

    if (isRouteChange) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.history.pushState({}, '', to);
      setCurrentPath(cleanPath);
    } else if (hash) {
      window.history.replaceState({}, '', to);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({
            behavior: isRouteChange ? 'instant' : 'smooth',
            block: 'center',
          });
        }
      }, isRouteChange ? 0 : 40);
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: isRouteChange ? 'instant' : 'smooth',
      });
    }
  };

  const activeScreen = allCategoryScreens[currentPath];

  const handleRunScan = (e) => {
    e?.preventDefault();
    if (!modalUrl) return;
    setAuditScanning(true);
    setAuditDone(false);

    setTimeout(() => {
      setAuditScanning(false);
      setAuditDone(true);
    }, 1500);
  };

  return (
    <div className="bg-[#F8F8F6] text-[#121212] font-sans antialiased min-h-screen relative">
      {/* Translucent Glass Sticky Header */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenContact={() => setContactModalOpen(true)}
      />

      {/* Main Content Flow: Dedicated Screen OR Home Overview */}
      <main key={currentPath} className="w-full relative kx-page-enter">
        {currentPath === '/training-internship' ? (
          <TrainingComingSoon
            onNavigate={navigate}
            onOpenContact={() => setContactModalOpen(true)}
          />
        ) : activeScreen ? (
          <CategoryScreen
            key={activeScreen.path}
            screen={activeScreen}
            onNavigate={navigate}
            onOpenContact={() => setContactModalOpen(true)}
          />
        ) : (
          <>
            <Hero
              onNavigate={navigate}
              onOpenAudit={() => {
                setAuditModalOpen(true);
                setAuditDone(false);
              }}
            />
            <AboutSection />
            <ServicesBento />
            <GrowthCaseStudies />
            <InteractiveCalculator />
            <AiProcessPipeline />
            <ProprietaryTechSuite />
            <Testimonials />
            <FaqSection />
            <AuditLeadForm />
            <InsightsBlog />

            {/* KudexaOS Signature Closing Band (Home only) */}
            <section className="py-16 lg:py-24 bg-[#F8F8F6]">
              <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center border-t border-[rgba(18,18,18,0.08)] pt-16 relative">
                {/* Short Gradient Accent Line at Center Top Hairline */}
                <div
                  className="absolute left-1/2 -top-[1px] -translate-x-1/2 w-[220px] h-[1px]"
                  style={{ background: 'linear-gradient(90deg, #4338CA, #7C3AED, #C026D3, #0E9F6E)' }}
                  aria-hidden="true"
                />

                <h2 className="font-serif font-normal text-[clamp(36px,4.4vw,54px)] leading-[1.06] tracking-[-0.022em] text-[#121212] m-0">
                  Your business growth,{' '}
                  <em className="kx-grad-text">built to scale</em>
                </h2>

                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setAuditModalOpen(true);
                      setAuditDone(false);
                    }}
                    className="kx-btn h-[56px] text-[16px]"
                  >
                    <span>Get Free Website Audit</span>
                    <span className="kx-ar" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>

                <div className="mt-4 font-sans text-[13.5px] text-[#6F6F68]">
                  <b className="text-[#121212] font-semibold">Free comprehensive audit</b> · SEO, Paid Ads &amp; GEO analysis in 4 hours
                </div>

                <a
                  href="#audit-form"
                  className="inline-block mt-2.5 font-sans text-[14px] font-medium text-[#3A3A36] border-b border-[rgba(18,18,18,0.16)] hover:border-[#121212] hover:text-[#121212] transition-colors text-decoration-none pb-0.5"
                >
                  Or schedule your consultation call directly →
                </a>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Dark Footer with Oversized DigitoMedia Watermark */}
      <Footer onNavigate={navigate} />

      {/* KudexaOS Split-Pane Free Website Audit Modal */}
      {auditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-[rgba(18,18,18,0.38)] backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-[960px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.14)] rounded-[24px] overflow-hidden grid grid-cols-1 md:grid-cols-2"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setAuditModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-white border border-[rgba(18,18,18,0.12)] text-[#121212] grid place-items-center cursor-pointer hover:border-[#121212] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Pane: Interactive Goal & Domain Audit Box */}
            <div className="p-6 sm:p-9 flex flex-col justify-between bg-[#F8F8F6]">
              <div>
                <h3 className="font-serif font-normal text-[28px] sm:text-[32px] leading-[1.1] tracking-[-0.02em] text-[#121212] pr-8 m-0">
                  Start with a free audit of your website
                </h3>
                <p className="font-sans text-[14.5px] text-[#66665F] mt-2 mb-5">
                  DigitoMedia scans your rankings, Core Web Vitals speed &amp; AI citations—and shows what to fix first.
                </p>

                {/* Goal Selector Box */}
                <div className="bg-white border border-[rgba(18,18,18,0.12)] rounded-[18px] p-4 space-y-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-[7px] bg-[#7C3AED] text-white font-serif text-[13px] grid place-items-center shrink-0">
                      D
                    </span>
                    <span className="font-sans text-[14px] font-medium text-[#121212]">
                      What do you want DigitoMedia to grow?
                    </span>
                  </div>

                  {/* Pill Goal Selector */}
                  <div className="flex flex-wrap gap-1.5">
                    {goals.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setSelectedGoal(g)}
                        className={`px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium border cursor-pointer transition-colors ${selectedGoal === g
                          ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                          : 'bg-white text-[#3A3A36] border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.32)]'
                          }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  {/* URL Input Form */}
                  <form onSubmit={handleRunScan} className="flex items-center gap-2 pt-2 border-t border-[rgba(18,18,18,0.08)]">
                    <input
                      type="url"
                      required
                      value={modalUrl}
                      onChange={(e) => setModalUrl(e.target.value)}
                      placeholder="https://yourwebsite.com"
                      className="flex-1 min-w-0 py-2 px-1 bg-transparent border-0 text-[14.5px] text-[#121212] placeholder-[#6F6F68] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={auditScanning || !modalUrl}
                      className="w-9 h-9 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white grid place-items-center border-0 cursor-pointer shrink-0 disabled:opacity-40"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {auditScanning && (
                  <div className="mt-4 p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.1)] space-y-2">
                    <div className="flex justify-between font-mono text-[11px] text-[#121212]">
                      <span>SCANNING {selectedGoal.toUpperCase()} SIGNALS...</span>
                      <span>82%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F0EFEA] rounded-full overflow-hidden">
                      <div className="h-1.5 bg-[#7C3AED] w-4/5 animate-pulse rounded-full" />
                    </div>
                  </div>
                )}

                {auditDone && (
                  <div className="mt-4 p-4 rounded-[16px] bg-white border border-[rgba(18,18,18,0.14)] space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[rgba(18,18,18,0.08)]">
                      <span className="font-sans text-[13px] font-semibold text-[#121212] truncate max-w-[200px]">
                        {modalUrl}
                      </span>
                      <span className="px-2 py-0.5 rounded-[5px] bg-[#7C3AED] text-white font-mono text-[11px] font-semibold">
                        SCORE: 68/100
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 rounded-[10px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)]">
                        <span className="font-mono text-[9.5px] text-[#6F6F68] block">SERP INDEX</span>
                        <span className="font-sans text-[12px] font-semibold text-[#B45309]">Needs Tuning</span>
                      </div>
                      <div className="p-2 rounded-[10px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)]">
                        <span className="font-mono text-[9.5px] text-[#6F6F68] block">GEO CITATIONS</span>
                        <span className="font-sans text-[12px] font-semibold text-[#B3261E]">Low (14%)</span>
                      </div>
                      <div className="p-2 rounded-[10px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.07)]">
                        <span className="font-mono text-[9.5px] text-[#6F6F68] block">CWV SPEED</span>
                        <span className="font-sans text-[12px] font-semibold text-[#0E9F6E]">1.2s</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-[12px] text-[#3A3A36]">
                      <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                      <span>
                        Missing Generative Engine schema for <b>{selectedGoal}</b>—blocking ChatGPT &amp; Gemini visibility.
                      </span>
                    </div>

                    <a
                      href="#audit-form"
                      onClick={() => setAuditModalOpen(false)}
                      className="kx-btn w-full justify-between"
                    >
                      <span>Claim Full Remediation Plan</span>
                      <span className="kx-ar"><ArrowRight className="w-4 h-4" /></span>
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#audit-form"
                onClick={() => setAuditModalOpen(false)}
                className="inline-block mt-5 font-sans text-[13.5px] font-medium text-[#3A3A36] underline underline-offset-4 hover:text-[#121212]"
              >
                or schedule a consultation call →
              </a>
            </div>

            {/* Right Pane: Sample Preview & 3 Numbered Steps */}
            <div className="hidden md:flex flex-col justify-center gap-4 p-8 bg-[#F0EFEA] border-l border-[rgba(18,18,18,0.08)]">
              <span className="self-start font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#66665F] border border-[rgba(18,18,18,0.12)] rounded-full px-3 py-1">
                BUILT BY DIGITOMEDIA · SAMPLE AUDIT
              </span>

              <div className="rounded-[14px] overflow-hidden border border-[rgba(18,18,18,0.1)] bg-white">
                <img
                  src="/assets/images/4.png"
                  alt="DigitoMedia SEO Growth Sample"
                  className="w-full h-[180px] object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              <ol className="list-none p-0 m-0 space-y-2.5">
                <li className="flex items-start gap-3 p-3 rounded-[12px] bg-white border border-[rgba(18,18,18,0.1)]">
                  <i className="w-6 h-6 rounded-full bg-[#7C3AED] text-white font-mono text-[11px] font-bold not-italic grid place-items-center shrink-0">
                    1
                  </i>
                  <div>
                    <b className="block font-sans text-[13.5px] text-[#121212]">Free audit</b>
                    <span className="font-sans text-[12px] text-[#66665F]">
                      Your search score &amp; speed fixes that matter
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-[12px] bg-white/70 border border-[rgba(18,18,18,0.07)]">
                  <i className="w-6 h-6 rounded-full bg-white text-[#3A3A36] border border-[rgba(18,18,18,0.12)] font-mono text-[11px] font-bold not-italic grid place-items-center shrink-0">
                    2
                  </i>
                  <div>
                    <b className="block font-sans text-[13.5px] text-[#121212]">Custom SEO &amp; PPC Plan</b>
                    <span className="font-sans text-[12px] text-[#66665F]">
                      Keywords, ad strategy &amp; GEO schema mapped
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-[12px] bg-white/70 border border-[rgba(18,18,18,0.07)]">
                  <i className="w-6 h-6 rounded-full bg-white text-[#3A3A36] border border-[rgba(18,18,18,0.12)] font-mono text-[11px] font-bold not-italic grid place-items-center shrink-0">
                    3
                  </i>
                  <div>
                    <b className="block font-sans text-[13.5px] text-[#121212]">Predictable Pipeline</b>
                    <span className="font-sans text-[12px] text-[#66665F]">
                      +240% organic traffic &amp; 4.8x paid ROAS
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Subpage Consultation & Audit Form Modal */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-3 sm:p-6 bg-[rgba(18,18,18,0.4)] backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-[660px] my-auto"
          >
            <button
              type="button"
              onClick={() => setContactModalOpen(false)}
              aria-label="Close form modal"
              className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] grid place-items-center cursor-pointer hover:border-[#121212] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <AuditLeadForm isModal />
          </div>
        </div>
      )}

      {/* Floating WhatsApp Support Pill Button */}
      <a
        href="https://wa.me/1234567890?text=Hello%20DigitoMedia,%20I%20would%20like%20to%20discuss%20scaling%20our%20growth"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 w-11 h-11 sm:w-auto sm:h-12 px-0 sm:px-4 rounded-full bg-[#121212] text-white border border-[rgba(255,255,255,0.16)] inline-flex items-center justify-center gap-2.5 z-40 text-decoration-none hover:bg-black transition-colors shadow-lg"
        title="Chat with DigitoMedia Strategist on WhatsApp"
      >
        <MessageCircle className="w-4 h-4 text-[#F472B6]" />
        <span className="font-sans text-[13px] font-medium hidden sm:inline">Ask DigitoMedia</span>
      </a>
    </div>
  );
}
