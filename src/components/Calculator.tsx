import React, { useState } from 'react';
import { Calculator as CalcIcon, Sparkles } from 'lucide-react';

export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [mode, setMode] = useState<'basic' | 'scientific'>('basic');
  const [history, setHistory] = useState<string[]>([]);

  const handleNum = (val: string) => {
    setDisplay(prev => prev === '0' ? val : prev + val);
  };

  const handleOp = (op: string) => {
    setDisplay(prev => prev + ' ' + op + ' ');
  };

  const calculate = () => {
    try {
      // Safe evaluation for basic calculator
      const sanitized = display.replace(/×/g, '*').replace(/÷/g, '/');
      const res = eval(sanitized);
      const resultStr = String(res);
      setHistory(prev => [display + ' = ' + resultStr, ...prev.slice(0, 5)]);
      setDisplay(resultStr);
    } catch (err) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
  };

  const handleScientific = (func: string) => {
    try {
      const num = parseFloat(display) || 0;
      let res = 0;
      switch (func) {
        case 'sin': res = Math.sin((num * Math.PI) / 180); break;
        case 'cos': res = Math.cos((num * Math.PI) / 180); break;
        case 'tan': res = Math.tan((num * Math.PI) / 180); break;
        case 'sqrt': res = Math.sqrt(num); break;
        case 'log': res = Math.log10(num); break;
        case 'square': res = num * num; break;
      }
      const resStr = String(res.toFixed(4));
      setHistory(prev => [`${func}(${num}) = ${resStr}`, ...prev.slice(0, 5)]);
      setDisplay(resStr);
    } catch (err) {
      setDisplay('Error');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold">
            <CalcIcon className="w-3.5 h-3.5 text-amber-400" />
            <span>Calculation Hub</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Basic & Scientific Calculator</h2>
        </div>
      </div>

      {/* Calculator Body */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
        {/* Mode Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setMode('basic')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              mode === 'basic'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border border-amber-500/20'
            }`}
          >
            Basic Calculator
          </button>
          <button
            onClick={() => setMode('scientific')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              mode === 'scientific'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border border-amber-500/20'
            }`}
          >
            Scientific Mode
          </button>
        </div>

        {/* Display Screen */}
        <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-5 text-right space-y-1">
          <div className="text-xs text-slate-300 font-mono h-5 overflow-x-auto">
            {history[0] || 'Ready'}
          </div>
          <div className="text-3xl md:text-4xl font-extrabold text-white font-mono tracking-wider overflow-x-auto">
            {display}
          </div>
        </div>

        {/* Scientific Functions */}
        {mode === 'scientific' && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'sin', action: () => handleScientific('sin') },
              { label: 'cos', action: () => handleScientific('cos') },
              { label: 'tan', action: () => handleScientific('tan') },
              { label: '√x', action: () => handleScientific('sqrt') },
              { label: 'log10', action: () => handleScientific('log') },
              { label: 'x²', action: () => handleScientific('square') },
            ].map((btn, idx) => (
              <button
                key={idx}
                onClick={btn.action}
                className="py-3 rounded-xl bg-slate-950/80 border border-amber-500/30 text-amber-300 font-bold text-sm hover:bg-amber-500/20 transition-all shadow-sm"
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-3">
          {[
            'C', '(', ')', '÷',
            '7', '8', '9', '×',
            '4', '5', '6', '-',
            '1', '2', '3', '+',
            '0', '.', '='
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (btn === 'C') clear();
                else if (btn === '=') calculate();
                else if (['+', '-', '×', '÷'].includes(btn)) handleOp(btn);
                else handleNum(btn);
              }}
              className={`py-4 rounded-2xl font-bold text-base transition-all shadow-md ${
                btn === '='
                  ? 'col-span-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 shadow-amber-500/20'
                  : ['÷', '×', '-', '+'].includes(btn)
                  ? 'bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
                  : btn === 'C'
                  ? 'bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20'
                  : 'bg-slate-950 border border-amber-500/20 text-white hover:border-amber-400/50'
              }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
