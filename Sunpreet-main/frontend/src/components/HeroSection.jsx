import React from 'react';
import { Link } from 'react-router-dom';
import { heroData } from '../data/mockData';
import Logo from './Logo';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${heroData.backgroundImage}')`,
          backgroundPosition: '75% 50%',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Hero Logo */}
          <div className="mb-8">
            <Logo variant="hero" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {heroData.headline}
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed">
            {heroData.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300 transform hover:scale-105"
            >
              Apply for Coaching
            </Link>
            <a
              href="https://apps.apple.com/app/trybe-training/id1447749298"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm tracking-wide rounded hover:bg-white/20 transition-all duration-300"
            >
              Get the App
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d2930] to-transparent"></div>
    </section>
  );
};

export default HeroSection;
