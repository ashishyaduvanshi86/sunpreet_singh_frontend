import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { clientResults } from '../data/mockData';

const TestimonialCard = ({ client }) => (
  <div className="w-full flex-shrink-0 px-4">
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 lg:p-12">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#bfa37c]">
            <img
              src={client.image}
              alt={client.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex justify-center md:justify-start gap-1 mb-4">
            {[1, 2, 3, 4, 5].slice(0, client.rating).map((star) => (
              <Star
                key={star}
                className="w-5 h-5 fill-[#bfa37c] text-[#bfa37c]"
              />
            ))}
          </div>

          <blockquote className="text-[#3a4a4f] text-lg leading-relaxed mb-6">
            "{client.quote}"
          </blockquote>

          <div>
            <p className="font-bold text-[#0d2930] text-lg">
              {client.name}
            </p>
            <p className="text-[#bfa37c] text-sm tracking-wide">
              {client.title}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ResultsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const totalSlides = clientResults.length;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === totalSlides - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) =>
      prev === 0 ? totalSlides - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) =>
      prev === totalSlides - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const renderSlides = () => {
    const items = [];
    for (let i = 0; i < clientResults.length; i++) {
      items.push(<TestimonialCard key={clientResults[i].id} client={clientResults[i]} />);
    }
    return items;
  };

  const renderDots = () => {
    const dots = [];
    for (let i = 0; i < totalSlides; i++) {
      dots.push(
        <button
          key={i}
          onClick={() => handleDotClick(i)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            i === currentIndex
              ? 'bg-[#bfa37c] w-8'
              : 'bg-[#0d2930]/30 hover:bg-[#0d2930]/50'
          }`}
        />
      );
    }
    return dots;
  };

  return (
    <section className="relative py-20 lg:py-32 bg-[#f5f0e8] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 overflow-hidden rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-16 text-[#0d2930]"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="absolute top-32 right-0 w-64 h-64 bg-[#bfa37c]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 left-0 w-96 h-96 bg-[#0d2930]/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d2930] mb-4">
            What Smart Training Can Do for You
          </h2>
          <p className="text-[#3a4a4f] text-lg max-w-2xl mx-auto">
            These are the results of real people who overcame years of pain and
            frustration to find strength and freedom.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {renderSlides()}
            </div>
          </div>

          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 w-12 h-12 rounded-full bg-[#0d2930] text-white flex items-center justify-center hover:bg-[#1a3d45] transition-colors duration-300 shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 w-12 h-12 rounded-full bg-[#0d2930] text-white flex items-center justify-center hover:bg-[#1a3d45] transition-colors duration-300 shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {renderDots()}
        </div>
      </div>
    </section>
  );
};

export default ResultsSlider;
