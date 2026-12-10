export type TabType =
  | 'home'
  | 'study-zone'
  | 'timetable'
  | 'planner'
  | 'timer'
  | 'practice-papers'
  | 'mcq-tests'
  | 'solutions'
  | 'notes'
  | 'drawing-board'
  | 'calculator'
  | 'money-hisab'
  | 'shop-ledger'
  | 'udhaar'
  | 'income-expenses'
  | 'reports'
  | 'pdf-library'
  | 'pdf-locker'
  | 'gk-zone'
  | 'career'
  | 'english'
  | 'dictionary'
  | 'todos'
  | 'diary'
  | 'settings';

export interface StudyNote {
  id: string;
  title: string;
  subject: string;
  content: string;
  tags: string[];
  date: string;
  pinned?: boolean;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  time: string;
  subject: string;
  topic: string;
  room?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  dueDate: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  note?: string;
}

export interface UdhaarEntry {
  id: string;
  personName: string;
  amount: number;
  type: 'given' | 'taken'; // given = they owe me, taken = I owe them
  phone?: string;
  date: string;
  dueDate?: string;
  status: 'pending' | 'settled';
  notes?: string;
}

export interface ShopItem {
  id: string;
  itemName: string;
  category: string;
  stockQty: number;
  unitPrice: number;
  sellingPrice: number;
}

export interface ShopTransaction {
  id: string;
  itemId: string;
  itemName: string;
  qty: number;
  totalAmount: number;
  type: 'sale' | 'purchase';
  date: string;
  customerName?: string;
}

export interface McqQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
}

export interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: '😊 Happy' | '🚀 Motivated' | '🧘 Focused' | '😴 Tired' | '🤔 Thoughtful';
}

export interface PdfDocument {
  id: string;
  title: string;
  subject: string;
  size: string;
  pages: number;
  dateAdded: string;
  isLocked?: boolean;
  fileUrl?: string;
  contentSnippet?: string;
}

export interface DictionaryWord {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  synonyms: string[];
}
