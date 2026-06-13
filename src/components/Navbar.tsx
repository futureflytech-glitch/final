import React, { useState } from 'react';
import { Menu, X, ChevronDown, Cpu, Plane, Briefcase, Award, Phone, Users, ShieldAlert, Sparkles, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Program } from '../types';
import { programsData } from '../data/programs';

interface NavbarProps {
  onSelectProgram: (id: string) => void;
  onOpenEnquiry: (programId: string) => void;
  onOpenAdmin: () => void;
  onScrollToSection: (sectionId: string) => void;
  enquiriesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectProgram,
  onOpenEnquiry,
  onOpenAdmin,
  onScrollToSection,
  enquiriesCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [techDropdownOpen, setTechDropdownOpen] = useState(false);
  const [vocalDropdownOpen, setVocalDropdownOpen] = useState(false);

  // Mobile individual accordions
  const [mobileTechOpen, setMobileTechOpen] = useState(false);
  const [mobileVocalOpen, setMobileVocalOpen] = useState(false);

  const techCourses = programsData.filter((p) => p.category === 'tech');
  const vocalCourses = programsData.filter((p) => p.category === 'vocational');

  const handleProgramClick = (id: string) => {
    onSelectProgram(id);
    setTechDropdownOpen(false);
    setVocalDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const menuTransition = {
    type: "spring",
    stiffness: 300,
    damping: 30
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-45 bg-white/95 backdrop-blur-md border-b border-gray-200 text-[#1A1A1A] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Header aligned with geometric style */}
          <div 
            onClick={() => onScrollToSection('hero')}
            className="flex items-center gap-2 cursor-pointer select-none group"
            id="navbar-brand-logo"
          >
            <div className="w-8 h-8 bg-[#1A1A1A] flex items-center justify-center transition-transform group-hover:rotate-45">
              <div className="w-4 h-4 border-2 border-white rotate-45"></div>
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight text-[#1A1A1A] font-sans">
                FUTURE<span className="text-indigo-600 font-extrabold">FLY</span><span className="text-gray-400 font-normal">TECH</span>
              </div>
              <div className="text-[8px] font-bold text-gray-400 tracking-widest uppercase font-mono">
                Precision Academy
              </div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => onScrollToSection('hero')} 
              className="nav-link cursor-pointer"
              id="nav-link-home"
            >
              Home
            </button>

            {/* Tech Programs Dropdown */}
            <div className="relative group">
              <button
                onMouseEnter={() => setTechDropdownOpen(true)}
                onMouseLeave={() => setTechDropdownOpen(false)}
                onClick={() => setTechDropdownOpen(!techDropdownOpen)}
                className="nav-link cursor-pointer flex items-center gap-1 py-4"
                id="nav-link-tech"
              >
                Tech Programs
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              <div 
                className="absolute left-0 top-full pt-1 w-64 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 origin-top"
                onMouseEnter={() => setTechDropdownOpen(true)}
                onMouseLeave={() => setTechDropdownOpen(false)}
              >
                <div className="bg-white border border-gray-200 p-1 rounded-none shadow-xl space-y-1">
                  {techCourses.map((program) => (
                    <button
                      key={program.id}
                      onClick={() => handleProgramClick(program.id)}
                      className="w-full text-left p-2.5 hover:bg-gray-50 border-l-2 border-transparent hover:border-indigo-600 text-xs flex items-center gap-2.5 text-gray-700 hover:text-black transition"
                    >
                      <Cpu className="w-4 h-4 text-indigo-600" />
                      <div>
                        <div className="font-bold text-gray-900">{program.title}</div>
                        <div className="text-[10px] text-gray-400 font-mono">6 Months Core Path</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Vocational Programs Dropdown */}
            <div className="relative group">
              <button
                onMouseEnter={() => setVocalDropdownOpen(true)}
                onMouseLeave={() => setVocalDropdownOpen(false)}
                onClick={() => setVocalDropdownOpen(!vocalDropdownOpen)}
                className="nav-link cursor-pointer flex items-center gap-1 py-4"
                id="nav-link-vocal"
              >
                Vocational Programs
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              <div 
                className="absolute left-0 top-full pt-1 w-64 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 origin-top"
                onMouseEnter={() => setVocalDropdownOpen(true)}
                onMouseLeave={() => setVocalDropdownOpen(false)}
              >
                <div className="bg-white border border-gray-200 p-1 rounded-none shadow-xl space-y-1">
                  {vocalCourses.map((program) => (
                    <button
                      key={program.id}
                      onClick={() => handleProgramClick(program.id)}
                      className="w-full text-left p-2.5 hover:bg-gray-50 border-l-2 border-transparent hover:border-indigo-600 text-xs flex items-center gap-2.5 text-gray-700 hover:text-black transition"
                    >
                      <Plane className="w-4 h-4 text-indigo-600" />
                      <div>
                        <div className="font-bold text-gray-900">{program.title}</div>
                        <div className="text-[10px] text-gray-400 font-mono">4 Months Elite Path</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => onScrollToSection('about')} 
              className="nav-link cursor-pointer"
              id="nav-link-about"
            >
              About Us
            </button>
            <button 
              onClick={() => onScrollToSection('stats')} 
              className="nav-link cursor-pointer"
              id="nav-link-placement"
            >
              Placement Support
            </button>
            <button 
              onClick={() => onScrollToSection('contact')} 
              className="nav-link cursor-pointer"
              id="nav-link-contact"
            >
              Contact Us
            </button>
          </div>

          {/* Action & Dashboard Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* admissions register trigger */}
            <button
              onClick={onOpenAdmin}
              className="relative p-2 px-3 rounded-none bg-gray-100 hover:bg-gray-200 border border-gray-200 hover:border-gray-300 transition flex items-center gap-2 text-xs"
              title="View Admin Submissions Ledger"
              id="nav-btn-admin"
            >
              <Users className="w-4 h-4 text-gray-600" />
              <span className="font-semibold text-gray-750">Desk Ledger</span>
              {enquiriesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-indigo-600 border border-white text-[10px] text-white flex items-center justify-center font-bold font-mono shadow-sm">
                  {enquiriesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onOpenEnquiry('general')}
              className="py-2.5 px-5 rounded-none text-xs font-bold uppercase tracking-widest bg-[#1A1A1A] hover:bg-indigo-600 text-white transition-all shadow-sm"
              id="nav-btn-apply"
            >
              Enquire / Apply
            </button>
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenAdmin}
              className="relative p-2 rounded-none bg-gray-100 border border-gray-200 text-gray-700"
              title="Desk Ledger"
              id="nav-mobile-admin"
            >
              <Users className="w-5 h-5" />
              {enquiriesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-600 border border-white text-[8px] text-white flex items-center justify-center font-bold">
                  {enquiriesCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-none bg-gray-100 border border-gray-205 text-gray-850 hover:text-indigo-600 transition"
              id="btn-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (Collapsible) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={menuTransition}
            className="lg:hidden bg-white border-t border-gray-200 overflow-hidden shadow-lg text-[#1A1A1A]"
            id="mobile-drawer"
          >
            <div className="px-4 pt-3 pb-6 space-y-4">
              <button 
                onClick={() => {
                  onScrollToSection('hero');
                  setMobileMenuOpen(false);
                }} 
                className="block w-full text-left py-2.5 px-3 rounded-none hover:bg-gray-50 text-sm font-semibold text-gray-800"
              >
                Home
              </button>

              {/* Accordion Tech Programs */}
              <div className="border border-gray-200 rounded-none overflow-hidden">
                <button
                  onClick={() => setMobileTechOpen(!mobileTechOpen)}
                  className="w-full flex items-center justify-between py-2.5 px-3 bg-gray-50 text-sm font-semibold text-gray-800"
                  id="mobile-accordion-tech"
                >
                  <span className="flex items-center gap-2"><Cpu className="w-4 h-4 text-indigo-600" /> Tech Programs</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileTechOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileTechOpen && (
                  <div className="bg-white px-2 py-1 space-y-1 border-t border-gray-200">
                    {techCourses.map((program) => (
                      <button
                        key={program.id}
                        onClick={() => handleProgramClick(program.id)}
                        className="w-full text-left py-2 px-3 text-xs text-gray-650 hover:text-indigo-600 flex items-center gap-2 font-medium"
                      >
                        <ChevronDown className="w-3 h-3 rotate-270 text-gray-400" />
                        {program.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Accordion Vocational Programs */}
              <div className="border border-gray-200 rounded-none overflow-hidden">
                <button
                  onClick={() => setMobileVocalOpen(!mobileVocalOpen)}
                  className="w-full flex items-center justify-between py-2.5 px-3 bg-gray-50 text-sm font-semibold text-gray-800"
                  id="mobile-accordion-vocal"
                >
                  <span className="flex items-center gap-2"><Plane className="w-4 h-4 text-indigo-600" /> Vocational Programs</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileVocalOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileVocalOpen && (
                  <div className="bg-white px-2 py-1 space-y-1 border-t border-gray-200">
                    {vocalCourses.map((program) => (
                      <button
                        key={program.id}
                        onClick={() => handleProgramClick(program.id)}
                        className="w-full text-left py-2 px-3 text-xs text-gray-650 hover:text-indigo-600 flex items-center gap-2 font-medium"
                      >
                        <ChevronDown className="w-3 h-3 rotate-270 text-gray-400" />
                        {program.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button 
                onClick={() => {
                  onScrollToSection('about');
                  setMobileMenuOpen(false);
                }} 
                className="block w-full text-left py-2.5 px-3 rounded-none hover:bg-gray-50 text-sm font-semibold text-gray-800"
              >
                About Us
              </button>
              <button 
                onClick={() => {
                  onScrollToSection('stats');
                  setMobileMenuOpen(false);
                }} 
                className="block w-full text-left py-2.5 px-3 rounded-none hover:bg-gray-50 text-sm font-semibold text-gray-800"
              >
                Placement Support
              </button>
              <button 
                onClick={() => {
                  onScrollToSection('contact');
                  setMobileMenuOpen(false);
                }} 
                className="block w-full text-left py-2.5 px-3 rounded-none hover:bg-gray-50 text-sm font-semibold text-gray-800"
              >
                Contact Us
              </button>

              <button
                onClick={() => {
                  onOpenEnquiry('general');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 px-4 rounded-none text-center text-sm font-bold uppercase tracking-widest bg-[#1A1A1A] hover:bg-indigo-600 text-white block mt-4"
              >
                Enquire / Apply Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
