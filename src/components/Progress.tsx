import React, { useState } from 'react';
import { progressData } from '../data';
import { CheckCircle2, CircleDollarSign, Loader2, Play, Hammer, FileText, ChevronRight } from 'lucide-react';

export default function Progress() {
  const [selectedMilestone, setSelectedMilestone] = useState('pm3'); // Default to the main In Progress commercial structure

  const selectedData = progressData.find(p => p.id === selectedMilestone) || progressData[2];

  return (
    <section id="progress" className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Civil Work Transparency
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Real-Time Construction Progress
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-350 leading-relaxed pt-2">
            Inspect our engineering stages and completion metrics. We believe in complete transparency, providing real-time photographic updates of our physical build milestones opposite Islamia College.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Timeline Milestones Left list (7 columns) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Hammer className="w-5 h-5 text-[#C5A059]" />
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Physical Construction Milestones</h3>
            </div>

            <div className="space-y-3">
              {progressData.map((item) => {
                const isActive = selectedMilestone === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedMilestone(item.id)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-[#111C31] border-[#C5A059] shadow-lg text-white'
                        : 'bg-[#111C31]/45 border-white/5 hover:bg-[#111C31]/80 text-slate-300'
                    }`}
                  >
                    <div className="space-y-3">
                      
                      {/* Top Row: Milestone & Status tag */}
                      <div className="flex items-start justify-between gap-4">
                        <h4 className={`font-bold text-sm leading-tight ${isActive ? 'text-[#C5A059]' : 'text-white'}`}>
                          {item.phase}
                        </h4>
                        
                        {/* Status Label */}
                        <span className={`text-[9px] shrink-0 font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                          item.status === 'Completed' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : item.status === 'In Progress' 
                            ? 'bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 animate-pulse'
                            : 'bg-[#0A1428] text-slate-500 border border-white/5'
                        }`}>
                          {item.status}
                        </span>
                      </div>

                      {/* Percentage Tracking Slider */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono leading-none">
                          <span className="text-slate-400">Engineering Build Complete</span>
                          <span className={`font-bold ${isActive ? 'text-[#C5A059]' : 'text-[#C5A059]/80'}`}>{item.completion}%</span>
                        </div>
                        
                        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isActive ? 'bg-[#0A1428]' : 'bg-[#0A1428]/40'}`}>
                          <div 
                            style={{ width: `${item.completion}%` }}
                            className={`h-full rounded-full transition-all duration-500 ${
                              item.status === 'Completed' ? 'bg-emerald-550' : 'bg-[#C5A059]'
                            }`}
                          ></div>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Selected Milestone Card Right (5 columns) */}
          <div className="lg:col-span-5">
            <div className="bg-[#111C31] rounded-3xl p-6 md:p-8 text-white border border-white/10 shadow-2xl relative h-full flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-2xl"></div>
              
              <div className="space-y-6 text-left relative z-10">
                <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                  <span className="text-[10px] bg-[#C5A059]/10 text-[#C5A059] font-bold px-2 py-0.5 rounded uppercase tracking-wide border border-[#C5A059]/20">
                    Live Status Card
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Date: {selectedData.expectedDate}</span>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-serif-luxury font-bold text-[#C5A059] leading-tight">
                    {selectedData.phase}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {selectedData.details}
                  </p>
                </div>

                {/* Simulated build parameters list */}
                <div className="space-y-2 bg-[#0A1428]/80 p-4 rounded-xl border border-white/5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Architect:</span>
                    <span className="font-bold text-white">Saya Design Associates</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Quality Inspection Code:</span>
                    <span className="font-mono text-emerald-400 font-bold">PASS-Q6-2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Materials Certified:</span>
                    <span className="font-bold text-white">ISO 9001 Grade Concrete</span>
                  </div>
                </div>
              </div>

              {/* Progress video mock preview */}
              <div className="mt-6 md:mt-8 relative h-40 rounded-xl overflow-hidden border border-white/10 group shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" 
                  alt="Construction progress heavy crane machinery site" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-501 opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#0A1428]/45 flex items-center justify-center">
                  <button 
                    onClick={() => alert("Demo Mode: In production, this launches a high-fidelity RTS live security camera or drone flight progress reel showing the actual ground construction of Saya Heights opposite Islamia College.")}
                    className="p-3 bg-[#C5A059] text-[#0A1428] hover:bg-[#D4AF37] rounded-full hover:scale-110 shadow-lg transition-transform focus:outline-none cursor-pointer"
                    aria-label="Play site drone progress footage"
                  >
                    <Play className="w-5.5 h-5.5 fill-[#0A1428]" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 bg-[#0A1428]/95 px-2 py-0.5 rounded text-[9px] font-bold text-slate-100 flex items-center gap-1 border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                  REC: DRONE OVERVIEW
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
