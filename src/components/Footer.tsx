import React from 'react';
import { Building2, Facebook, Twitter, Instagram, Linkedin, ArrowUp, Send } from 'lucide-react';

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#050A14] bg-radial text-slate-400 border-t border-white/5 pt-16 pb-8 text-xs select-none font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links & Bio row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/5 text-left">
          
          {/* Column A: Logo & Bio (4 columns) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-[#C5A059] to-[#D4AF37] rounded-lg flex items-center justify-center text-slate-950 font-bold">
                <Building2 className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="font-serif-luxury text-base font-bold tracking-widest text-white">
                SAYA<span className="text-[#C5A059]"> HEIGHTS</span>
              </span>
            </div>
            
            <p className="text-[11px] leading-relaxed text-slate-400 max-w-xs font-sans">
              Saya Heights is a premium mixed-use multi-storey skyscraper project in Danish Abad, Peshawar, Pakistan (opposite Islamia College). Engineered with next-generation smart automation and robust security protocols.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 bg-[#111C31] hover:bg-[#C5A059]/10 rounded-lg text-slate-400 hover:text-[#C5A059] border border-white/5 hover:border-[#C5A059]/40 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-[#111C31] hover:bg-[#C5A059]/10 rounded-lg text-slate-400 hover:text-[#C5A059] border border-white/5 hover:border-[#C5A059]/40 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-[#111C31] hover:bg-[#C5A059]/10 rounded-lg text-slate-400 hover:text-[#C5A059] border border-white/5 hover:border-[#C5A059]/40 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-[#111C31] hover:bg-[#C5A059]/10 rounded-lg text-slate-400 hover:text-[#C5A059] border border-white/5 hover:border-[#C5A059]/40 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column B: Navigation Quick Links (2 columns) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#highlights" className="hover:text--[#C5A059] transition-colors">Project Highlights</a></li>
              <li><a href="#about" className="hover:text--[#C5A059] transition-colors">Vision & Narrative</a></li>
              <li><a href="#properties" className="hover:text--[#C5A059] transition-colors">Property Portfolios</a></li>
              <li><a href="#pricing" className="hover:text--[#C5A059] transition-colors">Pricing Schedules</a></li>
            </ul>
          </div>

          {/* Column C: Neighborhood landmarks (3 columns) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Locational Assets</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Islamia College Peshawar</span>
                <span className="text-[#C5A059] font-bold">Opposite</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Khyber Teaching Hospital (KTH)</span>
                <span className="text-slate-350 font-bold">2 Min Drive</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Peshawar University</span>
                <span className="text-slate-350 font-bold">3 Min Drive</span>
              </li>
              <li className="flex justify-between pb-1">
                <span>Peshawar BRT Interchange</span>
                <span className="text-slate-350 font-bold">1 Min Walk</span>
              </li>
            </ul>
          </div>

          {/* Column D: Sales Office Address card (3 columns) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Regional Desk</h4>
            <div className="space-y-1.5 text-[11px] leading-relaxed">
              <p>📍 Opposite Islamia College Main University Road, Danish Abad, Peshawar, KPK Pakistan</p>
              <p>📞 Inquiries: <a href="tel:+923001234567" className="text-white hover:underline">+92 (300) 123-4567</a></p>
              <p>✉️ Email: <a href="mailto:info@sayaheights.pk" className="text-white hover:underline">info@sayaheights.pk</a></p>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 text-center sm:text-left">
          <div>
            <p>&copy; {new Date().getFullYear()} Saya Heights Mixed-Use Development. Developed with full PDA real-estate NOC clearances.</p>
            <p className="mt-1">Disclaimer: All property descriptions, CGI graphic visual renderings, sizes, and layout illustrations represent the project’s Master Plan and are for illustrative purposes.</p>
          </div>
          
          <button
            onClick={scrollUp}
            className="p-2 bg-[#111C31] hover:bg-[#C5A059] text-slate-400 hover:text-slate-950 rounded-lg transition-all border border-white/5 hover:border-[#C5A005] flex items-center gap-1 shrink-0 cursor-pointer"
            aria-label="Scroll to top of the page"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
