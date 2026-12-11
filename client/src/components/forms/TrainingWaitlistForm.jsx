import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { submitTrainingWaitlist } from '../../services/leadApi';

export default function TrainingWaitlistForm({ onClose }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    currentStatus: 'student',
    track: 'full-program',
    mode: 'online-live',
    goals: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waitlistId, setWaitlistId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errorMsg) setErrorMsg('');
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const data = await submitTrainingWaitlist(formData);
      setSubmitted(true);
      setWaitlistId(data.data?.telemetryId || 'ACAD-1042');
    } catch (err) {
      setErrorMsg(
        err.message ||
          'Unable to submit right now. Please try again or email digitomedia99@gmail.com.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-[24px] border border-[rgba(18,18,18,0.12)] p-6 sm:p-10 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#7C3AED] text-white grid place-items-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-[28px] sm:text-[32px] font-normal text-[#121212] m-0">
          You&apos;re on the Waitlist!
        </h3>
        <p className="font-sans text-[15px] text-[#66665F] max-w-md mx-auto">
          Your early access registration ID is{' '}
          <strong className="font-mono text-[#121212] bg-[#F0EFEA] px-2 py-0.5 rounded">
            {waitlistId}
          </strong>
          . We will notify you as soon as the next Training &amp; Internship batch opens.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="kx-btn-outline"
          >
            Register Another Student
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="kx-btn-primary"
            >
              <span>Done</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] border border-[rgba(18,18,18,0.12)] shadow-[0_24px_60px_rgba(18,18,18,0.12)] overflow-hidden">
      <div className="bg-[#0E0E0F] text-white px-6 sm:px-8 py-6 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[10px] uppercase tracking-[0.08em] text-[#C4B5FD] mb-2.5">
          DIGITOMEDIA ACADEMY · EARLY ACCESS
        </span>
        <h3 className="font-serif font-normal text-[24px] sm:text-[28px] leading-[1.15] tracking-[-0.02em] text-white m-0">
          Training &amp; Internship Waitlist
        </h3>
        <p className="font-sans text-[13.5px] text-[#B8B8B0] mt-1.5 mb-0">
          Reserve your seat for our upcoming hands-on digital marketing batch.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-4">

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
              Email Address *
            </label>
            <input
              type="email"
              required
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
            />
          </div>
          <div>
            <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              required
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
              Current Status
            </label>
            <select
              name="currentStatus"
              value={formData.currentStatus}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
            >
              <option value="student">College Student</option>
              <option value="graduate">Fresh Graduate</option>
              <option value="working">Working Professional</option>
              <option value="switcher">Career Switcher</option>
            </select>
          </div>
          <div>
            <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
              Preferred Learning Mode
            </label>
            <select
              name="mode"
              value={formData.mode}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
            >
              <option value="online-live">Online Live Batch</option>
              <option value="hybrid-internship">Hybrid + Agency Internship</option>
              <option value="weekend">Weekend Batch</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
            Track of Interest
          </label>
          <select
            name="track"
            value={formData.track}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors"
          >
            <option value="full-program">Full Digital Marketing + Internship</option>
            <option value="seo-ai">Practical SEO &amp; AI Search (AEO / GEO)</option>
            <option value="paid-ads">Google Ads, Meta Ads &amp; Performance</option>
            <option value="social-content">Social Media &amp; Content Strategy</option>
          </select>
        </div>

        <div>
          <label className="block font-sans text-[13px] font-medium text-[#121212] mb-1.5">
            What do you want to learn or achieve? (Optional)
          </label>
          <textarea
            rows="3"
            name="goals"
            value={formData.goals}
            onChange={handleChange}
            placeholder="Tell us about your background or internship goals..."
            className="w-full px-4 py-3 rounded-[12px] bg-[#F8F8F6] border border-[rgba(18,18,18,0.12)] text-[#121212] text-[14px] focus:bg-white focus:outline-none focus:border-[#121212] transition-colors resize-none"
          />
        </div>

        {errorMsg && (
          <div className="p-3 rounded-[12px] bg-red-50 border border-red-200 text-red-700 text-[13px]">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="kx-btn w-full flex items-center justify-center mt-2 disabled:opacity-50"
        >
          <span>{loading ? 'Submitting...' : 'Submit'}</span>
        </button>

        <p className="font-sans text-[12px] text-[#6F6F68] text-center m-0 pt-1">
          Priority invites &amp; batch schedules will be shared via email and WhatsApp.
        </p>
      </form>
    </div>
  );
}
