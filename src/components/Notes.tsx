import React, { useState } from 'react';
import { BookMarked, Plus, Trash2, Pin, Tag, Sparkles } from 'lucide-react';
import { StudyNote } from '../types';

interface NotesProps {
  notes: StudyNote[];
  setNotes: React.Dispatch<React.SetStateAction<StudyNote[]>>;
}

export const Notes: React.FC<NotesProps> = ({ notes, setNotes }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Physics');
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('Important');

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newNote: StudyNote = {
      id: Date.now().toString(),
      title,
      subject,
      content,
      tags: tagInput.split(',').map(t => t.trim()).filter(Boolean),
      date: new Date().toISOString().split('T')[0],
      pinned: false
    };

    setNotes(prev => [newNote, ...prev]);
    setTitle('');
    setContent('');
    setShowAdd(false);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const togglePin = (id: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <BookMarked className="w-3.5 h-3.5 text-amber-400" />
            <span>Knowledge Vault</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Study Notes & Summaries</h2>
          <p className="text-slate-300 text-sm mt-1">Organize class notes, formulas, concepts, and revision summaries.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Create Note
        </button>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {notes.length === 0 ? (
          <div className="col-span-full bg-slate-900 border border-amber-500/20 rounded-3xl p-12 text-center text-slate-400">
            <BookMarked className="w-12 h-12 text-amber-500/30 mx-auto mb-3" />
            <p className="text-base font-semibold text-amber-200">No notes saved yet</p>
          </div>
        ) : (
          notes.map(note => (
            <div
              key={note.id}
              className={`bg-slate-900 border rounded-3xl p-6 shadow-xl flex flex-col justify-between gap-6 transition-all ${
                note.pinned ? 'border-amber-400 bg-gradient-to-br from-amber-500/5 to-transparent' : 'border-amber-500/20 hover:border-amber-400/50'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                    {note.subject}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => togglePin(note.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        note.pinned ? 'bg-amber-500 border-amber-400 text-slate-950' : 'border-amber-500/30 text-slate-400 hover:text-amber-300'
                      }`}
                      title={note.pinned ? 'Unpin Note' : 'Pin Note'}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white">{note.title}</h3>
                <p className="text-sm text-slate-300 line-clamp-4 leading-relaxed">{note.content}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-amber-500/20 text-xs">
                <div className="flex flex-wrap gap-1">
                  {note.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-950 border border-amber-500/20 text-amber-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="text-slate-300">{note.date}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Note Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <h3 className="text-xl font-bold text-white">Create New Study Note</h3>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleAddNote} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Note Title</label>
                <input
                  type="text"
                  placeholder="e.g. Maxwell Equations & Applications"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                >
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Note Content</label>
                <textarea
                  rows={5}
                  placeholder="Write formulas, core definitions or summary points..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-amber-400 custom-scrollbar"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Tags (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Physics, Quantum, Exam"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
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
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
