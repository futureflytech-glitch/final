
import React, { useState, useEffect, useRef } from 'react';
import techImg from "./assets/images/tech_developer_glowing_1781353525136.jpg";
import aviationImg from "./assets/images/aviation_crew_smiling_1781353542470.jpg";
//import logoImg from "../assets/images/future-fly-logo.jpg";
import { 
  Plane, Cpu, Star, Database, Code, Mail, Phone, MapPin, 
  Building, GraduationCap, Award, Briefcase, Users, UsersRound, 
  TrendingUp, ChevronDown, Check, Send, Sparkles, AlertCircle, Info, ChevronRight, CheckCircle2,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types & Data
import { Program, Partner, Feature, Stat, Testimonial, Mentor, Enquiry } from './types';
import { programsData } from './data/programs';
import { featuresData, statsData, mentorsData, successStoriesData } from './data/stats';

// Components
import { Navbar } from './components/Navbar';
import { LogoCarousel } from './components/LogoCarousel';
import { 
  ProgramDetailModal, 
  EnquiryModal, 
  MentorsModal, 
  SuccessModal, 
  ResumeCheckerModal, 
  AdminInboxModal 
} from './components/Modals';

export default function App() {
  // Modal states
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  const [enquiryProgramId, setEnquiryProgramId] = useState<string>('general');
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  
  const [isMentorsOpen, setIsMentorsOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // General list of captured enquiries for ledger
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  // Active bento item expansion to make highlights interactive
  const [expandedFeatureId, setExpandedFeatureId] = useState<string | null>(null);

  // Active pathways filter in lower catalog
  const [pathwayFilter, setPathwayFilter] = useState<'all' | 'tech' | 'vocational'>('all');

  // Load enquiries from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('future_fly_enquiries');
      if (saved) {
        setEnquiries(JSON.parse(saved));
      } else {
        // Initialize with 2 realistic pre-populated enquiries so the admin ledger looks rich and working immediately!
        const initialEnquiries: Enquiry[] = [
          {
            id: 'enq_pre1',
            name: 'Rohit Deshmukh',
            email: 'rohit.d@gmail.com',
            phone: '+91 98765 43210',
            programId: 'ai-ml',
            interestType: 'tech',
            message: 'Interested in learning Deep Learning models and fine-tuning transformer architectures.',
            status: 'contacted',
            timestamp: new Date(Date.now() - 43200000).toLocaleString()
          },
          {
            id: 'enq_pre2',
            name: 'Priya Chawla',
            email: 'priya.chawla@yahoo.com',
            phone: '+91 88877 66554',
            programId: 'cabin-crew',
            interestType: 'vocational',
            message: 'Looking to join the ground staff or inflight crew batched for next quarter.',
            status: 'new',
            timestamp: new Date(Date.now() - 172800000).toLocaleString()
          }
        ];
        localStorage.setItem('future_fly_enquiries', JSON.stringify(initialEnquiries));
        setEnquiries(initialEnquiries);
      }
    } catch (e) {
      console.error("LocalStorage load error", e);
    }
  }, []);

  // Update enquiries state and local storage when changes are made
  const syncEnquiries = (updated: Enquiry[]) => {
    setEnquiries(updated);
    localStorage.setItem('future_fly_enquiries', JSON.stringify(updated));
  };

  const handleNewEnquirySubmitted = (newEnq: Enquiry) => {
    // Already saved in localStorage in modal, just update app state
    setEnquiries(prev => [newEnq, ...prev]);
  };

  const handleEnquiryDelete = (id: string) => {
    const updated = enquiries.filter(p => p.id !== id);
    syncEnquiries(updated);
  };

  const handleEnquiryStatusUpdate = (id: string, newStatus: 'new' | 'contacted' | 'resolved') => {
    const updated = enquiries.map(p => p.id === id ? { ...p, status: newStatus } : p);
    syncEnquiries(updated);
  };

  // Safe smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  const handleSelectProgram = (id: string) => {
    const prog = programsData.find(p => p.id === id);
    if (prog) {
      setSelectedProgram(prog);
      setIsDetailOpen(true);
    }
  };

  const openEnquiryForProgram = (programId: string) => {
    setEnquiryProgramId(programId);
    setIsEnquiryOpen(true);
  };

  // Bottom contact state
  const [bottomName, setBottomName] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [bottomPhone, setBottomPhone] = useState('');
  const [bottomProgram, setBottomProgram] = useState('general');
  const [bottomMsg, setBottomMsg] = useState('');
  const [bottomSuccess, setBottomSuccess] = useState(false);

  const handleBottomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bottomName || !bottomEmail || !bottomPhone) return;

    const matchedProg = programsData.find(p => p.id === bottomProgram);
    const cat = matchedProg ? matchedProg.category : 'general';

    const newEnq: Enquiry = {
      id: `enq_${Date.now()}`,
      name: bottomName,
      email: bottomEmail,
      phone: bottomPhone,
      programId: bottomProgram,
      interestType: cat,
      message: bottomMsg,
      status: 'new',
      timestamp: new Date().toLocaleString()
    };

    const saved = localStorage.getItem('future_fly_enquiries');
    const existing: Enquiry[] = saved ? JSON.parse(saved) : [];
    const updatedList = [newEnq, ...existing];
    localStorage.setItem('future_fly_enquiries', JSON.stringify(updatedList));
    setEnquiries(updatedList);

    setBottomSuccess(true);
    setTimeout(() => {
      setBottomSuccess(false);
      setBottomName('');
      setBottomEmail('');
      setBottomPhone('');
      setBottomProgram('general');
      setBottomMsg('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans antialiased text-base selection:bg-indigo-500 selection:text-white" id="main-container">
      
      {/* 🚀 Top Announcement Banner Row */}
      <div className="bg-[#1A1A1A] text-white border-b border-gray-800 py-2.5 px-4 text-center text-xs md:text-sm relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 bg-white/10 text-white font-semibold px-2 py-0.5 border border-white/20 font-mono text-[10px] uppercase">
            Admissions Open
          </span>
          <span className="text-gray-300">
            Secure your future. Complete our instant AI Resume Audit to optimize placement recommendations!
          </span>
          <button 
            onClick={() => setIsResumeOpen(true)}
            className="text-indigo-400 font-bold hover:underline hover:text-indigo-300 transition shrink-0 ml-1 flex items-center gap-1 text-xs cursor-pointer"
            id="banner-cta"
          >
            Audit Resume Call &rarr;
          </button>
        </div>
      </div>

      {/* Main Responsive Header (Navbar) */}
      <Navbar 
        onSelectProgram={handleSelectProgram}
        onOpenEnquiry={openEnquiryForProgram}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onScrollToSection={handleScrollToSection}
        enquiriesCount={enquiries.filter(e => e.status === 'new').length}
      />

      {/* Spacing context for fixed Navbar (height 20) */}
      <div className="pt-20" />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-24 md:py-32 bg-white border-b border-gray-200" id="hero">
        {/* Dot pattern background */}
        <div className="absolute inset-0 opacity-[0.06] dot-pattern pointer-events-none -z-10" />
        
        {/* Precise geometric accent pieces */}
        <div className="absolute top-16 left-16 w-16 h-16 border-4 border-indigo-650 opacity-15 rotate-45 pointer-events-none" />
        <div className="absolute bottom-16 right-16 w-32 h-32 bg-indigo-650 mix-blend-multiply opacity-5 -rotate-12 pointer-events-none" />
        
        {/* Sky Background Subtle plane flying overlay */}
        <div className="absolute top-12 right-12 opacity-5 pointer-events-none -z-10 w-96 animate-pulse">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-indigo-400">
            <path d="M 10 50 L 90 20 L 70 50 L 90 80 Z" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 text-center space-y-8 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600 tracking-wider uppercase">
            <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
            <span>Interactive Careers Platform</span>
          </div>

          {/* Main Title Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6.5xl font-bold leading-[1.1] tracking-tighter text-[#1A1A1A] max-w-5xl mx-auto">
              Launch a Future-Proof Career in
              <br />
              <span className="text-indigo-600">Technology</span> 
              {" "}or{" "} 
              <span className="text-indigo-600">Industry Precision.</span>
            </h1>
            
            <p className="text-gray-550 text-sm sm:text-base md:text-xl max-w-3xl mx-auto font-sans leading-relaxed text-gray-500">
              Choose your path. Build practical skills. Prepare for real-world opportunities through industry-focused training.
            </p>
          </div>

          {/* Interactive Hero CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto pt-4">
            <button 
              onClick={() => setIsResumeOpen(true)}
              className="w-full sm:w-auto py-4 px-8 rounded-none font-semibold uppercase text-xs tracking-widest bg-[#1A1A1A] hover:bg-indigo-650 text-white transition-all flex items-center justify-center gap-2 group cursor-pointer"
              id="hero-ai-adviser"
            >
              Verify Profile Match
              <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
            </button>
            <button 
              onClick={() => openEnquiryForProgram('general')}
              className="w-full sm:w-auto py-4 px-8 rounded-none font-semibold uppercase text-xs tracking-widest border border-gray-300 bg-white hover:bg-gray-50 text-gray-905 text-gray-900 transition-all flex items-center justify-center gap-2 cursor-pointer"
              id="hero-consult-btn"
            >
              Quick Enquiry
              <Mail className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </section>

      {/* DUAL PATHWAYS SECTION (STYLING DESIGN COHERED FROM IMAGE) */}
      <section className="py-20 bg-white border-b border-gray-200" id="paths">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* Tech Programs split parent container */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="relative overflow-hidden rounded-none bg-white border border-gray-200 shadow-lg flex flex-col justify-between min-h-[460px]"
              id="hero-tech-card"
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={techImg}
                  alt="Programmer glowing graphics" 
                  className="w-full h-full object-cover opacity-5 filter grayscale contrast-125"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent" />
              </div>

              <div className="relative z-10 p-6 md:p-8 flex flex-col gap-5">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-none bg-indigo-50 text-indigo-600 border border-indigo-100">
                    <Cpu className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-sans text-indigo-600 uppercase tracking-widest">
                      TECH PROGRAMS
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm">Build. Innovate. Solve Real-World Problems.</p>
                  </div>
                </div>

                <div className="h-px bg-gray-200" />

                <div className="space-y-3.5 pt-1">
                  {[
                    { id: 'ai-ml', label: 'Artificial Intelligence' },
                    { id: 'data-science', label: 'Data Science' },
                    { id: 'software-dev', label: 'Software Development' }
                  ].map((p, index) => (
                    <div 
                      key={p.id}
                      onClick={() => handleSelectProgram(p.id)}
                      className="flex items-center justify-between p-3 rounded-none bg-gray-50/80 border border-gray-205 hover:border-indigo-600 hover:bg-white transition cursor-pointer group"
                      title="Click to see details"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
                        <span className="text-sm font-semibold text-gray-800 group-hover:text-indigo-650 transition-colors">
                          {p.label}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button tech */}
              <div className="relative z-10 p-6 md:p-8 pt-0">
                <button 
                  onClick={() => {
                    setPathwayFilter('tech');
                    handleScrollToSection('catalog-row');
                  }}
                  className="w-full py-4 px-6 rounded-none font-semibold uppercase text-xs tracking-widest bg-[#1A1A1A] hover:bg-indigo-600 text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="explore-tech"
                >
                  Explore Tech Programs
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Vocational Programs split container */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="relative overflow-hidden rounded-none bg-white border border-gray-200 shadow-lg flex flex-col justify-between min-h-[460px] "
              id="hero-vocational-card"
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={aviationImg}
                  alt="Aviation crew smiles" 
                  className="w-full h-full object-cover opacity-5 filter grayscale contrast-125"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent" />
              </div>

              <div className="relative z-10 p-6 md:p-8 flex flex-col gap-5">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-none bg-indigo-50 text-indigo-600 border border-indigo-100">
                    <Plane className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-sans text-indigo-650 uppercase tracking-widest">
                      VOCATIONAL PROGRAMS
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm">Train. Serve. Succeed in Essential Industries.</p>
                  </div>
                </div>

                <div className="h-px bg-gray-200" />

                <div className="space-y-3.5 pt-1">
                  {[
                    { id: 'cabin-crew', label: 'Cabin Crew Training' },
                    { id: 'ground-staff', label: 'Ground Staff Training' },
                    { id: 'hospitality-services', label: 'Hospitality Services' }
                  ].map((p, index) => (
                    <div 
                      key={p.id}
                      onClick={() => handleSelectProgram(p.id)}
                      className="flex items-center justify-between p-3 rounded-none bg-gray-50/80 border border-gray-205 hover:border-indigo-600 hover:bg-white transition cursor-pointer group"
                      title="Click to see details"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
                        <span className="text-sm font-semibold text-gray-800 group-hover:text-indigo-650 transition-colors">
                          {p.label}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button vocational */}
              <div className="relative z-10 p-6 md:p-8 pt-0">
                <button 
                  onClick={() => {
                    setPathwayFilter('vocational');
                    handleScrollToSection('catalog-row');
                  }}
                  className="w-full py-4 px-6 rounded-none font-semibold uppercase text-xs tracking-widest bg-[#1A1A1A] hover:bg-indigo-600 text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="explore-vocal"
                >
                  Explore Vocational Programs
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

          </div>

          {/* Interactive expanded category panel catalog listing */}
          <div className="mt-20 pt-12 border-t border-gray-200" id="catalog-row">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[#1A1A1A] font-sans">Complete Courses Dossier</h3>
                <p className="text-xs text-gray-500">Pick catalog path filters to compare modules, duration, and certificates.</p>
              </div>
              
              {/* filters tabs */}
              <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-none border border-gray-200">
                {(['all', 'tech', 'vocational'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setPathwayFilter(filter)}
                    className={`text-xs font-semibold px-4 py-2 rounded-none capitalize transition cursor-pointer ${
                      pathwayFilter === filter 
                        ? 'bg-[#1A1A1A] text-white shadow-sm' 
                        : 'text-gray-600 hover:text-black'
                    }`}
                    id={`filter-tab-${filter}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="catalog-grid">
              {programsData
                .filter(p => pathwayFilter === 'all' || p.category === pathwayFilter)
                .map((program) => (
                  <div 
                    key={program.id}
                    className="p-6 bg-white rounded-none border border-gray-200 hover:border-gray-450 transition flex flex-col justify-between shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="flex justify-between items-center gap-2 mb-4">
                        <span className={`text-[10px] uppercase tracking-widest font-mono font-bold px-2 py-0.5 border ${
                          program.category === 'tech' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-gray-100 text-gray-700 border-gray-200'
                        }`}>
                          {program.category}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono font-bold">{program.duration}</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-900 mb-2 font-display">{program.title}</h4>
                      <p className="text-xs text-gray-500 mb-4 line-clamp-2">{program.longDescription}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {program.keySkills.slice(0, 3).map((sk, i) => (
                          <span key={i} className="text-[10px] font-mono bg-gray-50 text-gray-600 px-2 py-0.5 rounded-none border border-gray-200">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-gray-150">
                      <button 
                        onClick={() => handleSelectProgram(program.id)}
                        className="flex-1 py-3 px-3 text-[10px] text-center font-semibold uppercase tracking-wider border border-gray-300 bg-white hover:bg-gray-50 text-gray-900 rounded-none transition cursor-pointer"
                        title="View Course Syllabus"
                      >
                        Syllabus Details
                      </button>
                      <button 
                        onClick={() => openEnquiryForProgram(program.id)}
                        className="py-3 px-4 text-[10px] text-center font-semibold uppercase tracking-wider bg-indigo-600 hover:bg-[#1A1A1A] text-white rounded-none transition cursor-pointer"
                        title="Book a Counselling seat"
                      >
                        Reserve Spot
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4 BENTO BORDER HIGHLIGHTS SECTION (As designed in image) */}
      <section className="py-20 bg-white border-b border-gray-200" id="highlights">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuresData.map((feature) => {
              const isExpanded = expandedFeatureId === feature.id;
              return (
                <div 
                  key={feature.id}
                  onClick={() => setExpandedFeatureId(isExpanded ? null : feature.id)}
                  className="p-6 bg-gray-50 border border-gray-200 hover:border-indigo-650 rounded-none cursor-pointer hover:bg-white hover:shadow-lg transition-all duration-300 relative select-none flex flex-col justify-between"
                  id={`feature-card-${feature.id}`}
                >
                  <div className="space-y-4">
                    {/* Icon mapping */}
                    <div className="p-2.5 rounded-none bg-white border border-gray-200 inline-block text-indigo-600 shadow-sm">
                      {feature.iconName === 'GraduationCap' && <GraduationCap className="w-6 h-6 text-indigo-650" />}
                      {feature.iconName === 'Briefcase' && <Briefcase className="w-6 h-6 text-indigo-650" />}
                      {feature.iconName === 'Users' && <Users className="w-6 h-6 text-indigo-650" />}
                      {feature.iconName === 'TrendingUp' && <TrendingUp className="w-6 h-6 text-indigo-650" />}
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-gray-900 min-h-[44px] font-sans">{feature.title}</h3>
                      <p className="text-gray-500 text-xs tracking-wide leading-relaxed">{feature.description}</p>
                    </div>
                  </div>

                  {/* Inline interactive expanded detail panel */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-3.5 border-t border-gray-200 text-xs text-gray-600 leading-relaxed font-sans"
                      >
                        <Info className="w-4 h-4 text-indigo-600 mb-1.5 inline-block mr-1" />
                        {feature.details}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="text-[10px] font-mono text-indigo-600 mt-4 text-right flex items-center justify-between w-full">
                    <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">State: {isExpanded ? 'Fold' : 'Expand'}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dots spacer as shown in mockup */}
          <div className="flex gap-2 items-center justify-center mt-10">
            <span className="w-2.5 h-2.5 rounded-none bg-indigo-600 cursor-pointer hover:scale-110 transition" onClick={() => setExpandedFeatureId('oriented-curriculum')} />
            <span className="w-2.5 h-2.5 rounded-none bg-gray-400 cursor-pointer hover:scale-110 transition" onClick={() => setExpandedFeatureId('hands-on-training')} />
            <span className="w-2.5 h-2.5 rounded-none bg-gray-300 cursor-pointer hover:scale-110 transition" onClick={() => setExpandedFeatureId('career-guidance')} />
          </div>

        </div>
      </section>

      {/* HIRING PARTNERS LOGO SLIDER ECOSYSTEMS */}
      <section className="py-20 bg-gray-50 border-b border-gray-200" id="partners">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LogoCarousel />
        </div>
      </section>

      {/* 5 KEY STATISTICS SECTION (HORIZONTALLY POSITIONED) */}
      <section className="py-20 bg-white border-b border-gray-200" id="stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:divide-x lg:divide-gray-200 text-center lg:text-left">
            
            {/* Stat 1: 500+ experts */}
            <div 
              onClick={() => setIsMentorsOpen(true)}
              className="lg:px-6 cursor-pointer hover:bg-gray-50 p-6 rounded-none border border-transparent hover:border-gray-200 transition group text-center"
              id="stat-experts"
            >
              <UsersRound className="w-7 h-7 mx-auto mb-3 text-indigo-600 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-4.5xl font-extrabold font-display text-gray-900 group-hover:text-indigo-650 tracking-tighter">
                500+
              </div>
              <div className="text-xs font-bold text-gray-900 mt-2 line-clamp-1 uppercase tracking-wider font-sans">Industry Experts & Trainers</div>
              <p className="text-[10px] text-gray-500 mt-1.5 leading-relaxed">
                Learn directly from airline safety leads and system engineers.
              </p>
              <span className="text-[9px] font-mono text-indigo-650 font-bold block mt-3 uppercase tracking-wider group-hover:underline transition">
                Open Directory &rarr;
              </span>
            </div>

            {/* Stat 2: 100+ companies */}
            <div 
              onClick={() => handleScrollToSection('partners')}
              className="lg:px-6 cursor-pointer hover:bg-gray-50 p-6 rounded-none border border-transparent hover:border-gray-200 transition group text-center"
              id="stat-companies"
            >
              <Building className="w-7 h-7 mx-auto mb-3 text-indigo-600 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-4.5xl font-extrabold font-display text-gray-900 group-hover:text-indigo-650 tracking-tighter">
                100+
              </div>
              <div className="text-xs font-bold text-gray-900 mt-2 line-clamp-1 uppercase tracking-wider font-sans">Hiring Brand Networks</div>
              <p className="text-[10px] text-gray-500 mt-1.5 leading-relaxed">
                Direct access to top aviation companies and tech agencies.
              </p>
              <span className="text-[9px] font-mono text-indigo-650 font-bold block mt-3 uppercase tracking-wider group-hover:underline transition">
                View partners &darr;
              </span>
            </div>

            {/* Stat 3: 1000+ students */}
            <div 
              onClick={() => setIsSuccessOpen(true)}
              className="lg:px-6 cursor-pointer hover:bg-gray-50 p-6 rounded-none border border-transparent hover:border-gray-200 transition group text-center"
              id="stat-students"
            >
              <GraduationCap className="w-7 h-7 mx-auto mb-3 text-indigo-600 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-4.5xl font-extrabold font-display text-gray-900 group-hover:text-indigo-650 tracking-tighter">
                1000+
              </div>
              <div className="text-xs font-bold text-gray-900 mt-2 line-clamp-1 uppercase tracking-wider font-sans">Graduates Placed</div>
              <p className="text-[10px] text-gray-550 mt-1.5 leading-relaxed text-gray-500">
                Successful graduates now flying or writing enterprise software.
              </p>
              <span className="text-[9px] font-mono text-indigo-650 font-bold block mt-3 uppercase tracking-wider group-hover:underline transition">
                Success Stories &rarr;
              </span>
            </div>

            {/* Stat 4: 95% satisfaction */}
            <div 
              onClick={() => setIsSuccessOpen(true)}
              className="lg:px-6 cursor-pointer hover:bg-gray-50 p-6 rounded-none border border-transparent hover:border-gray-200 transition group text-center"
              id="stat-support"
            >
              <Award className="w-7 h-7 mx-auto mb-3 text-indigo-600 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-4.5xl font-extrabold font-display text-gray-900 group-hover:text-indigo-650 tracking-tighter">
                95%
              </div>
              <div className="text-xs font-bold text-gray-900 mt-2 line-clamp-1 uppercase tracking-wider font-sans">Placement Satisfaction</div>
              <p className="text-[10px] text-gray-550 mt-1.5 leading-relaxed text-gray-500">
                Excellent feedback for interview grooming and mock tests.
              </p>
              <span className="text-[9px] font-mono text-indigo-650 font-bold block mt-3 uppercase tracking-wider group-hover:underline transition">
                Read Reviews &rarr;
              </span>
            </div>

            {/* Stat 5: Career ready */}
            <div 
              onClick={() => setIsResumeOpen(true)}
              className="lg:px-6 cursor-pointer hover:bg-gray-50 p-6 rounded-none border border-transparent hover:border-gray-200 transition group text-center"
              id="stat-ready"
            >
              <Briefcase className="w-7 h-7 mx-auto mb-3 text-indigo-600 group-hover:scale-110 transition-transform" />
              <div className="text-2xl md:text-3.5xl font-extrabold font-display text-gray-900 group-hover:text-indigo-650 tracking-tighter">
                Career-Ready
              </div>
              <div className="text-xs font-bold text-gray-900 mt-2 line-clamp-1 uppercase tracking-wider font-sans">Admissions Checker</div>
              <p className="text-[10px] text-gray-555 mt-1.5 leading-relaxed text-gray-500">
                Test your skills instantly. Optimize your credentials.
              </p>
              <span className="text-[9px] font-mono text-indigo-650 font-bold block mt-3 uppercase tracking-wider group-hover:underline transition">
                Audit Skills &rarr;
              </span>
            </div>

          </div>

          {/* Core Mission Quote Banner element from image */}
          <div className="mt-14 p-6 rounded-none bg-gray-50 border border-gray-200 flex flex-col md:flex-row items-center justify-center gap-3 text-center">
            <span className="inline-block p-1.5 rounded-none bg-white border border-gray-200 text-indigo-600 shadow-sm">
              <Star className="w-5 h-5 text-indigo-600" />
            </span>
            <p className="text-xs md:text-sm text-gray-600 max-w-4xl tracking-wide font-sans text-center">
              Our mission is to empower you with the right skills and the right connections to launch a{" "}
              <span className="text-indigo-650 font-bold block sm:inline">successful career.</span>
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section className="py-24 bg-white border-b border-gray-200" id="about">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* left column info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600 uppercase tracking-widest font-mono">
                <Compass className="w-4 h-4 text-indigo-600" />
                <span>Our Philosophy & History</span>
              </div>
              <h2 className="text-3xl md:text-4.5xl font-bold tracking-tight text-[#1A1A1A] font-sans font-display leading-tight">
                Dedicated to Preparing Global Talent Since 2018
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                Future Fly Tech was built with a simple goal: to bridge the massive gap between classroom instruction and on-the-field expectations in high-end sectors. Our specialized focus spans across two unique ecosystems—cutting-edge technologies (AI, coding, analysis) and elite vocational services (airline cabin crew safety, airport logistics, ground operations).
              </p>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                By maintaining continuous coordination with top global consulting firms, local air routes, and premier resort chains, we are able to adapt our simulators and syllabus lines faster than standard universities.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 text-sm font-sans font-semibold">
                <div className="flex gap-2.5 items-center bg-gray-50 p-4 rounded-none border border-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
                  <span className="text-gray-900 font-bold text-xs uppercase tracking-widest font-mono">ISO 9001 Certified</span>
                </div>
                <div className="flex gap-2.5 items-center bg-gray-50 p-4 rounded-none border border-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
                  <span className="text-gray-900 font-bold text-xs uppercase tracking-widest font-mono">95% Sector Placement</span>
                </div>
              </div>
            </div>

            {/* right column features board */}
            <div className="lg:col-span-5 bg-gray-50 p-8 rounded-none border border-gray-200 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-[#1A1A1A] font-sans tracking-wide">How We Guarantee Student Success</h3>
              
              <div className="space-y-4">
                {[
                  { title: 'Simulator Training', text: 'Realistic airport mock cabins and tech coding sandboxes.', val: '01' },
                  { title: 'Profile Bootcamps', text: 'Polished resume structures, English diction, and posture grooming.', val: '02' },
                  { title: 'Recruiting Drives', text: 'Exclusive recruitment drives for Indigo, Taj, and systems agencies.', val: '03' }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-white rounded-none border border-gray-200 hover:border-gray-400 transition cursor-pointer">
                    <span className="text-xl font-mono font-bold text-gray-400">{item.val}</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#1A1A1A]">{item.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setIsMentorsOpen(true)}
                  className="w-full py-4 rounded-none bg-[#1A1A1A] hover:bg-indigo-650 text-[10px] font-bold text-white tracking-widest uppercase transition-all cursor-pointer"
                  id="about-meet-mentors"
                >
                  Meet Ex-Google & Ex-Indigo Coaches
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ADMISSIONS CONTACT INTAKE FORM (WORKING COMPONENT) */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-200 relative" id="contact">
        <div className="absolute top-12 right-12 w-64 h-64 bg-indigo-500/[0.02] rounded-full blur-2xl -z-10" />
        
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left side details summary */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 mb-2">Admissions Office</h3>
                <h2 className="text-3xl font-bold tracking-tight text-[#1A1A1A] font-sans font-display">Let's Match Your Future Path</h2>
                <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                  Have a question about program fees, curriculum schedules, hostel support, or career placements? Get in touch with our advisory desk today. We normally respond within 24 business hours.
                </p>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="flex gap-3 items-center p-4 rounded-none bg-white border border-gray-200">
                  <Phone className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-gray-400 font-bold uppercase">Call Admissions Panel</div>
                    <div className="text-gray-800 font-sans font-medium mt-0.5">+91 91234 56789</div>
                  </div>
                </div>

                <div className="flex gap-3 items-center p-4 rounded-none bg-white border border-gray-200">
                  <Mail className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-gray-400 font-bold uppercase">Email Admissions</div>
                    <div className="text-gray-800 font-sans font-medium mt-0.5">admissions@futureflytech.edu</div>
                  </div>
                </div>

                <div className="flex gap-3 items-center p-4 rounded-none bg-white border border-gray-200">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-gray-400 font-bold uppercase">Corporate Academy Site</div>
                    <div className="text-gray-800 font-sans font-medium mt-0.5">Plot 45, Sector V, Salt Lake City, Kolkata, WB 700091</div>
                  </div>
                </div>
              </div>

              {/* simulated location map visual */}
              <div className="h-44 rounded-none border border-gray-200 bg-white overflow-hidden relative" id="location-map">
                <div className="absolute inset-0 bg-white/20 z-10 pointer-events-none" />
                {/* stylized map grid */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-[0.03] bg-gray-500 pointer-events-none" />
                <div className="absolute inset-0 p-4 flex flex-col justify-between z-0">
                  <span className="text-[10px] font-mono text-gray-400">Google Maps Ground Overlay</span>
                  <div className="flex items-center gap-1.5 self-center bg-white border border-gray-200 p-2.5 rounded-none text-[10px] shadow-sm">
                    <MapPin className="w-4 h-4 text-red-500 animate-bounce" />
                    <span className="text-gray-800 font-bold font-sans">Future Fly Tech HQ</span>
                  </div>
                  <span className="text-[9px] font-mono text-gray-400 text-right">Clicking opens routes app</span>
                </div>
              </div>
            </div>

            {/* Right side interactive form */}
            <div className="lg:col-span-7 bg-white border border-gray-200 rounded-none p-6 md:p-8" id="contact-form-container">
              {bottomSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-14" id="bottom-form-success">
                  <div className="w-14 h-14 rounded-none bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 mb-4 animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2 font-display">Admission Ticket Generated!</h4>
                  <p className="text-xs text-gray-500 max-w-sm">
                    Thank you, <span className="text-indigo-650 font-bold">{bottomName}</span>! Capitalized reference ticket STU_{Math.floor(10000 + Math.random() * 90000)} is now saved in our persistent admissions desk ledger.
                  </p>
                  <button 
                    onClick={() => setIsAdminOpen(true)}
                    className="mt-6 py-3 px-5 rounded-none bg-[#1A1A1A] hover:bg-indigo-650 text-[10px] font-mono text-white uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    View Admissions Desk Register &rarr;
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBottomSubmit} className="space-y-4" id="form-contact-bottom">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 font-sans">Admissions Counselling Request</h3>
                  
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1.5 font-bold">Your Full Name *</label>
                    <input 
                      type="text"
                      required
                      value={bottomName}
                      onChange={(e) => setBottomName(e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full bg-white border border-gray-300 text-sm py-3 px-4 rounded-none text-gray-900 placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1.5 font-bold">Email Address *</label>
                      <input 
                        type="email"
                        required
                        value={bottomEmail}
                        onChange={(e) => setBottomEmail(e.target.value)}
                        placeholder="janesmith@gmail.com"
                        className="w-full bg-white border border-gray-300 text-sm py-3 px-4 rounded-none text-gray-900 placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1.5 font-bold">Contact Number *</label>
                      <input 
                        type="tel"
                        required
                        value={bottomPhone}
                        onChange={(e) => setBottomPhone(e.target.value)}
                        placeholder="+91 99999 88888"
                        className="w-full bg-white border border-gray-300 text-sm py-3 px-4 rounded-none text-gray-900 placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1.5 font-bold">Preferred Course Specialist</label>
                    <select 
                      value={bottomProgram}
                      onChange={(e) => setBottomProgram(e.target.value)}
                      className="w-full bg-white border border-gray-300 text-sm py-3 px-4 rounded-none text-gray-800 focus:border-indigo-600 focus:outline-none transition"
                    >
                      <option value="general">Select Course - None/General Counselling</option>
                      <option value="ai-ml">Artificial Intelligence & Deep Learning</option>
                      <option value="data-science">Data Science & Analytics</option>
                      <option value="software-dev">Software Development (Full Stack)</option>
                      <option value="cabin-crew">Cabin Crew Operations & Safety</option>
                      <option value="ground-staff">Ground Staff Operations</option>
                      <option value="hospitality-services">Luxury Hospitality Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1.5 font-bold">Message / Core Interests</label>
                    <textarea 
                      value={bottomMsg}
                      onChange={(e) => setBottomMsg(e.target.value)}
                      placeholder="Add any specific questions regarding batches or syllabus..."
                      rows={3}
                      className="w-full bg-white border border-gray-300 text-sm p-4 rounded-none text-gray-900 placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none resize-none transition"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 px-6 rounded-none font-semibold uppercase text-xs tracking-widest bg-[#1A1A1A] hover:bg-indigo-650 text-white transition-all flex items-center justify-center gap-2 mt-3 cursor-pointer"
                    id="bottom-submit-btn"
                  >
                    Submit Advisory Request
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER SECTION (GEOMETRIC BALANCE PATTERN) */}
      <footer className="border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 bg-white text-[#1A1A1A] font-sans">
        <div 
          onClick={() => { setPathwayFilter('tech'); handleScrollToSection('paths'); }} 
          className="border-r border-b md:border-b-0 border-gray-200 p-8 flex flex-col justify-between group cursor-pointer hover:bg-gray-50 min-h-[160px]"
          id="footer-sec1"
        >
          <div className="text-xs font-bold uppercase tracking-widest text-gray-400 font-mono">01 / Technology</div>
          <div className="text-lg font-black tracking-tight text-[#1A1A1A] group-hover:text-indigo-650">Modern Tech Core</div>
          <div className="h-1 w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full"></div>
        </div>

        <div 
          onClick={() => { setPathwayFilter('vocational'); handleScrollToSection('paths'); }} 
          className="border-r border-b md:border-b-0 border-gray-200 p-8 flex flex-col justify-between group cursor-pointer hover:bg-gray-50 min-h-[160px]"
          id="footer-sec2"
        >
          <div className="text-xs font-bold uppercase tracking-widest text-gray-400 font-mono">02 / Aviation</div>
          <div className="text-lg font-black tracking-tight text-[#1A1A1A] group-hover:text-indigo-650">Vocational Paths</div>
          <div className="h-1 w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full"></div>
        </div>

        <div 
          onClick={() => setIsMentorsOpen(true)} 
          className="border-r border-gray-200 p-8 flex flex-col justify-between group cursor-pointer hover:bg-gray-50 min-h-[160px]"
          id="footer-sec3"
        >
          <div className="text-xs font-bold uppercase tracking-widest text-gray-400 font-mono">03 / Advisory</div>
          <div className="text-lg font-black tracking-tight text-[#1A1A1A] group-hover:text-indigo-650">Expert Mentors</div>
          <div className="h-1 w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full"></div>
        </div>

        <div 
          onClick={() => setIsSuccessOpen(true)} 
          className="p-8 flex flex-col justify-between group cursor-pointer hover:bg-gray-50 min-h-[160px]"
          id="footer-sec4"
        >
          <div className="text-xs font-bold uppercase tracking-widest text-gray-400 font-mono">04 / Elevation</div>
          <div className="text-lg font-black tracking-tight text-[#1A1A1A] group-hover:text-indigo-650">Success Catalog</div>
          <div className="h-1 w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full"></div>
        </div>
      </footer>

      {/* Sleek Copyright Underbar */}
      <div className="bg-gray-50 border-t border-gray-200 py-8 text-center text-[10px] text-gray-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-left select-none">
            <span className="font-bold text-gray-900">FUTURE FLY TECH</span> © {new Date().getFullYear()} • ISO 9001 Certified.
          </div>
          <div className="flex gap-4">
            <button onClick={() => handleScrollToSection('hero')} className="hover:text-indigo-600 transition">Back to top ↑</button>
            <span className="text-gray-300">|</span>
            <button onClick={() => setIsResumeOpen(true)} className="hover:text-indigo-600 transition">Interactive Audit</button>
          </div>
        </div>
      </div>

      {/* MODALS INVENTORY */}
      <ProgramDetailModal 
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        program={selectedProgram}
        onOpenEnquiry={(pId) => {
          setIsDetailOpen(false);
          openEnquiryForProgram(pId);
        }}
      />

      <EnquiryModal 
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        initialProgramId={enquiryProgramId}
        onSubmitted={handleNewEnquirySubmitted}
      />

      <MentorsModal 
        isOpen={isMentorsOpen}
        onClose={() => setIsMentorsOpen(false)}
        mentors={mentorsData}
      />

      <SuccessModal 
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        stories={successStoriesData}
        onOpenEnquiry={openEnquiryForProgram}
      />

      <ResumeCheckerModal 
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <AdminInboxModal 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        enquiries={enquiries}
        onDelete={handleEnquiryDelete}
        onUpdateStatus={handleEnquiryStatusUpdate}
      />

    </div>
  );
}
