import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full py-16 px-6 sm:px-20 bg-[#f9f9f9] border-t border-[#c7c4d7]/30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-[1440px] mx-auto text-sm">
        <div className="col-span-1">
          <div className="text-2xl font-bold text-[#4441cc] mb-4">ADTU KB AI</div>
          <p className="text-xs text-[#464554] opacity-70 font-medium">
            © 2026 ADTU KB Intelligence. Grounded & Confidence-Aware RAG.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h5 className="text-xs font-bold text-[#4441cc] uppercase tracking-wider">Resources</h5>
          <Link className="text-[#464554] hover:text-[#4441cc] transition-colors" href="/documents">
            Whitepaper
          </Link>
          <Link className="text-[#464554] hover:text-[#4441cc] transition-colors" href="/chat">
            Terminal
          </Link>
          <Link className="text-[#464554] hover:text-[#4441cc] transition-colors" href="/notices">
            Notices API
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h5 className="text-xs font-bold text-[#4441cc] uppercase tracking-wider">Company</h5>
          <a className="text-[#464554] hover:text-[#4441cc] transition-colors" href="#research">
            Ethics & Audit
          </a>
          <a className="text-[#464554] hover:text-[#4441cc] transition-colors" href="#performance">
            System Status
          </a>
          <a className="text-[#464554] hover:text-[#4441cc] transition-colors" href="#architecture">
            Privacy Shield
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <h5 className="text-xs font-bold text-[#4441cc] uppercase tracking-wider">Subscribe</h5>
          <div className="relative">
            <input
              className="w-full bg-[#eeeeee] border-none rounded-lg px-4 py-3 text-xs text-[#1a1c1c] placeholder:text-[#464554]/50 focus:outline-none"
              placeholder="Email address"
              type="email"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4441cc]">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

