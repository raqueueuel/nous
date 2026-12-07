import { drawRandomThothCard } from '../data/thothDeck';
import { getBookById, selectDailyBook } from '../data/libraryCatalog';
import {
  BookCategory,
  BookStatus,
  CompanionMessage,
  DailyEncounterRecord,
  JournalEntry,
} from '../types/nous';

const STORAGE_KEYS = {
  ONBOARDED: 'nous_has_entered_v1',
  READER_NAME: 'nous_reader_name_v1',
  DAILY_HISTORY: 'nous_daily_history_v1',
  BOOK_STATUS: 'nous_book_statuses_v1',
  JOURNAL: 'nous_journal_entries_v1',
  COMPANION_CHAT: 'nous_companion_history_v1',
} as const;

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function loadHasEntered(): boolean {
  return safeReadJson<boolean>(STORAGE_KEYS.ONBOARDED, false);
}

export function saveHasEntered(entered: boolean): void {
  safeWriteJson(STORAGE_KEYS.ONBOARDED, entered);
}

export function loadReaderName(): string {
  return safeReadJson<string>(STORAGE_KEYS.READER_NAME, '');
}

export function saveReaderName(name: string): void {
  safeWriteJson(STORAGE_KEYS.READER_NAME, name.trim());
}

export function loadDailyHistory(): Record<string, DailyEncounterRecord> {
  return safeReadJson<Record<string, DailyEncounterRecord>>(STORAGE_KEYS.DAILY_HISTORY, {});
}

export function saveDailyHistory(history: Record<string, DailyEncounterRecord>): void {
  safeWriteJson(STORAGE_KEYS.DAILY_HISTORY, history);
}

/**
 * Ensures today has an anchored daily card and daily recommended book,
 * persisted immediately so refreshing never alters the daily draw.
 */
export function ensureTodayEncounter(
  existingHistory: Record<string, DailyEncounterRecord>
): { history: Record<string, DailyEncounterRecord>; todayRecord: DailyEncounterRecord } {
  const today = getTodayDateKey();
  if (existingHistory[today]) {
    return { history: existingHistory, todayRecord: existingHistory[today] };
  }

  const sortedDates = Object.keys(existingHistory).sort();
  const recentRecords = sortedDates.slice(-14).map((d) => existingHistory[d]);
  const recentCardIds = recentRecords.map((r) => r.cardId);
  const recentBookIds = sortedDates.slice(-30).map((d) => existingHistory[d].bookId);
  const recentCategories = recentRecords
    .map((r) => getBookById(r.bookId)?.category)
    .filter((c): c is BookCategory => Boolean(c));

  const card = drawRandomThothCard(recentCardIds);
  const book = selectDailyBook(today, recentBookIds, recentCategories);

  const todayRecord: DailyEncounterRecord = {
    date: today,
    cardId: card.id,
    bookId: book.id,
    isRevealed: false,
  };

  const updated = {
    ...existingHistory,
    [today]: todayRecord,
  };
  saveDailyHistory(updated);

  return { history: updated, todayRecord };
}

export function loadBookStatuses(): Record<string, BookStatus> {
  return safeReadJson<Record<string, BookStatus>>(STORAGE_KEYS.BOOK_STATUS, {});
}

export function saveBookStatuses(statuses: Record<string, BookStatus>): void {
  safeWriteJson(STORAGE_KEYS.BOOK_STATUS, statuses);
}

export function loadJournalEntries(): JournalEntry[] {
  return safeReadJson<JournalEntry[]>(STORAGE_KEYS.JOURNAL, []);
}

export function saveJournalEntries(entries: JournalEntry[]): void {
  safeWriteJson(STORAGE_KEYS.JOURNAL, entries);
}

export function loadCompanionHistory(): CompanionMessage[] {
  return safeReadJson<CompanionMessage[]>(STORAGE_KEYS.COMPANION_CHAT, []);
}

export function saveCompanionHistory(messages: CompanionMessage[]): void {
  safeWriteJson(STORAGE_KEYS.COMPANION_CHAT, messages.slice(-40));
}
