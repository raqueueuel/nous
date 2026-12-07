import { BookCategory, LibraryBook } from '../types/nous';
import { LIBRARY_BOOKS_PART_1 } from './libraryBooksPart1';
import { LIBRARY_BOOKS_PART_2 } from './libraryBooksPart2';

export const BOOK_CATEGORIES: BookCategory[] = [
  'Western Philosophy',
  'Stoicism',
  'Existentialism',
  'Eastern Philosophy',
  'Hermeticism',
  'Thelema',
  'Ceremonial Magic',
  'Alchemy',
  'Mysticism',
  'Comparative Religion',
  'Psychology and Psychoanalysis',
  'Mythology',
  'Literature and Spirituality',
  'Neoplatonism and Gnosticism',
  'Kabbalah and Sufism',
];

export const LIBRARY_CATALOG: LibraryBook[] = [
  ...LIBRARY_BOOKS_PART_1,
  ...LIBRARY_BOOKS_PART_2,
];

export function getBookById(id: string): LibraryBook | undefined {
  return LIBRARY_CATALOG.find((book) => book.id === id);
}

/**
 * Selects today's book avoiding recently recommended books and rotating
 * smoothly across all 15 intellectual traditions.
 */
export function selectDailyBook(
  dateStr: string,
  recentBookIds: string[],
  recentCategories: BookCategory[]
): LibraryBook {
  const recentIdSet = new Set(recentBookIds.slice(-30));
  const recentCatSet = new Set(recentCategories.slice(-4));

  // Prefer categories not seen in the last 4 days and books not seen in the last 30 days
  let candidates = LIBRARY_CATALOG.filter(
    (b) => !recentIdSet.has(b.id) && !recentCatSet.has(b.category)
  );
  if (candidates.length === 0) {
    candidates = LIBRARY_CATALOG.filter((b) => !recentIdSet.has(b.id));
  }
  if (candidates.length === 0) {
    candidates = LIBRARY_CATALOG;
  }

  // Deterministic hash combined with date so each calendar day lands smoothly
  let hash = 0;
  for (let i = 0; i < dateStr.length; i += 1) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  const index = hash % candidates.length;
  return candidates[index];
}
