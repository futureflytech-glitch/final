import React from 'react';
import { Cpu, Plane, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PathsSectionProps {
  onSelectCategory: (cat: 'tech' | 'vocational') => void;
  onSelectProgram: (id: string) => void;
}

export const PathsSection: React.FC<PathsSectionProps> = ({ 
  onSelectCategory,
  onSelectProgram 
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
      
      {/* TECH PATH CARD */}
      <motion.div 
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-3xl bg-slate-900 border border-blue-500/10 shadow-2xl shadow-blue-950/10 flex flex-col justify-between min-h-[500px]"
        id="path-card-tech"
      >
        {/* Background photo with overlay gradient */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/tech_developer_glowing_1781353525136.jpg" 
            alt="Tech workspace" 
            className="w-full h-full object-cover opacity-20 filter grayscale-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/50 via-transparent to-transparent" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 p-6 md:p-8 flex flex-col gap-6">
          
          {/* Header element with Icon */}
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/25 shadow-inner shadow-blue-500/5">
              <Cpu className="w-8 h-8 text-blue-400" />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-widest font-sans text-blue-400 uppercase">
                TECH PROGRAMS
              </h3>
              <p className="text-slate-400 text-xs font-mono font-medium">Build. Innovate. Solve Real-World Problems.</p>
            </div>
          </div>

          <div className="h-px bg-blue-500/10 my-1" />

          {/* Checklist of options */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono font-extrabold tracking-wider text-slate-500">Core Engineering Tracks</h4>
            <div className="space-y-3">
              {[
                { name: 'Artificial Intelligence', id: 'ai-ml' },
                { name: 'Data Science', id: 'data-science' },
                { name: 'Software Development', id: 'software-dev' }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  onClick={() => onSelectProgram(item.id)}
                  className="flex items-center gap-3 py-2 px-3 rounded-xl bg-slate-950/60 border border-slate-850 hover:border-blue-500/30 hover:bg-slate-950 transition cursor-pointer group"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm md:text-base text-slate-200 group-hover:text-blue-400 transition-colors font-medium">
                    {item.name}
                  </span>
                  <span className="ml-auto text-[10px] font-mono text-slate-600 group-hover:text-blue-500 transition">View Syllabus &rarr;</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button footer */}
        <div className="relative z-10 p-6 md:p-8 pt-0">
          <button 
            onClick={() => onSelectCategory('tech')}
            className="w-full py-4 px-6 rounded-2xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white transition-all shadow-lg shadow-blue-900/10 hover:shadow-blue-500/20 flex items-center justify-center gap-2 text-sm md:text-base"
            id="explore-tech-btn"
          >
            Explore Tech Programs
            <ArrowRight className="w-5 h-5 text-white/90 animate-pulse" />
          </button>
        </div>

      </motion.div>

      {/* VOCATIONAL PATH CARD */}
      <motion.div 
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-3xl bg-slate-900 border border-green-500/10 shadow-2xl shadow-green-950/10 flex flex-col justify-between min-h-[500px]"
        id="path-card-vocational"
      >
        {/* Background photo with overlay gradient */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/aviation_crew_smiling_1781353494799.jpg" 
            alt="Cabin crew services" 
            className="w-full h-full object-cover opacity-20 filter grayscale-50"
            onError={(e) => {
              // Fallback if timestamp got changed slightly
              (e.currentTarget as HTMLImageElement).src = "/src/assets/images/aviation_crew_smiling_1781353542470.jpg";
            }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-green-950/50 via-transparent to-transparent" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 p-6 md:p-8 flex flex-col gap-6">
          
          {/* Header element with Icon */}
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-green-500/10 text-green-400 border border-green-500/25 shadow-inner shadow-green-500/5">
              <Plane className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-widest font-sans text-green-400 uppercase">
                VOCATIONAL PROGRAMS
              </h3>
              <p className="text-slate-400 text-xs font-mono font-medium">Train. Serve. Succeed in Essential Industries.</p>
            </div>
          </div>

          <div className="h-px bg-green-500/10 my-1" />

          {/* Checklist of options */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono font-extrabold tracking-wider text-slate-500">Industry Career Tracks</h4>
            <div className="space-y-3">
              {[
                { name: 'Cabin Crew Training', id: 'cabin-crew' },
                { name: 'Ground Staff Training', id: 'ground-staff' },
                { name: 'Hospitality Services', id: 'hospitality-services' }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  onClick={() => onSelectProgram(item.id)}
                  className="flex items-center gap-3 py-2 px-3 rounded-xl bg-slate-950/60 border border-slate-850 hover:border-green-500/30 hover:bg-slate-950 transition cursor-pointer group"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm md:text-base text-slate-200 group-hover:text-green-400 transition-colors font-medium">
                    {item.name}
                  </span>
                  <span className="ml-auto text-[10px] font-mono text-slate-600 group-hover:text-green-500 transition">View Syllabus &rarr;</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button footer */}
        <div className="relative z-10 p-6 md:p-8 pt-0">
          <button 
            onClick={() => onSelectCategory('vocational')}
            className="w-full py-4 px-6 rounded-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 hover:from-green-600 hover:to-emerald-600 text-white transition-all shadow-lg shadow-green-900/10 hover:shadow-green-500/20 flex items-center justify-center gap-2 text-sm md:text-base"
            id="explore-vocational-btn"
          >
            Explore Vocational Programs
            <ArrowRight className="w-5 h-5 text-white/90 animate-pulse" />
          </button>
        </div>

      </motion.div>

    </div>
  );
};
