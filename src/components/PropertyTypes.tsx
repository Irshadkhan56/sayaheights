import React, { useState } from 'react';
import { propertiesData } from '../data';
import { Check, ShieldCheck, Mail, Sparkles, Building, ArrowDownRight, Compass } from 'lucide-react';

export default function PropertyTypes({ onInquiryClick }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'View All Showcase' },
    { id: 'apartment', label: 'Apartments' },
    { id: 'shop', label: 'Commercial Shops' },
    { id: 'clinic', label: 'Clinical Chambers' },
    { id: 'office', label: 'Offices' },
  ];

  const filteredProperties = activeCategory === 'all' 
    ? propertiesData 
    : propertiesData.filter(p => p.category === activeCategory);

  const handleInquiryTrigger = (property) => {
    onInquiryClick('inquiry', property.category);
  };

  return (
    <section id="properties" className="py-20 bg-[#0A1428] text-white border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Vibrant Portfolio Mix
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold tracking-tight text-white">
            Premium Properties & Layouts
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm text-slate-300 leading-relaxed font-sans pt-2">
            Secure high-yield real estate assets tailored to your specific goals. Explore sizes, rates, and features for apartments, commercial outlets, specialized doctor chambers, and corporate office spaces.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-[#0A1428] shadow-md shadow-[#C5A059]/15 scale-105'
                  : 'bg-[#111C31] text-slate-350 hover:bg-slate-800 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((prop) => (
            <div 
              key={prop.id}
              className="bg-[#111C31] rounded-2xl overflow-hidden border border-white/10 hover:border-[#C5A059]/40 transition-all duration-300 shadow-xl flex flex-col justify-between group h-full"
            >
              <div>
                
                {/* Property Image Cover */}
                <div className="relative h-56 md:h-60 overflow-hidden">
                  <img 
                    src={prop.image} 
                    alt={prop.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428]/90 via-transparent to-transparent"></div>
                  
                  {/* Floating Tag Type */}
                  <span className="absolute top-4 left-4 bg-[#0A1428] text-[#C5A059] border border-[#C5A059]/20 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest leading-none shadow-md">
                    {prop.category}
                  </span>

                  {/* Size tag */}
                  <span className="absolute bottom-4 right-4 bg-[#C5A059] text-[#0A1428] text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wide font-mono">
                    {prop.size}
                  </span>
                </div>

                {/* Content area */}
                <div className="p-6 space-y-4 text-left">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#C5A059] transition-colors">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-[#C5A059] font-medium font-sans">
                      {prop.subTitle}
                    </p>
                  </div>

                  {prop.rooms && (
                    <div className="bg-[#0A1428] rounded border border-white/5 px-3 py-1.5 text-xs text-slate-300 font-medium tracking-wide">
                      🛏️ {prop.rooms}
                    </div>
                  )}

                  {/* Highlights Bullet-features */}
                  <ul className="space-y-2 text-xs text-slate-350">
                    {prop.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Price & Purchase Actions */}
              <div className="p-6 pt-0 border-t border-white/5 mt-auto text-left">
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div>
                    <span className="text-[10px] text-slate-450 block font-semibold uppercase">Total Value From</span>
                    <strong className="text-sm font-serif-luxury font-bold text-white">{prop.price}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-450 block font-semibold uppercase">Token Booking</span>
                    <strong className="text-sm font-serif-luxury font-bold text-[#C5A059]">{prop.bookingAmount}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <div className="text-center font-mono py-1.5 bg-[#0A1428] border border-white/5 rounded text-[10px] text-slate-400">
                    Installment Scheme: <strong className="text-white">{prop.monthlyInstallment} / month</strong>
                  </div>
                  
                  <button
                    onClick={() => handleInquiryTrigger(prop)}
                    className="w-full mt-2 py-3 px-4 bg-slate-800 hover:bg-[#C5A059] hover:text-[#0A1428] text-white text-xs font-bold rounded-xl transition-all duration-300 uppercase tracking-wider flex items-center justify-center gap-1.5 group/btn border border-white/5 hover:border-transparent cursor-pointer"
                  >
                    <span>Request Floor Plan & Booking Details</span>
                    <ArrowDownRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-y-0.5 group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
