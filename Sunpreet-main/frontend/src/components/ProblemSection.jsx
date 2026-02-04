import React from 'react';
import { problemSection } from '../data/mockData';

const ProblemSection = () => {
  const { headline, paragraphs, warning, image } = problemSection;
  
  const renderParagraphs = () => {
    const items = [];
    for (let i = 0; i < paragraphs.length; i++) {
      items.push(
        <p key={i} className="text-[#3a4a4f] text-lg leading-relaxed">
          {paragraphs[i]}
        </p>
      );
    }
    return items;
  };

  return (
    <section className="relative py-20 lg:py-32 bg-[#f5f0e8]">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23000000' fill-opacity='0.4' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={image}
                  alt="Athlete stretching"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-[#bfa37c] rounded-lg -z-10"></div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d2930] mb-8 leading-tight">
              {headline}
            </h2>
            <div className="space-y-6">
              {renderParagraphs()}
            </div>
            <div className="mt-10 p-6 bg-[#0d2930] rounded-lg">
              <p className="text-[#bfa37c] font-semibold text-lg">
                {warning}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
