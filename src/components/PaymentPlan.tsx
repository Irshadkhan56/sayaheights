import React, { useState } from 'react';
import { paymentPlansData } from '../data';
import { Calculator, CheckCircle2, CircleHelp, Coins, CreditCard, ShieldAlert, FileSpreadsheet } from 'lucide-react';

export default function PaymentPlan({ onInquiryClick }) {
  const [selectedUnitType, setSelectedUnitType] = useState('apartment');
  const [customDownPercent, setCustomDownPercent] = useState(15);
  
  // Simulated Pricing Schemes for the calculator
  const unitPricing = {
    apartment: { label: 'Apartment Space (Average)', basePrice: 11500000, duration: 48 },
    shop: { label: 'Retail Shop Space (Ground Floor)', basePrice: 15200000, duration: 48 },
    clinic: { label: 'Specialized Clinical Unit', basePrice: 9500000, duration: 48 },
    office: { label: 'Executive Workspace', basePrice: 11250000, duration: 48 },
  };

  const selectedSetup = unitPricing[selectedUnitType];
  const totalPriceVal = selectedSetup.basePrice;
  const calculatedDownVal = (totalPriceVal * (customDownPercent / 100));
  // 15% is kept as general possession/balloon payment
  const remainingAmount = totalPriceVal - calculatedDownVal - (totalPriceVal * 0.15);
  const calculatedMonthlyVal = Math.round(remainingAmount / selectedSetup.duration);

  return (
    <section id="pricing" className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Investor Friendly Schemes
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Flexible 4-Year Payment Plans
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-350 leading-relaxed pt-2">
            Invest with absolute comfort. We offer standard down payments starting from just 10% to 15%, paired with easy cashflows and absolute legal protection.
          </p>
        </div>

        {/* Master layout: Table on top, Calculator on bottom */}
        <div className="space-y-12">
          
          {/* Section A: Multi-unit Table */}
          <div className="bg-[#111C31] rounded-2xl shadow-sm border border-white/10 overflow-hidden font-sans">
            <div className="p-4 md:p-6 bg-[#0A1428] text-white flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-sm md:text-base font-bold uppercase tracking-wider text-white">Official Payment Schedule Summary</h3>
              </div>
              <span className="text-[10px] bg-[#C5A059]/10 text-[#C5A059] font-bold px-2 py-0.5 rounded uppercase border border-[#C5A059]/20">June 2026 Active Rates</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm">
                <thead className="bg-[#0A1428]/60 text-slate-300 uppercase font-bold text-[10px] tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-4 md:p-5">Asset Class</th>
                    <th className="p-4">Estimated Range (PKR)</th>
                    <th className="p-4">Down Payment</th>
                    <th className="p-4">Monthly Installments</th>
                    <th className="p-4">Balloon / Milestone</th>
                    <th className="p-4">Possession Charge</th>
                    <th className="p-4">Tenure Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {paymentPlansData.map((plan, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 md:p-5 font-bold text-white">{plan.category}</td>
                      <td className="p-4 font-mono font-semibold text-[#C5A059]">{plan.totalPrice}</td>
                      <td className="p-4">
                        <span className="inline-block bg-[#C5A059]/15 text-[#C5A059] font-bold px-2 py-0.5 rounded text-[11px] border border-[#C5A059]/20">
                          {plan.downPaymentPercent} ({plan.downPaymentAmount})
                        </span>
                      </td>
                      <td className="p-4 font-mono font-medium text-white">{plan.monthlyAmount}</td>
                      <td className="p-4 font-sans text-xs text-slate-400">{plan.balloonPaymentPercent || '0%'}</td>
                      <td className="p-4 font-sans text-xs text-slate-400">{plan.possessionPercent}</td>
                      <td className="p-4 text-[#C5A059] font-medium">{plan.durationMonths}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-[#0A1428]/80 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldAlert className="w-4 h-4 text-[#C5A059]" />
                Special 5% discount applicable for complete, one-time cash payments in full.
              </span>
              <button
                onClick={() => onInquiryClick('brochure')}
                className="text-xs font-bold text-[#C5A059] hover:text-[#D4AF37] underline cursor-pointer"
              >
                Request high-definition rate cards &rarr;
              </button>
            </div>
          </div>

          {/* Section B: Interactive Calculator Widget */}
          <div className="bg-[#111C31] rounded-3xl p-6 md:p-8 text-white border border-white/10 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
            
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative z-10">
              
              {/* Calculator Inputs Column */}
              <div className="flex-1 space-y-6 text-left font-sans">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-[#C5A059]/10 rounded-xl text-[#C5A059] border border-[#C5A059]/20">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">Dynamic Installment Estimator</h3>
                    <p className="text-xs text-slate-400">Estimate your personalized down payment configurations instantly</p>
                  </div>
                </div>

                {/* 1. Unit Selection Buttons */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">1. Select Property Class</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.keys(unitPricing).map((key) => (
                      <button
                        key={key}
                        onClick={() => setSelectedUnitType(key)}
                        className={`p-3 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                          selectedUnitType === key
                            ? 'bg-[#C5A059] text-[#0A1428] border-[#C5A059]'
                            : 'bg-[#0A1428] text-slate-300 border-white/5 hover:bg-[#0A1428]/70'
                        }`}
                      >
                        {unitPricing[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Downpayment Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">2. Custom Down Payment</label>
                    <span className="bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 px-2 py-0.5 rounded font-mono font-bold text-xs">{customDownPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="35"
                    step="5"
                    value={customDownPercent}
                    onChange={(e) => setCustomDownPercent(parseInt(e.target.value))}
                    className="w-full h-2 bg-[#0A1428] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>10% (Minimum)</span>
                    <span>15%</span>
                    <span>20%</span>
                    <span>25%</span>
                    <span>30%</span>
                    <span>35% (Maximum)</span>
                  </div>
                </div>

                {/* Fine print */}
                <p className="text-[11px] text-slate-500 leading-relaxed italic">
                  *Calculator results are estimated configurations based on standard property models. Full customized pricing plans are delivered upon verified CNIC check.
                </p>
              </div>

              {/* Calculator Results Display Column */}
              <div className="lg:w-80 bg-[#0A1428] rounded-2xl p-6 border border-white/5 flex flex-col justify-between text-left shadow-inner font-sans">
                <div className="space-y-5">
                  <div className="border-b border-white/5 pb-3">
                    <p className="text-[10px] text-slate-550 uppercase tracking-widest leading-none">Calculated Yield Model</p>
                    <p className="text-xs font-bold text-[#C5A059] mt-1">{selectedSetup.label}</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-medium">Estimated Retail Price</span>
                      <strong className="text-xl font-mono font-extrabold text-white">Rs. {totalPriceVal.toLocaleString()}</strong>
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-y border-white/5 py-3">
                      <div>
                        <span className="text-[9px] text-slate-500 block uppercase font-semibold">Down Payment ({customDownPercent}%)</span>
                        <span className="text-sm font-bold font-mono text-[#C5A059]">Rs. {calculatedDownVal.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 block uppercase font-semibold">Possession Rate (15%)</span>
                        <span className="text-sm font-bold font-mono text-slate-300">Rs. {(totalPriceVal * 0.15).toLocaleString()}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-medium">Estimated Monthly Installment</span>
                      <strong className="text-2xl font-mono font-black text-emerald-400">Rs. {calculatedMonthlyVal.toLocaleString()} / mo</strong>
                      <span className="text-[9px] text-slate-500 block mt-1">Spread across 48 months consecutive.</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onInquiryClick('visit', selectedUnitType)}
                  className="w-full mt-6 py-3.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#0A1428] font-extrabold text-xs rounded-xl transition-all shadow-md active:scale-95 text-center uppercase tracking-wider cursor-pointer"
                >
                  Apply & Lock This Rate Scheme
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
