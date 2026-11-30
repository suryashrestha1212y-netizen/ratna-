import React, { useState } from 'react';
import { Tv } from 'lucide-react';
import { ABOUT_STUDIO_IMAGE, BUSINESS_INFO } from '../data/servicesData';
import { ClipRevealFrame, ParallaxFrame, RevealBlock, WordReveal } from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-[#F7F8FA] text-slate-950 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Parallax Editorial Image */}
          <div className="lg:col-span-6 flex">
            <ClipRevealFrame
              direction="left"
              className="relative w-full rounded-2xl border border-slate-200 bg-white min-h-[340px] lg:min-h-full"
            >
              <ParallaxFrame offset={24} className="w-full h-full">
                {!imgFailed ? (
                  <img
                    src={ABOUT_STUDIO_IMAGE}
                    alt="Smart LED television alignment and studio verification"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-[112%] -mt-[6%] object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center p-8 text-slate-700">
                    <Tv className="w-12 h-12 text-[#14429E] mb-3" />
                    <p className="font-display font-semibold text-lg">{BUSINESS_INFO.name}</p>
                  </div>
                )}
              </ParallaxFrame>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-mono text-xs uppercase tracking-wider text-[#F5C400]">
                  {BUSINESS_INFO.location}
                </p>
                <p className="font-display font-semibold text-lg sm:text-xl mt-1">
                  {BUSINESS_INFO.name}
                </p>
              </div>
            </ClipRevealFrame>
          </div>

          {/* Right Column: Concise Editorial Typography */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <RevealBlock>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#14429E] mb-3">
                  About Ratna Electronics
                </p>
              </RevealBlock>

              <WordReveal
                as="h2"
                text="CARE FOR YOUR ENTERTAINMENT."
                className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 [text-wrap:balance]"
                highlightWords={['CARE', 'ENTERTAINMENT']}
                highlightClassName="text-[#14429E]"
              />

              <RevealBlock delay={0.14}>
                <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                  Based in Kathmandu, Nepal, {BUSINESS_INFO.name} specializes in diagnosing and
                  repairing LED, LCD, and Smart televisions.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.22}>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  We approach every television with methodical testing across display panels,
                  backlight strips, mainboards, and power supply boards—keeping communication clear
                  and focused on restoring dependable home viewing.
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.28} className="mt-8 pt-8 border-t border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-xs text-[#14429E] font-semibold">01.</p>
                  <h3 className="font-display font-bold text-base text-slate-950 mt-1">
                    Careful Inspection
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Pinpointing the faulty board or backlight rail before proceeding.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#C81E28] font-semibold">02.</p>
                  <h3 className="font-display font-bold text-base text-slate-950 mt-1">
                    Direct Updates
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Straightforward communication by call or WhatsApp.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-950 font-semibold">03.</p>
                  <h3 className="font-display font-bold text-base text-slate-950 mt-1">
                    Kathmandu Focus
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Dedicated television repair assistance serving Kathmandu.
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
};
