import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/servicesData';
import { EASE_CINEMATIC } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Repairs', href: '#explore-repairs' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { href: item.href, top: rect.top, bottom: rect.bottom };
      }).filter(Boolean) as { href: string; top: number; bottom: number }[];

      const current = sections.find((s) => s.top <= 160 && s.bottom > 160);
      if (current) {
        setActiveHref(current.href);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
  };

  return (
    <>
      <motion.header
        initial={prefersReduced ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 text-slate-950 shadow-[0_4px_24px_rgba(15,23,42,0.05)]'
            : 'bg-white/85 backdrop-blur-sm border-b border-slate-200/50 text-slate-950'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Rotating BrandLogo + Single-line Wordmark */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E] rounded-lg pr-1"
          >
            <BrandLogo size={40} tone="light" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-950 whitespace-nowrap shrink-0">
              {BUSINESS_INFO.shortName}
            </span>
          </a>

          {/* Zone 2: Minimal Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E] rounded ${
                    isActive
                      ? 'text-[#14429E] font-semibold'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#14429E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#request"
              onClick={() => handleNavClick('#request')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide rounded-lg bg-[#14429E] hover:bg-[#0f3480] text-white transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
            >
              Request Repair
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14429E]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-white text-slate-950 flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={() => handleNavClick('#home')}
                className="flex items-center gap-3 whitespace-nowrap"
              >
                <BrandLogo size={40} tone="light" />
                <span className="font-display font-bold text-lg tracking-tight">
                  {BUSINESS_INFO.shortName}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-2 my-auto">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeHref === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + idx * 0.04, duration: 0.3, ease: EASE_CINEMATIC }}
                    className={`py-3.5 px-2 font-display text-2xl font-bold tracking-tight border-b border-slate-200 flex items-center justify-between transition-colors ${
                      isActive ? 'text-[#14429E]' : 'text-slate-900 hover:text-[#14429E]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-lg bg-[#14429E] text-white font-semibold text-sm"
              >
                <Phone className="w-4 h-4" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full py-3.5 px-5 rounded-lg bg-[#C81E28] text-white font-semibold text-sm"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
