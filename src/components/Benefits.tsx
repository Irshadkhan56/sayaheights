import React from 'react';
import { benefitsData } from '../data';
import DynamicIcon from './DynamicIcon';
import { Award, ShieldAlert, LineChart, BadgePercent } from 'lucide-react';

export default function Benefits() {
  return (
    <section className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Optimized Capital Seeding
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Strong Investment Advantages
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-350 leading-relaxed pt-2">
            Peshawar's urbanization rate is rapidly expanding, with properties bordering critical academic institutions appreciating at index-topping scales.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {benefitsData.map((item, index) => {
            return (
              <div
                key={item.id}
                className="bg-[#111C31] rounded-2xl p-6 border border-white/10 hover:border-[#C5A059]/40 hover:bg-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  {/* Dynamic big metric text */}
                  <div className="space-y-1">
                    <span className="text-2xl sm:text-3xl font-black font-serif-luxury text-white block leading-none">
                      {item.metric}
                    </span>
                    <span className="w-8 h-0.5 bg-[#C5A059] block rounded"></span>
                  </div>

                  <h3 className="text-sm font-bold text-[#C5A059] tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-slate-350 leading-relaxed">
                    {item.description}
                  </p>

                </div>

                {/* Foot Icon */}
                <div className="pt-4 border-t border-white/5 mt-4 flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-[#C5A059]">
                  <span>Advantage {index + 1}</span>
                  <div className="w-6 h-6 bg-[#C5A059]/15 rounded-md flex items-center justify-center text-[#C5A059] border border-[#C5A059]/20">
                    <LineChart className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Highlight trust banner */}
        <div className="mt-12 p-6 bg-[#111C31] rounded-2xl text-white border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#C5A059] rounded-xl text-slate-950 shrink-0">
              <Award className="w-5 h-5 text-[#0A1428]" />
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#C5A059]">Guaranteed Escrow Protection</h4>
              <p className="text-xs text-slate-305 mt-0.5">All capital receipts of down-payments are locked under commercial KPK banking escrow covenants for physical site construct development only.</p>
            </div>
          </div>
          <span className="bg-emerald-500/10 text-emerald-300 text-[10px] font-bold px-3 py-1 rounded font-mono border border-emerald-500/20 whitespace-nowrap self-start sm:self-auto uppercase">
            🛡️ Safe Investment Title
          </span>
        </div>

      </div>
    </section>
  );
}
