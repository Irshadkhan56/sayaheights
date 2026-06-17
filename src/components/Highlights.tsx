import React from 'react';
import { highlightsData } from '../data';
import DynamicIcon from './DynamicIcon';

export default function Highlights() {
  return (
    <section id="highlights" className="py-20 bg-[#0A1428] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Key Pillars of Excellence
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Why invest in Saya Heights?
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-400 leading-relaxed pt-2">
            Perfectly optimized to provide capital security, high footfall, premium residential lifestyle, and unmatched architectural execution on Peshawar's most prestigious avenues.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlightsData.map((item) => (
            <div 
              key={item.id}
              className="bg-[#111C31] rounded-2xl p-6 md:p-8 border border-white/10 hover:border-[#C5A059]/40 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="w-12 h-12 bg-[#C5A059]/10 rounded-xl flex items-center justify-center text-[#C5A059] border border-[#C5A059]/20 group-hover:bg-[#C5A059] group-hover:text-[#0A1428] transition-all duration-300">
                  <DynamicIcon name={item.iconName} className="w-5.5 h-5.5 stroke-[2]" />
                </div>
                
                <h3 className="text-lg md:text-xl font-bold text-white tracking-tight group-hover:text-[#C5A059] transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Decorative base accent */}
              <div className="pt-6 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-slate-500 group-hover:text-[#C5A059] transition-colors">
                <span className="uppercase tracking-wider">Premium Spec</span>
                <span className="text-sm font-mono">&rarr;</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
