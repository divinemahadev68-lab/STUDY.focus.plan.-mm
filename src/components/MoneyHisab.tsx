import React, { useState } from 'react';
import { DollarSign, Plus, Trash2, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { Transaction } from '../types';

interface MoneyHisabProps {
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
}

export const MoneyHisab: React.FC<MoneyHisabProps> = ({ transactions, setTransactions }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('Stationery');
  const [note, setNote] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newTr: Transaction = {
      id: Date.now().toString(),
      title,
      amount: parseFloat(amount) || 0,
      type,
      category,
      date: new Date().toISOString().split('T')[0],
      note
    };

    setTransactions(prev => [newTr, ...prev]);
    setTitle('');
    setAmount('');
    setNote('');
    setShowAdd(false);
  };

  const deleteTr = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <DollarSign className="w-3.5 h-3.5 text-amber-400" />
            <span>Financial Hisab</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Money Hisab & Daily Ledger</h2>
          <p className="text-slate-300 text-sm mt-1">Track income, daily expenses, pocket money, and book purchases.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Transaction
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Total Income</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-emerald-400">₹{totalIncome}</h3>
        </div>

        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Total Expenses</span>
            <TrendingDown className="w-5 h-5 text-rose-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-rose-400">₹{totalExpense}</h3>
        </div>

        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Net Balance</span>
            <DollarSign className="w-5 h-5 text-amber-400" />
          </div>
          <h3 className={`text-2xl font-extrabold ${totalIncome - totalExpense >= 0 ? 'text-amber-300' : 'text-rose-400'}`}>
            ₹{totalIncome - totalExpense}
          </h3>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white border-b border-amber-500/20 pb-4">Recent Hisab Transactions</h3>
        {transactions.length === 0 ? (
          <p className="text-center py-8 text-slate-400 text-sm">No transactions recorded yet.</p>
        ) : (
          <div className="space-y-3">
            {transactions.map(tr => (
              <div
                key={tr.id}
                className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                    tr.type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                  }`}>
                    {tr.type === 'income' ? '+' : '-'}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{tr.title}</h4>
                    <p className="text-xs text-slate-300">{tr.category} • {tr.date} {tr.note && `• ${tr.note}`}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`font-extrabold text-base ${tr.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tr.type === 'income' ? '+' : '-'}₹{tr.amount}
                  </span>
                  <button
                    onClick={() => deleteTr(tr.id)}
                    className="p-2 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <h3 className="text-xl font-bold text-white">Add Hisab Entry</h3>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`py-3 rounded-xl font-bold text-xs transition-all ${
                    type === 'expense' ? 'bg-rose-500 text-slate-950 shadow-md' : 'bg-slate-950 text-slate-300 border border-amber-500/20'
                  }`}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`py-3 rounded-xl font-bold text-xs transition-all ${
                    type === 'income' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'bg-slate-950 text-slate-300 border border-amber-500/20'
                  }`}
                >
                  Income
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Title / Description</label>
                <input
                  type="text"
                  placeholder="e.g. Physics Textbook / Pocket Money"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="500"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  >
                    <option value="Stationery">Stationery</option>
                    <option value="Books">Books</option>
                    <option value="Allowance">Allowance</option>
                    <option value="Education">Education</option>
                    <option value="Food & Canteen">Food & Canteen</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Note (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Bought from campus bookstore"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-amber-500/20">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-5 py-2.5 rounded-xl border border-amber-500/30 text-slate-300 hover:bg-slate-800 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
