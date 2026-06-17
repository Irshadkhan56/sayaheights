import React, { useState, useEffect } from 'react';
import { Database, Filter, Trash2, UserCheck, ShieldCheck, Mail, Phone, Calendar, Download, HelpCircle, Copy, Check } from 'lucide-react';

export default function LeadDashboard({ lastLeadTimestamp }) {
  const [isOpen, setIsOpen] = useState(false);
  const [leads, setLeads] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Load leads from localStorage
  const loadLeads = () => {
    const data = localStorage.getItem('saya_heights_leads');
    if (data) {
      try {
        setLeads(JSON.parse(data));
      } catch (e) {
        setLeads([]);
      }
    } else {
      // Seed some realistic, professional test leads on first load to make the dashboard look exciting
      const initialSeed = [
        {
          id: 'seed-1',
          type: 'visit',
          name: 'Professor Dr. Fazal Rahim',
          phone: '+92 333 9128374',
          email: 'fazal.rahim@gmail.com',
          propertyType: 'clinic',
          preferredDate: '2026-06-20',
          preferredTime: 'evening',
          message: 'Interested in booking a premium clinical chamber on first floor facing Islamia College.',
          timestamp: '6/17/2026, 11:24:10 AM',
        },
        {
          id: 'seed-2',
          type: 'brochure',
          name: 'Babar Khan Shinwari',
          phone: '+92 300 5849302',
          email: 'babar.shinwari@shinwaritraders.com',
          propertyType: 'shop',
          message: '',
          timestamp: '6/17/2026, 09:12:05 AM',
        }
      ];
      localStorage.setItem('saya_heights_leads', JSON.stringify(initialSeed));
      setLeads(initialSeed);
    }
  };

  useEffect(() => {
    loadLeads();
  }, [lastLeadTimestamp, isOpen]);

  const handleClearLeads = () => {
    if (confirm('Are you sure you want to clear the local lead capture cache for this presenter demo?')) {
      localStorage.removeItem('saya_heights_leads');
      setLeads([]);
    }
  };

  const handleAddTestLead = () => {
    const phoneList = ['+92 301 9923841', '+92 345 8812938', '+971 50 1234567', '+44 7700 900077', '+92 312 4432109'];
    const namesList = ['Zarak Khan Durrani', 'Arshad Mehmood Qureshi', 'Dr. Noreen Farooq Khattak', 'Major (R) Salim Ghafoor', 'Sher Ali Yousafzai'];
    const types = ['inquiry', 'brochure', 'visit', 'callback'];
    const propTypes = ['apartment', 'shop', 'clinic', 'office'];

    const newLead = {
      id: 'test-' + Date.now(),
      type: types[Math.floor(Math.random() * types.length)],
      name: namesList[Math.floor(Math.random() * namesList.length)],
      phone: phoneList[Math.floor(Math.random() * phoneList.length)],
      email: 'demo.' + Math.floor(Math.random() * 1000) + '@sayaheights.pk',
      propertyType: propTypes[Math.floor(Math.random() * propTypes.length)],
      preferredDate: '2026-06-25',
      preferredTime: 'afternoon',
      message: 'Self-generated mock lead for system evaluation and visual validation during sales demonstration.',
      timestamp: new Date().toLocaleString(),
    };

    const updated = [newLead, ...leads];
    localStorage.setItem('saya_heights_leads', JSON.stringify(updated));
    setLeads(updated);
  };

  const getLeadIcon = (type) => {
    switch (type) {
      case 'visit':
        return <Calendar className="w-3.5 h-3.5 text-blue-600" />;
      case 'brochure':
        return <Download className="w-3.5 h-3.5 text-amber-600" />;
      default:
        return <UserCheck className="w-3.5 h-3.5 text-emerald-600" />;
    }
  };

  const copyCSVToClipboard = () => {
    if (leads.length === 0) return;
    const headers = 'ID,Timestamp,Request,Name,Phone,Email,Target Property,Preferred Appointment,Message\n';
    const rows = leads.map(l => 
      `"${l.id}","${l.timestamp}","${l.type}","${l.name}","${l.phone}","${l.email}","${l.propertyType}","${l.preferredDate || ''} ${l.preferredTime || ''}","${l.message || ''}"`
    ).join('\n');

    navigator.clipboard.writeText(headers + rows);
    alert('Lead database successfully compiled to CSV structure and copied to clipboard!');
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-full shadow-2xl active:scale-95 transition-all group pointer-events-auto"
        >
          <div className="relative">
            <Database className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
            {leads.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white ring-2 ring-slate-900">
                {leads.length}
              </span>
            )}
          </div>
          <span className="font-semibold tracking-wider uppercase">Lead Log Panel</span>
        </button>
      </div>

      {/* Floating Sidebar Drawer */}
      {isOpen && (
        <div className="fixed inset-y-0 left-0 z-50 w-full max-w-sm sm:max-w-md bg-[#0B1528] text-slate-100 shadow-2xl flex flex-col border-r border-slate-800 animate-in slide-in-from-left duration-300">
          
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-amber-500 rounded text-slate-950 font-bold">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Saya Heights Leads Database</h4>
                <p className="text-[10px] text-slate-400">Local Cache (Client Pitch Presentation Mode)</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded transition-colors text-xs font-bold"
            >
              ✕ CLOSE
            </button>
          </div>

          {/* Quick Stats Block */}
          <div className="p-4 bg-slate-950 border-b border-slate-900 grid grid-cols-3 gap-2.5 text-center">
            <div className="bg-[#152238] p-2 rounded border border-slate-800/40">
              <p className="text-[10px] text-slate-400">Total Logged</p>
              <p className="text-lg font-mono font-bold text-amber-400">{leads.length}</p>
            </div>
            <div className="bg-[#152238] p-2 rounded border border-slate-800/40">
              <p className="text-[10px] text-slate-400">Site Visits</p>
              <p className="text-lg font-mono font-bold text-sky-400">
                {leads.filter(l => l.type === 'visit').length}
              </p>
            </div>
            <div className="bg-[#152238] p-2 rounded border border-slate-800/40">
              <p className="text-[10px] text-slate-400">Brochures</p>
              <p className="text-lg font-mono font-bold text-purple-400">
                {leads.filter(l => l.type === 'brochure').length}
              </p>
            </div>
          </div>

          {/* Toolbar Actions */}
          <div className="p-3 bg-slate-900/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              onClick={handleAddTestLead}
              className="flex-1 bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 font-bold py-1.5 px-3 rounded text-[10px] uppercase tracking-wider transition-all"
            >
              + Inject Test Lead
            </button>
            <button
              disabled={leads.length === 0}
              onClick={copyCSVToClipboard}
              className="bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 font-bold py-1.5 px-3 rounded text-[10px] uppercase tracking-wider transition-all"
            >
              Copy CSV Data
            </button>
            <button
              onClick={handleClearLeads}
              className="text-red-400 hover:text-red-300 p-1 hover:bg-red-500/10 rounded transition-all"
              title="Clear Leads Database Cache"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Leads List Box */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {leads.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-center p-6 bg-slate-900/30 rounded-xl border border-dashed border-slate-800/60">
                <HelpCircle className="w-8 h-8 text-slate-600 mb-2" />
                <p className="text-xs font-semibold text-slate-400">No Leads Logged Yet</p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Fill out any contact forms, book a visit, or download a brochure in the page to populate this panel instantly!
                </p>
              </div>
            ) : (
              leads.map((lead, j) => (
                <div 
                  key={lead.id} 
                  className="bg-[#152238] rounded-lg p-3.5 border border-slate-800 hover:border-amber-500/40 transition-all text-xs relative group/item"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center gap-1 bg-[#090F1B] px-2 py-0.5 rounded text-[9px] font-mono font-bold text-slate-300 uppercase tracking-widest border border-slate-800">
                      {getLeadIcon(lead.type)}
                      {lead.type}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">{lead.placeholder ? 'Sample' : lead.timestamp}</span>
                  </div>

                  <p className="font-bold text-slate-100 text-sm">{lead.name}</p>

                  <div className="mt-2 space-y-1 text-[11px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-amber-500 shrink-0" />
                      <a href={`tel:${lead.phone}`} className="hover:underline">{lead.phone}</a>
                    </div>
                    {lead.email && (
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3 h-3 text-amber-500 shrink-0" />
                        <a href={`mailto:${lead.email}`} className="hover:underline truncate">{lead.email}</a>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-slate-500">Interested in:</span>
                      <span className="font-semibold text-amber-400 capitalize bg-amber-500/10 px-1.5 py-0.5 rounded text-[10px] font-mono leading-none">
                        {lead.propertyType}
                      </span>
                    </div>

                    {lead.type === 'visit' && lead.preferredDate && (
                      <div className="mt-1 p-1 bg-blue-500/5 rounded border border-blue-500/20 text-sky-400 text-[10px]">
                        📅 Visit: <span className="font-bold">{lead.preferredDate}</span> ({lead.preferredTime})
                      </div>
                    )}

                    {lead.message && (
                      <p className="mt-2 text-slate-400 italic bg-[#0B1528] p-1.5 rounded border border-slate-800 text-[10px] leading-relaxed">
                        "{lead.message}"
                      </p>
                    )}
                  </div>

                  <div className="absolute top-2 right-2 opacity-0 group-hover/item:opacity-100 transition-opacity">
                    <button
                      onClick={() => {
                        const str = `Lead info: Name: ${lead.name} | Phone: ${lead.phone} | Email: ${lead.email || 'None'} | Property Required: ${lead.propertyType}`;
                        navigator.clipboard.writeText(str);
                        setCopiedIndex(j);
                        setTimeout(() => setCopiedIndex(null), 2000);
                      }}
                      className="p-1 bg-slate-900 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                      title="Copy Single Lead Summary"
                    >
                      {copiedIndex === j ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer branding */}
          <div className="p-3.5 bg-slate-950 border-t border-slate-900 text-center flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Encrypted local delivery simulation active.</span>
          </div>

        </div>
      )}
    </>
  );
}
