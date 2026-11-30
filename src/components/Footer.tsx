import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/servicesData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Repairs', href: '#explore-repairs' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F7F8FA] text-slate-700 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <BrandLogo size={48} tone="light" />
              <div>
                <p className="font-display font-bold text-base sm:text-lg text-slate-950">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{BUSINESS_INFO.location}</p>
              </div>
            </a>

            <div aria-hidden="true" className="mt-5 flex items-center gap-1.5">
              <span className="h-1 w-10 rounded-full bg-[#14429E]" />
              <span className="h-1 w-6 rounded-full bg-[#F5C400]" />
              <span className="h-1 w-4 rounded-full bg-[#C81E28]" />
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3.5">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-[#14429E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3.5">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-slate-700">
                <MapPin className="w-4 h-4 text-[#14429E] shrink-0" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 font-mono tabular-nums text-slate-800 hover:text-[#14429E] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#14429E] shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-800 hover:text-[#C81E28] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C81E28] shrink-0" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
};
