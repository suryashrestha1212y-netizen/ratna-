import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, Wrench } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  BUSINESS_INFO,
  HERO_HOTSPOTS,
  HERO_STUDIO_IMAGE,
  type HeroHotspotItem,
} from '../data/servicesData';
import { EASE_CINEMATIC, MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';

interface HeroSectionProps {
  onSelectHotspotRequest?: (hotspotTitle: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectHotspotRequest }) => {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const [activeHotspotId, setActiveHotspotId] = useState<string>(HERO_HOTSPOTS[0].id);

  const activeHotspot: HeroHotspotItem =
    HERO_HOTSPOTS.find((item) => item.id === activeHotspotId) ?? HERO_HOTSPOTS[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.22]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center bg-[#070B14] text-white overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Dynamic Ambient Brand Gradient Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[18%] -left-[10%] w-[58vw] h-[58vw] max-w-[780px] max-h-[780px] rounded-full bg-[radial-gradient(circle,rgba(20,66,158,0.34)_0%,rgba(20,66,158,0)_70%)] animate-ambient-drift" />
        <div
          className="absolute -bottom-[22%] -right-[8%] w-[48vw] h-[48vw] max-w-[660px] max-h-[660px] rounded-full bg-[radial-gradient(circle,rgba(200,30,40,0.18)_0%,rgba(200,30,40,0)_70%)] animate-ambient-drift"
          style={{ animationDelay: '-6s' }}
        />
        <div
          className="hidden md:block absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(245,196,0,0.08), transparent 60%)`,
          }}
        />
        {/* Subtle Architectural Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
      </div>

      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Lockup, Word-by-Word Headline & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <RevealBlock immediate delay={0.05} y={14}>
              <p className="text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-[#F5C400] mb-5">
                {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
              </p>
            </RevealBlock>

            <h1 className="font-display font-bold tracking-tight leading-[1.04] text-[clamp(2.25rem,4.2vw,3.85rem)] text-white max-w-2xl [text-wrap:balance]">
              <WordReveal
                as="span"
                text="EXPERT TV REPAIR."
                immediate
                delay={0.12}
                stagger={0.06}
                className="block"
              />
              <WordReveal
                as="span"
                text="RESTORING YOUR ENTERTAINMENT."
                immediate
                delay={0.34}
                stagger={0.055}
                highlightWords={['RESTORING', 'ENTERTAINMENT']}
                highlightClassName="text-[#F5C400]"
                className="block mt-1"
              />
            </h1>

            <RevealBlock immediate delay={0.55} y={18}>
              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Professional LED, LCD and television repair services. Reliable solutions, careful
                diagnosis and quality-focused service from Ratna Electronics.
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.68} y={18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="#request"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#14429E] hover:bg-[#1a52c4] text-white font-semibold text-sm tracking-wide shadow-[0_12px_32px_rgba(20,66,158,0.45)] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                >
                  <span>GET REPAIR ASSISTANCE</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/12 text-white font-semibold text-sm tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                >
                  <span>EXPLORE OUR SERVICES</span>
                </MagneticButton>
              </div>
            </RevealBlock>

            <RevealBlock immediate delay={0.82} y={12}>
              <div className="mt-9 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span>{BUSINESS_INFO.location}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono tabular-nums text-white hover:text-[#F5C400] transition-colors"
                >
                  {BUSINESS_INFO.phoneFormatted}
                </a>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>LED, LCD &amp; Smart TV Diagnostics</span>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: Interactive Hero Studio TV Visual + Hotspots + 3D Logo */}
          <div className="lg:col-span-6 relative">
            {/* Floating Brand-Inspired Geometric Rings */}
            <motion.div
              aria-hidden="true"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="hidden sm:block absolute -top-10 -right-10 w-56 h-56 rounded-full border border-dashed border-[#F5C400]/25 pointer-events-none"
            />
            <motion.div
              aria-hidden="true"
              animate={prefersReduced ? undefined : { rotate: -360 }}
              transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
              className="hidden sm:block absolute -bottom-10 -left-10 w-44 h-44 rounded-full border border-[#14429E]/45 pointer-events-none"
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.25, ease: EASE_CINEMATIC }}
              className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0D1426] shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            >
              {/* Hero Visual Stage with Hotspot Pins */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <motion.div
                  style={prefersReduced ? undefined : { y: bgY }}
                  className="w-full h-full"
                >
                  {!imgFailed ? (
                    <img
                      src={HERO_STUDIO_IMAGE}
                      alt="Modern 4K LED television in Ratna Electronics diagnostic showcase"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0F275C] via-[#0A1429] to-[#1A0D12] flex flex-col items-center justify-center p-8 text-center">
                      <Wrench className="w-12 h-12 text-[#F5C400] mb-3" />
                      <p className="font-display font-semibold text-lg text-white">
                        LED &amp; LCD Television Diagnostics
                      </p>
                    </div>
                  )}
                </motion.div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-transparent pointer-events-none"
                />

                {/* Interactive Hotspot Pins */}
                {HERO_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeHotspot.id;
                  const pinAccent =
                    spot.accent === 'red'
                      ? 'bg-[#C81E28] border-white'
                      : spot.accent === 'yellow'
                        ? 'bg-[#F5C400] text-slate-950 border-white'
                        : 'bg-[#14429E] border-white';
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      aria-label={`Inspect ${spot.shortTitle}`}
                      aria-pressed={isActive}
                      style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 text-[11px] font-mono font-semibold flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] ${
                        isActive
                          ? `${pinAccent} scale-115 shadow-[0_0_20px_rgba(245,196,0,0.65)]`
                          : 'bg-[#070B14]/85 text-white border-white/60 hover:scale-110 hover:border-[#F5C400]'
                      }`}
                    >
                      {spot.number}
                    </button>
                  );
                })}

                {/* Larger Animated 3D Logo Crest */}
                <div className="absolute top-4 left-4 flex items-center gap-3 bg-[#070B14]/75 backdrop-blur-md border border-white/15 rounded-xl px-3 py-2">
                  <BrandLogo size={52} showHalo />
                  <div>
                    <p className="font-display font-semibold text-sm text-white leading-tight">
                      {BUSINESS_INFO.shortName}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Television &amp; Display Repair
                    </p>
                  </div>
                </div>
              </div>

              {/* Active Hotspot Inspection Strip */}
              <div className="p-5 sm:p-6 border-t border-white/10 bg-[#0A1020]">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {HERO_HOTSPOTS.map((spot) => {
                    const isActive = spot.id === activeHotspot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        className={`px-2.5 py-1.5 rounded-md font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-[#F5C400] text-slate-950 font-semibold'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {spot.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHotspot.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_CINEMATIC }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                  >
                    <div>
                      <h2 className="font-display font-bold text-lg text-white">
                        {activeHotspot.shortTitle}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {activeHotspot.description}
                      </p>
                    </div>
                    <a
                      href="#request"
                      onClick={() => onSelectHotspotRequest?.(activeHotspot.shortTitle)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#14429E] hover:bg-[#1a52c4] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Select Issue</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Smooth Scroll Indicator */}
      <motion.a
        href="#explore-repairs"
        aria-label="Scroll to interactive repair explorer"
        initial={prefersReduced ? false : { opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="hidden sm:inline-flex flex-col items-center gap-2 absolute bottom-5 left-1/2 -translate-x-1/2 z-10 text-xs font-medium tracking-widest uppercase text-slate-400 hover:text-[#F5C400] transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </motion.a>
    </section>
  );
};
