import React, { useState, useEffect } from 'react';
import { Clock, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

export const StudyTimer: React.FC = () => {
  const [mode, setMode] = useState<'pomodoro' | 'shortBreak' | 'longBreak'>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const getDuration = (m: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    switch (m) {
      case 'pomodoro': return 25 * 60;
      case 'shortBreak': return 5 * 60;
      case 'longBreak': return 15 * 60;
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (mode === 'pomodoro') {
        setSessionsCompleted(prev => prev + 1);
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, mode]);

  const switchMode = (newMode: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(getDuration(newMode));
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = ((getDuration(mode) - timeLeft) / getDuration(mode)) * 100;

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Focus Mastery</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Pomodoro Study Timer</h2>
          <p className="text-slate-300 text-sm">Boost concentration with structured intervals of deep work and breaks.</p>
        </div>
      </div>

      {/* Timer Card */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 md:p-12 shadow-2xl text-center space-y-8 relative">
        {/* Mode Selector */}
        <div className="flex justify-center gap-2">
          {[
            { id: 'pomodoro', label: 'Pomodoro (25m)' },
            { id: 'shortBreak', label: 'Short Break (5m)' },
            { id: 'longBreak', label: 'Long Break (15m)' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => switchMode(m.id as any)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
                mode === m.id
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-950 text-slate-300 border border-amber-500/20 hover:border-amber-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Circular Countdown Display */}
        <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-amber-500/20" />
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-amber-500 transition-all duration-1000"
              strokeDasharray={2 * Math.PI * 120}
              strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
            />
          </svg>
          <div className="relative z-10 text-center space-y-1">
            <Clock className="w-6 h-6 text-amber-400 mx-auto animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-extrabold text-white font-mono tracking-wider">
              {formatTime(timeLeft)}
            </h1>
            <p className="text-xs text-amber-300 uppercase tracking-widest font-semibold">
              {isRunning ? 'Focusing...' : 'Paused'}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base shadow-xl transition-all ${
              isRunning
                ? 'bg-amber-500/20 border border-amber-500/50 text-amber-300 hover:bg-amber-500/30'
                : 'bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 shadow-amber-500/30'
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            {isRunning ? 'Pause Session' : 'Start Focus'}
          </button>

          <button
            onClick={() => { setIsRunning(false); setTimeLeft(getDuration(mode)); }}
            className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-all"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Sessions Counter */}
        <div className="pt-6 border-t border-amber-500/20 flex items-center justify-center gap-2 text-sm text-slate-300">
          <span>Completed Sessions Today:</span>
          <span className="font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            {sessionsCompleted} Pomodoros
          </span>
        </div>
      </div>
    </div>
  );
};
