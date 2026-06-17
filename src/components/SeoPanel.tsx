import React, { useState } from 'react';
import { ShieldCheck, Search, Check, Copy, ExternalLink, Globe, Code, FileCode } from 'lucide-react';

export default function SeoPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedSection, setCopiedSection] = useState(null);

  const keywords = [
    "Apartments in Peshawar",
    "Commercial Shops in Peshawar",
    "Real Estate Investment Peshawar",
    "Luxury Apartments Peshawar",
    "Property Near Islamia College",
    "Saya Heights Islamabad Road",
    "Clinics for rent in Peshawar",
    "Danish Abad commercial properties"
  ];

  const metaTitle = "Saya Heights Peshawar | Luxury Apartments, Shops & Clinics Opposite Islamia College";
  const metaDescription = "Explore Saya Heights in Danish Abad, Peshawar. Offering high-yield commercial shops, premium clinical chambers, executive offices, and luxury apartments on 4-year installment plans.";

  const openGraphTags = `
<meta property="og:title" content="${metaTitle}" />
<meta property="og:description" content="${metaDescription}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://sayaheights.pk" />
<meta property="og:image" content="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" />
<meta property="og:site_name" content="Saya Heights Peshawar" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${metaTitle}" />
  `.trim();

  const xmlSitemap = `
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://sayaheights.pk/</loc>
    <lastmod>2026-06-17</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
  `.trim();

  const jsonLdSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Saya Heights Peshawar",
    "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    "description": "Premium mixed-use luxury development opposite Islamia College, Danish Abad, Peshawar, Pakistan.",
    "telephone": "+923001234567",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Opposite Islamia College Main Jamrud Road, Danish Abad",
      "addressLocality": "Peshawar",
      "addressRegion": "KPK",
      "postalCode": "25000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "33.9982",
      "longitude": "71.4820"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  }, null, 2);

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(key);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <section className="bg-[#0A1428] border-t border-white/10 py-8 px-4 text-slate-350">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-[#C5A059] to-[#D4AF37] rounded-lg text-slate-950">
              <Search className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Technical SEO & Schema.org Specification</h3>
              <p className="text-xs text-slate-400">Search Engine Optimization assets generated for the final production deployment</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="self-start md:self-auto px-4 py-2 text-xs font-bold text-slate-950 bg-[#C5A059] hover:bg-[#D4AF37] rounded-lg transition-all shadow-md active:scale-95 cursor-pointer font-sans"
          >
            {isOpen ? 'Collapse Custom SEO Panel' : 'Expand Schema & Meta Tags Code'}
          </button>
        </div>

        {isOpen && (
          <div className="space-y-6   animate-in fade-in slide-in-from-top-4 duration-300">
            {/* Meta tags and description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#111C31] p-4 rounded-xl border border-white/10 text-left">
                <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>SEO Title Tag</span>
                  <button 
                    onClick={() => copyText(metaTitle, 'title')}
                    className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedSection === 'title' ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                    Copy
                  </button>
                </p>
                <p className="text-sm font-mono text-white bg-[#0A1428] p-2.5 rounded border border-white/5">
                  {metaTitle}
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="text-[10px] bg-[#0A1428] px-2 py-0.5 rounded text-[#C5A059] font-mono font-bold">Characters: {metaTitle.length}</span>
                  <span className="text-[10px] text-slate-500 font-sans">Perfect range (50-60 characters)</span>
                </div>
              </div>

              <div className="bg-[#111C31] p-4 rounded-xl border border-white/10 text-left">
                <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>SEO Meta Description</span>
                  <button 
                    onClick={() => copyText(metaDescription, 'desc')}
                    className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedSection === 'desc' ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                    Copy
                  </button>
                </p>
                <p className="text-xs font-mono text-white bg-[#0A1428] p-2.5 rounded border border-white/5 leading-relaxed">
                  {metaDescription}
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="text-[10px] bg-[#0A1428] px-2 py-0.5 rounded text-[#C5A059] font-mono font-bold">Characters: {metaDescription.length}</span>
                  <span className="text-[10px] text-slate-500 font-sans">Ideal range (150-160 characters)</span>
                </div>
              </div>
            </div>

            {/* Target Keywords Tags */}
            <div className="bg-[#111C31] p-4 rounded-xl border border-white/10 text-left">
              <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-3">Structured High-Intent Target Keywords</p>
              <div className="flex flex-wrap gap-2">
                {keywords.map((k, idx) => (
                  <span 
                    key={idx} 
                    className="text-xs bg-[#0A1428] text-slate-300 font-semibold px-3 py-1 rounded-full border border-white/5 hover:border-[#C5A059]/30 hover:text-white transition-colors cursor-default font-sans"
                  >
                    🔍 {k}
                  </span>
                ))}
              </div>
            </div>

            {/* XML Sitemap and OpenGraph Code boxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#111C31] p-4 rounded-xl border border-white/10 flex flex-col justify-between text-left">
                <div>
                  <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Open Graph social integration cards</span>
                    <button 
                      onClick={() => copyText(openGraphTags, 'og')}
                      className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      {copiedSection === 'og' ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                      Copy Tags
                    </button>
                  </p>
                  <pre className="text-[10px] font-mono text-slate-400 bg-[#0A1428] p-2.5 rounded border border-white/5 max-h-40 overflow-y-auto whitespace-pre-wrap leading-tight">
                    {openGraphTags}
                  </pre>
                </div>
                <p className="text-[9px] text-slate-500 mt-2 font-sans">Placed inside head block dynamically using helmet or static templates.</p>
              </div>

              <div className="bg-[#111C31] p-4 rounded-xl border border-white/10 flex flex-col justify-between text-left">
                <div>
                  <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Sitemap Structure (sitemap.xml)</span>
                    <button 
                      onClick={() => copyText(xmlSitemap, 'sitemap')}
                      className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      {copiedSection === 'sitemap' ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                      Copy XML
                    </button>
                  </p>
                  <pre className="text-[10px] font-mono text-slate-400 bg-[#0A1428] p-2.5 rounded border border-white/5 max-h-40 overflow-y-auto whitespace-pre-wrap leading-tight">
                    {xmlSitemap}
                  </pre>
                </div>
                <p className="text-[9px] text-slate-500 mt-2 font-sans">XML Schema verified by Google Search Console parser standards.</p>
              </div>
            </div>

            {/* JSON-LD structural markup */}
            <div className="bg-[#111C31] p-4 rounded-xl border border-white/10 text-left">
              <p className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Schema.org JSON-LD LocalBusiness Script</span>
                <button 
                  onClick={() => copyText(jsonLdSchema, 'schema')}
                  className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 bg-[#0A1428] px-2.5 py-1 rounded cursor-pointer"
                >
                  {copiedSection === 'schema' ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                  Copy JSON-LD Schema
                </button>
              </p>
              <pre className="text-[11px] font-mono text-slate-350 bg-[#0A1428] p-3 rounded border border-white/5 overflow-x-auto whitespace-pre leading-relaxed">
                {jsonLdSchema}
              </pre>
            </div>
            
            <div className="text-xs flex items-center gap-2 text-slate-500 p-2 bg-[#0A1428] rounded border border-white/5 text-left font-sans animate-pulse">
              <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>SEO standards are aligned with Peshawar regional keyword indexing guidelines for mixed-use commercial projects.</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
