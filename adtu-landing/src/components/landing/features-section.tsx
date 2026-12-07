import React from 'react';
import { FEATURE_ITEMS } from '@/lib/landing-data';

export function FeaturesSection() {
  return (
    <section className="px-6 sm:px-20 max-w-[1440px] mx-auto mb-40">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {FEATURE_ITEMS.map((item) => (
          <div key={item.id} className="glass-card p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 shadow-md">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mb-8 shadow-lg`}>
              <span className="material-symbols-outlined text-3xl">{item.icon}</span>
            </div>
            <h3 className="text-2xl font-bold text-[#1a1c1c] mb-4">{item.title}</h3>
            <p className="text-sm text-[#464554] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

