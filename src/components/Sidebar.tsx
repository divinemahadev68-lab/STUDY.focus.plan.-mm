import React from 'react';
import { TabType } from '../types';
import {
  Home,
  BookOpen,
  Calendar,
  CheckSquare,
  Clock,
  FileText,
  HelpCircle,
  BookMarked,
  Edit3,
  Calculator as CalcIcon,
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  BarChart2,
  Folder,
  Lock,
  Globe,
  Compass,
  Book,
  Search,
  CheckCircle2,
  Smile,
  Settings,
  X
} from 'lucide-react';

interface SidebarProps {
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

interface NavItem {
  id: TabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Dashboard', icon: Home, group: 'Main' },
  { id: 'study-zone', label: 'Study Zone', icon: BookOpen, group: 'Study' },
  { id: 'timetable', label: 'Timetable', icon: Calendar, group: 'Study' },
  { id: 'planner', label: 'Study Planner', icon: CheckSquare, group: 'Study' },
  { id: 'timer', label: 'Study Timer', icon: Clock, group: 'Study' },
  { id: 'practice-papers', label: 'Practice Papers', icon: FileText, group: 'Practice' },
  { id: 'mcq-tests', label: 'MCQ Tests', icon: HelpCircle, group: 'Practice' },
  { id: 'solutions', label: 'Answer Solutions', icon: CheckCircle2, group: 'Practice' },
  { id: 'notes', label: 'Study Notes', icon: BookMarked, group: 'Resources' },
  { id: 'drawing-board', label: 'Drawing Board', icon: Edit3, group: 'Resources' },
  { id: 'calculator', label: 'Calculator', icon: CalcIcon, group: 'Tools' },
  { id: 'money-hisab', label: 'Money Hisab', icon: DollarSign, group: 'Finance' },
  { id: 'shop-ledger', label: 'Shop Ledger', icon: ShoppingBag, group: 'Finance' },
  { id: 'udhaar', label: 'Udhaar Register', icon: Users, group: 'Finance' },
  { id: 'income-expenses', label: 'Income & Expenses', icon: TrendingUp, group: 'Finance' },
  { id: 'reports', label: 'Monthly Reports', icon: BarChart2, group: 'Finance' },
  { id: 'pdf-library', label: 'PDF Library', icon: Folder, group: 'Documents' },
  { id: 'pdf-locker', label: 'PDF Locker (PIN)', icon: Lock, group: 'Documents' },
  { id: 'gk-zone', label: 'GK Zone', icon: Globe, group: 'Knowledge' },
  { id: 'career', label: 'Career Guidance', icon: Compass, group: 'Knowledge' },
  { id: 'english', label: 'English Learning', icon: Book, group: 'Knowledge' },
  { id: 'dictionary', label: 'Dictionary', icon: Search, group: 'Knowledge' },
  { id: 'todos', label: 'To-Do List', icon: CheckSquare, group: 'Productivity' },
  { id: 'diary', label: 'Personal Diary', icon: Smile, group: 'Productivity' },
  { id: 'settings', label: 'Profile & Settings', icon: Settings, group: 'System' },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, mobileOpen, setMobileOpen }) => {
  const groups = Array.from(new Set(NAV_ITEMS.map((item) => item.group)));

  const content = (
    <div className="flex flex-col h-full bg-slate-950 border-r border-amber-500/20 text-slate-200">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-amber-500/20 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950 font-bold text-xl">
            FS
          </div>
          <div>
            <h1 className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 tracking-wide">
              FOCUS STUDY
            </h1>
            <p className="text-xs text-amber-300/70 uppercase tracking-widest font-medium">Professional Hub</p>
          </div>
        </div>
        {mobileOpen && (
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden p-2 text-amber-400 hover:bg-amber-500/10 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 custom-scrollbar">
        {groups.map((group) => (
          <div key={group}>
            <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-amber-400/60">
              {group}
            </div>
            <div className="space-y-1">
              {NAV_ITEMS.filter((item) => item.group === group).map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-amber-300 border border-amber-500/30 shadow-md shadow-amber-500/10'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-amber-200'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-r-full" />
                    )}
                    <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-amber-300'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-amber-500/20 bg-slate-900/40 text-xs text-slate-400 text-center">
        <p className="text-amber-200/80 font-medium">Focus Study Plan v3.5</p>
        <p className="text-slate-300 mt-0.5">Black & Gold Edition</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 h-screen sticky top-0 shrink-0 z-30">
        {content}
      </aside>

      {/* Mobile Sidebar Modal/Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 h-full bg-slate-950 shadow-2xl z-10 flex flex-col">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
