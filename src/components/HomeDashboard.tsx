import React from 'react';
import {
  BookOpen,
  Calendar,
  CheckSquare,
  Clock,
  DollarSign,
  Award,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileText,
  HelpCircle,
  BookMarked
} from 'lucide-react';
import { TabType, StudyNote, TaskItem, Transaction, TimetableSlot } from '../types';

interface HomeDashboardProps {
  setCurrentTab: (tab: TabType) => void;
  notes: StudyNote[];
  tasks: TaskItem[];
  transactions: Transaction[];
  timetable: TimetableSlot[];
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  setCurrentTab,
  notes,
  tasks,
  transactions,
  timetable
}) => {
  const pendingTasksCount = tasks.filter(t => !t.completed).length;
  const totalExpenses = transactions
    .filter(tr => tr.type === 'expense')
    .reduce((sum, tr) => sum + tr.amount, 0);
  const totalIncome = transactions
    .filter(tr => tr.type === 'income')
    .reduce((sum, tr) => sum + tr.amount, 0);

  const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysClasses = timetable.filter(slot => slot.day === todayStr);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-amber-500/30 p-6 md:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Welcome Back, Achiever</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Focus Study Plan <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500">& Dashboard</span>
            </h1>
            <p className="text-slate-300 max-w-xl text-sm md:text-base">
              Your professional black & gold hub for academic excellence, timetable mastery, Pomodoro focus sessions, and complete financial ledger tracking.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setCurrentTab('timer')}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
            >
              <Clock className="w-4 h-4" /> Start Focus Timer
            </button>
            <button
              onClick={() => setCurrentTab('study-zone')}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 px-5 py-3 rounded-2xl font-semibold text-sm transition-all"
            >
              <BookOpen className="w-4 h-4" /> Study Zone
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          onClick={() => setCurrentTab('planner')}
          className="bg-slate-900/80 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-5 cursor-pointer transition-all shadow-lg group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <CheckSquare className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
              {pendingTasksCount} Pending
            </span>
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Study Tasks</h3>
          <p className="text-2xl font-extrabold text-white mt-1">{tasks.length} Total Goals</p>
        </div>

        <div
          onClick={() => setCurrentTab('notes')}
          className="bg-slate-900/80 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-5 cursor-pointer transition-all shadow-lg group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <BookMarked className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
              Saved
            </span>
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Study Notes</h3>
          <p className="text-2xl font-extrabold text-white mt-1">{notes.length} Documents</p>
        </div>

        <div
          onClick={() => setCurrentTab('money-hisab')}
          className="bg-slate-900/80 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-5 cursor-pointer transition-all shadow-lg group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
              ₹{totalIncome - totalExpenses} Net
            </span>
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Money Hisab</h3>
          <p className="text-2xl font-extrabold text-white mt-1">₹{totalExpenses} Expensed</p>
        </div>

        <div
          onClick={() => setCurrentTab('timetable')}
          className="bg-slate-900/80 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-5 cursor-pointer transition-all shadow-lg group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
              {todayStr}
            </span>
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Timetable Slots</h3>
          <p className="text-2xl font-extrabold text-white mt-1">{todaysClasses.length} Scheduled Today</p>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" /> Core Modules & Tools
          </h2>
          <span className="text-xs text-amber-300 font-medium">Click any module to launch</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'study-zone', title: 'Study Zone & Flashcards', desc: 'Subject resources, video links & core topics', icon: BookOpen, color: 'from-amber-500/20 to-yellow-500/10' },
            { id: 'mcq-tests', title: 'MCQ Test Engine', desc: 'Interactive practice quizzes with instant evaluation', icon: HelpCircle, color: 'from-amber-600/20 to-amber-400/10' },
            { id: 'calculator', title: 'Scientific Calculator', desc: 'Advanced math, trigonometry, logs & history', icon: FileText, color: 'from-yellow-600/20 to-amber-500/10' },
            { id: 'shop-ledger', title: 'Shop & Inventory Ledger', desc: 'Track stock items, sales and customer bills', icon: TrendingUp, color: 'from-amber-500/20 to-yellow-600/10' },
            { id: 'pdf-library', title: 'Secure PDF Library', desc: 'Formula handbooks, cheat sheets & documents', icon: BookMarked, color: 'from-amber-400/20 to-amber-600/10' },
            { id: 'dictionary', title: 'Dictionary & Vocabulary', desc: 'Word definitions, synonyms, grammar & idioms', icon: Sparkles, color: 'from-yellow-500/20 to-amber-500/10' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => setCurrentTab(item.id as TabType)}
                className="bg-slate-900 border border-amber-500/20 hover:border-amber-400 rounded-2xl p-5 cursor-pointer transition-all group hover:shadow-xl hover:shadow-amber-500/5 flex items-start gap-4"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors truncate">{item.title}</h3>
                    <ArrowRight className="w-4 h-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
