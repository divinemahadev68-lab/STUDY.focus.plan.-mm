import React, { useState } from 'react';
import { BookOpen, Sparkles, CheckCircle, ChevronRight, Bookmark } from 'lucide-react';

export const StudyZone: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState('Physics');

  const subjects = [
    { name: 'Physics', topics: ['Quantum Mechanics', 'Electromagnetism', 'Thermodynamics', 'Optics & Waves'], color: 'from-amber-500/20 to-yellow-600/10' },
    { name: 'Chemistry', topics: ['Organic Reaction Mechanisms', 'Coordination Compounds', 'Chemical Kinetics', 'Electrochemistry'], color: 'from-yellow-600/20 to-amber-500/10' },
    { name: 'Mathematics', topics: ['Calculus & Differential Equations', 'Linear Algebra & Matrices', 'Probability & Statistics', 'Complex Numbers'], color: 'from-amber-600/20 to-amber-400/10' },
    { name: 'Computer Science', topics: ['Data Structures & Algorithms', 'Database Management Systems', 'Object Oriented Programming', 'Operating Systems'], color: 'from-amber-400/20 to-yellow-500/10' },
  ];

  const current = subjects.find(s => s.name === selectedSubject) || subjects[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Academic Zone</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Subject Mastery & Resources</h2>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              Select your subject to explore core concepts, curriculum chapters, flashcards, and high-yield study topics.
            </p>
          </div>
        </div>
      </div>

      {/* Subject Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {subjects.map(s => (
          <button
            key={s.name}
            onClick={() => setSelectedSubject(s.name)}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedSubject === s.name
                ? 'bg-gradient-to-br from-amber-500/20 to-yellow-500/10 border-amber-400 shadow-lg shadow-amber-500/10 text-white'
                : 'bg-slate-900 border-amber-500/20 hover:border-amber-500/40 text-slate-300'
            }`}
          >
            <BookOpen className={`w-6 h-6 mb-2 ${selectedSubject === s.name ? 'text-amber-400' : 'text-slate-400'}`} />
            <h3 className="font-bold text-base">{s.name}</h3>
            <p className="text-xs text-slate-300 mt-1">{s.topics.length} Core Modules</p>
          </button>
        ))}
      </div>

      {/* Selected Subject Detailed View */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
          <div>
            <h3 className="text-xl font-bold text-amber-300">{current.name} Curriculum</h3>
            <p className="text-xs text-slate-300 mt-0.5">High-priority topics mapped for competitive exams & semesters</p>
          </div>
          <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-xs font-bold">
            Active Track
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.topics.map((topic, idx) => (
            <div
              key={idx}
              className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-5 hover:border-amber-400/60 transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 font-bold">
                0{idx + 1}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white text-base">{topic}</h4>
                <p className="text-xs text-slate-300 mt-1">Includes theory notes, derivations, practice questions & numerical problem sets.</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-amber-400 font-medium">
                  <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Ready to Study</span>
                  <span className="flex items-center gap-1"><Bookmark className="w-3.5 h-3.5" /> Bookmark</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
