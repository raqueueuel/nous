export type ArcanaType = 'Major Arcana' | 'Minor Arcana';

export type ThothSuit = 'Wands' | 'Cups' | 'Swords' | 'Disks';

export type ElementType = 'Fire' | 'Water' | 'Air' | 'Earth' | 'Spirit';

export interface ThothCard {
  id: string;
  name: string;
  officialSubtitle?: string;
  number?: number;
  romanNumeral?: string;
  arcana: ArcanaType;
  suit?: ThothSuit;
  rankLabel?: string;
  element: ElementType;
  astrological?: string;
  hebrewLetter?: string;
  qabalahPathOrSephirah: string;
  traditionalSymbolism: string;
  philosophicalInterpretation: string;
  centralThemes: string[];
  reflectionQuestion: string;
}

export type BookCategory =
  | 'Western Philosophy'
  | 'Stoicism'
  | 'Existentialism'
  | 'Eastern Philosophy'
  | 'Hermeticism'
  | 'Thelema'
  | 'Ceremonial Magic'
  | 'Alchemy'
  | 'Mysticism'
  | 'Comparative Religion'
  | 'Psychology and Psychoanalysis'
  | 'Mythology'
  | 'Literature and Spirituality'
  | 'Neoplatonism and Gnosticism'
  | 'Kabbalah and Sufism';

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  publicationDate: string;
  category: BookCategory;
  synopsis: string;
  historicalContext: string;
  themes: string[];
  suggestedStart?: string;
  whyReadToday: string;
  spineTone: 'forest' | 'burgundy' | 'brown' | 'sage' | 'ochre';
}

export interface DailyEncounterRecord {
  date: string; // YYYY-MM-DD
  cardId: string;
  bookId: string;
  isRevealed: boolean;
  revealedAt?: string;
  aiCardInterpretation?: string;
  aiConnectionReflection?: string;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  updatedAt: string;
  cardId?: string;
  bookId?: string;
  dailyReflection: string;
  cardInterpretation: string;
  bookNotes: string;
  questionsAndObservations: string;
}

export interface CompanionMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export type BookStatus = 'unread' | 'reading_list' | 'read';

export type AppView = 'home' | 'oracle' | 'library' | 'journal' | 'archive';
