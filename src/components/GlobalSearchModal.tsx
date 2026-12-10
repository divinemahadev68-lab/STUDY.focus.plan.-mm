import React, { useState } from 'react';
import { Search, X, BookMarked, CheckSquare, DollarSign, HelpCircle, Book } from 'lucide-react';
import { StudyNote, TaskItem, Transaction, McqQuestion, DictionaryWord, TabType } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: StudyNote[];
  tasks: TaskItem[];
  transactions: Transaction[];
  mcqs: McqQuestion[];
  dictionary: DictionaryWord[];
  setCurrentTab: (tab: TabType) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  notes,
  tasks,
  transactions,
  mcqs,
  dictionary,
  setCurrentTab
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchedNotes = q ? notes.filter(n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.subject.toLowerCase().includes(q)) : [];
  const matchedTasks = q ? tasks.filter(t => t.title.toLowerCase().includes(t.title.toLowerCase().includes(q) ? q : '') || t.category.toLowerCase().includes(q)) : [];
  const matchedTransactions = q ? transactions.filter(tr => tr.title.toLowerCase().includes(q) || tr.category.toLowerCase().includes(q)) : [];
  const matchedMcqs = q ? mcqs.filter(m => m.question.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q)) : [];
  const matchedDict = q ? dictionary.filter(d => d.word.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)) : [];

  const totalResults = matchedNotes.length + matchedTasks.length + matchedTransactions.length + matchedMcqs.length + matchedDict.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-amber-500/20 bg-slate-950/60">
          <Search className="w-5 h-5 text-amber-400" />
          <input
            type="text"
            placeholder="Search notes, tasks, finance, questions, dictionary..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-amber-400 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {!q ? (
            <div className="text-center py-12 text-slate-400">
              <Search className="w-12 h-12 text-amber-500/30 mx-auto mb-3 animate-pulse" />
              <p className="text-sm font-medium text-amber-200">Type anything to search across all Focus Study modules</p>
              <p className="text-xs text-slate-300 mt-1">Find notes, tasks, finances, practice questions & definitions instantly.</p>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p className="text-sm">No results found for &quot;<span className="text-amber-300">{query}</span>&quot;</p>
            </div>
          ) : (
            <div className="space-y-4">
              {matchedNotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                    <BookMarked className="w-4 h-4" /> Notes ({matchedNotes.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedNotes.map(note => (
                      <div
                        key={note.id}
                        onClick={() => { setCurrentTab('notes'); onClose(); }}
                        className="p-3 bg-slate-950/50 hover:bg-slate-800/80 border border-amber-500/20 rounded-xl cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between text-xs text-amber-300 mb-1">
                          <span>{note.subject}</span>
                          <span className="text-slate-300">{note.date}</span>
                        </div>
                        <h5 className="font-semibold text-white text-sm">{note.title}</h5>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-1">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchedTasks.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4" /> Tasks ({matchedTasks.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedTasks.map(task => (
                      <div
                        key={task.id}
                        onClick={() => { setCurrentTab('planner'); onClose(); }}
                        className="p-3 bg-slate-950/50 hover:bg-slate-800/80 border border-amber-500/20 rounded-xl cursor-pointer transition-colors flex items-center justify-between"
                      >
                        <div>
                          <h5 className="font-semibold text-white text-sm">{task.title}</h5>
                          <p className="text-xs text-slate-300">{task.category} • Due {task.dueDate}</p>
                        </div>
                        <span className={`px-2 py-0.5 text-xs rounded font-medium ${task.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                          {task.completed ? 'Completed' : 'Pending'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchedTransactions.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4" /> Finance Hisab ({matchedTransactions.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedTransactions.map(tr => (
                      <div
                        key={tr.id}
                        onClick={() => { setCurrentTab('money-hisab'); onClose(); }}
                        className="p-3 bg-slate-950/50 hover:bg-slate-800/80 border border-amber-500/20 rounded-xl cursor-pointer transition-colors flex items-center justify-between"
                      >
                        <div>
                          <h5 className="font-semibold text-white text-sm">{tr.title}</h5>
                          <p className="text-xs text-slate-300">{tr.category} • {tr.date}</p>
                        </div>
                        <span className={`font-bold text-sm ${tr.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {tr.type === 'income' ? '+' : '-'}₹{tr.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchedMcqs.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" /> MCQ Tests ({matchedMcqs.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedMcqs.map(mcq => (
                      <div
                        key={mcq.id}
                        onClick={() => { setCurrentTab('mcq-tests'); onClose(); }}
                        className="p-3 bg-slate-950/50 hover:bg-slate-800/80 border border-amber-500/20 rounded-xl cursor-pointer transition-colors"
                      >
                        <span className="text-xs text-amber-300 font-medium">{mcq.subject}</span>
                        <h5 className="font-semibold text-white text-sm mt-0.5">{mcq.question}</h5>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchedDict.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                    <Book className="w-4 h-4" /> Dictionary ({matchedDict.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedDict.map((d, idx) => (
                      <div
                        key={idx}
                        onClick={() => { setCurrentTab('dictionary'); onClose(); }}
                        className="p-3 bg-slate-950/50 hover:bg-slate-800/80 border border-amber-500/20 rounded-xl cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-amber-300 text-sm">{d.word}</h5>
                          <span className="text-xs text-slate-300 italic">({d.partOfSpeech})</span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">{d.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-950 border-t border-amber-500/20 text-xs text-slate-300 flex justify-between items-center">
          <span>Press ESC to close</span>
          <span className="text-amber-400 font-semibold">{totalResults} matches found</span>
        </div>
      </div>
    </div>
  );
};
