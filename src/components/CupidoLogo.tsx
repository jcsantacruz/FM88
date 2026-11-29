import React from 'react';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';

interface FM88LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSlogan?: boolean;
  variant?: 'full' | 'icon-only' | 'horizontal';
}

export const FM88Logo: React.FC<FM88LogoProps> = ({
  className = '',
  size = 'md',
  showSlogan = true,
  variant = 'full',
}) => {
  const iconDimensions = {
    sm: 'w-11 h-11 p-1 rounded-xl',
    md: 'w-16 h-16 p-1.5 rounded-2xl',
    lg: 'w-28 h-28 p-2.5 rounded-3xl',
    xl: 'w-40 h-40 p-3 rounded-3xl',
  }[size];

  const OfficialBadge = (
    <div
      className={`relative ${iconDimensions} shrink-0 bg-white border-2 border-[#FFD60A] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105`}
    >
      <img
        src={FM88_ASSETS.logo}
        alt="Logo oficial FM88 Radio Ñemby 88.3 FM"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );

  if (variant === 'icon-only') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{OfficialBadge}</div>;
  }

  if (variant === 'horizontal') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {OfficialBadge}
        <div className="flex flex-col text-left">
          <span className="text-base font-black tracking-tight text-white font-heading whitespace-nowrap">
            FM88 <span className="text-[#FFD60A]">88.3</span>
          </span>
          {showSlogan && (
            <span className="text-[11px] text-[#FFD60A] font-semibold tracking-tight">
              {RADIO_CONFIG.slogan}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {OfficialBadge}
      {showSlogan && (
        <span className="text-xs text-[#FFD60A] font-bold tracking-wide mt-2">
          {RADIO_CONFIG.slogan}
        </span>
      )}
    </div>
  );
};

// Alias de compatibilidad
export const CupidoLogo = FM88Logo;
