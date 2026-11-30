import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  EXPLORER_CUTAWAY_IMAGE,
  EXPLORER_PARTS,
  type ExplorerPartItem,
} from '../data/servicesData';
import { EASE_CINEMATIC, MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';

interface RepairExplorerSectionProps {
  onRequestService: (problemMatch: string) => void;
}

export const RepairExplorerSection: React.FC<RepairExplorerSectionProps> = ({
  onRequestService,
}) => {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(EXPLORER_PARTS[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  const activePart: ExplorerPartItem =
    EXPLORER_PARTS.find((p) => p.id === selectedId) ?? EXPLORER_PARTS[0];

  return (
    <section
      id="explore-repairs"
      className="relative py-20 lg:py-28 bg-[#F7F8FA] text-slate-950 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C81E28] mb-3">
                Interactive Repair Explorer
              </p>
            </RevealBlock>
            <WordReveal
              as="h2"
              text="EXPLORE WHAT WE REPAIR."
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 [text-wrap:balance]"
              highlightWords={['REPAIR']}
              highlightClassName="text-[#14429E]"
            />
          </div>

          <RevealBlock delay={0.12}>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Click any hardware zone directly on the television cutaway or choose a repair area
              below to inspect symptoms and solutions.
            </p>
          </RevealBlock>
        </div>

        {/* Main Interactive Split: Television Visual Left + Dynamic Detail Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Television Cutaway Stage */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={EXPLORER_CUTAWAY_IMAGE}
                    alt="Angled television cutaway showing display panel edge, rear chassis, and HDMI/power ports"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-500">
                    Television Hardware Diagram
                  </div>
                )}

                {/* Animated Precision Reticle Tracking Selected Zone */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      left: `${activePart.xPercent}%`,
                      top: `${activePart.yPercent}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-[#F5C400] bg-[#14429E]/10 pointer-events-none z-10"
                  />
                )}

                {/* 6 Interactive Part Selectors on TV Visual */}
                {EXPLORER_PARTS.map((part) => {
                  const isSelected = part.id === selectedId;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setSelectedId(part.id)}
                      aria-label={`Inspect ${part.serviceName}`}
                      aria-pressed={isSelected}
                      style={{
                        left: `${part.xPercent}%`,
                        top: `${part.yPercent}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full font-mono text-xs font-semibold tabular-nums border-2 flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] ${
                        isSelected
                          ? 'bg-[#14429E] text-white border-[#F5C400] scale-110 shadow-lg'
                          : 'bg-white/95 text-slate-900 border-slate-300 hover:border-[#14429E] shadow-md'
                      }`}
                    >
                      {part.code}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Part Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {EXPLORER_PARTS.map((part) => {
                const isSelected = part.id === selectedId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedId(part.id)}
                    className={`relative text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E] ${
                      isSelected
                        ? 'bg-white border-[#14429E] shadow-sm'
                        : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          isSelected ? 'text-[#14429E]' : 'text-slate-400'
                        }`}
                      >
                        {part.code}
                      </span>
                      {isSelected && (
                        <motion.span
                          layoutId="explorerActiveIndicator"
                          className="w-2 h-2 rounded-full bg-[#C81E28]"
                        />
                      )}
                    </div>
                    <p
                      className={`mt-1 font-display font-semibold text-xs sm:text-sm leading-snug ${
                        isSelected ? 'text-slate-950' : 'text-slate-700'
                      }`}
                    >
                      {part.serviceName}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right-Side Dynamic Detail Panel (Bottom on Mobile) */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePart.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-xs font-semibold text-[#14429E]">
                        {activePart.code} · {activePart.partLabel}
                      </span>
                    </div>

                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900 mb-6">
                      <img
                        src={activePart.image}
                        alt={activePart.serviceName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-[1.75rem] text-slate-950 tracking-tight">
                      {activePart.serviceName}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {activePart.explanation}
                    </p>

                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Common Symptoms
                      </p>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {activePart.symptoms.map((symptom) => (
                          <li key={symptom} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#14429E] mt-2 shrink-0"
                            />
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <MagneticButton
                      href="#request"
                      onClick={() => onRequestService(activePart.requestProblemMatch)}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#14429E] hover:bg-[#0f3480] text-white font-semibold text-sm tracking-wide transition-colors whitespace-nowrap"
                    >
                      <span>REQUEST THIS SERVICE</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
