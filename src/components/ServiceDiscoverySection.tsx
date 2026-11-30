import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EDITORIAL_SERVICES, type EditorialServiceItem } from '../data/servicesData';
import { EASE_CINEMATIC, MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';

interface ServiceDiscoverySectionProps {
  onSelectServiceForRequest: (problemMatch: string) => void;
}

export const ServiceDiscoverySection: React.FC<ServiceDiscoverySectionProps> = ({
  onSelectServiceForRequest,
}) => {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(EDITORIAL_SERVICES[0].id);

  const activeService: EditorialServiceItem =
    EDITORIAL_SERVICES.find((s) => s.id === selectedId) ?? EDITORIAL_SERVICES[0];

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const step = 360;
    trackRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 bg-white text-slate-950 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Horizontal Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#14429E] mb-3">
                Editorial Service Discovery
              </p>
            </RevealBlock>
            <WordReveal
              as="h2"
              text="TELEVISION REPAIR SPECIALTIES."
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 [text-wrap:balance]"
              highlightWords={['REPAIR', 'SPECIALTIES']}
              highlightClassName="text-[#14429E]"
            />
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <p className="text-xs sm:text-sm text-slate-500">
              Scroll or select any frame to inspect service scope
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Scroll services left"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-[#14429E] text-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll services right"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-[#14429E] text-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Scroll Strip */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'thin' }}
        >
          {EDITORIAL_SERVICES.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => setSelectedId(service.id)}
                onMouseEnter={() => setSelectedId(service.id)}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ duration: 0.25 }}
                className={`snap-start shrink-0 w-[280px] sm:w-[330px] text-left rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E] ${
                  isSelected
                    ? 'border-[#14429E] bg-[#F7F8FA] shadow-[0_14px_34px_rgba(20,66,158,0.1)]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3.5 font-mono text-xs font-semibold text-white">
                    {service.number} · {service.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-slate-950 tracking-tight">
                      {service.title}
                    </h3>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#14429E] translate-x-0.5'
                          : 'text-slate-400 group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {service.summary}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Live Editorial Preview Panel for Active Service */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EASE_CINEMATIC }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#C81E28]">
                    {activeService.number} · {activeService.category}
                  </p>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-950 tracking-tight mt-1.5">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {activeService.detail}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-200">
                    {activeService.inspectionPoints.map((pt, i) => (
                      <div key={pt}>
                        <p className="font-mono text-[11px] text-slate-400">0{i + 1}.</p>
                        <p className="text-xs sm:text-sm font-medium text-slate-800 mt-1">{pt}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    href="#request"
                    onClick={() => onSelectServiceForRequest(activeService.requestProblemMatch)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#14429E] hover:bg-[#0f3480] text-white font-semibold text-xs sm:text-sm tracking-wide transition-colors whitespace-nowrap"
                  >
                    <span>REQUEST THIS SERVICE</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
