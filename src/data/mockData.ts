import {
  StudyNote,
  TimetableSlot,
  TaskItem,
  Transaction,
  UdhaarEntry,
  ShopItem,
  ShopTransaction,
  McqQuestion,
  DiaryEntry,
  PdfDocument,
  DictionaryWord
} from '../types';

export const INITIAL_NOTES: StudyNote[] = [
  {
    id: '1',
    title: 'Quantum Mechanics & Wave Functions',
    subject: 'Physics',
    content: 'Schrödinger equation forms the foundation of wave mechanics. Key concepts include operators, eigenvalues, and normalization of wavefunctions in 1D potential wells.',
    tags: ['Physics', 'Quantum', 'Important'],
    date: '2026-12-08',
    pinned: true,
  },
  {
    id: '2',
    title: 'Organic Reaction Mechanisms: SN1 vs SN2',
    subject: 'Chemistry',
    content: 'SN1 reactions proceed via carbocation intermediates with racemization. SN2 reactions occur in a single concerted step with complete stereochemical inversion.',
    tags: ['Chemistry', 'Organic'],
    date: '2026-12-07',
    pinned: true,
  },
  {
    id: '3',
    title: 'Calculus: Integration by Parts & Series',
    subject: 'Mathematics',
    content: 'Formula: integral of u dv = uv - integral of v du. Use LIATE rule (Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential) for choosing u.',
    tags: ['Math', 'Calculus'],
    date: '2026-12-05',
  }
];

export const INITIAL_TIMETABLE: TimetableSlot[] = [
  { id: '1', day: 'Monday', time: '08:00 AM - 10:00 AM', subject: 'Mathematics', topic: 'Advanced Calculus & Differential Equations', room: 'Hall A' },
  { id: '2', day: 'Monday', time: '10:30 AM - 12:30 PM', subject: 'Physics', topic: 'Electromagnetism & Maxwell Equations', room: 'Lab 2' },
  { id: '3', day: 'Tuesday', time: '09:00 AM - 11:00 AM', subject: 'Computer Science', topic: 'Data Structures & Algorithms (Trees & Graphs)', room: 'Lab 4' },
  { id: '4', day: 'Wednesday', time: '08:00 AM - 10:00 AM', subject: 'Chemistry', topic: 'Thermodynamics & Chemical Kinetics', room: 'Room 301' },
  { id: '5', day: 'Thursday', time: '10:00 AM - 12:00 PM', subject: 'English', topic: 'Technical Writing & Advanced Grammar', room: 'Room 102' },
  { id: '6', day: 'Friday', time: '09:00 AM - 01:00 PM', subject: 'General Practice', topic: 'Mock Test & Previous Year Papers', room: 'Exam Hall' },
];

export const INITIAL_TASKS: TaskItem[] = [
  { id: '1', title: 'Complete Physics Chapter 4 Numerical Problems', category: 'Physics', priority: 'High', completed: false, dueDate: '2026-12-12' },
  { id: '2', title: 'Revise Organic Chemistry Reaction Roadmap', category: 'Chemistry', priority: 'High', completed: true, dueDate: '2026-12-10' },
  { id: '3', title: 'Solve 50 Calculus MCQs on Integration', category: 'Mathematics', priority: 'Medium', completed: false, dueDate: '2026-12-13' },
  { id: '4', title: 'Read Editorial section for English Vocabulary', category: 'English', priority: 'Low', completed: false, dueDate: '2026-12-11' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', title: 'Monthly Pocket Money / Allowance', amount: 5000, type: 'income', category: 'Allowance', date: '2026-12-01', note: 'From parents' },
  { id: '2', title: 'Calculus & Physics Textbooks', amount: 850, type: 'expense', category: 'Books', date: '2026-12-03', note: 'Semester 1 reference books' },
  { id: '3', title: 'Stationery & Notebooks', amount: 250, type: 'expense', category: 'Stationery', date: '2026-12-05', note: 'Highlighters & pens' },
  { id: '4', title: 'Online Course Subscription', amount: 1200, type: 'expense', category: 'Education', date: '2026-12-06', note: 'Advanced DSA Masterclass' },
];

export const INITIAL_UDHAAR: UdhaarEntry[] = [
  { id: '1', personName: 'Rahul Sharma', amount: 500, type: 'given', phone: '+91 9876543210', date: '2026-11-28', dueDate: '2026-12-15', status: 'pending', notes: 'Lent for canteen lunch' },
  { id: '2', personName: 'Amit Verma', amount: 1200, type: 'taken', phone: '+91 9123456789', date: '2026-12-02', dueDate: '2026-12-20', status: 'pending', notes: 'Borrowed for library printing' },
];

export const INITIAL_SHOP_ITEMS: ShopItem[] = [
  { id: '1', itemName: 'Spiral Notebook (200 pages)', category: 'Stationery', stockQty: 45, unitPrice: 60, sellingPrice: 90 },
  { id: '2', itemName: 'Gel Pen Set (Black/Blue/Red)', category: 'Stationery', stockQty: 120, unitPrice: 40, sellingPrice: 75 },
  { id: '3', itemName: 'Scientific Calculator fx-991ES', category: 'Electronics', stockQty: 12, unitPrice: 850, sellingPrice: 1250 },
  { id: '4', itemName: 'Sticky Notes Neon Pack', category: 'Stationery', stockQty: 60, unitPrice: 25, sellingPrice: 50 },
];

export const INITIAL_SHOP_TRANSACTIONS: ShopTransaction[] = [
  { id: '1', itemId: '1', itemName: 'Spiral Notebook (200 pages)', qty: 3, totalAmount: 270, type: 'sale', date: '2026-12-08', customerName: 'Sneha Gupta' },
  { id: '2', itemId: '3', itemName: 'Scientific Calculator fx-991ES', qty: 1, totalAmount: 1250, type: 'sale', date: '2026-12-09', customerName: 'Karan Patel' },
];

export const INITIAL_MCQS: McqQuestion[] = [
  {
    id: 1,
    subject: 'Physics',
    question: 'What is the SI unit of magnetic flux?',
    options: ['Tesla', 'Weber', 'Gauss', 'Farad'],
    correctAnswer: 1,
    explanation: 'The SI unit of magnetic flux is the Weber (Wb), whereas magnetic flux density is measured in Tesla (T).'
  },
  {
    id: 2,
    subject: 'Chemistry',
    question: 'Which of the following has the highest electronegativity?',
    options: ['Oxygen', 'Fluorine', 'Nitrogen', 'Chlorine'],
    correctAnswer: 1,
    explanation: 'Fluorine is the most electronegative element on the Pauling scale with a value of 4.0.'
  },
  {
    id: 3,
    subject: 'Mathematics',
    question: 'What is the derivative of ln(sin x) with respect to x?',
    options: ['cot x', 'tan x', 'cosec x', 'sec x'],
    correctAnswer: 0,
    explanation: 'Using chain rule: d/dx(ln(sin x)) = (1/sin x) * cos x = cot x.'
  },
  {
    id: 4,
    subject: 'General Knowledge',
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Saturn', 'Mars', 'Jupiter'],
    correctAnswer: 2,
    explanation: 'Mars is called the Red Planet because of iron oxide (rust) prevalent on its surface.'
  }
];

export const INITIAL_DIARY: DiaryEntry[] = [
  {
    id: '1',
    date: '2026-12-09',
    title: 'Productive Day of Problem Solving',
    content: 'Finished calculus integrals and physics wave equations. Felt really focused during the afternoon pomodoro sessions. Evening walk refreshed my mind.',
    mood: '🚀 Motivated'
  },
  {
    id: '2',
    date: '2026-12-08',
    title: 'Starting the Week Strong',
    content: 'Set up my timetable and organized my notes. Ready to tackle the upcoming mock tests.',
    mood: '🧘 Focused'
  }
];

export const INITIAL_PDFS: PdfDocument[] = [
  {
    id: '1',
    title: 'Complete Physics Formula Handbook 2026',
    subject: 'Physics',
    size: '4.2 MB',
    pages: 48,
    dateAdded: '2026-12-01',
    isLocked: false,
    contentSnippet: 'Comprehensive summary of mechanics, thermodynamics, electromagnetism, optics, and modern physics.'
  },
  {
    id: '2',
    title: 'Organic Chemistry Named Reactions QuickSheet',
    subject: 'Chemistry',
    size: '2.8 MB',
    pages: 24,
    dateAdded: '2026-12-03',
    isLocked: false,
    contentSnippet: 'Aldol condensation, Cannizzaro, Grignard synthesis, Diels-Alder reaction mechanisms and reagents.'
  },
  {
    id: '3',
    title: 'Confidential Study Strategy & Exam Vault',
    subject: 'Secret / Personal',
    size: '1.5 MB',
    pages: 12,
    dateAdded: '2026-12-05',
    isLocked: true,
    contentSnippet: 'Password protected strategies, personal targets, and scholarship reference notes.'
  }
];

export const INITIAL_DICTIONARY: DictionaryWord[] = [
  {
    word: 'Resilience',
    phonetic: '/rɪˈzɪliəns/',
    partOfSpeech: 'noun',
    definition: 'The capacity to recover quickly from difficulties; toughness.',
    example: 'Her resilience and determination helped her secure top rank in the national examination.',
    synonyms: ['fortitude', 'adaptability', 'perseverance', 'buoyancy']
  },
  {
    word: 'Meticulous',
    phonetic: '/məˈtɪkjələs/',
    partOfSpeech: 'adjective',
    definition: 'Showing great attention to detail; very careful and precise.',
    example: 'He kept meticulous records of all his study hours and expenditure in his ledger.',
    synonyms: ['thorough', 'diligent', 'scrupulous', 'rigorous']
  },
  {
    word: 'Pragmatic',
    phonetic: '/præɡˈmætɪk/',
    partOfSpeech: 'adjective',
    definition: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.',
    example: 'A pragmatic approach to time management ensures you never burn out before exams.',
    synonyms: ['realistic', 'practical', 'sensible', 'down-to-earth']
  }
];

export const GK_FACTS = [
  { title: 'Speed of Light', category: 'Physics', desc: 'Light travels at approximately 299,792 kilometers per second in a vacuum.' },
  { title: 'Human Brain Capacity', category: 'Biology', desc: 'The human brain is estimated to hold around 2.5 petabytes of electronic data equivalent.' },
  { title: 'Pyramid of Giza', category: 'History', desc: 'The Great Pyramid of Giza was the tallest man-made structure in the world for over 3,800 years.' },
  { title: 'Fibonacci Sequence in Nature', category: 'Mathematics', desc: 'Sunflower seeds, pinecones, and shell spirals often follow the Fibonacci growth sequence.' },
];

export const CAREER_GUIDE_ITEMS = [
  {
    title: 'Software Engineering & AI Systems',
    stream: 'Engineering / Tech',
    roadmap: 'Master Data Structures & Algorithms, build full-stack web/mobile apps, learn system design and AI integration.',
    topExams: 'JEE Advanced, GATE, GRE, LeetCode Contests',
    salary: 'High Growth & Global Demand'
  },
  {
    title: 'Medical Sciences & Biotechnology',
    stream: 'Healthcare / Science',
    roadmap: 'Rigorous study of Human Anatomy, Biochemistry, Pharmacology, and clinical diagnostics.',
    topExams: 'NEET-UG, NEET-PG, USMLE, AIIMS Entrance',
    salary: 'Noble Profession with Lifelong Stability'
  },
  {
    title: 'Civil Services & Public Administration',
    stream: 'Government & Governance',
    roadmap: 'Deep understanding of Polity, Economics, History, International Relations, and ethical leadership.',
    topExams: 'UPSC CSE (IAS/IPS), State PSC, IFS',
    salary: 'Unmatched Leadership & Societal Impact'
  },
  {
    title: 'Financial Engineering & Investment Banking',
    stream: 'Commerce / Finance',
    roadmap: 'Master financial modeling, corporate finance, quantitative statistics, and market analysis.',
    topExams: 'CFA, CA, FRM, CAT (IIMs)',
    salary: 'Lucrative Corporate Careers'
  }
];

export const ENGLISH_IDIOMS = [
  { idiom: 'Burning the midnight oil', meaning: 'Working or studying late into the night.' },
  { idiom: 'A blessing in disguise', meaning: 'A good thing that seemed bad at first.' },
  { idiom: 'Hit the books', meaning: 'To start studying intensively.' },
  { idiom: 'Bite the bullet', meaning: 'To get a difficult task over with because it is inevitable.' },
  { idiom: 'Ace up one\'s sleeve', meaning: 'A secret advantage or resource kept in reserve.' }
];
