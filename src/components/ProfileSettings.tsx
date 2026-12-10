import React from 'react';
import { Settings, Sparkles, Download, Upload, Trash2 } from 'lucide-react';

interface ProfileSettingsProps {
  onResetData: () => void;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ onResetData }) => {
  const exportData = () => {
    const data = {
      notes: localStorage.getItem('focus_notes'),
      timetable: localStorage.getItem('focus_timetable'),
      tasks: localStorage.getItem('focus_tasks'),
      transactions: localStorage.getItem('focus_transactions'),
      udhaars: localStorage.getItem('focus_udhaars'),
      shopItems: localStorage.getItem('focus_shop_items'),
      shopTransactions: localStorage.getItem('focus_shop_transactions'),
      diary: localStorage.getItem('focus_diary'),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'focus-study-plan-backup.json';
    link.click();
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Settings className="w-3.5 h-3.5 text-amber-400" />
            <span>Preferences</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Profile & App Settings</h2>
          <p className="text-slate-300 text-sm">Manage theme customization, data backups, and local storage state.</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white">Theme & Branding</h3>
            <p className="text-xs text-slate-300">Active Theme: Black & Premium Golden</p>
          </div>
          <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-xs font-bold">
            PRO EDITION
          </span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-amber-500/20 rounded-2xl">
            <div>
              <h4 className="font-bold text-white text-sm">Export Data Backup (JSON)</h4>
              <p className="text-xs text-slate-300">Download a complete backup of all your notes, timetable, tasks and financial ledger.</p>
            </div>
            <button
              onClick={exportData}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-xs shadow-lg"
            >
              <Download className="w-4 h-4" /> Export
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-amber-500/20 rounded-2xl">
            <div>
              <h4 className="font-bold text-white text-sm">Reset All Local Data</h4>
              <p className="text-xs text-slate-300">Clear local storage and restore default professional templates.</p>
            </div>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to reset all data to default?')) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 font-bold text-xs"
            >
              <Trash2 className="w-4 h-4" /> Reset Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
