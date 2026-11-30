import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle, RotateCcw } from 'lucide-react';
import {
  BUSINESS_INFO,
  CONFIGURATOR_BRANDS,
  CONFIGURATOR_PROBLEMS,
  CONFIGURATOR_TYPES,
} from '../data/servicesData';
import { EASE_CINEMATIC, MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';

interface RepairRequestSectionProps {
  preselectedProblem?: string;
}

export const RepairRequestSection: React.FC<RepairRequestSectionProps> = ({
  preselectedProblem,
}) => {
  const prefersReduced = useReducedMotion();

  const [selectedBrand, setSelectedBrand] = useState<string>(CONFIGURATOR_BRANDS[0]);
  const [selectedType, setSelectedType] = useState<string>(CONFIGURATOR_TYPES[0]);
  const [selectedProblem, setSelectedProblem] = useState<string>(CONFIGURATOR_PROBLEMS[0]);
  const [extraNote, setExtraNote] = useState<string>('');

  useEffect(() => {
    if (!preselectedProblem) return;
    if ((CONFIGURATOR_PROBLEMS as readonly string[]).includes(preselectedProblem)) {
      setSelectedProblem(preselectedProblem);
    }
  }, [preselectedProblem]);

  const handleReset = () => {
    setSelectedBrand(CONFIGURATOR_BRANDS[0]);
    setSelectedType(CONFIGURATOR_TYPES[0]);
    setSelectedProblem(CONFIGURATOR_PROBLEMS[0]);
    setExtraNote('');
  };

  const whatsappMessage = [
    `Hello Ratna Electronics, I would like TV repair assistance.`,
    `TV Brand: ${selectedBrand}`,
    `TV Type: ${selectedType}`,
    `Problem: ${selectedProblem}`,
    extraNote.trim() ? `Details: ${extraNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section
      id="request"
      className="relative py-20 lg:py-28 bg-[#F7F8FA] text-slate-950 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C81E28] mb-3">
              Interactive Repair Configurator
            </p>
          </RevealBlock>
          <WordReveal
            as="h2"
            text="CONFIGURE YOUR REPAIR REQUEST."
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 [text-wrap:balance]"
            highlightWords={['REPAIR', 'REQUEST']}
            highlightClassName="text-[#14429E]"
          />
          <RevealBlock delay={0.12}>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Select your television brand, type, and issue below to prepare a structured summary
              and continue directly to WhatsApp.
            </p>
          </RevealBlock>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Step Selections */}
          <div className="lg:col-span-7 space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {/* Step 01: TV Brand */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono text-xs font-semibold text-[#14429E]">
                  01 · SELECT TV BRAND
                </span>
                <span className="text-xs text-slate-500">{selectedBrand}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CONFIGURATOR_BRANDS.map((brand) => {
                  const active = brand === selectedBrand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      aria-pressed={active}
                      className={`relative px-4 py-3 rounded-xl border text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E] ${
                        active
                          ? 'bg-[#14429E] text-white border-[#14429E] shadow-sm'
                          : 'bg-[#F7F8FA] text-slate-800 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: TV Type */}
            <div className="pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono text-xs font-semibold text-[#14429E]">
                  02 · SELECT TV TYPE
                </span>
                <span className="text-xs text-slate-500">{selectedType}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CONFIGURATOR_TYPES.map((type) => {
                  const active = type === selectedType;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      aria-pressed={active}
                      className={`px-4 py-3 rounded-xl border text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E] ${
                        active
                          ? 'bg-[#14429E] text-white border-[#14429E] shadow-sm'
                          : 'bg-[#F7F8FA] text-slate-800 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 03: Problem */}
            <div className="pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono text-xs font-semibold text-[#C81E28]">
                  03 · SELECT PROBLEM
                </span>
                <span className="text-xs text-slate-500">{selectedProblem}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {CONFIGURATOR_PROBLEMS.map((problem) => {
                  const active = problem === selectedProblem;
                  return (
                    <button
                      key={problem}
                      type="button"
                      onClick={() => setSelectedProblem(problem)}
                      aria-pressed={active}
                      className={`px-4 py-3 rounded-xl border text-sm font-semibold text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E28] ${
                        active
                          ? 'bg-[#C81E28] text-white border-[#C81E28] shadow-sm'
                          : 'bg-[#F7F8FA] text-slate-800 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {problem}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <div className="pt-6 border-t border-slate-100">
              <label
                htmlFor="repairNote"
                className="block font-mono text-xs font-semibold text-slate-500 mb-2"
              >
                04 · OPTIONAL MODEL OR SYMPTOM NOTE
              </label>
              <input
                id="repairNote"
                type="text"
                value={extraNote}
                onChange={(e) => setExtraNote(e.target.value)}
                placeholder="e.g., 43-inch TV, sound plays with dark screen"
                maxLength={200}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#F7F8FA] focus:bg-white text-sm text-slate-950 focus:outline-none focus:border-[#14429E] focus:ring-2 focus:ring-[#14429E]/20 transition-all"
              />
            </div>
          </div>

          {/* Right Column: Live Summary & WhatsApp Launch */}
          <motion.aside
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="lg:col-span-5 lg:sticky lg:top-28 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <p className="font-mono text-xs font-semibold text-[#14429E]">
                  REPAIR SUMMARY
                </p>
                <h3 className="font-display font-bold text-xl text-slate-950 mt-0.5">
                  Ready to Discuss
                </h3>
              </div>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset selections"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
                <dt className="text-slate-500">TV Brand</dt>
                <dd className="font-display font-bold text-slate-950">{selectedBrand}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
                <dt className="text-slate-500">TV Type</dt>
                <dd className="font-display font-bold text-slate-950">{selectedType}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
                <dt className="text-slate-500">Reported Problem</dt>
                <dd className="font-display font-bold text-[#C81E28]">{selectedProblem}</dd>
              </div>
              {extraNote.trim() && (
                <div className="py-2 border-b border-slate-100">
                  <dt className="text-slate-500 mb-1">Additional Details</dt>
                  <dd className="text-slate-800">{extraNote.trim()}</dd>
                </div>
              )}
            </dl>

            <div className="mt-6 rounded-xl bg-[#F7F8FA] border border-slate-200 p-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                WhatsApp Message Preview
              </p>
              <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                {whatsappMessage}
              </p>
            </div>

            <div className="mt-6">
              <MagneticButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#14429E] hover:bg-[#0f3480] text-white font-semibold text-sm tracking-wide shadow-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>CONTINUE TO WHATSAPP</span>
              </MagneticButton>
            </div>

            <p className="mt-3 text-xs text-slate-500 text-center">
              Opens WhatsApp directly with Ratna Electronics ({BUSINESS_INFO.phoneDisplay}) so you
              can send your TV details.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};
