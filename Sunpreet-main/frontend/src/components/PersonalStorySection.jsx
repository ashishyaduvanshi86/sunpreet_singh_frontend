import React from 'react';
import { Check } from 'lucide-react';
import { personalStory } from '../data/mockData';

const PersonalStorySection = () => {
  const { headline, paragraphs, philosophy, benefits, closingStatement, image, landscapeImage } = personalStory;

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

  const renderBenefits = () => {
    const items = [];
    for (let i = 0; i < benefits.length; i++) {
      items.push(
        <div key={i} className="flex items-center gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#bfa37c] flex items-center justify-center">
            <Check className="w-5 h-5 text-[#0d2930]" />
          </div>
          <span className="text-[#0d2930] font-semibold text-lg">
            {benefits[i]}
          </span>
        </div>
      );
    }
    return items;
  };

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#f5f0e8] via-[#ebe5d8] to-[#d4cfc2]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d2930] mb-8 leading-tight">
              {headline}
            </h2>
            <div className="space-y-6">
              {renderParagraphs()}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <img
                src={image}
                alt="Coach"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#bfa37c] rounded-lg -z-10"></div>
          </div>
        </div>

        <div className="mt-20 lg:mt-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-video rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={landscapeImage}
                  alt="Movement freedom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <p className="text-[#3a4a4f] text-lg leading-relaxed mb-8">
                {philosophy}
              </p>
              <div className="space-y-4 mb-8">
                {renderBenefits()}
              </div>
              <p className="text-[#0d2930] text-xl font-semibold leading-relaxed">
                {closingStatement}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalStorySection;
