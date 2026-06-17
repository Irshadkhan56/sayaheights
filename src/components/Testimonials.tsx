import React, { useState } from 'react';
import { testimonialsData } from '../data';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((prevIdx) => (prevIdx - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const next = () => {
    setActiveIndex((prevIdx) => (prevIdx + 1) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  return (
    <section className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Investor Testimonials
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Trusted by Doctors & Businessmen
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-350 leading-relaxed pt-2">
            Read professional insights and reviews from Peshawar physicians, local trade families, and Overseas Pakistani partners who have secured portfolio assets in our project.
          </p>
        </div>

        {/* Testimonial Active Display Slide */}
        <div className="max-w-4xl mx-auto relative px-2.5">
          <div className="bg-[#111C31] rounded-3xl p-6 md:p-10 border border-white/10 shadow-sm relative text-left">
            
            {/* Quote decoration icon */}
            <Quote className="w-16 h-16 text-[#C5A059]/10 absolute top-6 right-6 pointer-events-none" />

            <div className="space-y-6">
              
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 fill-current ${
                      i < Math.floor(current.rating) ? 'text-[#C5A059]' : 'text-slate-600'
                    }`} 
                  />
                ))}
              </div>

              {/* Review Comment text */}
              <blockquote className="text-base sm:text-lg lg:text-xl font-medium text-slate-200 italic leading-relaxed font-sans">
                "{current.comment}"
              </blockquote>

              {/* Reviewer Details */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="w-12 h-12 rounded-full bg-[#0A1428] text-white font-bold flex items-center justify-center font-serif-luxury text-sm border-2 border-[#C5A059] select-none">
                  {current.name.charAt(0)}{current.name.split(' ')[1]?.charAt(0) || ''}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{current.name}</h4>
                  <p className="text-xs text-[#C5A059] font-semibold">{current.role}</p>
                </div>
              </div>

            </div>

          </div>

          {/* Silder Navigation controls */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={prev}
              className="p-2 ml-4 rounded-full border border-white/15 hover:border-[#C5A059]/40 bg-[#111C31] shadow-sm hover:shadow active:scale-90 transition-all text-slate-300 hover:text-white focus:outline-none cursor-pointer"
              aria-label="View previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="p-2 rounded-full border border-white/15 hover:border-[#C5A059]/40 bg-[#111C31] shadow-sm hover:shadow active:scale-90 transition-all text-slate-300 hover:text-white focus:outline-none cursor-pointer"
              aria-label="View next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
