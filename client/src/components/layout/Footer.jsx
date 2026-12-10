import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { subscribeNewsletter } from '../../services/leadApi';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setErrorMsg('');

    try {
      await subscribeNewsletter(email);
      setSubscribed(true);
    } catch (err) {
      setErrorMsg(err.message || 'Could not subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#0E0E0F] text-[#A8A8A0] pt-12 pb-6 relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Row: Lockup + Links + Compact Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="inline-flex items-center text-decoration-none shrink-0"
          >
            <BrandLogo dark />
          </a>

          {/* Navigation Links */}
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 list-none p-0 m-0">
            <li>
              <a href="/#about" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#about'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                About
              </a>
            </li>
            <li>
              <a href="/#services" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#services'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                Services
              </a>
            </li>
            <li>
              <a href="/#case-studies" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#case-studies'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                Case Studies
              </a>
            </li>
            <li>
              <a href="/next-gen-seo" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/next-gen-seo'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                AI Engine
              </a>
            </li>
            <li>
              <a href="/white-label-seo" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/white-label-seo'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                White Label
              </a>
            </li>
            <li>
              <a href="/#faq" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#faq'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                FAQ
              </a>
            </li>
            <li>
              <a href="/#blog" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#blog'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                Blog
              </a>
            </li>
            <li>
              <a href="/#audit-form" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#audit-form'); } }} className="text-[14px] text-[#A8A8A0] hover:text-white transition-colors text-decoration-none">
                Contact
              </a>
            </li>
          </ul>

          {/* Compact Subscribe Input */}
          <div className="w-full lg:w-auto lg:min-w-[290px]">
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-[13px] text-[#C4B5FD] font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed to Performance Pulse</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Email for growth insights"
                    className="flex-1 min-w-0 h-10 px-4 rounded-full bg-[#161618] border border-[#2A2A2C] text-[13px] text-white placeholder-[#8A8A83] focus:outline-none focus:border-[#C084FC]"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    aria-label="Subscribe"
                    className="h-10 px-4 rounded-full bg-[#7C3AED] text-white font-sans text-[13px] font-semibold border-0 cursor-pointer hover:bg-[#6D28D9] transition-colors inline-flex items-center gap-1 shrink-0"
                  >
                    <span>{loading ? '...' : 'Subscribe'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {errorMsg && (
                  <span role="alert" className="text-[11.5px] text-[#FCA5A5] pl-2">
                    {errorMsg}
                  </span>
                )}
              </form>
            )}
          </div>
        </div>

        {/* KudexaOS Signature Giant Oversized Faded Serif Watermark */}
        <div className="h-[46px] sm:h-[108px] overflow-hidden text-left sm:text-center pt-1 sm:pt-2">
          <div className="kx-footer-watermark text-[54px] sm:text-[148px] lg:text-[176px]">
            DigitoMedia
          </div>
        </div>

        {/* Bottom Legal & Contact Bar */}
        <div className="border-t border-[#222224] pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#8A8A83]">
          <div>
            <b className="text-[#E6E6E0] font-medium">© {new Date().getFullYear()} DigitoMedia</b>
            <span> · AI-Driven Digital Marketing Agency · +91 83203 68785 · digitomedia99@gmail.com</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="text-[#8A8A83] hover:text-white text-decoration-none transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#8A8A83] hover:text-white text-decoration-none transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
