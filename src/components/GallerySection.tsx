import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Monitor, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/servicesData';
import { ClipRevealFrame, EASE_CINEMATIC, RevealBlock, WordReveal } from './MotionPrimitives';

export const GallerySection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 lg:py-28 bg-white text-slate-950 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#14429E] mb-3">
                Visual Technical Showcase
              </p>
            </RevealBlock>
            <WordReveal
              as="h2"
              text="REPAIR GALLERY."
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 [text-wrap:balance]"
              highlightWords={['GALLERY']}
              highlightClassName="text-[#14429E]"
            />
          </div>

          <RevealBlock delay={0.12}>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Representative component and diagnostic showcase photography illustrating backlight
              arrays, mainboards, power supply stages, and screen alignment.
            </p>
          </RevealBlock>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <ClipRevealFrame
              key={item.id}
              delay={idx * 0.08}
              className={`${item.spanClass} group relative rounded-2xl border border-slate-200 bg-[#F7F8FA] overflow-hidden`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Expand ${item.title}`}
                className="relative w-full h-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E]"
              >
                <div className={`relative w-full ${item.aspectClass} lg:h-[380px] overflow-hidden`}>
                  {!failedImages[item.id] ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center text-slate-600 p-6">
                      <Monitor className="w-10 h-10 text-[#14429E] mb-2" />
                      <p className="font-display font-semibold">{item.title}</p>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 shadow-sm"
                  >
                    <Expand className="w-4 h-4" />
                  </span>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#F5C400]">
                      {item.category}
                    </p>
                    <h3 className="font-display font-bold text-lg sm:text-xl mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            </ClipRevealFrame>
          ))}
        </div>
      </div>

      {/* Expanded Lightbox View */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-white text-slate-950 border border-slate-200 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14429E]">
                    {activeItem.category} · {selectedIndex + 1} / {GALLERY_ITEMS.length}
                  </p>
                  <h3 className="font-display font-bold text-lg sm:text-xl mt-0.5">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close expanded view"
                  className="w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-slate-950 flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 bg-[#F7F8FA]">
                <p className="text-sm text-slate-600">{activeItem.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                      )
                    }
                    className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:border-[#14429E] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                    }
                    className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:border-[#14429E] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
