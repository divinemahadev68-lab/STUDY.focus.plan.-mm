import React, { useState } from 'react';
import { FileText, Download, Eye, Sparkles, CheckCircle } from 'lucide-react';

export const PracticePapers: React.FC = () => {
  const [selectedPaper, setSelectedPaper] = useState<any | null>(null);

  const papers = [
    { id: '1', title: 'Physics Mock Exam Set A (Mechanics & Waves)', subject: 'Physics', duration: '3 Hours', totalMarks: 100, questionsCount: 45 },
    { id: '2', title: 'Advanced Organic Chemistry Sample Paper 2026', subject: 'Chemistry', duration: '3 Hours', totalMarks: 100, questionsCount: 50 },
    { id: '3', title: 'Calculus & Linear Algebra Comprehensive Test', subject: 'Mathematics', duration: '2.5 Hours', totalMarks: 80, questionsCount: 35 },
    { id: '4', title: 'Data Structures & Algorithms Final Paper', subject: 'Computer Science', duration: '2 Hours', totalMarks: 75, questionsCount: 30 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span>Practice & Mock Exams</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Practice Papers Library</h2>
          <p className="text-slate-300 text-sm mt-1">Access previous year exam papers, sample question sets, and full-length mock tests.</p>
        </div>
      </div>

      {/* Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {papers.map(paper => (
          <div
            key={paper.id}
            className="bg-slate-900 border border-amber-500/20 hover:border-amber-400/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between gap-6 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                  {paper.subject}
                </span>
                <span className="text-xs text-slate-300 font-medium">{paper.duration}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{paper.title}</h3>
              <div className="flex items-center gap-4 text-xs text-slate-300 pt-2 border-t border-amber-500/20">
                <span>Total Marks: <strong className="text-amber-400">{paper.totalMarks}</strong></span>
                <span>Questions: <strong className="text-amber-400">{paper.questionsCount}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedPaper(paper)}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold py-3 rounded-2xl text-sm shadow-lg shadow-amber-500/20 transition-all"
              >
                <Eye className="w-4 h-4" /> View Paper
              </button>
              <button
                onClick={() => alert(`Downloading "${paper.title}" as PDF...`)}
                className="p-3 bg-slate-950 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 rounded-2xl transition-colors"
                title="Download PDF"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View Modal */}
      {selectedPaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <div>
                <span className="text-xs text-amber-300 font-semibold">{selectedPaper.subject}</span>
                <h3 className="text-xl font-bold text-white">{selectedPaper.title}</h3>
              </div>
              <button onClick={() => setSelectedPaper(null)} className="text-slate-400 hover:text-amber-400 text-lg">✕</button>
            </div>

            <div className="space-y-4 text-slate-300 text-sm">
              <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/20 space-y-2">
                <p className="font-semibold text-amber-200">Instructions:</p>
                <p>1. All questions are compulsory unless stated otherwise.</p>
                <p>2. Use of scientific calculators is permitted.</p>
                <p>3. Time allowed: {selectedPaper.duration}.</p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/20 space-y-3">
                <p className="font-semibold text-amber-200">Sample Questions Preview:</p>
                <p>Q1. Derive the expression for time period of simple harmonic motion using energy conservation.</p>
                <p>Q2. Calculate the ionic strength of a solution containing 0.05 M NaCl and 0.02 M Na2SO4.</p>
                <p>Q3. Solve the second-order differential equation: y&apos;&apos; - 4y&apos; + 4y = 0.</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-amber-500/20">
              <button
                onClick={() => setSelectedPaper(null)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-lg"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
