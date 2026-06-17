import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Building2, Download, MessageSquare } from 'lucide-react';

export default function Header({ onInquiryClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Highlights', href: '#highlights' },
    { label: 'About', href: '#about' },
    { label: 'Properties', href: '#properties' },
    { label: 'Pricing Plan', href: '#pricing' },
    { label: 'Location Advantages', href: '#location' },
    { label: 'Site Gallery', href: '#gallery' },
    { label: 'Progress', href: '#progress' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of the fixed navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      style={{ contentVisibility: 'auto' }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0A1428] shadow-lg border-b border-white/10 py-3' 
          : 'bg-[#0A1428]/95 sm:bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-2.5 group select-none">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C5A059] to-[#D4AF37] rounded-lg flex items-center justify-center shadow-md shadow-[#C5A059]/10 group-hover:scale-105 transition-transform duration-300">
              <Building2 className="w-5.5 h-5.5 text-slate-950 stroke-[2]" />
            </div>
            <div>
              <span className="font-serif-luxury text-lg md:text-xl font-bold tracking-widest text-white block leading-none">
                SAYA<span className="text-[#C5A059]"> HEIGHTS</span>
              </span>
              <span className="text-[9px] text-slate-400 font-medium tracking-wide block mt-1 uppercase">
                Premium Mixed-Use Development
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-semibold text-slate-200 hover:text-[#C5A059] tracking-wide uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Call to Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => onInquiryClick('brochure')}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#C5A059] hover:text-white border border-[#C5A059]/30 hover:border-[#C5A059] rounded-lg hover:bg-[#C5A059]/10 transition-all uppercase tracking-wider cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Brochure</span>
            </button>
            <button
              onClick={() => onInquiryClick('visit')}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-[#C5A059] hover:bg-[#D4AF37] rounded-lg hover:shadow-lg active:scale-95 transition-all uppercase tracking-wider cursor-pointer"
            >
              Schedule Visit
            </button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sliding Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-[#0A1428] border-b border-white/10 px-4 py-6 space-y-4 animate-in slide-in-from-top-6 duration-200">
          <div className="space-y-1.5 font-sans">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block text-sm font-semibold text-slate-300 hover:text-[#C5A059] py-2 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 font-sans">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onInquiryClick('brochure');
              }}
              className="flex items-center justify-center gap-2 py-3 text-xs font-bold text-[#C5A059] border border-[#C5A059]/20 rounded-xl hover:bg-[#C5A059]/5 transition-all text-center uppercase tracking-wider cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Brochure
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onInquiryClick('visit');
              }}
              className="py-3 text-xs font-bold text-slate-950 bg-[#C5A059] hover:bg-[#D4AF37] rounded-xl hover:shadow-md transition-all text-center uppercase tracking-wider cursor-pointer"
            >
              Book Site Visit
            </button>
          </div>
          
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onInquiryClick('callback');
            }}
            className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all uppercase tracking-wider cursor-pointer font-sans"
          >
            <MessageSquare className="w-4 h-4" />
            Request Instant Call Back
          </button>
        </div>
      )}
    </header>
  );
}
