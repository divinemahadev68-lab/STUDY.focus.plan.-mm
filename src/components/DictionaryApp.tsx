import React, { useState } from 'react';
import { Search, Book, Sparkles } from 'lucide-react';
import { DictionaryWord } from '../types';

interface DictionaryAppProps {
  dictionary: DictionaryWord[];
}

export const DictionaryApp: React.FC<DictionaryAppProps> = ({ dictionary }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = dictionary.filter(d =>
    d.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Book className="w-3.5 h-3.5 text-amber-400" />
            <span>Word Lookup</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Interactive Dictionary</h2>
          <p className="text-slate-300 text-sm">Search academic words, definitions, phonetic pronunciation, and synonyms.</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
        <input
          type="text"
          placeholder="Search any word (e.g. resilience, meticulous)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900 border border-amber-500/30 rounded-2xl pl-12 pr-4 py-4 text-white text-sm focus:outline-none focus:border-amber-400 shadow-lg"
        />
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-slate-900 border border-amber-500/20 rounded-3xl p-12 text-center text-slate-400">
            <p className="text-base font-semibold text-amber-200">No dictionary words found matching &quot;{searchTerm}&quot;</p>
          </div>
        ) : (
          filtered.map((d, idx) => (
            <div key={idx} className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-amber-300">{d.word}</h3>
                  <p className="text-xs text-slate-300 font-mono mt-0.5">{d.phonetic} • <span className="italic">{d.partOfSpeech}</span></p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">Definition</h4>
                  <p className="text-sm text-white">{d.definition}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">Example</h4>
                  <p className="text-sm text-slate-300 italic">&quot;{d.example}&quot;</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">Synonyms</h4>
                  <div className="flex flex-wrap gap-2">
                    {d.synonyms.map((syn, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-950 border border-amber-500/20 rounded-xl text-xs text-amber-300 font-medium">
                        {syn}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
