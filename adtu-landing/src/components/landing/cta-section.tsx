'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export function CtaSection() {
  const router = useRouter();

  return (
    <section className="px-6 sm:px-20 max-w-[1440px] mx-auto mb-20">
      <div className="animated-gradient-border p-[2px]">
        <div className="glass-card rounded-[32px] p-10 sm:p-16 text-center overflow-hidden relative shadow-2xl">
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#1a1c1c] leading-tight mb-6 tracking-tighter relative z-10">
            Join the Future of<br />Verified Intelligence
          </h2>
          <p className="text-base sm:text-lg text-[#464554] max-w-xl mx-auto mb-10 relative z-10 font-normal">
            Integrate the world's most reliable retrieval agent into your research stack today. Scale without uncertainty.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <button
              onClick={() => router.push('/chat')}
              className="px-10 py-4 sm:py-5 rounded-full bg-[#4441cc] text-white font-bold text-lg hover:scale-105 transition-all shadow-xl"
            >
              Get Started Now
            </button>
            <button
              onClick={() => router.push('/documents')}
              className="px-10 py-4 sm:py-5 rounded-full border border-[#777586]/30 text-[#1a1c1c] font-bold text-lg hover:bg-white/50 transition-all"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

