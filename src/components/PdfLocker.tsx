import React, { useState } from 'react';
import { Lock, Unlock, FileText, Shield, Key } from 'lucide-react';
import { PdfDocument } from '../types';

interface PdfLockerProps {
  pdfs: PdfDocument[];
}

export const PdfLocker: React.FC<PdfLockerProps> = ({ pdfs }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const lockedPdfs = pdfs.filter(p => p.isLocked);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN is 1234
    if (pin === '1234') {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Encrypted Vault</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">PIN Protected PDF Locker</h2>
          <p className="text-slate-300 text-sm">Secure your confidential notes, personal marks, and secret documents with a 4-digit PIN.</p>
        </div>
      </div>

      {!isUnlocked ? (
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 md:p-12 text-center shadow-2xl space-y-6 max-w-md mx-auto">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center mx-auto text-slate-950 shadow-xl shadow-amber-500/30">
            <Key className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">Enter Secure PIN</h3>
            <p className="text-xs text-slate-350">Default hint PIN for testing: <strong className="text-amber-400">1234</strong></p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              maxLength={4}
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-slate-950 border border-amber-500/30 rounded-2xl py-4 text-center text-2xl text-white font-mono tracking-widest focus:outline-none focus:border-amber-400"
            />
            {error && <p className="text-xs text-rose-400 font-semibold">Incorrect PIN. Try 1234</p>}

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
            >
              Unlock Vault
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-emerald-300 text-sm font-semibold">
            <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Vault Unlocked Successfully</span>
            <button onClick={() => setIsUnlocked(false)} className="text-xs underline hover:text-white">Lock Again</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lockedPdfs.map(pdf => (
              <div key={pdf.id} className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                    {pdf.subject}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1"><Unlock className="w-3 h-3" /> Unlocked</span>
                </div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-400" /> {pdf.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">{pdf.contentSnippet}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
