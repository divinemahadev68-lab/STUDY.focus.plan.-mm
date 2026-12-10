import React, { useState } from 'react';
import { Users, Plus, Trash2, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { UdhaarEntry } from '../types';

interface UdhaarRegisterProps {
  udhaars: UdhaarEntry[];
  setUdhaars: React.Dispatch<React.SetStateAction<UdhaarEntry[]>>;
}

export const UdhaarRegister: React.FC<UdhaarRegisterProps> = ({ udhaars, setUdhaars }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [personName, setPersonName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'given' | 'taken'>('given');
  const [phone, setPhone] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personName || !amount) return;

    const newEntry: UdhaarEntry = {
      id: Date.now().toString(),
      personName,
      amount: parseFloat(amount) || 0,
      type,
      phone,
      date: new Date().toISOString().split('T')[0],
      dueDate,
      status: 'pending',
      notes
    };

    setUdhaars(prev => [newEntry, ...prev]);
    setPersonName('');
    setAmount('');
    setPhone('');
    setDueDate('');
    setNotes('');
    setShowAdd(false);
  };

  const toggleSettle = (id: string) => {
    setUdhaars(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'pending' ? 'settled' : 'pending' } : u));
  };

  const deleteEntry = (id: string) => {
    setUdhaars(prev => prev.filter(u => u.id !== id));
  };

  const totalGiven = udhaars.filter(u => u.type === 'given' && u.status === 'pending').reduce((s, u) => s + u.amount, 0);
  const totalTaken = udhaars.filter(u => u.type === 'taken' && u.status === 'pending').reduce((s, u) => s + u.amount, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Credit & Debit</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Udhaar Register (Give / Take)</h2>
          <p className="text-slate-300 text-sm mt-1">Track money lent to friends or borrowed with due dates and settlement status.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Udhaar Entry
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg">
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">You Will Get (Given)</span>
          <h3 className="text-2xl font-extrabold text-emerald-400 mt-1">₹{totalGiven}</h3>
        </div>
        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg">
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">You Will Give (Taken)</span>
          <h3 className="text-2xl font-extrabold text-rose-400 mt-1">₹{totalTaken}</h3>
        </div>
      </div>

      {/* List */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white border-b border-amber-500/20 pb-4">Udhaar Directory</h3>
        {udhaars.length === 0 ? (
          <p className="text-center py-8 text-slate-400 text-sm">No udhaar records found.</p>
        ) : (
          <div className="space-y-3">
            {udhaars.map(u => (
              <div
                key={u.id}
                className={`bg-slate-950/60 border rounded-2xl p-4 flex items-center justify-between gap-4 transition-all ${
                  u.status === 'settled' ? 'border-emerald-500/30 opacity-75' : 'border-amber-500/20'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                    u.type === 'given' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                  }`}>
                    {u.type === 'given' ? 'GIVEN' : 'TAKEN'}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{u.personName}</h4>
                    <p className="text-xs text-slate-300 flex items-center gap-3 mt-0.5">
                      {u.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-amber-400" /> {u.phone}</span>}
                      {u.dueDate && <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-amber-400" /> Due: {u.dueDate}</span>}
                      {u.notes && <span>• {u.notes}</span>}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`font-extrabold text-base ${u.type === 'given' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ₹{u.amount}
                  </span>
                  <button
                    onClick={() => toggleSettle(u.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      u.status === 'settled'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-900 text-slate-300 border-amber-500/30 hover:border-amber-400'
                    }`}
                  >
                    {u.status === 'settled' ? 'Settled ✓' : 'Mark Settled'}
                  </button>
                  <button
                    onClick={() => deleteEntry(u.id)}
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
              <h3 className="text-xl font-bold text-white">Add Udhaar Entry</h3>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setType('given')}
                  className={`py-3 rounded-xl font-bold text-xs transition-all ${
                    type === 'given' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'bg-slate-950 text-slate-300 border border-amber-500/20'
                  }`}
                >
                  I Lent (Given)
                </button>
                <button
                  type="button"
                  onClick={() => setType('taken')}
                  className={`py-3 rounded-xl font-bold text-xs transition-all ${
                    type === 'taken' ? 'bg-rose-500 text-slate-950 shadow-md' : 'bg-slate-950 text-slate-300 border border-amber-500/20'
                  }`}
                >
                  I Borrowed (Taken)
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Person Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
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
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Phone Number</label>
                  <input
                    type="text"
                    placeholder="+91 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Canteen lunch settlement"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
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
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-lg"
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
