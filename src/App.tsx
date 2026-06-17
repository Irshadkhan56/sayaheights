import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import About from './components/About';
import PropertyTypes from './components/PropertyTypes';
import PaymentPlan from './components/PaymentPlan';
import Location from './components/Location';
import Gallery from './components/Gallery';
import Benefits from './components/Benefits';
import Progress from './components/Progress';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';
import LeadDashboard from './components/LeadDashboard';
import SeoPanel from './components/SeoPanel';

export default function App() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'inquiry', // 'inquiry', 'brochure', 'visit', 'callback'
    propertyContext: '' // 'apartment', 'shop', 'clinic', 'office'
  });

  const [lastLeadTime, setLastLeadTime] = useState(null);

  // Global action triggers from child components
  const openLeadModal = (type, propertyContext = '') => {
    setModalState({
      isOpen: true,
      type: type,
      propertyContext: propertyContext
    });
  };

  const closeLeadModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  const handleLeadRegistered = (leadData) => {
    // Notify the administration dashboard about new captures
    setLastLeadTime(leadData.timestamp);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950 font-sans antialiased text-slate-800">
      
      {/* 1. Header (Navbar scroll mappings) */}
      <Header onInquiryClick={(type, ctx) => openLeadModal(type, ctx)} />

      {/* 2. Page Main Bodies */}
      <main className="flex-1">
        
        {/* Hero Banner Section */}
        <Hero onTriggerAction={(type) => openLeadModal(type)} />

        {/* Project Highlights Grid */}
        <Highlights />

        {/* Vision, Stats & Narrative */}
        <About onInquiryClick={(type) => openLeadModal(type)} />

        {/* Property Portfolio Listing */}
        <PropertyTypes onInquiryClick={(type, ctx) => openLeadModal(type, ctx)} />

        {/* Payment Tables & Cost Calculator */}
        <PaymentPlan onInquiryClick={(type, ctx) => openLeadModal(type, ctx)} />

        {/* Geospatial Map Mapping */}
        <Location />

        {/* Lightbox CGI Slideshow */}
        <Gallery />

        {/* Capital Yield Ratios */}
        <Benefits />

        {/* Slabs/Timeline Tracker */}
        <Progress />

        {/* Social Proof Slide */}
        <Testimonials />

        {/* Collapsible Accordion Answers */}
        <FAQ />

        {/* Lead Generation Contact Form */}
        <Contact onLeadSuccess={handleLeadRegistered} />

        {/* Dynamic Schema SEO specification panels */}
        <SeoPanel />

      </main>

      {/* 3. Footer Licence index */}
      <Footer />

      {/* 4. MODALS & PRESENTER UTILITIES */}
      
      {/* Universal capture popup */}
      <LeadModal 
        isOpen={modalState.isOpen}
        onClose={closeLeadModal}
        type={modalState.type}
        propertyContext={modalState.propertyContext}
        onLeadSuccess={handleLeadRegistered}
      />

      {/* Client Pitch Presenter Leads Log drawer */}
      <LeadDashboard lastLeadTimestamp={lastLeadTime} />

    </div>
  );
}









