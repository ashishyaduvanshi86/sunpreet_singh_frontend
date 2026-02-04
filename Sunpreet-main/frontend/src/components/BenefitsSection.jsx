import React from 'react';
import { Heart, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import { benefitsData } from '../data/mockData';

const iconMap = {
  Heart: Heart,
  Trophy: Trophy,
  RotateCcw: RotateCcw,
  Sparkles: Sparkles,
};

const BenefitCard = ({ benefit, index }) => {
  const IconComponent = iconMap[benefit.icon];
  return (
    <div
      key={index}
      className="group text-center p-8 rounded-lg bg-[#0c262d] border border-white/5 hover:border-[#bfa37c]/30 transition-all duration-300 hover:transform hover:-translate-y-2"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#bfa37c]/10 text-[#bfa37c] mb-6 group-hover:bg-[#bfa37c]/20 transition-colors duration-300">
        {IconComponent && <IconComponent size={32} />}
      </div>
      <h3 className="text-lg font-bold text-white tracking-wide mb-3">
        {benefit.title}
      </h3>
      <p className="text-white/70 leading-relaxed">
        {benefit.description}
      </p>
    </div>
  );
};

const BenefitsSection = () => {
  const { headline, benefits } = benefitsData;

  const renderBenefits = () => {
    const items = [];
    for (let i = 0; i < benefits.length; i++) {
      items.push(<BenefitCard key={i} benefit={benefits[i]} index={i} />);
    }
    return items;
  };

  return (
    <section className="relative py-20 lg:py-32 bg-[#0d2930]">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-4xl mx-auto leading-tight">
            {headline}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {renderBenefits()}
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

export default BenefitsSection;
