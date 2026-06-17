import React from 'react';
import { CalendarDays, Download, Phone, ShieldCheck, Flame, ArrowDown, ChevronRight } from 'lucide-react';

export default function Hero({ onTriggerAction }) {
  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToHighlights = () => {
    const section = document.getElementById('highlights');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-[#0A1428] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Background Image with Zoom and overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1800" 
          alt="Saya Heights Luxury Mixed-Use Skyscraper Facade" 
          className="w-full h-full object-cover object-center opacity-70 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        {/* Navy/Charcoal gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428] via-[#0A1428]/85 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1428]/60 via-transparent to-transparent"></div>
      </div>

      {/* Hero Body Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div className="max-w-4xl space-y-6 md:space-y-8">
          
          {/* Trust Ribbon Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/20 backdrop-blur-md animate-fade-in">
            <Flame className="w-4 h-4 text-[#C5A059]" />
            <span className="text-[10px] md:text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              NOC Approved Property &middot; 4-Year Flexible Plan
            </span>
          </div>

          {/* Main Display Typography */}
          <div className="space-y-4">
            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
              Luxury Living & <br />
              <span className="luxury-gradient-text">Commercial Investment</span> <br />
              <span className="text-white">in the Heart of Peshawar</span>
            </h1>
            
            <p className="max-w-2xl text-base sm:text-lg lg:text-xl text-slate-300 font-sans leading-relaxed">
              Experience the pinnacle of luxury apartments, prime retail showrooms, high-demand clinic suites & executive offices. Strategically situated directly <strong className="text-white">opposite Islamia College</strong> on Main University Road, Danish Abad.
            </p>
          </div>

          {/* Key Metric Snapshot Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl py-3 border-y border-white/10">
            <div>
              <p className="text-xl md:text-2xl font-black font-serif-luxury text-[#C5A059]">10%</p>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Booking Amount</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black font-serif-luxury text-white">48 Mo.</p>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Easy Installments</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black font-serif-luxury text-white">100%</p>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Secure Title NOC</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black font-serif-luxury text-[#C5A059]">9-11%</p>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Projected Yield</p>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={() => onTriggerAction('visit')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-bold text-[#0A1428] bg-[#C5A059] hover:bg-[#D4AF37] rounded-xl hover:shadow-lg hover:shadow-[#C5A059]/10 active:scale-98 transition-all uppercase tracking-wider text-xs md:text-sm cursor-pointer"
            >
              <CalendarDays className="w-4.5 h-4.5" />
              Book Free Site Visit
            </button>
            
            <button
              onClick={() => onTriggerAction('brochure')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-slate-900 border border-white/10 hover:bg-[#111C31] rounded-xl active:scale-98 transition-all uppercase tracking-wider text-xs md:text-sm cursor-pointer"
            >
              <Download className="w-4.5 h-4.5" />
              Download Brochure
            </button>
            
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 py-4 px-6 text-xs md:text-sm font-bold text-[#C5A059] hover:text-[#D4AF37] transition-all uppercase tracking-wider cursor-pointer"
            >
              <span>Contact Sales</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Floating Trust Badge corner (Self-Referential Clean Layout) */}
      <div className="absolute bottom-8 right-8 hidden xl:flex items-center gap-3 bg-[#111C31]/80 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg">
        <div className="p-2 bg-[#C5A059] rounded-lg text-[#0A1428]">
          <ShieldCheck className="w-5 h-5 stroke-[2]" />
        </div>
        <div className="text-left text-xs">
          <p className="font-bold text-white uppercase tracking-wider leading-none">PDA Approved Site</p>
          <span className="text-[10px] text-slate-400 leading-none">NOC Certificate #742/S-Heights</span>
        </div>
      </div>

      {/* Subtle indicator to scroll down */}
      <button 
        onClick={scrollToHighlights}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-slate-500 hover:text-[#C5A059] transition-colors focus:outline-none"
        aria-label="Scroll to highlights"
      >
        <span className="text-[9px] uppercase font-bold tracking-widest font-mono">Explore Project</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-slate-450" />
      </button>

    </section>
  );
}
