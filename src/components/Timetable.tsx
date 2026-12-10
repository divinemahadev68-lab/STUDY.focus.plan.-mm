import React, { useState } from 'react';
import { Calendar, Plus, Trash2, Clock, MapPin, BookOpen } from 'lucide-react';
import { TimetableSlot } from '../types';

interface TimetableProps {
  timetable: TimetableSlot[];
  setTimetable: React.Dispatch<React.SetStateAction<TimetableSlot[]>>;
}

export const Timetable: React.FC<TimetableProps> = ({ timetable, setTimetable }) => {
  const [selectedDay, setSelectedDay] = useState<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>('Monday');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTime, setNewTime] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newRoom, setNewRoom] = useState('');

  const days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[] = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject || !newTime) return;

    const newItem: TimetableSlot = {
      id: Date.now().toString(),
      day: selectedDay,
      time: newTime,
      subject: newSubject,
      topic: newTopic || 'General Study',
      room: newRoom || 'Self Study'
    };

    setTimetable(prev => [...prev, newItem]);
    setNewTime('');
    setNewSubject('');
    setNewTopic('');
    setNewRoom('');
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    setTimetable(prev => prev.filter(item => item.id !== id));
  };

  const filteredSlots = timetable.filter(slot => slot.day === selectedDay);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Schedule Planner</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Custom Weekly Timetable</h2>
          <p className="text-slate-300 text-sm mt-1">Organize your classes, study hours, and exam slots day by day.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Time Slot
        </button>
      </div>

      {/* Days Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-5 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all border ${
              selectedDay === day
                ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border-amber-400 text-amber-300 shadow-md shadow-amber-500/10'
                : 'bg-slate-900 border-amber-500/20 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {day}
            <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-slate-800 text-amber-400">
              {timetable.filter(s => s.day === day).length}
            </span>
          </button>
        ))}
      </div>

      {/* Slots List */}
      <div className="space-y-4">
        {filteredSlots.length === 0 ? (
          <div className="bg-slate-900 border border-amber-500/20 rounded-3xl p-12 text-center text-slate-400">
            <Calendar className="w-12 h-12 text-amber-500/30 mx-auto mb-3" />
            <p className="text-base font-semibold text-amber-200">No study slots scheduled for {selectedDay}</p>
            <p className="text-xs text-slate-300 mt-1">Click &quot;Add Time Slot&quot; to plan your classes for this day.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSlots.map(slot => (
              <div
                key={slot.id}
                className="bg-slate-900 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-5 shadow-lg flex items-start justify-between gap-4 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full w-fit">
                    <Clock className="w-3.5 h-3.5" /> {slot.time}
                  </div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-400" /> {slot.subject}
                  </h3>
                  <p className="text-sm text-slate-300 font-medium">{slot.topic}</p>
                  {slot.room && (
                    <p className="text-xs text-slate-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" /> {slot.room}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(slot.id)}
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Slot Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <h3 className="text-xl font-bold text-white">Add Timetable Slot for {selectedDay}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleAddSlot} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Time Slot</label>
                <input
                  type="text"
                  placeholder="e.g. 09:00 AM - 11:00 AM"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Subject Name</label>
                <input
                  type="text"
                  placeholder="e.g. Mathematics / Physics"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Topic / Chapter</label>
                <input
                  type="text"
                  placeholder="e.g. Differential Equations"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Room / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Hall A / Lab 2"
                  value={newRoom}
                  onChange={(e) => setNewRoom(e.target.value)}
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-amber-500/20">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-amber-500/30 text-slate-300 hover:bg-slate-800 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20"
                >
                  Save Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
