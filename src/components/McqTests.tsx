import React, { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
import { McqQuestion } from '../types';

interface McqTestsProps {
  mcqs: McqQuestion[];
}

export const McqTests: React.FC<McqTestsProps> = ({ mcqs }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = mcqs[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestion.id]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    mcqs.forEach(m => {
      if (selectedAnswers[m.id] === m.correctAnswer) score++;
    });
    return score;
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Quiz</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">MCQ Practice & Tests</h2>
          <p className="text-slate-300 text-sm">Test your conceptual knowledge with instant evaluation and detailed explanations.</p>
        </div>
      </div>

      {!submitted ? (
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
              {currentQuestion.subject}
            </span>
            <span className="text-xs text-slate-300 font-semibold">
              Question {currentIndex + 1} of {mcqs.length}
            </span>
          </div>

          <div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-6">
              {currentQuestion.question}
            </h3>

            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedAnswers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border-amber-400 text-amber-200 shadow-md shadow-amber-500/10'
                        : 'bg-slate-950/60 border-amber-500/20 hover:border-amber-400/50 text-slate-300'
                    }`}
                  >
                    <span className="font-medium text-sm md:text-base">{opt}</span>
                    <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                      isSelected ? 'bg-amber-400 border-amber-300 text-slate-950' : 'border-slate-700 text-slate-400'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-amber-500/20">
            <button
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-5 py-2.5 rounded-xl border border-amber-500/30 text-slate-300 hover:bg-slate-800 disabled:opacity-50 text-sm font-semibold"
            >
              Previous
            </button>

            {currentIndex < mcqs.length - 1 ? (
              <button
                onClick={() => setCurrentIndex(prev => prev + 1)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20"
              >
                Submit Test & Score
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center mx-auto text-slate-950 shadow-xl shadow-amber-500/30">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-white">Quiz Evaluation Complete!</h3>
            <p className="text-slate-300 text-sm">Here is your final performance summary</p>
          </div>

          <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-6 max-w-sm mx-auto space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-300">Total Questions:</span>
              <span className="font-bold text-white">{mcqs.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-300">Correct Answers:</span>
              <span className="font-bold text-emerald-400">{calculateScore()}</span>
            </div>
            <div className="flex justify-between text-sm pt-3 border-t border-amber-500/20">
              <span className="text-slate-300 font-semibold">Score Percentage:</span>
              <span className="font-extrabold text-amber-400">
                {Math.round((calculateScore() / mcqs.length) * 100)}%
              </span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20"
          >
            <RotateCcw className="w-4 h-4" /> Retake Test
          </button>
        </div>
      )}
    </div>
  );
};
