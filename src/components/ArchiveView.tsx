import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Feather, Search } from 'lucide-react';
import { BOOK_CATEGORIES, getBookById } from '../data/libraryCatalog';
import { getThothCardById } from '../data/thothDeck';
import { LocaleDictionary } from '../i18n/types';
import { DailyEncounterRecord, JournalEntry } from '../types/nous';
import { formatDisplayDate, getTodayDateKey } from '../utils/storage';
import { BookCoverPlate } from './BookCoverPlate';
import { ThothCardPlate } from './ThothCardPlate';

interface ArchiveViewProps {
  dict: LocaleDictionary;
  history: Record<string, DailyEncounterRecord>;
  journalEntries: JournalEntry[];
  onEditJournalForDate: (date: string) => void;
}

export const ArchiveView: React.FC<ArchiveViewProps> = ({
  dict,
  history,
  journalEntries,
  onEditJournalForDate,
}) => {
  const todayStr = getTodayDateKey();
  const [todayYear, todayMonth] = todayStr.split('-').map(Number);

  const [viewYear, setViewYear] = useState(todayYear);
  const [viewMonth, setViewMonth] = useState(todayMonth - 1); // 0-indexed
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const journalByDate = useMemo(() => {
    const map: Record<string, JournalEntry> = {};
    for (const entry of journalEntries) {
      map[entry.date] = entry;
    }
    return map;
  }, [journalEntries]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ dateKey: string | null; dayNum: number | null }> = [];
    for (let i = 0; i < firstDayOfMonth; i += 1) {
      cells.push({ dateKey: null, dayNum: null });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const dateKey = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ dateKey, dayNum: d });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const monthTitle = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return Object.values(history)
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((rec) => {
        const card = getThothCardById(rec.cardId);
        const book = getBookById(rec.bookId);
        if (categoryFilter !== 'All' && book?.category !== categoryFilter) {
          return false;
        }
        if (!q) return true;
        return (
          rec.date.includes(q) ||
          (card?.name.toLowerCase().includes(q) ?? false) ||
          (book?.title.toLowerCase().includes(q) ?? false) ||
          (book?.author.toLowerCase().includes(q) ?? false)
        );
      });
  }, [history, searchQuery, categoryFilter]);

  const activeEncounter = history[selectedDate];
  const activeCard = activeEncounter ? getThothCardById(activeEncounter.cardId) : undefined;
  const activeBook = activeEncounter ? getBookById(activeEncounter.bookId) : undefined;
  const activeJournal = journalByDate[selectedDate];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <section className="border-b border-[#C5A66A]/20 pb-8 space-y-2">
        <p className="text-xs tracking-[0.22em] uppercase text-[#C5A66A]">
          Chronicle of Encounters
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F3ECDC]">
          {dict.archive.title}
        </h1>
        <p className="text-sm sm:text-base text-[#D6CEBC]/88 max-w-2xl">
          {dict.archive.subtitle}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Calendar Chronicle & Filters (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#192820]/85 nous-frame rounded-sm p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#C5A66A]/18 pb-3">
              <h2 className="font-editorial text-2xl text-[#F3ECDC]">
                {dict.archive.calendarHeading}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={handlePrevMonth}
                  className="p-1.5 text-[#ADB8A6] hover:text-[#C5A66A] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium text-[#E9DFC9] min-w-[115px] text-center">
                  {monthTitle}
                </span>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={handleNextMonth}
                  className="p-1.5 text-[#ADB8A6] hover:text-[#C5A66A] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] uppercase tracking-wider text-[#ADB8A6]">
              <span>Su</span>
              <span>Mo</span>
              <span>Tu</span>
              <span>We</span>
              <span>Th</span>
              <span>Fr</span>
              <span>Sa</span>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((cell, idx) => {
                if (!cell.dateKey || !cell.dayNum) {
                  return <div key={`empty-${idx}`} className="aspect-square" />;
                }
                const hasEncounter = Boolean(history[cell.dateKey]);
                const hasJournal = Boolean(journalByDate[cell.dateKey]);
                const isSelected = cell.dateKey === selectedDate;
                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onClick={() => setSelectedDate(cell.dateKey!)}
                    className={`aspect-square rounded-sm flex flex-col items-center justify-center text-xs tabular-nums border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#C5A66A] text-[#17271F] border-[#C5A66A] font-semibold'
                        : hasEncounter || hasJournal
                          ? 'bg-[#25201C]/80 text-[#F3ECDC] border-[#C5A66A]/35 hover:border-[#C5A66A]'
                          : 'bg-[#121D17]/50 text-[#899681] border-transparent hover:border-[#C5A66A]/20'
                    }`}
                  >
                    <span>{cell.dayNum}</span>
                    {(hasEncounter || hasJournal) && (
                      <span
                        className={`text-[9px] leading-none mt-0.5 ${
                          isSelected ? 'text-[#17271F]' : 'text-[#C5A66A]'
                        }`}
                      >
                        {hasJournal ? '✦' : '•'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-[#ADB8A6]">
              • Daily Encounter recorded · ✦ Includes private Journal entry
            </p>
          </div>

          {/* Search & Browse Past Records */}
          <div className="bg-[#192820]/70 border border-[#C5A66A]/20 rounded-sm p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#F3ECDC]">
              {dict.archive.recordsHeading}
            </h2>

            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#ADB8A6] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by date, card, book, or author..."
                  className="w-full pl-9 pr-3 py-2 bg-[#111B16] border border-[#C5A66A]/28 rounded-sm text-xs text-[#F3ECDC] placeholder-[#899681] focus:outline-none focus:border-[#C5A66A]"
                />
              </div>

              <select
                aria-label="Filter archive by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 bg-[#111B16] border border-[#C5A66A]/28 rounded-sm text-xs text-[#F3ECDC] focus:outline-none focus:border-[#C5A66A]"
              >
                <option value="All">All Traditions</option>
                {BOOK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <ul className="divide-y divide-[#C5A66A]/15 max-h-72 overflow-y-auto">
              {filteredRecords.length === 0 ? (
                <li className="py-4 text-xs text-[#ADB8A6]">
                  No archived encounters match your filter.
                </li>
              ) : (
                filteredRecords.map((rec) => {
                  const c = getThothCardById(rec.cardId);
                  const b = getBookById(rec.bookId);
                  return (
                    <li key={rec.date} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedDate(rec.date)}
                        className={`w-full text-left cursor-pointer ${
                          rec.date === selectedDate ? 'text-[#C5A66A]' : 'text-[#E9DFC9]'
                        }`}
                      >
                        <p className="text-xs font-medium tabular-nums">{rec.date}</p>
                        <p className="text-xs text-[#ADB8A6] truncate">
                          {rec.isRevealed && c ? c.name : 'Unrevealed Card'} ·{' '}
                          {b ? `${b.title} (${b.author})` : ''}
                        </p>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        </div>

        {/* Selected Date Detail Inspector (7 cols) */}
        <section className="lg:col-span-7 bg-[#25201C]/85 nous-frame rounded-sm p-6 sm:p-9 space-y-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C5A66A]/20 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C5A66A] tabular-nums">
                {selectedDate}
              </p>
              <h2 className="font-editorial text-3xl text-[#F3ECDC] mt-1">
                {formatDisplayDate(selectedDate)}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onEditJournalForDate(selectedDate)}
              className="inline-flex items-center gap-1.5 text-xs text-[#C5A66A] hover:underline cursor-pointer"
            >
              <Feather className="w-3.5 h-3.5" />
              <span>{activeJournal ? 'Edit Journal Entry' : 'Write Journal Entry'}</span>
            </button>
          </div>

          {!activeEncounter && !activeJournal ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-editorial italic text-2xl text-[#D6CEBC]">
                No encounter recorded for this date.
              </p>
              <p className="text-xs text-[#ADB8A6]">
                Select a highlighted date on the calendar or write a retrospective reflection in the Journal.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {activeEncounter && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Card Record */}
                  <div className="space-y-3">
                    <h3 className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                      Thoth Tarot Draw
                    </h3>
                    {activeEncounter.isRevealed && activeCard ? (
                      <div className="flex items-start gap-4">
                        <div className="w-24 aspect-[3/4.3] shrink-0">
                          <ThothCardPlate card={activeCard} compact />
                        </div>
                        <div className="space-y-1">
                          <p className="font-editorial text-xl text-[#F3ECDC]">
                            {activeCard.name}
                          </p>
                          <p className="text-xs text-[#ADB8A6]">
                            {activeCard.arcana} · {activeCard.element}
                          </p>
                          <p className="text-xs text-[#D6CEBC]/85 leading-relaxed pt-1">
                            {activeCard.philosophicalInterpretation}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm italic text-[#ADB8A6]">
                        Card remained sealed on this date.
                      </p>
                    )}
                  </div>

                  {/* Book Record */}
                  {activeBook && (
                    <div className="space-y-3">
                      <h3 className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                        Recommended Volume
                      </h3>
                      <div className="flex items-start gap-4">
                        <div className="shrink-0">
                          <BookCoverPlate book={activeBook} size="sm" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-editorial text-xl text-[#F3ECDC]">
                            {activeBook.title}
                          </p>
                          <p className="text-xs text-[#ADB8A6]">
                            {activeBook.author} · {activeBook.publicationDate}
                          </p>
                          <p className="text-xs text-[#D6CEBC]/85 leading-relaxed pt-1">
                            {activeBook.synopsis}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeEncounter?.aiConnectionReflection && (
                <div className="pt-5 border-t border-[#C5A66A]/18 space-y-2">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                    Saved Philosophical Connection (AI)
                  </h3>
                  <p className="text-sm text-[#E9DFC9]/90 leading-relaxed whitespace-pre-line">
                    {activeEncounter.aiConnectionReflection}
                  </p>
                </div>
              )}

              {activeJournal && (
                <div className="pt-5 border-t border-[#C5A66A]/18 space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                    Private Journal Entry
                  </h3>
                  {activeJournal.dailyReflection && (
                    <p className="text-sm text-[#E9DFC9]/92 leading-relaxed whitespace-pre-line">
                      {activeJournal.dailyReflection}
                    </p>
                  )}
                  {activeJournal.cardInterpretation && (
                    <p className="text-xs text-[#D6CEBC]">
                      <span className="text-[#C5A66A]">Card Note:</span>{' '}
                      {activeJournal.cardInterpretation}
                    </p>
                  )}
                  {activeJournal.bookNotes && (
                    <p className="text-xs text-[#D6CEBC]">
                      <span className="text-[#C5A66A]">Book Note:</span> {activeJournal.bookNotes}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
