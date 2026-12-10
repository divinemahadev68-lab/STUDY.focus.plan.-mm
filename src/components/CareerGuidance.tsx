import React from 'react';
import { Compass, Sparkles, Award } from 'lucide-react';
import { CAREER_GUIDE_ITEMS } from '../data/mockData';

export const CareerGuidance: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Future Roadmap</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Career Guidance & Roadmaps</h2>
          <p className="text-slate-300 text-sm">Explore professional pathways, top competitive exams, and engineering/medical streams.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CAREER_GUIDE_ITEMS.map((item, idx) => (
          <div key={idx} className="bg-slate-900 border border-amber-500/20 hover:border-amber-400/50 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                {item.stream}
              </span>
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> {item.salary}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white">{item.title}</h3>
            
            <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-amber-500/20">
              <p><strong className="text-amber-200">Roadmap:</strong> {item.roadmap}</p>
              <p><strong className="text-amber-200">Top Exams:</strong> {item.topExams}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
