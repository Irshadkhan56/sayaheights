import React, { useState } from 'react';
import { faqData } from '../data';
import { HelpCircle, ChevronDown, CheckCircle2, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openId, setOpenId] = useState('faq1'); // Default open first question

  const toggleFaq = (id) => {
    setOpenId((prevId) => (prevId === id ? '' : id));
  };

  return (
    <section id="faq" className="py-20 bg-[#0A1428] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Direct & Clear Answers
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-350 leading-relaxed pt-2">
            Have structural or financial questions before signing your papers? Read our core answers. For detailed consultations, feel free to visit our campus team.
          </p>
        </div>

        {/* FAQs list accordion container */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#111C31] rounded-2xl border border-white/10 hover:border-[#C5A059]/30 shadow-sm overflow-hidden transition-all duration-300"
              >
                
                {/* Header clickable bar */}
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-5 flex items-center justify-between text-left focus:outline-none transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <span className="font-bold text-white text-sm md:text-base tracking-tight">
                      {item.question}
                    </span>
                  </div>
                  <div className={`p-1 bg-[#0A1428] border border-white/5 rounded-lg text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#C5A059]' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Answer content box */}
                <div 
                  className={`transition-all duration-350 ease-in-out ${
                    isOpen 
                      ? 'max-h-96 opacity-100 border-t border-white/5 bg-[#0A1428]/40' 
                      : 'max-h-0 opacity-0 pointer-events-none'
                  } overflow-hidden`}
                >
                  <div className="p-5 text-sm text-slate-300 leading-relaxed text-left">
                    {item.answer}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Floating consult prompt */}
        <div className="mt-12 text-center text-xs text-slate-400 space-y-2">
          <span>Still got inquiries? Meet our team directly opposite Islamia College Peshawar.</span>
          <div>
            <a 
              href="#contact" 
              className="text-[#C5A059] hover:text-[#D4AF37] font-bold underline inline-flex items-center gap-1"
            >
              Express Custom Requirement &rarr;
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
