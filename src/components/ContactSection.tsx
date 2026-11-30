import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/servicesData';
import { MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-white text-slate-950 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand & Heading */}
          <div className="lg:col-span-6">
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#14429E] mb-3">
                Direct Contact
              </p>
            </RevealBlock>

            <WordReveal
              as="h2"
              text="SPEAK WITH RATNA ELECTRONICS."
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 [text-wrap:balance]"
              highlightWords={['RATNA', 'ELECTRONICS']}
              highlightClassName="text-[#14429E]"
            />

            <RevealBlock delay={0.14}>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
                Call directly or open a WhatsApp conversation to share your television model and
                discuss repair inspection in Kathmandu.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#14429E] hover:bg-[#0f3480] text-white font-semibold text-sm tracking-wide shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>CALL NOW</span>
                </MagneticButton>

                <MagneticButton
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#C81E28] hover:bg-[#a6161f] text-white font-semibold text-sm tracking-wide shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WHATSAPP</span>
                </MagneticButton>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: Clean Interactive Contact Card */}
          <div className="lg:col-span-6">
            <RevealBlock delay={0.16}>
              <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                  <BrandLogo size={54} tone="light" />
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-950">
                      {BUSINESS_INFO.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-0.5">{BUSINESS_INFO.location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="mt-1.5 font-display font-semibold text-base text-slate-950 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#14429E] shrink-0" />
                      <span>{BUSINESS_INFO.location}</span>
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1.5 font-mono text-base font-semibold tabular-nums text-[#14429E] hover:underline inline-flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>{BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <span>Direct phone &amp; WhatsApp support</span>
                  <a
                    href="#request"
                    className="font-semibold text-[#14429E] hover:text-[#C81E28] transition-colors"
                  >
                    Use Repair Configurator ↑
                  </a>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
};
