import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
  showHalo?: boolean;
  tone?: 'light' | 'dark';
}

const UPLOADED_LOGO_SRC = '/assets/aistudio/Glossy_Isometric_Three-Color_Logo_Cube_ab6ff570.png';

/**
 * Displays the exact uploaded Ratna Electronics 3D cube logo with
 * continuous 3D perspective rotation (front & back un-mirrored faces
 * with subtle 3D tilt and edge depth).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 44,
  className = '',
  showHalo = false,
  tone = 'dark',
}) => {
  const borderClass =
    tone === 'light'
      ? 'border-slate-200/90 shadow-[0_4px_14px_rgba(20,66,158,0.16)]'
      : 'border-white/80 shadow-[0_6px_20px_rgba(20,66,158,0.34)]';

  return (
    <div
      className={`logo-3d-stage relative inline-flex items-center justify-center shrink-0 select-none group ${className}`}
      style={{ width: size, height: size }}
    >
      {showHalo && (
        <span
          aria-hidden="true"
          className="absolute inset-[-16%] rounded-full bg-[radial-gradient(circle,rgba(20,66,158,0.42)_0%,rgba(245,196,0,0.18)_52%,transparent_74%)] blur-md transition-transform duration-500 group-hover:scale-110"
        />
      )}

      <div className="animate-logo-3d relative w-full h-full transition-transform duration-300 group-hover:scale-105">
        {/* 3D Edge Rim Core */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#14429E] via-[#F5C400] to-[#C81E28]"
          style={{ transform: 'translateZ(0px)' }}
        />

        {/* Front 3D Face */}
        <div
          className={`logo-3d-face absolute inset-0 rounded-xl bg-white border overflow-hidden flex items-center justify-center p-[6%] ${borderClass}`}
          style={{ transform: 'translateZ(3px)' }}
        >
          <img
            src={UPLOADED_LOGO_SRC}
            alt="LED LCD Repair Ratna Electronics logo"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Back 3D Face (un-mirrored so 360-degree 3D rotation stays sharp) */}
        <div
          aria-hidden="true"
          className={`logo-3d-face absolute inset-0 rounded-xl bg-white border overflow-hidden flex items-center justify-center p-[6%] ${borderClass}`}
          style={{ transform: 'rotateY(180deg) translateZ(3px)' }}
        >
          <img
            src={UPLOADED_LOGO_SRC}
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};
