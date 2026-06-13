import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Briefcase, FileText, CheckCircle2, ChevronDown } from 'lucide-react';
import { Partner } from '../types';
import { techPartners, aviationPartners } from '../data/partners';

// Inline renderers for company logos that look beautiful & brand-accurate
export const BrandLogoRenderer: React.FC<{ partner: Partner }> = ({ partner }) => {
  const t = partner.logoType;

  // Google Colors
  if (t === 'google') {
    return (
      <div className="flex items-center gap-1.5 justify-center pointer-events-none">
        <span className="font-extrabold text-lg tracking-tight">
          <span className="text-blue-500">G</span>
          <span className="text-red-500">o</span>
          <span className="text-yellow-500">o</span>
          <span className="text-blue-500">g</span>
          <span className="text-green-500">l</span>
          <span className="text-red-500">e</span>
        </span>
      </div>
    );
  }

  // Microsoft Layout
  if (t === 'microsoft') {
    return (
      <div className="flex items-center gap-2 justify-center pointer-events-none">
        {/* Microsoft 4 squares */}
        <div className="grid grid-cols-2 gap-0.5 w-4 h-4 shrink-0">
          <div className="bg-[#f25022] w-[7px] h-[7px]" />
          <div className="bg-[#7fba00] w-[7px] h-[7px]" />
          <div className="bg-[#00a4ef] w-[7px] h-[7px]" />
          <div className="bg-[#ffb900] w-[7px] h-[7px]" />
        </div>
        <span className="font-bold text-[#737373] text-sm tracking-tight">Microsoft</span>
      </div>
    );
  }

  // Amazon
  if (t === 'amazon') {
    return (
      <div className="flex flex-col items-center justify-center pointer-events-none text-black leading-tight">
        <span className="font-black text-sm italic tracking-normal">amazon</span>
        {/* orange arrow smile */}
        <div className="w-10 h-1 bg-yellow-500 rounded-full -mt-0.5 ml-1 self-start transform -rotate-2" />
      </div>
    );
  }

  // Infosys
  if (t === 'infosys') {
    return (
      <div className="flex items-center justify-center pointer-events-none text-[#0066b3]">
        <span className="font-sans font-extrabold text-sm tracking-widest uppercase">Infosys</span>
        <span className="text-[7px] font-sans font-bold uppercase ml-0.5 text-slate-400">Navigate your next</span>
      </div>
    );
  }

  // TCS
  if (t === 'tcs') {
    return (
      <div className="flex flex-col items-center justify-center pointer-events-none leading-none">
        <span className="font-sans font-bold text-[9px] tracking-widest text-[#1a3f65]">TATA</span>
        <span className="font-sans font-bold text-[10px] tracking-tight text-[#00a4e4]">CONSULTANCY SERVICES</span>
      </div>
    );
  }

  // Wipro
  if (t === 'wipro') {
    return (
      <div className="flex items-center gap-1.5 justify-center pointer-events-none text-slate-800">
        <span className="font-serif font-black text-sm italic tracking-wider text-slate-900 uppercase">wipro</span>
        <div className="w-2.5 h-2.5 rounded-full bg-indigo-500/80 animate-pulse border border-white" />
      </div>
    );
  }

  // Accenture
  if (t === 'accenture') {
    return (
      <div className="flex items-center gap-0.5 justify-center pointer-events-none font-bold text-slate-900 text-sm italic">
        <span>accenture</span>
        <span className="text-purple-600 font-extrabold text-lg">&gt;</span>
      </div>
    );
  }

  // IBM
  if (t === 'ibm') {
    return (
      <div className="flex items-center justify-center pointer-events-none">
        <span className="font-sans font-black text-sm text-[#006699] tracking-widest border-y border-dashed border-[#006699] py-0.5">IBM</span>
      </div>
    );
  }

  // Cognizant
  if (t === 'cognizant') {
    return (
      <div className="flex items-center justify-center pointer-events-none text-[#003366]">
        <span className="font-bold text-xs tracking-tight">Cognizant</span>
      </div>
    );
  }

  // Capgemini
  if (t === 'capgemini') {
    return (
      <div className="flex items-center gap-1 justify-center pointer-events-none text-[#0070ad]">
        <span className="font-extrabold text-xs tracking-tight italic">Capgemini</span>
        <div className="w-2 h-2 rounded-full bg-blue-400" />
      </div>
    );
  }

  // INDIGO
  if (t === 'indigo') {
    return (
      <div className="flex items-center gap-1 justify-center pointer-events-none text-[#011c63]">
        <span className="font-sans font-black text-xs tracking-widest uppercase">IndiGo</span>
        {/* small stylized blue squares */}
        <div className="flex flex-col gap-0.5">
          <div className="flex gap-0.5">
            <div className="w-1 h-1 bg-[#011c63]" />
            <div className="w-1 h-1 bg-sky-400" />
          </div>
          <div className="flex gap-0.5">
            <div className="w-1 h-1 bg-sky-300" />
            <div className="w-1 h-1 bg-[#011c63]" />
          </div>
        </div>
      </div>
    );
  }

  // AIR INDIA
  if (t === 'airindia') {
    return (
      <div className="flex items-center gap-1 justify-center pointer-events-none text-red-600">
        <span className="font-sans font-extrabold text-[10px] tracking-wider uppercase text-red-700">AIR INDIA</span>
        <span className="text-[8px] text-amber-500 font-bold">&#9733;</span>
      </div>
    );
  }

  // AKASA AIR
  if (t === 'akasa') {
    return (
      <div className="flex items-center justify-center pointer-events-none text-[#ec671e]">
        <span className="font-semibold text-xs tracking-tight">Akasa Air</span>
        <span className="text-[10px] font-black italic ml-0.5 text-amber-500">^</span>
      </div>
    );
  }

  // SPICEJET
  if (t === 'spicejet') {
    return (
      <div className="flex items-center gap-1 justify-center pointer-events-none text-red-600">
        <span className="font-sans font-bold text-xs tracking-tight">SpiceJet</span>
      </div>
    );
  }

  // VISTARA
  if (t === 'vistara') {
    return (
      <div className="flex items-center gap-1 justify-center pointer-events-none text-[#4f295b]">
        <span className="font-serif font-black text-[10px] tracking-widest uppercase">VISTARA</span>
        <span className="text-[6px] text-amber-500">&#9670;</span>
      </div>
    );
  }

  // TAJ HOTELS
  if (t === 'taj') {
    return (
      <div className="flex flex-col items-center justify-center pointer-events-none text-amber-600 leading-none">
        <span className="text-[7px] font-sans font-bold tracking-widest mb-0.5 text-amber-700">&#129413;</span>
        <span className="font-serif font-bold text-[9px] tracking-widest text-[#231f20]">TAJ</span>
        <span className="font-sans text-[7px] tracking-tight uppercase text-slate-500 mt-0.5">Hotels</span>
      </div>
    );
  }

  // MARRIOTT
  if (t === 'marriott') {
    return (
      <div className="flex items-center gap-1 justify-center pointer-events-none text-red-800">
        <span className="font-serif font-black text-sm italic text-red-900 border-r border-slate-350 pr-1.5 italic">M</span>
        <span className="font-sans font-bold text-[9px] tracking-widest text-slate-700 uppercase">Marriott</span>
      </div>
    );
  }

  // HILTON
  if (t === 'hilton') {
    return (
      <div className="flex flex-col items-center justify-center pointer-events-none text-blue-900 leading-none">
        <span className="font-serif font-extrabold text-sm tracking-tight italic text-zinc-800">Hilton</span>
        <span className="font-sans text-[6px] text-slate-500 uppercase mt-0.5 tracking-wider">Hotels & Resorts</span>
      </div>
    );
  }

  // RADISSON
  if (t === 'radisson') {
    return (
      <div className="flex items-center justify-center pointer-events-none text-sky-800 italic">
        <span className="font-serif font-black text-xs tracking-wider">Radisson</span>
        <span className="text-[7px] font-sans font-semibold text-slate-500 ml-0.5 NOT-italic">HOTELS</span>
      </div>
    );
  }

  // OBEROI
  if (t === 'oberoi') {
    return (
      <div className="flex flex-col items-center justify-center pointer-events-none text-amber-700 leading-none">
        <span className="font-serif font-bold text-[8px] tracking-widest text-[#231f20]">THE OBEROI</span>
        <span className="font-sans text-[6px] tracking-wider uppercase text-slate-500 mt-1">Group</span>
      </div>
    );
  }

  {/* Fallback */}
  return <div className="font-bold text-center text-slate-800 text-xs">{partner.name}</div>;
};

export const LogoCarousel: React.FC = () => {
  const [activePartner, setActivePartner] = useState<{
    name: string;
    details: string;
    type: 'tech' | 'aviation';
    jobs: string[];
  } | null>(null);

  const techScrollRef = useRef<HTMLDivElement>(null);
  const aeroScrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: -240, behavior: 'smooth' });
    }
  };

  const scrollRight = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  // When clicking a partner pill, display hiring details
  const handlePartnerClick = (name: string, cat: 'tech' | 'aviation') => {
    let detailsStr = '';
    let jobsList: string[] = [];

    if (cat === 'tech') {
      detailsStr = `${name} actively recruits senior and junior candidates globally. At FFT, we align our training syllabi to meet their engineering coding tests and software framework expectations.`;
      jobsList = ['AI Engineer', 'Python Fullstack Associate', 'Business Systems Analyst', 'QA Data Specialist'];
    } else {
      detailsStr = `${name} runs routine national cabin trials and hospitality checks. FFT provides direct cabin mock setup prep, english diction, and mock safety checklists aligned with their current standards.`;
      jobsList = ['Flight Attendant (Airbus / Boeing)', 'Airport Security coordinator', 'Guest Ambassador', 'Lounge Hostess'];
    }

    setActivePartner({
      name,
      details: detailsStr,
      type: cat,
      jobs: jobsList
    });
  };

  return (
    <div className="space-y-12">
      {/* Title */}
      <div className="text-center">
        <h3 className="inline-block text-slate-500 font-mono font-black uppercase tracking-widest text-xs py-1 px-3 border border-slate-900 rounded-full mb-3 bg-slate-950">
          • Industry & Hiring Partners •
        </h3>
        <h2 className="text-2xl md:text-3.5xl font-extrabold tracking-tight text-white font-sans max-w-2xl mx-auto mb-2">
          INDUSTRY & HIRING PARTNERS
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Connecting our students to top opportunities across Technology, Aviation, Hospitality & Service Industries.
        </p>
      </div>

      {/* Partner Detail overlay box when clicked */}
      {activePartner && (
        <div className="mx-auto max-w-2xl bg-indigo-950/20 border border-indigo-500/20 rounded-xl p-5 relative animate-fade-in">
          <button 
            onClick={() => setActivePartner(null)}
            className="absolute top-2.5 right-2.5 text-xs font-mono text-slate-500 hover:text-white px-2 py-0.5 rounded border border-slate-800"
            id="close-partner-detail-overlay"
          >
            Clear Tooltip
          </button>
          
          <div className="flex gap-2.5 items-center mb-2.5">
            <span className={`w-2.5 h-2.5 rounded-full ${activePartner.type === 'tech' ? 'bg-blue-400' : 'bg-emerald-400'}`} />
            <h4 className="text-sm font-bold text-white tracking-wide uppercase font-sans">
              FFT Career Alignment: <span className="text-indigo-400 font-extrabold">{activePartner.name}</span>
            </h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed mb-4">{activePartner.details}</p>
          
          <div>
            <div className="text-[10px] font-mono text-indigo-300 font-bold uppercase mb-1.5">Common Placement Roles for graduates:</div>
            <div className="flex flex-wrap gap-2">
              {activePartner.jobs.map((job, idx) => (
                <span key={idx} className="text-[10px] font-semibold tracking-wide bg-slate-950 border border-slate-900 text-slate-200 px-2 py-1 rounded">
                  {job}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 1. Technology Ecosystem */}
      <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-900/60" id="ecosystem-tech-parent">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-black tracking-widest font-mono text-blue-400 uppercase">
              Technology Ecosystem
            </span>
          </div>
          
          {/* Scroll Arrows */}
          <div className="flex items-center gap-1.5">
            <button 
              onClick={() => scrollLeft(techScrollRef)}
              className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-white transition"
              id="btn-tech-scroll-left"
              aria-label="Scroll left tech"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollRight(techScrollRef)}
              className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-white transition"
              id="btn-tech-scroll-right"
              aria-label="Scroll right tech"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scroll Track */}
        <div 
          ref={techScrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide py-2 px-1 select-none scroll-smooth"
          id="tech-partner-scroll-track"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {techPartners.map((partner, index) => (
            <div 
              key={index}
              onClick={() => handlePartnerClick(partner.name, 'tech')}
              className="bg-white min-w-[140px] max-w-[140px] h-12 rounded-lg flex items-center justify-center p-2.5 cursor-pointer shadow-sm hover:scale-105 active:scale-95 transition-all text-center shrink-0 hover:shadow-lg border border-slate-100"
              title="Click to check placement details"
            >
              <BrandLogoRenderer partner={partner} />
            </div>
          ))}
        </div>
        <p className="text-[10px] font-mono text-center text-slate-500 mt-2 pointer-events-none">
          Our students learn in-demand skills aligned with leading technology companies. Click a brand to see role matches!
        </p>
      </div>

      {/* 2. Aviation & Hospitality Ecosystem */}
      <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-900/60" id="ecosystem-aero-parent">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-black tracking-widest font-mono text-green-400 uppercase">
              Aviation & Hospitality Ecosystem
            </span>
          </div>

          {/* Scroll Arrows */}
          <div className="flex items-center gap-1.5">
            <button 
              onClick={() => scrollLeft(aeroScrollRef)}
              className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-white transition"
              id="btn-aero-scroll-left"
              aria-label="Scroll left aviation"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollRight(aeroScrollRef)}
              className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-white transition"
              id="btn-aero-scroll-right"
              aria-label="Scroll right aviation"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scroll Track */}
        <div 
          ref={aeroScrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide py-2 px-1 select-none scroll-smooth"
          id="aero-partner-scroll-track"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {aviationPartners.map((partner, index) => (
            <div 
              key={index}
              onClick={() => handlePartnerClick(partner.name, 'aviation')}
              className="bg-white min-w-[140px] max-w-[140px] h-12 rounded-lg flex items-center justify-center p-2.5 cursor-pointer shadow-sm hover:scale-105 active:scale-95 transition-all text-center shrink-0 hover:shadow-lg border border-slate-100"
              title="Click to check placement details"
            >
              <BrandLogoRenderer partner={partner} />
            </div>
          ))}
        </div>
        <p className="text-[10px] font-mono text-center text-slate-500 mt-2 pointer-events-none">
          Preparing students for successful careers with top airlines, airports & hospitality brands. Click a brand to see role matches!
        </p>
      </div>

    </div>
  );
};
