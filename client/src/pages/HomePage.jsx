import React from 'react';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/home/Hero';
import AboutSection from '../components/sections/home/AboutSection';
import ServicesBento from '../components/sections/home/ServicesBento';
import GrowthCaseStudies from '../components/sections/home/GrowthCaseStudies';
import InteractiveCalculator from '../components/sections/home/InteractiveCalculator';
import AiProcessPipeline from '../components/sections/home/AiProcessPipeline';
import ProprietaryTechSuite from '../components/sections/home/ProprietaryTechSuite';
import Testimonials from '../components/sections/home/Testimonials';
import FaqSection from '../components/sections/home/FaqSection';
import AuditLeadForm from '../components/forms/AuditLeadForm';
import InsightsBlog from '../components/sections/home/InsightsBlog';

export default function HomePage({ onNavigate, onOpenAudit }) {
  return (
    <>
      <Hero onNavigate={onNavigate} onOpenAudit={onOpenAudit} />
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

      {/* Closing CTA Band */}
      <section className="py-16 lg:py-24 bg-[#F8F8F6]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center border-t border-[rgba(18,18,18,0.08)] pt-16 relative">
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
              onClick={onOpenAudit}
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
  );
}
