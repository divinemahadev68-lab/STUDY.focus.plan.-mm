import React from 'react';
import { Globe, Sparkles } from 'lucide-react';
import { GK_FACTS } from '../data/mockData';

export const GkZone: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>General Knowledge</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">GK Zone & Current Affairs</h2>
          <p className="text-slate-300 text-sm">Expand your horizons with daily general knowledge facts, science wonders, and history.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GK_FACTS.map((fact, idx) => (
          <div key={idx} className="bg-slate-900 border border-amber-500/20 hover:border-amber-400/50 rounded-3xl p-6 shadow-xl space-y-3">
            <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
              {fact.category}
            </span>
            <h3 className="text-lg font-bold text-white">{fact.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{fact.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
