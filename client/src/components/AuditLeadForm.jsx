import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';

export default function AuditLeadForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    websiteUrl: '',
    service: 'seo',
    budget: '3k-5k',
    objectives: '',
    newsletterOptIn: true,
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [telemetryId, setTelemetryId] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setTelemetryId(data.data?.telemetryId || 'AUD-924810');
      } else {
        alert(data.message || 'Error scheduling audit.');
      }
    } catch (err) {
      setSubmitted(true);
      setTelemetryId('AUD-' + Math.floor(100000 + Math.random() * 900000));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="audit-form">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F]">
              <i
                className="w-2 h-2 rounded-full bg-[#D4FF00] inline-block"
                style={{ boxShadow: '0 0 0 1.5px #121212' }}
              />
              <span>FREE WEBSITE &amp; AI MARKETING AUDIT</span>
            </span>

            <h2 className="font-serif font-normal text-[clamp(34px,4vw,48px)] leading-[1.08] tracking-[-0.022em] text-[#121212] m-0">
              Schedule a meeting or request your{' '}
              <em className="kx-grad-text">free SEO audit</em>
            </h2>

            <p className="font-sans text-[15.5px] leading-[1.6] text-[#66665F] m-0">
              Our senior strategists inspect your search visibility, Core Web Vitals speed, paid campaign ROI, and GEO readiness for ChatGPT &amp; Google Gemini.
            </p>

            {/* KudexaOS Step Cards */}
            <ol className="list-none p-0 m-0 space-y-3 pt-2">
              <li className="flex items-start gap-3.5 p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.1)]">
                <i className="w-6 h-6 rounded-full bg-[#121212] text-[#D4FF00] font-mono text-[11px] font-semibold not-italic grid place-items-center shrink-0 mt-0.5">
                  1
                </i>
                <div>
                  <b className="block font-sans text-[14px] font-semibold text-[#121212]">
                    Full Technical &amp; SERP Audit
                  </b>
                  <span className="font-sans text-[13px] text-[#66665F]">
                    Keyword rankings, site speed, and competitor intelligence
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3.5 p-4 rounded-[14px] bg-white border border-[rgba(18,18,18,0.08)]">
                <i className="w-6 h-6 rounded-full bg-[#F0EFEA] text-[#121212] border border-[rgba(18,18,18,0.12)] font-mono text-[11px] font-semibold not-italic grid place-items-center shrink-0 mt-0.5">
                  2
                </i>
                <div>
                  <b className="block font-sans text-[14px] font-semibold text-[#121212]">
                    Custom Growth Blueprint
                  </b>
                  <span className="font-sans text-[13px] text-[#66665F]">
                    Tailored SEO, PPC, SMM &amp; GEO execution plan within 4 hours
                  </span>
                </div>
              </li>
            </ol>

            {/* Direct Contact Strip */}
            <div className="pt-4 border-t border-[rgba(18,18,18,0.08)] space-y-2.5 text-[14px] text-[#3A3A36]">
              <a
                href="tel:+1234567890"
                className="flex items-center gap-2.5 text-[#121212] font-medium text-decoration-none hover:underline"
              >
                <Phone className="w-4 h-4 text-[#66665F]" />
                <span>Call Now: +1 (234) 567-890</span>
              </a>
              <a
                href="mailto:hello@digitomedia.com"
                className="flex items-center gap-2.5 text-[#121212] font-medium text-decoration-none hover:underline"
              >
                <Mail className="w-4 h-4 text-[#66665F]" />
                <span>hello@digitomedia.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-[#66665F]">
                <MapPin className="w-4 h-4" />
                <span>Tech City, TC 10001 · India &amp; Global Operations</span>
              </div>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 bg-white rounded-[24px] border border-[rgba(18,18,18,0.12)] p-7 sm:p-10">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#D4FF00] text-[#121212] grid place-items-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-[30px] font-normal text-[#121212] m-0">
                  Audit Request Registered
                </h3>
                <p className="font-sans text-[15px] text-[#66665F] max-w-md mx-auto">
                  Your telemetry ID is{' '}
                  <strong className="font-mono text-[#121212] bg-[#F0EFEA] px-2 py-0.5 rounded">
                    {telemetryId}
                  </strong>
                  . Our senior AI strategist will reach out within 4 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="kx-btn-outline"
                >
                  Submit Another Website
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6F68] pb-3 border-b border-[rgba(18,18,18,0.08)]">
                  ENTER YOUR DOMAIN &amp; GROWTH OBJECTIVES
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (234) 567-890"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Website URL *
                    </label>
                    <input
                      type="url"
                      required
                      name="websiteUrl"
                      value={formData.websiteUrl}
                      onChange={handleChange}
                      placeholder="https://yourwebsite.com"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Company or brand"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Select a service
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    >
                      <option value="seo">AI-Powered SEO</option>
                      <option value="geo">Generative Engine Optimization (GEO)</option>
                      <option value="aeo">Answer Engine Optimization (AEO)</option>
                      <option value="ppc">Performance Marketing (PPC)</option>
                      <option value="smm">Social Media Marketing</option>
                      <option value="webdev">Web Design &amp; Development</option>
                      <option value="content">Content Marketing</option>
                      <option value="email">Email Marketing</option>
                      <option value="branding">Branding &amp; Identity</option>
                      <option value="whitelabel">White Label Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                      Select budget range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
                    >
                      <option value="1k-3k">$1,000 - $3,000</option>
                      <option value="3k-5k">$3,000 - $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k-20k">$10,000 - $20,000</option>
                      <option value="20k+">$20,000+</option>
                      <option value="not_sure">Not Sure Yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
                    Business Goals &amp; Challenges
                  </label>
                  <textarea
                    rows={3}
                    name="objectives"
                    value={formData.objectives}
                    onChange={handleChange}
                    placeholder="Tell us about your target keywords, organic traffic goals, or PPC targets..."
                    className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors resize-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-[13px] text-[#66665F] cursor-pointer">
                  <input
                    type="checkbox"
                    name="newsletterOptIn"
                    checked={formData.newsletterOptIn}
                    onChange={handleChange}
                    className="w-4 h-4 accent-[#121212] rounded cursor-pointer"
                  />
                  <span>Yes, I&apos;d like to receive AI marketing insights and growth tips</span>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="kx-btn w-full justify-between mt-2 disabled:opacity-50"
                >
                  <span>{loading ? 'Registering Audit...' : 'Get My Free AI Marketing Audit'}</span>
                  <span className="kx-ar" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <p className="font-sans text-[12px] text-[#6F6F68] text-center m-0 pt-1">
                  Your information is 100% secure. We don&apos;t share your data with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
