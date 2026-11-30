import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/servicesData';
import { EASE_CINEMATIC } from './MotionPrimitives';

export const PagePreloader: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 750);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
          className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-center border-b border-slate-200"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
            className="flex flex-col items-center gap-4"
          >
            <BrandLogo size={64} tone="light" />
            <p className="font-display font-bold text-sm tracking-[0.2em] uppercase text-slate-900">
              {BUSINESS_INFO.shortName}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
