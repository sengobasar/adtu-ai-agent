'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import {
  BackgroundShader,
  HeroSection,
  FeaturesSection,
  PerformanceSection,
  CtaSection,
  Footer,
} from '@/components/landing';
import { WhyVoiceSection } from '@/components/why-voice-section';
import { ProductPreviewDeck } from '@/components/product-preview-deck';
import { TrustSecuritySection } from '@/components/trust-security-section';
import { SentimentDashboard } from '@/components/sentiment-dashboard';
import { WhatsHappening } from '@/components/whats-happening';
import { HowItWorks } from '@/components/how-it-works';
import { CallingAgentModal } from '@/components/calling-agent-modal';
import { ChatWidget } from '@/components/chat-widget';

export function LandingContent() {
  const router = useRouter();
  const [isCallingModalOpen, setIsCallingModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleTryAssistant = () => {
    // TEMPORARY AUTH BYPASS (dev only): "Ask Campus AI" goes straight to the
    // chat, skipping the login redirect. REVERT before deploying.
    router.push('/chat');
  };

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-sans overflow-x-hidden min-h-screen">
      {/* Global Background Shader Canvas */}
      <BackgroundShader />

      {/* Top Navigation Bar */}
      <Navbar
        onOpenChat={() => setIsChatOpen(true)}
        onOpenCallModal={() => setIsCallingModalOpen(true)}
      />

      {/* Main Content */}
      <main className="relative pt-[60px] sm:pt-[68px] lg:pt-[104px] pb-24 overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          onOpenChat={() => setIsChatOpen(true)}
          onOpenCallModal={() => setIsCallingModalOpen(true)}
        />

        {/* Concise "Why Voice?" Section */}
        <WhyVoiceSection />

        {/* Secondary Product Demo Section (RAG Proof of Accuracy) */}
        <section id="product-demo" className="px-6 sm:px-20 max-w-[1440px] mx-auto mb-36">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-card border-[#c7c4d7]/30 text-xs font-semibold text-[#4441cc] mb-3">
              <span className="material-symbols-outlined text-[16px]">menu_book</span>
              <span>SECONDARY PROOF OF INTELLIGENCE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1c1c] tracking-tight mb-3">
              How Answers Are Grounded in ADTU Documents
            </h2>
            <p className="text-base text-[#464554] leading-relaxed">
              Explore how our underlying RAG system validates evidence, cites official sources, and refrains from guessing when information is unavailable.
            </p>
          </div>

          <ProductPreviewDeck />
        </section>

        {/* Trust, Security & Reliability Section */}
        <TrustSecuritySection />

        {/* Public Sentiment & Perception Dashboard */}
        <section id="sentiment" className="mb-24 border-y border-slate-200/70 bg-slate-50 py-20">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-20">
            <SentimentDashboard />
          </div>
        </section>

        {/* Campus Pulse & Student Notices ("What's Happening at AdtU") */}
        <WhatsHappening />

        {/* Adaptive Workflow Section ("How It Works / The Uncertainty-Aware RAG Pipeline") */}
        <HowItWorks />

        {/* Features Grid */}
        <FeaturesSection />

        {/* Interactive Charts Dashboard ("Benchmarking Reliability") */}
        <PerformanceSection />

        {/* Final Call To Action (CTA) */}
        <CtaSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Calling Agent Modal Overlay */}
      <CallingAgentModal
        isOpen={isCallingModalOpen}
        onClose={() => setIsCallingModalOpen(false)}
      />

      {/* Ask Campus AI Widget */}
      <ChatWidget
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onOpenFullChat={handleTryAssistant}
      />
    </div>
  );
}
