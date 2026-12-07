'use client';

import React from 'react';

interface HeroSectionProps {
  onOpenChat: () => void;
  onOpenCallModal: () => void;
}

export function HeroSection({ onOpenChat, onOpenCallModal }: HeroSectionProps) {
  const scrollToSection = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const navOffset = 96;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100vh-60px)] sm:min-h-[calc(100vh-68px)] lg:min-h-[calc(100vh-104px)] flex items-center overflow-hidden mb-16 lg:mb-24"
    >
      {/* Full-bleed campus photograph at full quality, no blur, no white fade */}
      <img
        src="/4cf4566e-1a18-44f3-9d56-db9f090063c2.png"
        alt="Assam Down Town University Campus"
        className="absolute inset-0 w-full h-full object-cover object-center select-none"
        loading="eager"
      />

      {/* Subtle dark text-area overlay for high readability without washing out the photo */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20 lg:from-slate-950/85 lg:via-slate-950/45 lg:to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Hero Content — Repositioned upward without the AI badge */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20 pt-6 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20 flex flex-col justify-center">
        <div className="max-w-2xl">
          {/* High-Contrast Crisp Headline (Badge removed, aligned cleanly at top) */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[58px] font-bold text-white tracking-tight leading-[1.08] mb-4 sm:mb-5 drop-shadow-sm">
            Find Your Future at ADTU.
          </h1>

          {/* Supporting Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed mb-8 sm:mb-10 font-normal max-w-xl drop-shadow-xs">
            Explore 100+ accredited programmes, check real-time eligibility criteria, compare transparent fees, and receive personalised admission guidance powered by Campus AI.
          </p>

          {/* 2×2 Rectangular Action Tiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-lg mb-8 sm:mb-10">
            {/* Tile 1: Ask Campus AI (Prominent Orange CTA) */}
            <button
              type="button"
              onClick={onOpenChat}
              className="flex items-center justify-between gap-3 px-5 py-4 rounded-lg bg-[#ea580c] hover:bg-[#d94e07] text-white shadow-lg shadow-orange-950/30 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all text-left group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="material-symbols-outlined text-[22px] text-white shrink-0">forum</span>
                <span className="font-semibold text-sm sm:text-base leading-snug truncate">Ask Campus AI</span>
              </div>
              <span className="material-symbols-outlined text-[19px] text-white shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                north_east
              </span>
            </button>

            {/* Tile 2: Explore Programmes */}
            <button
              type="button"
              onClick={(e) => scrollToSection(e, 'how-it-works')}
              className="flex items-center gap-3 px-5 py-4 rounded-lg bg-white/95 hover:bg-white text-slate-900 border border-white/20 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all text-left group"
            >
              <span className="material-symbols-outlined text-[22px] text-[#4c35de] shrink-0">school</span>
              <span className="font-semibold text-sm sm:text-base leading-snug truncate">Explore Programmes</span>
            </button>

            {/* Tile 3: Check My Eligibility */}
            <button
              type="button"
              onClick={onOpenCallModal}
              className="flex items-center gap-3 px-5 py-4 rounded-lg bg-white/95 hover:bg-white text-slate-900 border border-white/20 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all text-left group"
            >
              <span className="material-symbols-outlined text-[22px] text-[#0d9488] shrink-0">how_to_reg</span>
              <span className="font-semibold text-sm sm:text-base leading-snug truncate">Check My Eligibility</span>
            </button>

            {/* Tile 4: Fees & Scholarships */}
            <button
              type="button"
              onClick={(e) => scrollToSection(e, 'campus-notices')}
              className="flex items-center gap-3 px-5 py-4 rounded-lg bg-white/95 hover:bg-white text-slate-900 border border-white/20 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all text-left group"
            >
              <span className="material-symbols-outlined text-[22px] text-[#ea580c] shrink-0">payments</span>
              <span className="font-semibold text-sm sm:text-base leading-snug truncate">Fees & Scholarships</span>
            </button>
          </div>

          {/* Location Line */}
          <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium">
            <span className="material-symbols-outlined text-[18px] text-teal-400">location_on</span>
            <span>Assam Down Town University, Guwahati</span>
          </div>
        </div>
      </div>
    </section>
  );
}
