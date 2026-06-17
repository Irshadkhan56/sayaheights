import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Check, ShieldCheck, Clock } from 'lucide-react';

export default function Contact({ onLeadSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: 'apartment',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const existingLeads = JSON.parse(localStorage.getItem('saya_heights_leads') || '[]');
      const newLead = {
        id: 'contact-' + Date.now(),
        type: 'inquiry',
        ...formData,
        timestamp: new Date().toLocaleString(),
      };

      const updated = [newLead, ...existingLeads];
      localStorage.setItem('saya_heights_leads', JSON.stringify(updated));

      setIsSubmitting(false);
      setIsSuccess(true);
      
      if (onLeadSuccess) {
        onLeadSuccess(newLead);
      }

      // Reset state delay
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          email: '',
          propertyType: 'apartment',
          message: '',
        });
        setIsSuccess(false);
      }, 5000);
    }, 1200);
  };

  const handleWhatsAppTrigger = () => {
    // Standard secure Pakistani WhatsApp anchor prefix format
    const number = '+923001234567';
    const text = encodeURIComponent("Assalam-o-Alaikum, I am interested in Saya Heights Peshawar. Please share the pricing plans and brochure for available commercial/residential units.");
    window.open(`https://wa.me/${number}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-[#0A1428] border-b border-white/10 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Contact Details & Office info (5 cols) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3 font-sans">
              <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
                Connect With Our Officers
              </p>
              <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold tracking-tight">
                Secure Your <br />
                <span className="text-[#C5A059]">Premium Unit</span> Today
              </h2>
              <div className="w-16 h-1 bg-[#C5A059] rounded-full"></div>
              <p className="text-sm text-slate-350 leading-relaxed mt-3">
                Book a site evaluation visit or obtain instant rate cards. Our local sales engineers opposite Islamia College Peshawar are available to map custom installment allocations.
              </p>
            </div>

            {/* Quick Details Cards */}
            <div className="space-y-4 font-sans">
              
              <div className="flex gap-4 p-4 rounded-xl bg-[#111C31] border border-white/10">
                <div className="w-10 h-10 bg-[#C5A059] rounded-lg flex items-center justify-center text-slate-950 shrink-0 select-none">
                  <MapPin className="w-5 h-5 stroke-[2] text-[#0A1428]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Project Location</h4>
                  <p className="text-sm font-semibold text-white mt-0.5">Opposite Islamia College Peshawar, Danish Abad, Jamrud Road, Peshawar, Pakistan.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-[#111C31] border border-white/10">
                <div className="w-10 h-10 bg-[#C5A059] rounded-lg flex items-center justify-center text-slate-950 shrink-0 select-none">
                  <Phone className="w-5 h-5 stroke-[2] text-[#0A1428]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Regional Inquiries Hotline</h4>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    <a href="tel:+923001234567" className="hover:underline">+92 (300) 123-4567</a>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                    Office Open: Mon - Sat (9:00 AM - 6:00 PM)
                  </p>
                </div>
              </div>

            </div>

            {/* WhatsApp Quick Action card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-600/10 to-emerald-800/10 border border-emerald-500/20 text-slate-350 space-y-4 font-sans">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500 text-white rounded-xl">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white uppercase tracking-wider">WhatsApp Live Chat</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Direct link to secure active vacant layouts instantly</p>
                </div>
              </div>
              <button
                onClick={handleWhatsAppTrigger}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors uppercase tracking-wider shadow-md shadow-emerald-950/20 cursor-pointer"
              >
                <span>Initiate WhatsApp Consult</span>
                <MessageSquare className="w-4 h-4 fill-white" />
              </button>
            </div>

          </div>

          {/* Column 2: Lead Generation Input Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#111C31] rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl text-left relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-2xl"></div>

              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4 relative z-10 font-sans">
                  <div className="border-b border-white/5 pb-3 mb-2">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#C5A059]">Submit Custom Inquiry</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Provide correct details to register your portfolio interest securely</p>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Professor Fazal Rahim"
                      className="w-full px-4 py-3 text-sm bg-[#0A1428] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all font-semibold"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +92 333 9128374"
                        className="w-full px-4 py-3 text-sm bg-[#0A1428] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all font-mono font-medium"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. fazal@gmail.com"
                        className="w-full px-4 py-3 text-sm bg-[#0A1428] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all font-semibold"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Interested Property Type
                    </label>
                    <select
                      className="w-full px-4 py-3 text-sm bg-[#0A1428] border border-white/5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all font-bold"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    >
                      <option value="apartment">Residential Apartments (1, 2, or 3 Bed)</option>
                      <option value="shop">Commercial Retail Shops</option>
                      <option value="clinic">Premium Specialized Clinic Chambers</option>
                      <option value="office">Corporate Professional Offices</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Brief Message / Inquiries
                    </label>
                    <textarea
                      rows="3"
                      placeholder="e.g. Looking for a road-facing ground shop block, or a family 3-bed layout facing the historic college grounds."
                      className="w-full px-4 py-3 text-sm bg-[#0A1428] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all font-medium resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[11px] text-slate-400 cursor-pointer select-none py-1">
                    <input
                      type="checkbox"
                      required
                      defaultChecked
                      className="mt-0.5 accent-[#C5A059] rounded focus:ring-[#C5A059]"
                    />
                    <span>
                      I verify that the coordinates and phone details submitted above are active, allowing the regional verification officer to compile my rate cards.
                    </span>
                  </label>

                  {/* Submission Action button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-[#C5A059] hover:bg-[#D4AF37] text-slate-950 font-extrabold text-xs rounded-xl hover:shadow-lg hover:shadow-[#C5A059]/10 transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                        </svg>
                        Securing Ledger Handshake...
                      </>
                    ) : (
                      <>
                        <span>Submit Secure Portfolio Inquiry</span>
                        <Send className="w-3.5 h-3.5 fill-slate-950" />
                      </>
                    )}
                  </button>

                </form>
              ) : (
                // Success State
                <div className="text-center py-10 space-y-5 animate-in fade-in duration-350 font-sans">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-full border border-emerald-500/30">
                    <Check className="w-8 h-8 text-emerald-400 stroke-[3]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white">Inquiry Lodged Successfully!</h4>
                    <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                      Thank you. Your custom investment requirements have been securely recorded. An officer will ping you on WhatsApp with rates.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#0A1428] rounded-xl border border-white/5 text-[11px] text-slate-400 flex items-center gap-2 justify-center max-w-xs mx-auto">
                    <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                    <span>Secure regional transmission complete</span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
