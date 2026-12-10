import React, { useState, useEffect } from 'react';
import { TabType, StudyNote, TimetableSlot, TaskItem, Transaction, UdhaarEntry, ShopItem, ShopTransaction, McqQuestion, DiaryEntry, PdfDocument, DictionaryWord } from './types';
import {
  INITIAL_NOTES,
  INITIAL_TIMETABLE,
  INITIAL_TASKS,
  INITIAL_TRANSACTIONS,
  INITIAL_UDHAAR,
  INITIAL_SHOP_ITEMS,
  INITIAL_SHOP_TRANSACTIONS,
  INITIAL_MCQS,
  INITIAL_DIARY,
  INITIAL_PDFS,
  INITIAL_DICTIONARY
} from './data/mockData';

import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HomeDashboard } from './components/HomeDashboard';
import { StudyZone } from './components/StudyZone';
import { Timetable } from './components/Timetable';
import { StudyPlanner } from './components/StudyPlanner';
import { StudyTimer } from './components/StudyTimer';
import { PracticePapers } from './components/PracticePapers';
import { McqTests } from './components/McqTests';
import { Notes } from './components/Notes';
import { DrawingBoard } from './components/DrawingBoard';
import { Calculator } from './components/Calculator';
import { MoneyHisab } from './components/MoneyHisab';
import { ShopLedger } from './components/ShopLedger';
import { UdhaarRegister } from './components/UdhaarRegister';
import { IncomeExpenses } from './components/IncomeExpenses';
import { MonthlyReports } from './components/MonthlyReports';
import { PdfLibrary } from './components/PdfLibrary';
import { PdfLocker } from './components/PdfLocker';
import { GkZone } from './components/GkZone';
import { CareerGuidance } from './components/CareerGuidance';
import { EnglishLearning } from './components/EnglishLearning';
import { DictionaryApp } from './components/DictionaryApp';
import { PersonalDiary } from './components/PersonalDiary';
import { ProfileSettings } from './components/ProfileSettings';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // LocalStorage state initialization
  const [notes, setNotes] = useState<StudyNote[]>(() => {
    const saved = localStorage.getItem('focus_notes');
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  const [timetable, setTimetable] = useState<TimetableSlot[]>(() => {
    const saved = localStorage.getItem('focus_timetable');
    return saved ? JSON.parse(saved) : INITIAL_TIMETABLE;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('focus_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('focus_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [udhaars, setUdhaars] = useState<UdhaarEntry[]>(() => {
    const saved = localStorage.getItem('focus_udhaars');
    return saved ? JSON.parse(saved) : INITIAL_UDHAAR;
  });

  const [shopItems, setShopItems] = useState<ShopItem[]>(() => {
    const saved = localStorage.getItem('focus_shop_items');
    return saved ? JSON.parse(saved) : INITIAL_SHOP_ITEMS;
  });

  const [shopTransactions, setShopTransactions] = useState<ShopTransaction[]>(() => {
    const saved = localStorage.getItem('focus_shop_transactions');
    return saved ? JSON.parse(saved) : INITIAL_SHOP_TRANSACTIONS;
  });

  const [diary, setDiary] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem('focus_diary');
    return saved ? JSON.parse(saved) : INITIAL_DIARY;
  });

  const [mcqs] = useState<McqQuestion[]>(INITIAL_MCQS);
  const [pdfs] = useState<PdfDocument[]>(INITIAL_PDFS);
  const [dictionary] = useState<DictionaryWord[]>(INITIAL_DICTIONARY);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('focus_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('focus_timetable', JSON.stringify(timetable));
  }, [timetable]);

  useEffect(() => {
    localStorage.setItem('focus_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('focus_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('focus_udhaars', JSON.stringify(udhaars));
  }, [udhaars]);

  useEffect(() => {
    localStorage.setItem('focus_shop_items', JSON.stringify(shopItems));
  }, [shopItems]);

  useEffect(() => {
    localStorage.setItem('focus_shop_transactions', JSON.stringify(shopTransactions));
  }, [shopTransactions]);

  useEffect(() => {
    localStorage.setItem('focus_diary', JSON.stringify(diary));
  }, [diary]);

  // Keyboard shortcut for global search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return <HomeDashboard setCurrentTab={setCurrentTab} notes={notes} tasks={tasks} transactions={transactions} timetable={timetable} />;
      case 'study-zone':
        return <StudyZone />;
      case 'timetable':
        return <Timetable timetable={timetable} setTimetable={setTimetable} />;
      case 'planner':
      case 'todos':
        return <StudyPlanner tasks={tasks} setTasks={setTasks} />;
      case 'timer':
        return <StudyTimer />;
      case 'practice-papers':
        return <PracticePapers />;
      case 'mcq-tests':
        return <McqTests mcqs={mcqs} />;
      case 'solutions':
        return <PracticePapers />;
      case 'notes':
        return <Notes notes={notes} setNotes={setNotes} />;
      case 'drawing-board':
        return <DrawingBoard />;
      case 'calculator':
        return <Calculator />;
      case 'money-hisab':
        return <MoneyHisab transactions={transactions} setTransactions={setTransactions} />;
      case 'shop-ledger':
        return <ShopLedger items={shopItems} setItems={setShopItems} shopTransactions={shopTransactions} setShopTransactions={setShopTransactions} />;
      case 'udhaar':
        return <UdhaarRegister udhaars={udhaars} setUdhaars={setUdhaars} />;
      case 'income-expenses':
        return <IncomeExpenses transactions={transactions} />;
      case 'reports':
        return <MonthlyReports transactions={transactions} tasks={tasks} notes={notes} />;
      case 'pdf-library':
        return <PdfLibrary pdfs={pdfs} />;
      case 'pdf-locker':
        return <PdfLocker pdfs={pdfs} />;
      case 'gk-zone':
        return <GkZone />;
      case 'career':
        return <CareerGuidance />;
      case 'english':
        return <EnglishLearning />;
      case 'dictionary':
        return <DictionaryApp dictionary={dictionary} />;
      case 'diary':
        return <PersonalDiary diary={diary} setDiary={setDiary} />;
      case 'settings':
        return <ProfileSettings onResetData={() => localStorage.clear()} />;
      default:
        return <HomeDashboard setCurrentTab={setCurrentTab} notes={notes} tasks={tasks} transactions={transactions} timetable={timetable} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Sidebar */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          setMobileOpen={setMobileOpen}
          onOpenSearch={() => setSearchOpen(true)}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
        />

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
      </div>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        notes={notes}
        tasks={tasks}
        transactions={transactions}
        mcqs={mcqs}
        dictionary={dictionary}
        setCurrentTab={setCurrentTab}
      />
    </div>
  );
}
