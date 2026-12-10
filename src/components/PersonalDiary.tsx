import React, { useState } from 'react';
import { Smile, Plus, Trash2, Calendar, Sparkles } from 'lucide-react';
import { DiaryEntry } from '../types';

interface PersonalDiaryProps {
  diary: DiaryEntry[];
  setDiary: React.Dispatch<React.SetStateAction<DiaryEntry[]>>;
}

export const PersonalDiary: React.FC<PersonalDiaryProps> = ({ diary, setDiary }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<'😊 Happy' | '🚀 Motivated' | '🧘 Focused' | '😴 Tired' | '🤔 Thoughtful'>('🚀 Motivated');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newEntry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      title,
      content,
      mood
    };

    setDiary(prev => [newEntry, ...prev]);
    setTitle('');
    setContent('');
    setShowAdd(false);
  };

  const deleteEntry = (id: string) => {
    setDiary(prev => prev.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <Smile className="w-3.5 h-3.5 text-amber-400" />
            <span>Personal Journal</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Personal Study Diary</h2>
          <p className="text-slate-300 text-sm mt-1">Record daily study reflections, milestones, and mood tracking.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> New Diary Entry
        </button>
      </div>

      <div className="space-y-4">
        {diary.length === 0 ? (
          <div className="bg-slate-900 border border-amber-500/20 rounded-3xl p-12 text-center text-slate-400">
            <Smile className="w-12 h-12 text-amber-500/30 mx-auto mb-3" />
            <p className="text-base font-semibold text-amber-200">No diary entries written yet</p>
          </div>
        ) : (
          diary.map(entry => (
            <div key={entry.id} className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                    {entry.mood}
                  </span>
                  <span className="text-xs text-slate-300 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> {entry.date}
                  </span>
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="p-2 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-xl font-bold text-white">{entry.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
            </div>
          ))
        )}
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <h3 className="text-xl font-bold text-white">New Diary Entry</h3>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Mood</label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value as any)}
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                >
                  <option value="🚀 Motivated">🚀 Motivated</option>
                  <option value="🧘 Focused">🧘 Focused</option>
                  <option value="😊 Happy">😊 Happy</option>
                  <option value="🤔 Thoughtful">🤔 Thoughtful</option>
                  <option value="😴 Tired">😴 Tired</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Great progress in calculus today"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Journal Thoughts</label>
                <textarea
                  rows={5}
                  placeholder="Write your reflections here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-amber-400 custom-scrollbar"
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
