import React from 'react';
import { howItWorksData } from '../data/mockData';

const StepCard = ({ step, index, isLast }) => (
  <div className="relative group">
    {!isLast && (
      <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-[#bfa37c]/20"></div>
    )}

    <div className="relative bg-[#0c262d] rounded-lg p-8 border border-white/5 hover:border-[#bfa37c]/30 transition-all duration-300">
      <div className="text-6xl font-bold text-[#bfa37c]/20 mb-4">
        {step.number}
      </div>
      <h3 className="text-xl font-bold text-white tracking-wide mb-4">
        {step.title}
      </h3>
      <p className="text-white/70 leading-relaxed">
        {step.description}
      </p>
    </div>
  </div>
);

const HowItWorksSection = () => {
  const { headline, steps } = howItWorksData;

  const renderSteps = () => {
    const items = [];
    for (let i = 0; i < steps.length; i++) {
      items.push(
        <StepCard 
          key={i} 
          step={steps[i]} 
          index={i} 
          isLast={i === steps.length - 1}
        />
      );
    }
    return items;
  };

  return (
    <section className="relative py-20 lg:py-32 bg-[#0d2930]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23ffffff' fill-opacity='0.03' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {headline}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {renderSteps()}
        </div>

        <div className="text-center mt-16">
          <a
            href="#apply"
            className="inline-flex items-center justify-center px-10 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300 transform hover:scale-105"
          >
            APPLY FOR COACHING
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
