import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_INFO } from '../data/servicesData';
import { EASE_CINEMATIC } from './MotionPrimitives';

export const FloatingWhatsApp: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.5, ease: EASE_CINEMATIC }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
    >
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ratna Electronics on WhatsApp"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white p-3.5 sm:px-4 sm:py-3 shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
      >
        {/* Subtle Pulsing Ring */}
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/55 animate-pulse-ring pointer-events-none"
          />
        )}

        {/* Recognizable WhatsApp SVG Icon */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="relative z-10 shrink-0"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.39 1.3-1.92 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>

        <span className="relative z-10 hidden sm:inline-block font-semibold text-xs tracking-wide whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>
    </motion.div>
  );
};
