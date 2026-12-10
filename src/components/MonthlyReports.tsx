import React from 'react';
import { BarChart2, Award, Sparkles, TrendingUp } from 'lucide-react';
import { Transaction, TaskItem, StudyNote } from '../types';

interface MonthlyReportsProps {
  transactions: Transaction[];
  tasks: TaskItem[];
  notes: StudyNote[];
}

export const MonthlyReports: React.FC<MonthlyReportsProps> = ({ transactions, tasks, notes }) => {
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <BarChart2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Analytics & Reports</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Monthly Financial & Study Reports</h2>
          <p className="text-slate-300 text-sm">Comprehensive performance metrics for the current academic month.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Study Task Completion</h3>
          <p className="text-3xl font-extrabold text-white">{completedTasks} / {tasks.length} Completed</p>
          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-amber-500/20">
            <div
              className="bg-gradient-to-r from-amber-400 to-yellow-500 h-full transition-all"
              style={{ width: `${tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Notes & Vault</h3>
          <p className="text-3xl font-extrabold text-white">{notes.length} Documents Saved</p>
          <p className="text-xs text-amber-300">Active knowledge base updated</p>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Net Monthly Cash Flow</h3>
          <p className={`text-3xl font-extrabold ${totalIncome - totalExpense >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            ₹{totalIncome - totalExpense}
          </p>
          <p className="text-xs text-slate-300">Income: ₹{totalIncome} | Exp: ₹{totalExpense}</p>
        </div>
      </div>
    </div>
  );
};
