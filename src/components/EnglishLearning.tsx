import React from 'react';
import { Book, Sparkles } from 'lucide-react';
import { ENGLISH_IDIOMS } from '../data/mockData';

export const EnglishLearning: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Book className="w-3.5 h-3.5 text-amber-400" />
            <span>Vocabulary & Grammar</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">English Learning Hub</h2>
          <p className="text-slate-300 text-sm">Master essential idioms, phrasal verbs, and professional communication skills.</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white border-b border-amber-500/20 pb-4">Essential Idioms & Phrases</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENGLISH_IDIOMS.map((item, idx) => (
            <div key={idx} className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-4 space-y-2">
              <h4 className="font-bold text-amber-300 text-base">{item.idiom}</h4>
              <p className="text-xs text-slate-300">{item.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
