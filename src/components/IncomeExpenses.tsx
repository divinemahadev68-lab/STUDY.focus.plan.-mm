import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { Transaction } from '../types';

interface IncomeExpensesProps {
  transactions: Transaction[];
}

export const IncomeExpenses: React.FC<IncomeExpensesProps> = ({ transactions }) => {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const categories = Array.from(new Set(transactions.map(t => t.category)));

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            <span>Financial Cash Flow</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Income & Expense Analysis</h2>
          <p className="text-slate-300 text-sm">Detailed category breakdown of cash flows and academic expenses.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Income Breakdown */}
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" /> Total Income Breakdown
            </h3>
            <span className="text-emerald-400 font-extrabold text-lg">₹{totalIncome}</span>
          </div>

          <div className="space-y-3">
            {transactions.filter(t => t.type === 'income').map(t => (
              <div key={t.id} className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{t.title}</h4>
                  <p className="text-xs text-slate-300">{t.category} • {t.date}</p>
                </div>
                <span className="font-bold text-emerald-400">+₹{t.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-rose-400" /> Expense Breakdown
            </h3>
            <span className="text-rose-400 font-extrabold text-lg">₹{totalExpense}</span>
          </div>

          <div className="space-y-3">
            {transactions.filter(t => t.type === 'expense').map(t => (
              <div key={t.id} className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{t.title}</h4>
                  <p className="text-xs text-slate-300">{t.category} • {t.date}</p>
                </div>
                <span className="font-bold text-rose-400">-₹{t.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
