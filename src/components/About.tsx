import React from 'react';
import { Shield, Sparkles, Building, Target, Zap, Clock } from 'lucide-react';

export default function About({ onInquiryClick }) {
  const stats = [
    { label: 'Total Storeys', value: '14 Floors + G & LG', desc: 'Commercial & Apartments' },
    { label: 'Basement Parking', value: '2 Levels', desc: 'Secure CCTV Guarded' },
    { label: 'Express Elevators', value: '4 High-Speed Lifts', desc: 'Continuous Standby Power' },
    { label: 'Ready Possession', value: 'Dec 2028', desc: 'NOC PDA Approved' },
  ];

  return (
    <section id="about" className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Two-column master layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Image Mockups and Metric cards */}
          <div className="lg:col-span-5 space-y-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 group shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" 
                alt="Saya Heights Luxurious Living Room Showcase" 
                className="w-full h-[320px] object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent"></div>
              <div className="absolute bottom-5 left-5 z-10 text-white">
                <span className="text-[10px] bg-[#C5A059] text-slate-950 font-bold px-2 py-0.5 rounded tracking-widest uppercase">Interior Concept</span>
                <h4 className="text-sm font-bold mt-1">Premium High-End Italian Marble Finishes</h4>
              </div>
            </div>

            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#C5A059]/5 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#C5A059]/10 rounded-full blur-2xl -z-10"></div>

            {/* Core Stats Overlay Block */}
            <div className="bg-[#111C31] rounded-2xl p-6 text-white border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                <div className="p-1.5 bg-[#C5A059] rounded-lg text-slate-950">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-sm uppercase tracking-wider text-[#C5A059]">The Structural Promise</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                "Saya Heights is designed using seismic-proof concrete framing (Zone 3 Pakistan specification), offering heavy-load emergency generators, high-speed security checks, and modern digital parking allocations."
              </p>
            </div>
          </div>

          {/* Column 2: Narrative and CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-3">
              <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
                Project Overview
              </p>
              <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
                Peshawar’s Next Landmark of Luxury & commerce
              </h2>
              <div className="w-16 h-1 bg-[#C5A059] rounded-full"></div>
            </div>

            <div className="space-y-4 text-sm md:text-base text-slate-350 leading-relaxed">
              <p>
                Perfectly situated on the prominent commercial corridor of Main Jamrud/University Road, directly opposite the historic <strong className="text-white">Islamia College Peshawar</strong>, Saya Heights represents an unparalleled investment milestone in the regional capital of Khyber Pakhtunkhwa (KPK). 
              </p>
              <p>
                Our vision is to deliver an integrated architectural habitat that bridges high-yield business retail and world-class tranquil living. By organizing dedicated corporate offices, medical practitioner clinics, and premium apartments under one high-security tower, we offer a self-contained ecological asset for families and regional business operators.
              </p>
            </div>

            {/* Vision Bullet Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] shrink-0 border border-[#C5A059]/20">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Investor Capital Security</h4>
                  <p className="text-xs text-slate-400">100% PDA NOC Title clearances, fully protected capital escrow vaults.</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] shrink-0 border border-[#C5A059]/20">
                  <Zap className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Next-Gen Amenities</h4>
                  <p className="text-xs text-slate-400">Continuous power standby, central heating setups, solar grid supplementation.</p>
                </div>
              </div>
            </div>

            {/* Statistics Mini Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#111C31] p-6 rounded-2xl border border-white/10">
              {stats.map((s, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-xs text-slate-450 font-medium leading-none">{s.label}</p>
                  <p className="text-base font-black text-white leading-none">{s.value}</p>
                  <p className="text-[10px] text-[#C5A059] font-semibold leading-none">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* About CTA */}
            <button
              onClick={() => onInquiryClick('brochure')}
              className="px-6 py-3.5 text-xs md:text-sm font-bold text-[#0A1428] bg-[#C5A059] hover:bg-[#D4AF37] active:scale-95 rounded-xl transition-all shadow-md uppercase tracking-wider cursor-pointer"
            >
              Request Structural Specifications
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
