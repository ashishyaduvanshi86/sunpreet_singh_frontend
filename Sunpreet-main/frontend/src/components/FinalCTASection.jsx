import React from 'react';
import { finalCTA } from '../data/mockData';

const FinalCTASection = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-[#0d2930] overflow-hidden">
      {/* Background Texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23ffffff' fill-opacity='0.03' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E")`,
        }}
      />

      {/* Top Divider Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[#bfa37c]/30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {finalCTA.headline}
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              {finalCTA.description}
            </p>
          </div>

          {/* Right Content - CTA Box */}
          <div className="bg-[#0c262d] rounded-lg p-8 lg:p-10 border border-white/5">
            <h3 className="text-2xl font-bold text-white mb-4 text-center">
              {finalCTA.subHeadline}
            </h3>
            <p className="text-white/70 text-center mb-8">
              {finalCTA.subDescription}
            </p>
            <div className="text-center">
              <a
                href={finalCTA.buttonHref}
                className="inline-flex items-center justify-center w-full sm:w-auto px-12 py-5 bg-[#bfa37c] text-[#0d2930] font-bold text-lg tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300 transform hover:scale-105"
              >
                {finalCTA.buttonText}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
