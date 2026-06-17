import React, { useState, useEffect } from 'react';
import { X, Calendar, Download, PhoneCall, ShieldCheck, ClipboardCheck, ArrowRight, Check } from 'lucide-react';

export default function LeadModal({ isOpen, onClose, type, propertyContext, onLeadSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: '',
    propertyType: propertyContext || 'apartment',
    message: '',
    consent: true
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        propertyType: propertyContext || prev.propertyType || 'apartment'
      }));
      setIsSuccess(false);
    }
  }, [isOpen, propertyContext]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      const existingLeads = JSON.parse(localStorage.getItem('saya_heights_leads') || '[]');
      const newLead = {
        id: 'lead-' + Date.now(),
        type,
        ...formData,
        timestamp: new Date().toLocaleString(),
      };
      
      const updatedLeads = [newLead, ...existingLeads];
      localStorage.setItem('saya_heights_leads', JSON.stringify(updatedLeads));
      
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onLeadSuccess) {
        onLeadSuccess(newLead);
      }
      
      // If it's a brochure download, simulate downloading
      if (type === 'brochure') {
        const link = document.createElement('a');
        link.href = '#';
        link.setAttribute('download', 'Saya_Heights_E_Brochure.pdf');
        // Let user know the PDF simulator has begun
        console.log("Simulating brochure download");
      }
    }, 1200);
  };

  const getTitle = () => {
    switch (type) {
      case 'brochure':
        return 'Download E-Brochure & Floorplans';
      case 'visit':
        return 'Schedule a Private Site Visit';
      case 'callback':
        return 'Request an Instant Call Back';
      default:
        return 'Express Partnership Interest';
    }
  };

  const getSubtitle = () => {
    switch (type) {
      case 'brochure':
        return 'Get direct access to detailed architectural layouts, maps, and premium installment rates.';
      case 'visit':
        return 'Walk our physical site opposite Islamia College with a dedicated regional sales engineer.';
      case 'callback':
        return 'We will call you back within 15 minutes to answer your pricing or structural inquiries.';
      default:
        return 'Submit your commercial or residential inquiry to unlock off-market unit options.';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden bg-[#111C31] text-white rounded-2xl shadow-2xl border border-white/15 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Color border top */}
        <div className="h-2 bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#C5A059]"></div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center p-3 text-[#C5A059] bg-[#C5A059]/10 rounded-xl mb-3">
                  {type === 'brochure' && <Download className="w-6 h-6 animate-bounce" />}
                  {type === 'visit' && <Calendar className="w-6 h-6" />}
                  {type === 'callback' && <PhoneCall className="w-6 h-6" />}
                  {type === 'inquiry' && <ClipboardCheck className="w-6 h-6" />}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  {getTitle()}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {getSubtitle()}
                </p>
              </div>

              {/* Input Fields */}
              <div className="text-left">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Afridi"
                  className="w-full px-4 py-2.5 text-sm bg-[#0A1428] border border-white/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all text-white placeholder-slate-500 font-semibold"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +92 300 1234567"
                    className="w-full px-4 py-2.5 text-sm bg-[#0A1428] border border-white/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all text-white placeholder-slate-500 font-mono"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. tariq@gmail.com"
                    className="w-full px-4 py-2.5 text-sm bg-[#0A1428] border border-white/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all text-white placeholder-slate-500 font-semibold"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              {type === 'visit' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 bg-[#C5A059]/5 rounded-lg border border-[#C5A059]/20 text-left">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Preferred Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full px-3 py-1.5 text-xs bg-[#0A1428] border border-white/5 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all text-white"
                      value={formData.preferredDate}
                      onChange={e => setFormData({...formData, preferredDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Preferred Time Slot <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      className="w-full px-3 py-1.5 text-xs bg-[#0A1428] border border-white/5 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all text-white font-bold"
                      value={formData.preferredTime}
                      onChange={e => setFormData({...formData, preferredTime: e.target.value})}
                    >
                      <option value="">Choose timeslot</option>
                      <option value="morning">Morning (10:00 AM - 12:30 PM)</option>
                      <option value="afternoon">Afternoon (01:00 PM - 03:30 PM)</option>
                      <option value="evening">Evening (04:00 PM - 06:30 PM)</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="text-left">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Interested Property Type
                </label>
                <select
                  className="w-full px-4 py-2.5 text-sm bg-[#0A1428] border border-white/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all text-white font-bold"
                  value={formData.propertyType}
                  onChange={e => setFormData({...formData, propertyType: e.target.value})}
                >
                  <option value="apartment">Residential Apartment (1, 2, or 3 Bed)</option>
                  <option value="shop">Commercial Retail Shop</option>
                  <option value="clinic">Premium Clinic Chamber</option>
                  <option value="office">Corporate Office Space</option>
                  <option value="any">General Investment Consultation</option>
                </select>
              </div>

              <div className="text-left">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Brief Message
                </label>
                <textarea
                  rows="2"
                  placeholder="Tell us about your requirements or budget, e.g. looking for dynamic corner retail facing the gate"
                  className="w-full px-4 py-2 text-sm bg-[#0A1428] border border-white/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all resize-none text-white placeholder-slate-500 font-medium"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>

              {/* Consent checkbox */}
              <label className="flex items-start gap-2.5 text-xs text-slate-400 cursor-pointer select-none py-1 text-left">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 accent-[#C5A059] rounded text-[#C5A059] focus:ring-[#C5A059]"
                  checked={formData.consent}
                  onChange={e => setFormData({...formData, consent: e.target.checked})}
                />
                <span>
                  I agree to receive project updates, pricing tables, and catalogs from the Saya Heights sales advisory desk via Phone, WhatsApp, or Email.
                </span>
              </label>

              {/* Action Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold text-slate-950 bg-[#C5A059] hover:bg-[#D4AF37] active:scale-[0.98] rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-75 disabled:cursor-not-allowed group/btn cursor-pointer uppercase"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Processing Secure Submission...
                  </>
                ) : (
                  <>
                    {type === 'brochure' ? 'Unlock Premium Brochure Access' : type === 'visit' ? 'Secure Site Appointment Slot' : 'Submit Consultation Request'}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          ) : (
            // Success State
            <div className="text-center py-6 space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300 font-sans">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-full border border-emerald-500/30">
                <Check className="w-8 h-8 text-emerald-400 stroke-[3]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">Request Logged Successfully!</h3>
                <p className="text-sm text-slate-300 max-w-sm mx-auto">
                  Thank you, <strong className="text-[#C5A059]">{formData.name}</strong>. Your interest has been submitted securely to the Saya Heights local advisory dashboard.
                </p>
              </div>

              {type === 'brochure' ? (
                <div className="p-4 bg-[#0A1428] rounded-xl border border-white/5 max-w-md mx-auto space-y-3 text-left">
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wide">E-Brochure Ready</p>
                      <p className="text-xs text-slate-400 font-sans">Simulating immediate secure PDF initialization...</p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300 font-mono p-2.5 rounded bg-[#111C31] border border-white/10 whitespace-pre-line leading-relaxed">
                    📁 Download triggered: Saya_Heights_Complete_Brochure_V1.pdf<br />
                    📄 Layout: Detailed Floorplans, Floor Elevations, Area Charts<br />
                    💵 Rate Cards: Gold Investor Discounts, Down Payment Schemes
                  </div>
                  <div className="text-[10px] text-emerald-400 font-sans text-center bg-emerald-500/10 py-2 rounded-lg border border-emerald-500/15">
                    Demo Mode: Complete HD architectural PDF is logged to your lead history.
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[#0A1428] rounded-xl border border-white/5 max-w-sm mx-auto text-left space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                    <span>What happens next?</span>
                  </div>
                  <ul className="text-xs text-slate-400 space-y-1.5 list-disc pl-4 leading-relaxed font-sans">
                    <li>Our Senior Portfolio Officer based at Main University Road office will review your request.</li>
                    <li>You will receive a WhatsApp message containing active vacant unit mappings with real pricing.</li>
                    <li>For site visits, a verification PIN has been queued to your terminal: <span className="font-mono bg-[#111C31] px-1.5 py-0.5 rounded border border-white/10 text-white">SAYA-{Math.floor(Math.random() * 9000 + 1000)}</span></li>
                  </ul>
                </div>
              )}

              <button
                onClick={onClose}
                className="px-6 py-2.5 text-xs uppercase tracking-wider font-extrabold text-slate-300 hover:text-white border border-white/10 hover:bg-white/5 rounded-lg transition-colors cursor-pointer font-sans"
              >
                Return to Site Explorer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
