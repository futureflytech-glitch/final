import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Cpu, Plane, Code, Database, Briefcase, Award, Check, 
  MapPin, Clock, BookOpen, Send, User, Mail, Phone, MessageSquare, 
  CheckCircle2, Star, Sparkles, Building2, UserCheck, ChevronRight, 
  TrendingUp, Trash2, FileText, CheckCircle 
} from 'lucide-react';
import { Program, Mentor, Testimonial, Enquiry } from '../types';
import { programsData } from '../data/programs';

interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ProgramDetailModalProps extends BaseModalProps {
  program: Program | null;
  onOpenEnquiry: (programId: string) => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  program, 
  onOpenEnquiry 
}) => {
  if (!program) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            id="modal-backdrop-program"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl p-6 md:p-8"
            id="modal-content-program"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
              id="btn-close-program"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header / Accent Ribbon */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-4 rounded-xl ${
                program.accentColor === 'blue' 
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                  : 'bg-green-500/10 text-green-400 border border-green-500/20'
              }`}>
                {program.icon === 'Cpu' && <Cpu className="w-8 h-8" />}
                {program.icon === 'Database' && <Database className="w-8 h-8" />}
                {program.icon === 'Code' && <Code className="w-8 h-8" />}
                {program.icon === 'Plane' && <Plane className="w-8 h-8" />}
                {program.icon === 'UserCheck' && <UserCheck className="w-8 h-8" />}
                {program.icon === 'Briefcase' && <Briefcase className="w-8 h-8" />}
              </div>
              <div>
                <span className={`inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-1 ${
                  program.category === 'tech' ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-400'
                }`}>
                  {program.category === 'tech' ? 'Technology Program' : 'Vocational Program'}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-1" id={`modal-title-${program.id}`}>
                  {program.title}
                </h3>
                <p className="text-slate-400 text-sm md:text-base">{program.description}</p>
              </div>
            </div>

            {/* Program Quick Specs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-slate-800/30 p-4 border border-slate-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-indigo-400" />
                <div>
                  <div className="text-xs text-slate-400 font-medium font-mono uppercase">Duration</div>
                  <div className="text-sm font-semibold text-white">{program.duration}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs text-slate-400 font-medium font-mono uppercase">Eligibility</div>
                  <div className="text-sm font-semibold text-white">{program.eligibility}</div>
                </div>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="mb-8">
              <h4 className="text-sm font-semibold font-mono uppercase text-slate-400 tracking-wider mb-2">Program Overview</h4>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">{program.longDescription}</p>
            </div>

            {/* Main Tabs/Splits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Syllabus */}
              <div>
                <h4 className="text-sm font-semibold font-mono uppercase text-slate-400 tracking-wider mb-3">Syllabus Highlights</h4>
                <ul className="space-y-2">
                  {program.syllabus.map((item, index) => (
                    <li key={index} className="flex gap-2 text-sm text-slate-300 pointer-events-none">
                      <ChevronRight className={`w-4 h-4 mt-0.5 shrink-0 ${program.accentColor === 'blue' ? 'text-blue-500' : 'text-green-500'}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills and Careers */}
              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="text-sm font-semibold font-mono uppercase text-slate-400 tracking-wider mb-2">Key Skills Developed</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.keySkills.map((skill, index) => (
                      <span 
                        key={index} 
                        className={`text-xs font-medium px-2.5 py-1 rounded bg-slate-800/85 border text-slate-200 ${
                          program.accentColor === 'blue' ? 'border-blue-500/20' : 'border-green-500/20'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold font-mono uppercase text-slate-400 tracking-wider mb-2">Career Career Opportunities</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.careers.map((career, index) => (
                      <span key={index} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-indigo-300 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-indigo-400" />
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-800">
              <button 
                onClick={() => {
                  onOpenEnquiry(program.id);
                }}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold text-center transition-all shadow-md flex items-center justify-center gap-2 ${
                  program.accentColor === 'blue' 
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/10' 
                    : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white shadow-green-500/10'
                }`}
                id={`modal-btn-apply-${program.id}`}
              >
                Apply / Enquire Now
                <Send className="w-4 h-4 animate-pulse" />
              </button>
              <button 
                onClick={onClose}
                className="py-3 px-6 rounded-xl font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-center"
                id="modal-btn-cancel"
              >
                Go Back
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


interface EnquiryModalProps extends BaseModalProps {
  initialProgramId?: string;
  onSubmitted: (enquiry: Enquiry) => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ 
  isOpen, 
  onClose, 
  initialProgramId,
  onSubmitted 
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(initialProgramId || 'general');
  const [message, setMessage] = useState('');
  const [interestType, setInterestType] = useState<'tech' | 'vocational' | 'general'>('general');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (initialProgramId) {
      setProgramId(initialProgramId);
      const prog = programsData.find(p => p.id === initialProgramId);
      if (prog) {
        setInterestType(prog.category);
      }
    }
  }, [initialProgramId, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    const newEnquiry: Enquiry = {
      id: `enq_${Date.now()}`,
      name,
      email,
      phone,
      programId,
      interestType,
      message,
      status: 'new',
      timestamp: new Date().toLocaleString()
    };

    // Save to LocalStorage
    const saved = localStorage.getItem('future_fly_enquiries');
    const existing: Enquiry[] = saved ? JSON.parse(saved) : [];
    localStorage.setItem('future_fly_enquiries', JSON.stringify([newEnquiry, ...existing]));

    onSubmitted(newEnquiry);
    setSubmittedSuccess(true);
    
    // Reset state after success animation
    setTimeout(() => {
      setSubmittedSuccess(false);
      setName('');
      setEmail('');
      setPhone('');
      setProgramId('general');
      setMessage('');
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            id="modal-backdrop-enquiry"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden"
            id="modal-content-enquiry"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/10 hover:bg-slate-800 transition"
              aria-label="Close modal"
              id="btn-close-enquiry"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedSuccess ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center text-center py-10"
                id="enquiry-success"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20 mb-4 animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Application Submitted!</h3>
                <p className="text-slate-400 text-sm max-w-sm">
                  Thank you for your interest, <span className="text-emerald-400 font-medium">{name}</span>! Our admissions coordinator will reach out to you within 24 business hours as per your preferred programs.
                </p>
                <div className="text-xs font-mono text-slate-500 mt-6 bg-slate-800/55 p-2 rounded border border-slate-700/50">
                  Ref ID: STU_{Math.floor(100000 + Math.random() * 900000)}
                </div>
              </motion.div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white" id="enquiry-title">Admission & Career Counselling</h3>
                    <p className="text-slate-400 text-xs">Fill out your professional details to reserve a seat.</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" id="form-enquiry">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5 font-semibold">Your Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 placeholder:text-slate-600 rounded-xl py-3 pl-10 pr-4 text-sm transition outline-none"
                        id="enquiry-name"
                      />
                    </div>
                  </div>

                  {/* Email & Phone splits */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5 font-semibold">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                        <input 
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="johndoe@gmail.com"
                          className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 placeholder:text-slate-600 rounded-xl py-3 pl-10 pr-4 text-sm transition outline-none"
                          id="enquiry-email"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5 font-semibold">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                        <input 
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 0192"
                          className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 placeholder:text-slate-600 rounded-xl py-3 pl-10 pr-4 text-sm transition outline-none"
                          id="enquiry-phone"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Select Program */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5 font-semibold">Select Course / Path *</label>
                    <select 
                      value={programId}
                      onChange={(e) => {
                        const val = e.target.value;
                        setProgramId(val);
                        const prog = programsData.find(p => p.id === val);
                        if (prog) {
                          setInterestType(prog.category);
                        } else {
                          setInterestType('general');
                        }
                      }}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 text-slate-200 rounded-xl py-3 px-4 text-sm transition outline-none"
                      id="enquiry-program-select"
                    >
                      <option value="general">General Career Consultation</option>
                      <optgroup label="Technology Ecosystem">
                        <option value="ai-ml">Artificial Intelligence & Deep Learning</option>
                        <option value="data-science">Data Science & Analytics</option>
                        <option value="software-dev">Software Development (Full Stack)</option>
                      </optgroup>
                      <optgroup label="Aviation & Hospitality">
                        <option value="cabin-crew">Cabin Crew Operations & Safety</option>
                        <option value="ground-staff">Ground Staff Operations</option>
                        <option value="hospitality-services">Luxury Hospitality Services</option>
                      </optgroup>
                    </select>
                  </div>

                  {/* Comments / Message */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5 font-semibold">Special Request / Career Background (Optional)</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about yourself or add any question you have..."
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 placeholder:text-slate-600 rounded-xl py-3 pl-10 pr-4 text-sm transition outline-none resize-none"
                        id="enquiry-message"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transition-all shadow-lg hover:shadow-indigo-500/10 flex items-center justify-center gap-2 mt-2 leading-none"
                    id="enquiry-submit"
                  >
                    Submit Application / Reserve Spot
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


interface MentorsModalProps extends BaseModalProps {
  mentors: Mentor[];
}

export const MentorsModal: React.FC<MentorsModalProps> = ({ isOpen, onClose, mentors }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            id="modal-backdrop-mentors"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto"
            id="modal-content-mentors"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition"
              id="btn-close-mentors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6 bg-slate-800/10 pb-4 border-b border-slate-800">
              <div className="p-2 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Star className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Our Board of Mentors & Trainers</h3>
                <p className="text-slate-400 text-xs">Learn directly from proven corporate executives and field safety captains.</p>
              </div>
            </div>

            <div className="space-y-4" id="mentors-list">
              {mentors.map((mentor) => (
                <div 
                  key={mentor.id} 
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition"
                >
                  <img 
                    src={mentor.avatar} 
                    alt={mentor.name} 
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-indigo-500/20 self-center sm:self-start" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="text-lg font-bold text-white font-sans">{mentor.name}</h4>
                      <span className="text-xs font-mono font-bold bg-indigo-950/80 border border-indigo-500/30 text-indigo-400 px-2.5 py-0.5 rounded-full inline-block self-center sm:self-auto">
                        Ex-{mentor.formerCompany}
                      </span>
                    </div>
                    <p className="text-indigo-300 font-medium text-sm mb-2">{mentor.role}</p>
                    <div className="text-xs text-slate-400">
                      <span className="text-slate-500 font-mono font-semibold uppercase mr-1.5">Expertise:</span>
                      {mentor.expertise}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={onClose}
              className="w-full mt-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-slate-300 hover:text-white transition"
              id="mentors-close-btn"
            >
              Close Director Directory
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


interface SuccessModalProps extends BaseModalProps {
  stories: Testimonial[];
  onOpenEnquiry: (programId: string) => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, stories, onOpenEnquiry }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            id="modal-backdrop-success"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto"
            id="modal-content-success"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition"
              id="btn-close-success"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6 bg-slate-800/10 pb-4 border-b border-slate-800">
              <div className="p-2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Award className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Student Placement Stories</h3>
                <p className="text-slate-400 text-xs">Read genuine career trajectories of our students placed at tier-1 corporations.</p>
              </div>
            </div>

            <div className="space-y-6" id="success-stories-list">
              {stories.map((story) => (
                <div 
                  key={story.id} 
                  className="p-5 rounded-xl bg-slate-950 border border-slate-800 relative shadow-inner flex flex-col md:flex-row gap-4"
                >
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500/20 self-center md:self-start" 
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div>
                        <h4 className="text-base font-bold text-white font-sans">{story.name}</h4>
                        <span className="text-xs text-indigo-400 font-medium">{story.program} Student</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold bg-emerald-950/80 border border-emerald-500/35 text-emerald-400 px-2.5 py-0.5 rounded-full inline-block">
                          Placed: {story.company}
                        </span>
                        <div className="text-[10px] text-slate-500 mt-1">{story.role}</div>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm italic font-serif leading-relaxed">
                      "{story.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-800">
              <button 
                onClick={() => {
                  onOpenEnquiry('general');
                  onClose();
                }}
                className="flex-1 py-3 px-6 rounded-xl font-semibold bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white transition text-center shadow-lg shadow-emerald-500/5"
                id="success-apply-now"
              >
                Join our Placement Network
              </button>
              <button 
                onClick={onClose}
                className="py-3 px-6 rounded-xl font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition"
              >
                Go Back
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


export const ResumeCheckerModal: React.FC<BaseModalProps> = ({ isOpen, onClose }) => {
  const [resumeText, setResumeText] = useState('');
  const [analyzingByModel, setAnalyzingByModel] = useState(false);
  const [critique, setCritique] = useState<{
    score: number;
    gaps: string[];
    matches: string[];
    recommendations: string[];
  } | null>(null);

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setAnalyzingByModel(true);

    // Dynamic, high-quality, smart parsing simulation
    setTimeout(() => {
      const lowercase = resumeText.toLowerCase();
      let matchedTerms: string[] = [];
      let gapTerms: string[] = [];
      let recommendations: string[] = [];
      let calculatedScore = 55;

      // Scan details
      const keywords = {
        tech: ['react', 'python', 'javascript', 'sql', 'pytorch', 'ai', 'data science', 'git'],
        aviation: ['cabin crew', 'ground staff', 'airline', 'safety', 'customer', 'communication']
      };

      const matchedTech = keywords.tech.filter(k => lowercase.includes(k));
      const matchedAero = keywords.aviation.filter(k => lowercase.includes(k));

      if (matchedTech.length > 0) {
        matchedTerms = matchedTech.map(t => t.toUpperCase());
        calculatedScore += matchedTech.length * 5;
        if (!lowercase.includes('docker') && !lowercase.includes('cloud')) {
          gapTerms.push('DevOps & Container Deployment (Docker/CI-CD)');
          recommendations.push('Consider enrolling in Software Development Block to master advanced deployment routines.');
        }
        if (!lowercase.includes('pytorch') && !lowercase.includes('models')) {
          gapTerms.push('Generative AI and Large Neural Architectures');
          recommendations.push('Optimize credentials with the Artificial Intelligence Master Class targeting high-scaling LLMs.');
        }
      }

      if (matchedAero.length > 0) {
        matchedTerms = [...matchedTerms, ...matchedAero.map(a => a.toUpperCase())];
        calculatedScore += matchedAero.length * 6;
        if (!lowercase.includes('grooming') && !lowercase.includes('etiquette')) {
          gapTerms.push('Elite Grooming & Professional Demeanor standards');
          recommendations.push('We highly suggest our 4-month Cabin Crew Grooming & Etiquette Module to master airline panel requirements.');
        }
        if (!lowercase.includes('drills') && !lowercase.includes('first aid')) {
          gapTerms.push('Emergency Protocols & Inflight Security Certification');
          recommendations.push('Gain confidence via cabin simulation and civil aviation security drills in our Ground Staff track.');
        }
      }

      if (matchedTerms.length === 0) {
        gapTerms.push('Industry-specific domain keywords (Python, React, Cabin Crew, Safety, Hospitality)');
        recommendations.push('Rewrite resume highlights to focus on industry outcomes rather than generic descriptions.');
        recommendations.push('Browse our technical or aviation ecosystems to adopt standardized terminology headers.');
        calculatedScore = 42;
      }

      calculatedScore = Math.min(calculatedScore, 98);

      setCritique({
        score: calculatedScore,
        gaps: gapTerms.length > 0 ? gapTerms : ['Advanced Cloud Containerization', 'Crisis Negotiation'],
        matches: matchedTerms.length > 0 ? matchedTerms : ['GENERAL SKILLS'],
        recommendations: recommendations.length > 0 
          ? recommendations 
          : ['Enhance quantitative impact lines with percentages', 'Link GitHub portfolio or certification badges clearly']
      });

      setAnalyzingByModel(false);
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            id="modal-backdrop-resume"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto"
            id="modal-content-resume"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition"
              id="btn-close-resume"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6 bg-slate-800/10 pb-4 border-b border-slate-800">
              <div className="p-2 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <FileText className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">AI-Infused Industry Resume Checker</h3>
                <p className="text-slate-400 text-xs">Verify if your professional highlights match our Technology & Aviation ecosystems.</p>
              </div>
            </div>

            {critique ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="resume-checker-feedback"
              >
                {/* Score Dial */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-xl bg-slate-950 border border-indigo-500/20">
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Audit Score Outcome</h4>
                    <p className="text-xs text-slate-400 max-w-xs">Your keywords match {critique.matches.join(', ') || 'basic profile attributes'}. Below is our rating based on partner filters.</p>
                  </div>
                  <div className="text-center relative flex flex-col justify-center items-center">
                    <div className="w-24 h-24 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                      <div className={`absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-indigo-500 progress-score`} style={{ transform: 'rotate(45deg)' }} />
                      <span className="text-3xl font-bold text-indigo-400">{critique.score}%</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 uppercase font-mono mt-1.5">Industry Rating</span>
                  </div>
                </div>

                {/* Split list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Matches */}
                  <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-xs font-mono text-emerald-400 font-semibold uppercase mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Detected Strengths
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {critique.matches.map((m, i) => (
                        <li key={i} className="flex gap-2 bg-slate-900/50 p-1.5 rounded border border-slate-800">
                          <Check className="w-3.5 h-3.5 mt-0.5 text-emerald-400 shrink-0" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Gaps */}
                  <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-xs font-mono text-amber-500 font-semibold uppercase mb-2 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-amber-500" /> Improvement Gaps
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {critique.gaps.map((g, i) => (
                        <li key={i} className="flex gap-2 bg-slate-900/50 p-1.5 rounded border border-slate-800">
                          <span className="text-amber-500 font-bold shrink-0">!</span>
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="p-4 rounded-lg bg-indigo-950/20 border border-indigo-500/20 text-slate-200">
                  <h5 className="text-xs font-mono text-indigo-300 font-semibold uppercase mb-2 flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" /> Recommended Path Adjustments
                  </h5>
                  <ul className="space-y-2 text-sm leading-relaxed text-indigo-200">
                    {critique.recommendations.map((rec, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="text-indigo-400 font-bold shrink-0">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-800">
                  <button 
                    onClick={() => {
                      setResumeText('');
                      setCritique(null);
                    }}
                    className="flex-1 py-3 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                  >
                    Check Another Resume
                  </button>
                  <button 
                    onClick={onClose}
                    className="py-3 px-6 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500"
                  >
                    Finish Audit
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleAudit} className="space-y-4" id="form-resume-audit">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5 font-bold">Paste Resume Text / Skill List / Professional Projects</label>
                  <p className="text-xs text-slate-500 mb-2">Our auditor scans your content against real safety, booking, coding, and architecture requirements specified by airlines and systems enterprises.</p>
                  <textarea 
                    required
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="E.g., I am a detail-oriented professional with skills in Python, SQL, and database analysis. I am looking to transition to machine learning environments..."
                    rows={8}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 text-slate-200 placeholder:text-slate-700 rounded-xl p-4 text-xs transition outline-none resize-none font-mono leading-relaxed"
                    id="resume-textarea"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-800">
                  <span className="text-xs text-slate-500">Fast, local client-side diagnostics.</span>
                  <button 
                    type="submit"
                    disabled={analyzingByModel}
                    className="py-3 px-6 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md flex items-center gap-2"
                    id="resume-checker-submit"
                  >
                    {analyzingByModel ? (
                      <>
                        Auditing System Filters...
                        <div className="w-4 h-4 rounded-full border-2 border-t-white border-transparent animate-spin" />
                      </>
                    ) : (
                      <>
                        Verify Matrix Match
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


interface AdminInboxModalProps extends BaseModalProps {
  enquiries: Enquiry[];
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: 'new' | 'contacted' | 'resolved') => void;
}

export const AdminInboxModal: React.FC<AdminInboxModalProps> = ({ 
  isOpen, 
  onClose, 
  enquiries, 
  onDelete,
  onUpdateStatus
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            id="modal-backdrop-admin"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto"
            id="modal-content-admin"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition"
              id="btn-close-admin"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-between gap-4 mb-6 bg-slate-800/10 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <UserCheck className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Student Admissions Desk (Admin View)</h3>
                  <p className="text-slate-400 text-xs">Verify lead captures, status audits, and database state updates.</p>
                </div>
              </div>
              <span className="text-xs font-mono font-semibold bg-slate-950 px-2.5 py-1 rounded border border-slate-800 text-slate-400 self-center">
                Total: {enquiries.length} Leads
              </span>
            </div>

            {enquiries.length === 0 ? (
              <div className="text-center py-12 text-slate-500 rounded-xl border border-dashed border-slate-800 bg-slate-950/25">
                <Mail className="w-12 h-12 mx-auto text-slate-700 mb-3" />
                <p className="text-sm">No enquiries submitted yet.</p>
                <p className="text-xs text-slate-600 mt-1">Submit an application form on the website to populate this register immediately!</p>
              </div>
            ) : (
              <div className="space-y-4" id="admin-enq-list">
                {enquiries.map((enq) => {
                  const prog = programsData.find(p => p.id === enq.programId);
                  return (
                    <div 
                      key={enq.id} 
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 relative group"
                    >
                      {/* Delete absolute button */}
                      <button 
                        onClick={() => onDelete(enq.id)}
                        className="absolute top-4 right-4 text-slate-600 hover:text-red-400 p-1.5 rounded bg-slate-950 border border-slate-850 hover:bg-red-950/30 transition-colors"
                        title="Delete Enquiry"
                        id={`btn-delete-enq-${enq.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      {/* Info layout */}
                      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white font-sans">{enq.name}</span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                              enq.interestType === 'tech' ? 'bg-blue-950 text-blue-400 border border-blue-500/10' :
                              enq.interestType === 'vocational' ? 'bg-green-950 text-green-400 border border-green-500/10' :
                              'bg-slate-900 text-slate-400 border border-slate-800'
                            }`}>
                              {prog ? prog.title : 'General Consult'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-mono">
                            <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-500" /> {enq.email}</span>
                            <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-500" /> {enq.phone}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pr-8 self-start sm:self-auto">
                          <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                            enq.status === 'new' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 animate-pulse' :
                            enq.status === 'contacted' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {enq.status}
                          </span>
                        </div>
                      </div>

                      {enq.message && (
                        <p className="bg-slate-900/60 p-2.5 rounded border border-slate-850 text-xs text-slate-300 italic font-mono">
                          "{enq.message}"
                        </p>
                      )}

                      {/* Status select & Date stamp split */}
                      <div className="flex flex-col sm:flex-row justify-between items-center pt-2.5 border-t border-slate-850 gap-2">
                        <span className="text-[10px] font-mono text-slate-600">Captured: {enq.timestamp}</span>
                        <div className="flex items-center gap-2 self-end sm:self-auto">
                          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Action Status:</span>
                          <select 
                            value={enq.status}
                            onChange={(e) => onUpdateStatus(enq.id, e.target.value as any)}
                            className="bg-slate-900 border border-slate-805 text-[10px] font-mono text-slate-300 rounded px-1.5 py-0.5 focus:outline-none"
                            id={`status-selector-${enq.id}`}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button 
              onClick={onClose}
              className="w-full mt-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-slate-300 hover:text-white transition"
              id="admin-close-btn"
            >
              Close Ledger Desk
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
