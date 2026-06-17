import React, { useState } from 'react';
import { landmarksData } from '../data';
import { Compass, MapPin, Navigation, School, Stethoscope, GraduationCap, Bus, Milestone } from 'lucide-react';
import DynamicIcon from './DynamicIcon';

export default function Location() {
  const [activeLandmark, setActiveLandmark] = useState('lm1');

  // Coordinates on the mock 2D canvas map
  const mockMapPositions = {
    lm1: { x: '50%', y: '50%', color: 'border-amber-400 text-amber-400 bg-amber-500/20' }, // Islamia College
    lm2: { x: '25%', y: '30%', color: 'border-sky-400 text-sky-400 bg-sky-500/20 col' },      // University of Peshawar
    lm3: { x: '68%', y: '40%', color: 'border-emerald-400 text-emerald-400 bg-emerald-500/20' },  // KTH Hospital
    lm4: { x: '88%', y: '80%', color: 'border-violet-400 text-violet-400 bg-violet-500/20' },  // Saddar Area
    lm5: { x: '45%', y: '68%', color: 'border-rose-400 text-rose-400 bg-rose-500/20' },      // BRT Station
  };

  const selectedPosition = mockMapPositions[activeLandmark] || mockMapPositions.lm1;

  return (
    <section id="location" className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Peshawar’s Core Intersection
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Unbeatable Location & Footfall
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-350 leading-relaxed pt-2">
            Perfect connection on the arterial University Road, directly facing Islamia College Peshawar in Danish Abad. Access all academic, financial, medical, and transit centers in minutes.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Column A: Interactive Landmark List (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Milestone className="w-5 h-5 text-[#C5A059]" />
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Close Proximate Neighborhoods</h3>
            </div>

            <div className="space-y-3">
              {landmarksData.map((landmark) => {
                const isActive = activeLandmark === landmark.id;
                return (
                  <div
                    key={landmark.id}
                    onMouseEnter={() => setActiveLandmark(landmark.id)}
                    onClick={() => setActiveLandmark(landmark.id)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-350 ${
                      isActive
                        ? 'bg-[#111C31] border-[#C5A059] shadow-lg text-white -translate-x-1 sm:translate-x-1'
                        : 'bg-[#111C31]/40 border-white/5 hover:bg-[#111C31]/80 text-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      
                      {/* Responsive dynamic icon */}
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                        isActive 
                          ? 'bg-[#C5A059] border-[#C5A059] text-[#0A1428]' 
                          : 'bg-[#0A1428] border-white/15 text-[#C5A059]'
                      }`}>
                        <DynamicIcon name={landmark.iconName} className="w-5 h-5" />
                      </div>

                      {/* Content details */}
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className={`font-bold text-sm truncate ${isActive ? 'text-[#C5A059]' : 'text-white'}`}>
                            {landmark.name}
                          </h4>
                          <span className={`text-[9px] font-mono shrink-0 px-2 py-0.5 rounded ${
                            isActive ? 'bg-[#C5A059]/20 text-[#C5A059]' : 'bg-[#0A1428] text-slate-400 border border-white/5'
                          }`}>
                            {landmark.distance}
                          </span>
                        </div>
                        <p className={`text-xs leading-relaxed ${isActive ? 'text-slate-200' : 'text-slate-400'}`}>
                          {landmark.description}
                        </p>
                        <span className={`inline-block text-[10px] font-medium ${isActive ? 'text-[#C5A059]' : 'text-[#C5A059]/70'}`}>
                          🛣️ Route: {landmark.highway}
                        </span>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column B: Stylized Interactive Vector Visual Map (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="bg-[#111C31] rounded-3xl p-4 md:p-6 text-slate-300 border border-white/10 shadow-2xl relative flex-1 min-h-[460px] flex flex-col justify-between overflow-hidden">
              
              {/* Background abstract vector highway layouts */}
              <div className="absolute inset-0 bg-[radial-gradient(#152238_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
              
              {/* Simulated main University Road and Jamrud intersections */}
              <div className="absolute inset-y-0 left-1/2 w-8 sm:w-12 bg-slate-900/60 -skew-x-12 transform -translate-x-1/2 border-x border-white/5 flex items-center justify-center font-mono text-[9px] text-slate-650 tracking-widest select-none origin-bottom uppercase pointer-events-none">
                <div className="rotate-90">Main University Road</div>
              </div>
              <div className="absolute inset-x-0 h-8 sm:h-10 bg-slate-900/60 top-1/2 transform -translate-y-1/2 border-y border-white/5 flex items-center justify-center font-mono text-[9px] text-slate-650 tracking-widest select-none uppercase pointer-events-none">
                <span>Danish Abad Flyover / BRT Bypass Lane</span>
              </div>

              {/* MAP HEADER */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#C5A059] animate-spin-slow" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Saya Heights Locator Model</h4>
                    <p className="text-[9px] text-slate-400">Peshawar Regional Geospatial Coordinates: 33.9982&deg; N, 71.4820&deg; E</p>
                  </div>
                </div>
                <span className="text-[9px] bg-[#0A1428] border border-white/5 text-emerald-400 font-mono py-1 px-2.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  GCP GROUND GPS VALID
                </span>
              </div>

              {/* MAP BODY WITH ABSOLUTE POSITIONING OF LOCATORS */}
              <div className="relative flex-1 py-10">
                
                {/* Core Beacon: SAYA HEIGHTS (The Project Site itself) */}
                <div className="absolute top-[48%] left-[43%] z-30 transform -translate-x-1/2 -translate-y-1/2 select-none text-center">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute inline-flex h-14 w-14 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 animate-ping"></span>
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-[#C5A059]/30 border border-[#C5A059]/60"></span>
                    
                    <div className="w-6 h-6 bg-[#C5A059] border-2 border-white rounded-full flex items-center justify-center text-slate-950 shadow-lg relative z-10">
                      <MapPin className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                  <div className="mt-2 bg-[#0A1428] text-[#C5A059] border border-[#C5A059] text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded shadow-md font-serif-luxury whitespace-nowrap">
                    ⭐ SAYA HEIGHTS SITE
                  </div>
                </div>

                {/* Plot: Islamia College Locator */}
                <div className="absolute top-[35%] left-[24%] z-20">
                  <div className={`p-1.5 rounded-xl border flex items-center gap-1.5 text-[9px] font-bold tracking-wide transition-all ${
                    activeLandmark === 'lm1' ? 'scale-110 shadow-lg border-[#C5A059] bg-[#C5A059]/20 text-[#C5A059] z-30' : 'border-white/5 bg-[#0A1428]/85 text-slate-400'
                  }`}>
                    <GraduationCap className="w-3 h-3 text-[#C5A059]" />
                    <span>Islamia College (Opposite)</span>
                  </div>
                </div>

                {/* Plot: University of Peshawar */}
                <div className="absolute top-[18%] left-[12%] z-20">
                  <div className={`p-1.5 rounded-xl border flex items-center gap-1.5 text-[9px] font-bold tracking-wide transition-all ${
                    activeLandmark === 'lm2' ? 'scale-110 shadow-lg border-sky-450 bg-sky-500/20 text-sky-300 z-30' : 'border-white/5 bg-[#0A1428]/85 text-slate-400'
                  }`}>
                    <School className="w-3 h-3 text-sky-400" />
                    <span>Peshawar University</span>
                  </div>
                </div>

                {/* Plot: Khyber Teaching Hospital */}
                <div className="absolute top-[28%] left-[72%] z-20">
                  <div className={`p-1.5 rounded-xl border flex items-center gap-1.5 text-[9px] font-bold tracking-wide transition-all ${
                    activeLandmark === 'lm3' ? 'scale-110 shadow-lg border-emerald-450 bg-emerald-500/20 text-emerald-300 z-30' : 'border-white/5 bg-[#0A1428]/85 text-slate-400'
                  }`}>
                    <Stethoscope className="w-3 h-3 text-emerald-400" />
                    <span>KTH Hospital (2 min)</span>
                  </div>
                </div>

                {/* Plot: Saddar Area */}
                <div className="absolute top-[75%] left-[64%] z-20">
                  <div className={`p-1.5 rounded-xl border flex items-center gap-1.5 text-[9px] font-bold tracking-wide transition-all ${
                    activeLandmark === 'lm4' ? 'scale-110 shadow-lg border-purple-450 bg-purple-500/20 text-purple-300 z-30' : 'border-white/5 bg-[#0A1428]/85 text-slate-400'
                  }`}>
                    <Compass className="w-3 h-3 text-purple-400" />
                    <span>Saddar District</span>
                  </div>
                </div>

                {/* Plot: BRT Station */}
                <div className="absolute top-[64%] left-[28%] z-20">
                  <div className={`p-1.5 rounded-xl border flex items-center gap-1.5 text-[9px] font-bold tracking-wide transition-all ${
                    activeLandmark === 'lm5' ? 'scale-110 shadow-lg border-rose-450 bg-rose-500/20 text-rose-300 z-30' : 'border-white/5 bg-[#0A1428]/85 text-slate-400'
                  }`}>
                    <Bus className="w-3 h-3 text-rose-400" />
                    <span>BRT Station (1 min walk)</span>
                  </div>
                </div>

              </div>

              {/* MAP FOOTER */}
              <div className="relative z-10 border-t border-white/5 pt-3 flex items-center justify-between text-[10px] text-slate-500">
                <span className="flex items-center gap-1 text-slate-400">
                  <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
                  Hover on landmarks to trace coordinates
                </span>
                <span className="font-mono text-slate-405">Scale: 1 : 25,000 Yards</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
