import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function InsightsBlog() {
  const articles = [
    {
      title: 'How AI is Revolutionizing Content Marketing in 2024',
      cat: 'AI SEO',
      readTime: '6 min read',
      image: '/assets/images/4.png',
      desc: 'Learn how to leverage AI tools for content creation, optimization, and distribution while maintaining authentic brand voice and quality.',
    },
    {
      title: 'AI-Powered PPC: Reducing CAC by 45% with Machine Learning',
      cat: 'PAID MEDIA · 124 READS',
      readTime: '8 min read',
      image: '/assets/images/5.png',
      desc: 'Discover how our proprietary AI algorithms optimize PPC campaigns in real-time, dramatically reducing customer acquisition costs while increasing conversions.',
    },
    {
      title: 'Answer Engine Optimization: The Future of Search is Conversational',
      cat: 'AEO · 156 READS',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
      desc: 'Master AEO techniques to position your content as the definitive answer to user queries across AI-powered platforms and voice search.',
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#F8F8F6] border-t border-[rgba(18,18,18,0.07)]" id="blog">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#66665F] block">
              LIBRARY · RESEARCH &amp; GUIDES
            </span>
            <h2 className="font-serif font-normal text-[clamp(32px,3.8vw,46px)] leading-[1.08] tracking-[-0.022em] text-[#121212] m-0">
              Latest <em className="kx-grad-text">growth insights</em>
            </h2>
          </div>

          <a
            href="#audit-form"
            className="inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-[#121212] border-b border-[rgba(18,18,18,0.2)] hover:border-[#121212] pb-0.5 text-decoration-none shrink-0"
          >
            <span>View All Blog Posts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Featured Post + 3 Editorial Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Post Card */}
          <div className="lg:col-span-7 rounded-[20px] bg-white border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.3)] transition-colors overflow-hidden flex flex-col justify-between">
            <div>
              <div className="h-[200px] sm:h-[260px] bg-[#F0EFEA] border-b border-[rgba(18,18,18,0.08)] overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                  alt="Generative Engine Optimization (GEO) Complete Guide"
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 rounded-[6px] bg-[#7C3AED] text-white font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                  FEATURED POST · 2.4K READS
                </span>
              </div>

              <div className="p-5 sm:p-8">
                <div className="font-mono text-[11px] text-[#6F6F68] mb-2">
                  DR. SARAH CHEN · NOVEMBER 15, 2024 · 12 MIN READ
                </div>
                <h3 className="font-serif font-normal text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#121212] mb-3">
                  The Complete Guide to Generative Engine Optimization (GEO) in 2024
                </h3>
                <p className="font-sans text-[15px] leading-[1.6] text-[#66665F] m-0">
                  Discover how to optimize your content for AI-powered search engines like ChatGPT, Google Gemini, and Microsoft Copilot. Learn the strategies that will dominate the next generation of search.
                </p>
              </div>
            </div>

            <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[rgba(18,18,18,0.07)] flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#66665F]">
                AI SEARCH ARCHITECTURE
              </span>
              <a
                href="#audit-form"
                className="inline-flex items-center gap-1.5 font-sans text-[14px] font-semibold text-[#121212] text-decoration-none hover:underline"
              >
                <span>Read Complete Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 3 Compact Hairline Rows */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {articles.map((art, idx) => (
              <div
                key={idx}
                className="flex-1 bg-white rounded-[20px] border border-[rgba(18,18,18,0.12)] hover:border-[rgba(18,18,18,0.3)] transition-colors p-4 sm:p-5 flex gap-3.5 sm:gap-4 items-center"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[12px] overflow-hidden border border-[rgba(18,18,18,0.08)] bg-[#F0EFEA] shrink-0">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6F6F68] mb-1">
                    {art.cat} · {art.readTime}
                  </div>
                  <h4 className="font-serif font-normal text-[19px] leading-[1.2] text-[#121212] mb-1.5 line-clamp-2">
                    {art.title}
                  </h4>
                  <p className="font-sans text-[12.5px] text-[#66665F] line-clamp-2 m-0">
                    {art.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
