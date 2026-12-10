import React from 'react';
import { Menu, Search, Clock, Sparkles } from 'lucide-react';
import { TabType } from '../types';

interface NavbarProps {
  setMobileOpen: (open: boolean) => void;
  onOpenSearch: () => void;
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ setMobileOpen, onOpenSearch, currentTab, setCurrentTab }) => {
  const formatTitle = (tab: TabType) => {
    switch (tab) {
      case 'home': return 'Dashboard Overview';
      case 'study-zone': return 'Study Zone & Resources';
      case 'timetable': return 'Custom Timetable';
      case 'planner': return 'Study Planner & Goals';
      case 'timer': return 'Pomodoro Study Timer';
      case 'practice-papers': return 'Practice Papers';
      case 'mcq-tests': return 'MCQ Tests & Quiz Engine';
      case 'solutions': return 'Answer Solutions Library';
      case 'notes': return 'Notes & Quick Summaries';
      case 'drawing-board': return 'Interactive Drawing Board';
      case 'calculator': return 'Basic & Scientific Calculator';
      case 'money-hisab': return 'Money Hisab & Expenses';
      case 'shop-ledger': return 'Shop Ledger & Inventory';
      case 'udhaar': return 'Udhaar / Credit Register';
      case 'income-expenses': return 'Income & Expense Analysis';
      case 'reports': return 'Monthly Financial & Study Reports';
      case 'pdf-library': return 'Secure PDF Library';
      case 'pdf-locker': return 'PIN Protected PDF Locker';
      case 'gk-zone': return 'General Knowledge Zone';
      case 'career': return 'Career Guidance & Roadmaps';
      case 'english': return 'English Learning Hub';
      case 'dictionary': return 'Interactive Dictionary';
      case 'todos': return 'To-Do Task Manager';
      case 'diary': return 'Personal Study Diary';
      case 'settings': return 'Profile & Settings';
      default: return 'Focus Study Plan';
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-amber-500/20 px-4 md:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2.5 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            {formatTitle(currentTab)}
          </h2>
          <p className="text-xs text-amber-300/70 hidden sm:block">
            Professional Black & Gold Productivity Suite
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-slate-300 hover:text-amber-300 px-4 py-2 rounded-xl text-sm transition-all shadow-sm"
        >
          <Search className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Search anything...</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-slate-800 text-amber-400 rounded border border-amber-500/20">⌘K</kbd>
        </button>

        {/* Quick Timer Shortcut */}
        <button
          onClick={() => setCurrentTab('timer')}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/40 text-amber-300 px-3.5 py-2 rounded-xl text-sm font-medium hover:bg-amber-500/30 transition-all shadow-md shadow-amber-500/10"
        >
          <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="hidden md:inline">Timer</span>
        </button>

        {/* Pro Badge */}
        <div className="hidden lg:flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1.5 rounded-xl text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>PRO HUB</span>
        </div>
      </div>
    </header>
  );
};
