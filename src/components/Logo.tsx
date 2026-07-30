import React from 'react';
import { ELLA_LOGO_IMAGE } from '../data/logo';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  variant = 'light',
}) => {
  const sizeMap = {
    sm: 'w-12 h-12 sm:w-14 sm:h-14',
    md: 'w-16 h-16 sm:w-20 sm:h-20',
    lg: 'w-20 h-20 sm:w-28 sm:h-28',
    xl: 'w-28 h-28 sm:w-36 sm:h-36',
  };

  const titleSizeMap = {
    sm: 'text-xl sm:text-2xl',
    md: 'text-2xl sm:text-3xl',
    lg: 'text-3xl sm:text-4xl',
    xl: 'text-4xl sm:text-5xl',
  };

  const subtitleSizeMap = {
    sm: 'text-[9px] sm:text-[10px]',
    md: 'text-[10px] sm:text-xs',
    lg: 'text-xs sm:text-sm',
    xl: 'text-sm sm:text-base',
  };

  const imageSize = sizeMap[size];
  const titleSize = titleSizeMap[size];
  const subtitleSize = subtitleSizeMap[size];

  const titleColor = variant === 'dark' ? 'text-[#FCFAF7]' : 'text-[#4A2E24]';
  const subtitleColor = variant === 'dark' ? 'text-[#E7D8C8]' : 'text-[#C89B5E]';

  return (
    <div className={`flex items-center gap-3.5 sm:gap-4 ${className}`}>
      {/* Circular Logo Image with Gold Ring Accent */}
      <div className={`relative ${imageSize} rounded-full overflow-hidden border-2 border-[#C89B5E]/60 shadow-lg bg-[#FCFAF7] shrink-0 transition-transform duration-500 group-hover:scale-105`}>
        {ELLA_LOGO_IMAGE ? (
          <img
            src={ELLA_LOGO_IMAGE}
            alt="Ella - The Art of Sweetness Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#F7F2EB] text-[#4A2E24]">
            <span className="font-serif-luxury text-sm font-bold tracking-widest">Ella</span>
          </div>
        )}
        <div className="absolute inset-0 rounded-full border border-[#C89B5E]/40 pointer-events-none" />
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-serif-luxury ${titleSize} font-bold tracking-[0.18em] ${titleColor} uppercase leading-none`}>
            Ella
          </span>
          <span className={`${subtitleSize} tracking-[0.22em] ${subtitleColor} font-semibold uppercase mt-1`}>
            The Art of Sweetness
          </span>
        </div>
      )}
    </div>
  );
};
