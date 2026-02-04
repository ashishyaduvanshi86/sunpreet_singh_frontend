import React from 'react';

const Logo = ({ variant = 'full', className = '' }) => {
  // Full logo with icon for homepage hero and special placements
  if (variant === 'hero') {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        {/* Logo Icon - Stylized SS */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Outer circle */}
            <circle cx="40" cy="40" r="38" stroke="#bfa37c" strokeWidth="2" fill="none" />
            {/* Inner gradient background */}
            <circle cx="40" cy="40" r="34" fill="url(#logoGradient)" />
            {/* Stylized S letters intertwined */}
            <path 
              d="M28 28C28 28 32 24 40 24C48 24 52 28 52 32C52 36 48 38 40 40C32 42 28 44 28 48C28 52 32 56 40 56C48 56 52 52 52 52" 
              stroke="#0d2930" 
              strokeWidth="4" 
              strokeLinecap="round"
              fill="none"
            />
            <path 
              d="M32 26C32 26 36 22 44 22C52 22 56 26 56 30C56 34 52 36 44 38C36 40 32 42 32 46C32 50 36 54 44 54C52 54 56 50 56 50" 
              stroke="#0d2930" 
              strokeWidth="3" 
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
            <defs>
              <linearGradient id="logoGradient" x1="6" y1="6" x2="74" y2="74" gradientUnits="userSpaceOnUse">
                <stop stopColor="#bfa37c" />
                <stop offset="1" stopColor="#d4c4a8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        {/* Text */}
        <div className="flex flex-col">
          <span className="text-white font-bold text-2xl sm:text-3xl tracking-wide leading-tight">
            SUNPREET SINGH
          </span>
          <span className="text-[#bfa37c] text-sm sm:text-base tracking-[0.3em] uppercase">
            Coaching
          </span>
        </div>
      </div>
    );
  }

  // Compact logo with icon for header
  if (variant === 'header') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {/* Small Logo Icon */}
        <div className="relative w-10 h-10">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="40" cy="40" r="38" stroke="#bfa37c" strokeWidth="3" fill="none" />
            <circle cx="40" cy="40" r="32" fill="#bfa37c" />
            <path 
              d="M28 28C28 28 32 24 40 24C48 24 52 28 52 32C52 36 48 38 40 40C32 42 28 44 28 48C28 52 32 56 40 56C48 56 52 52 52 52" 
              stroke="#0d2930" 
              strokeWidth="5" 
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
        {/* Text */}
        <div className="flex flex-col leading-none">
          <span className="text-white font-bold text-lg tracking-wide">
            SUNPREET SINGH
          </span>
          <span className="text-[#bfa37c] text-[10px] tracking-[0.2em] uppercase">
            Coaching
          </span>
        </div>
      </div>
    );
  }

  // Text only version for footer
  if (variant === 'text') {
    return (
      <div className={`flex flex-col ${className}`}>
        <span className="text-white font-bold text-xl tracking-wide">
          SUNPREET SINGH
        </span>
        <span className="text-[#bfa37c] text-xs tracking-[0.2em] uppercase">
          Coaching
        </span>
      </div>
    );
  }

  // Default full version
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative w-12 h-12">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="40" cy="40" r="38" stroke="#bfa37c" strokeWidth="2" fill="none" />
          <circle cx="40" cy="40" r="32" fill="#bfa37c" />
          <path 
            d="M28 28C28 28 32 24 40 24C48 24 52 28 52 32C52 36 48 38 40 40C32 42 28 44 28 48C28 52 32 56 40 56C48 56 52 52 52 52" 
            stroke="#0d2930" 
            strokeWidth="5" 
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
      <span className="text-white font-bold text-xl tracking-wider">
        SUNPREET SINGH <span className="font-normal text-[#bfa37c]">Coaching</span>
      </span>
    </div>
  );
};

export default Logo;
