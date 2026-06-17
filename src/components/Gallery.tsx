import React, { useState } from 'react';
import { galleryData } from '../data';
import { Eye, ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight, Grid } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    activeIndex: 0
  });

  const categories = [
    { id: 'all', label: 'All Layouts' },
    { id: 'exterior', label: 'Exterior Render' },
    { id: 'interior', label: 'Luxury Interiors' },
    { id: 'clinic', label: 'Medical & Clinic Chambers' },
    { id: 'commercial', label: 'Lower Ground Commercial' },
    { id: 'progress', label: 'Live Site Progress' },
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryData 
    : galleryData.filter(img => img.category === activeFilter);

  const openLightbox = (indexInFiltered) => {
    // Find matching item index in the primary filtered selection
    setLightboxState({
      isOpen: true,
      activeIndex: indexInFiltered
    });
  };

  const closeLightbox = () => {
    setLightboxState(prev => ({ ...prev, isOpen: false }));
  };

  const nextSlide = (e) => {
    if (e) e.stopPropagation();
    setLightboxState(prev => ({
      ...prev,
      activeIndex: (prev.activeIndex + 1) % filteredImages.length
    }));
  };

  const prevSlide = (e) => {
    if (e) e.stopPropagation();
    setLightboxState(prev => ({
      ...prev,
      activeIndex: (prev.activeIndex - 1 + filteredImages.length) % filteredImages.length
    }));
  };

  return (
    <section id="gallery" className="py-20 bg-[#0A1428] text-white border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-widest font-mono">
            Visualize the Excellence
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-5xl font-bold tracking-tight text-white">
            Project Visual Gallery
          </h2>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
          <p className="text-sm text-slate-350 leading-relaxed font-sans pt-2">
            Inspect our photographic blueprints, layout models, material renderings, and physical civil progress. All CGI layouts represent the PDA architectural drawings.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === cat.id
                  ? 'bg-[#C5A059] text-[#0A1428] shadow-md font-extrabold scale-105'
                  : 'bg-[#111C31] text-slate-300 border border-white/5 hover:bg-[#111C31]/80 hover:border-[#C5A059]/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid with animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id}
              onClick={() => openLightbox(index)}
              className="group relative h-72 rounded-2xl overflow-hidden border border-white/10 hover:border-[#C5A059]/40 shadow-lg cursor-pointer transition-all duration-350 bg-[#111C31]"
            >
              <img 
                src={image.image} 
                alt={image.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428]/95 via-[#0A1428]/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity"></div>
              
              {/* Eye zoom button on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3.5 bg-[#C5A059] text-[#0A1428] rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <Eye className="w-5.5 h-5.5 stroke-[2.5]" />
                </div>
              </div>

              {/* Title & category footer */}
              <div className="absolute bottom-4 left-4 right-4 text-left z-10">
                <span className="text-[8px] bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/20 px-2 py-0.5 rounded uppercase tracking-widest font-bold">
                  {image.category}
                </span>
                <p className="text-sm font-bold text-white mt-1.5 truncate group-hover:text-[#C5A059] transition-colors">
                  {image.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CUSTOM LIGHTBOX PREVIEW SYSTEM */}
        {lightboxState.isOpen && filteredImages.length > 0 && (
          <div 
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200"
            onClick={closeLightbox}
          >
            {/* Top Bar inside Lightbox */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 relative z-55">
              <div>
                <span className="text-[10px] text-[#C5A059] uppercase tracking-widest font-mono font-bold">
                  Asset View {lightboxState.activeIndex + 1} of {filteredImages.length}
                </span>
                <h4 className="text-sm font-bold text-white truncate max-w-xs sm:max-w-md">
                  {filteredImages[lightboxState.activeIndex].title}
                </h4>
              </div>
              <button 
                onClick={closeLightbox}
                className="p-1.5 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors focus:outline-none cursor-pointer"
                aria-label="Close interactive slideshow"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Middle: Core Image & Navigation Arrows */}
            <div className="flex-1 flex items-center justify-center relative my-6">
              
              {/* Left Arrow */}
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-4 z-55 p-2 sm:p-3 text-white/80 hover:text-white bg-white/5 hover:bg-white/10 active:scale-95 rounded-full transition-all focus:outline-none shrink-0 cursor-pointer"
                aria-label="View previous image slide"
              >
                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

              {/* Central Large Visual */}
              <div className="relative max-w-5xl max-h-[70vh] rounded-xl overflow-hidden select-none border border-white/10 bg-[#0A1428]/80 flex items-center justify-center shadow-2xl">
                <img 
                  src={filteredImages[lightboxState.activeIndex].image} 
                  alt={filteredImages[lightboxState.activeIndex].title} 
                  className="max-w-full max-h-[70vh] object-contain object-center"
                  onClick={(e) => e.stopPropagation()} // stop close modal when clicking the picture itself
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Arrow */}
              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-4 z-55 p-2 sm:p-3 text-white/80 hover:text-white bg-white/5 hover:bg-white/10 active:scale-95 rounded-full transition-all focus:outline-none shrink-0 cursor-pointer"
                aria-label="View next image slide"
              >
                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

            </div>

            {/* Bottom: Lightbox footer specs */}
            <div className="border-t border-white/10 pt-3 flex flex-wrap items-center justify-between text-xs text-white/50 relative z-55">
              <span>🎯 Saya Heights Approved Architectural Concept Portfolio</span>
              <span className="font-mono text-[10px]">Category: <span className="text-[#C5A059] capitalize font-bold font-sans">{filteredImages[lightboxState.activeIndex].category}</span></span>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
