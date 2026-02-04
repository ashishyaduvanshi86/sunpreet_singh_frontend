import React from 'react';
import { featuredTestimonial } from '../data/mockData';

const TestimonialSection = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0d2930]">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Wave Decoration */}
      <div className="absolute top-0 left-0 right-0 h-20 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full text-[#0d2930]/50"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Video/Image */}
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden shadow-2xl border-4 border-[#bfa37c]/30">
              <img
                src={featuredTestimonial.image}
                alt="Client achieving muscle up"
                className="w-full h-full object-cover"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-20 h-20 rounded-full bg-[#bfa37c] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-8 h-8 text-[#0d2930] ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mt-6">
              {featuredTestimonial.title}
            </h3>
          </div>

          {/* Testimonial */}
          <div className="bg-[#0c262d] rounded-lg p-8 lg:p-10 shadow-xl border border-white/5">
            <div className="space-y-6">
              <div className="text-white/80 text-base leading-relaxed whitespace-pre-line">
                {featuredTestimonial.quote}
              </div>
              <div className="pt-6 border-t border-white/10">
                <p className="text-[#bfa37c] font-bold tracking-wide">
                  {featuredTestimonial.clientName}
                </p>
                <p className="text-white/60 text-sm tracking-wider">
                  {featuredTestimonial.clientTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
