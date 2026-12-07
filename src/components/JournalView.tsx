import React, { useEffect, useState } from 'react';
import { Calendar, Check, Lock, Plus, Trash2 } from 'lucide-react';
import { getBookById } from '../data/libraryCatalog';
import { getThothCardById } from '../data/thothDeck';
import { LocaleDictionary } from '../i18n/types';
import { DailyEncounterRecord, JournalEntry } from '../types/nous';
import { formatDisplayDate, getTodayDateKey } from '../utils/storage';

interface JournalViewProps {
  dict: LocaleDictionary;
  entries: JournalEntry[];
  history: Record<string, DailyEncounterRecord>;
  initialDate?: string;
  onSaveEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (entryId: string) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  dict,
  entries,
  history,
  initialDate,
  onSaveEntry,
  onDeleteEntry,
}) => {
  const today = getTodayDateKey();
  const [selectedDate, setSelectedDate] = useState(initialDate || today);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dailyReflection, setDailyReflection] = useState('');
  const [cardInterpretation, setCardInterpretation] = useState('');
  const [bookNotes, setBookNotes] = useState('');
  const [questionsAndObservations, setQuestionsAndObservations] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Sync form fields when selectedDate changes
  useEffect(() => {
    const existing = entries.find((e) => e.date === selectedDate);
    if (existing) {
      setEditingId(existing.id);
      setDailyReflection(existing.dailyReflection);
      setCardInterpretation(existing.cardInterpretation);
      setBookNotes(existing.bookNotes);
      setQuestionsAndObservations(existing.questionsAndObservations);
    } else {
      setEditingId(null);
      setDailyReflection('');
      setCardInterpretation('');
      setBookNotes('');
      setQuestionsAndObservations('');
    }
    setSavedNotice(false);
    setConfirmDeleteId(null);
  }, [selectedDate, entries]);

  useEffect(() => {
    if (initialDate) {
      setSelectedDate(initialDate);
    }
  }, [initialDate]);

  const encounterForDate = history[selectedDate];
  const linkedCard = encounterForDate ? getThothCardById(encounterForDate.cardId) : undefined;
  const linkedBook = encounterForDate ? getBookById(encounterForDate.bookId) : undefined;

  const handlePromptClick = (promptText: string) => {
    setDailyReflection((prev) => {
      const prefix = prev.trim() ? `${prev.trim()}\n\n` : '';
      return `${prefix}${promptText}\n`;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const entry: JournalEntry = {
      id: editingId || `journal-${selectedDate}-${Date.now()}`,
      date: selectedDate,
      updatedAt: now,
      cardId: linkedCard?.id,
      bookId: linkedBook?.id,
      dailyReflection: dailyReflection.trim(),
      cardInterpretation: cardInterpretation.trim(),
      bookNotes: bookNotes.trim(),
      questionsAndObservations: questionsAndObservations.trim(),
    };
    onSaveEntry(entry);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  const sortedEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <section className="border-b border-[#C5A66A]/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.22em] uppercase text-[#C5A66A]">
            Personal Contemplative Notebook
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F3ECDC]">
            {dict.journal.title}
          </h1>
          <p className="text-sm sm:text-base text-[#D6CEBC]/88 max-w-2xl">
            {dict.journal.subtitle}
          </p>
        </div>

        <p className="inline-flex items-center gap-2 text-xs text-[#ADB8A6]">
          <Lock className="w-3.5 h-3.5 text-[#C5A66A]" />
          <span>{dict.journal.privacyNote}</span>
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sidebar: Saved Entries & Date Selector */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#192820]/85 nous-frame rounded-sm p-5 space-y-4">
            <label htmlFor="journal-date-picker" className="block text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
              Select Entry Date
            </label>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#ADB8A6]" />
              <input
                id="journal-date-picker"
                type="date"
                max={today}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value || today)}
                className="flex-1 px-3 py-2 bg-[#111B16] border border-[#C5A66A]/28 rounded-sm text-sm text-[#F3ECDC] tabular-nums focus:outline-none focus:border-[#C5A66A]"
              />
            </div>

            {selectedDate !== today && (
              <button
                type="button"
                onClick={() => setSelectedDate(today)}
                className="inline-flex items-center gap-1.5 text-xs text-[#C5A66A] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Jump to Today ({today})</span>
              </button>
            )}
          </div>

          <div className="bg-[#192820]/70 border border-[#C5A66A]/20 rounded-sm p-5 space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#C5A66A]/15 pb-2.5">
              <h2 className="font-editorial text-xl text-[#F3ECDC]">Saved Entries</h2>
              <span className="text-xs text-[#ADB8A6] tabular-nums">{sortedEntries.length}</span>
            </div>

            {sortedEntries.length === 0 ? (
              <p className="text-xs text-[#ADB8A6] leading-relaxed py-2">
                Your notebook is waiting. Save your first contemplation on the right to begin building your private archive.
              </p>
            ) : (
              <ul className="divide-y divide-[#C5A66A]/12 max-h-[420px] overflow-y-auto">
                {sortedEntries.map((entry) => {
                  const isSelected = entry.date === selectedDate;
                  const c = entry.cardId ? getThothCardById(entry.cardId) : undefined;
                  return (
                    <li key={entry.id} className="py-3 first:pt-1 last:pb-1">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedDate(entry.date)}
                          className={`text-left flex-1 cursor-pointer group ${
                            isSelected ? 'text-[#C5A66A]' : 'text-[#E9DFC9]'
                          }`}
                        >
                          <p className="text-xs font-medium tabular-nums group-hover:text-[#C5A66A]">
                            {entry.date}
                            {c ? ` · ${c.name}` : ''}
                          </p>
                          <p className="text-xs text-[#ADB8A6] line-clamp-2 mt-1">
                            {entry.dailyReflection ||
                              entry.cardInterpretation ||
                              entry.bookNotes ||
                              entry.questionsAndObservations ||
                              'Recorded note'}
                          </p>
                        </button>

                        {confirmDeleteId === entry.id ? (
                          <div className="flex items-center gap-1.5 text-[11px] shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteEntry(entry.id);
                                setConfirmDeleteId(null);
                              }}
                              className="text-[#F3ECDC] bg-[#632F39] px-2 py-1 rounded-sm cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[#ADB8A6] px-1.5 py-1 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Delete entry for ${entry.date}`}
                            onClick={() => setConfirmDeleteId(entry.id)}
                            className="p-1.5 text-[#ADB8A6] hover:text-[#E9DFC9] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        {/* Main Parchment Notebook Form */}
        <section className="lg:col-span-8 parchment-plate nous-frame rounded-sm p-6 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-[#25201C]/15 pb-4 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#632F39] font-semibold tabular-nums">
                  {formatDisplayDate(selectedDate)}
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#25201C] mt-1">
                  {editingId ? 'Edit Reflection' : 'New Contemplative Entry'}
                </h2>
              </div>

              {(linkedCard || linkedBook) && (
                <p className="text-xs text-[#4B4036]">
                  {linkedCard ? linkedCard.name : ''}
                  {linkedCard && linkedBook ? ' · ' : ''}
                  {linkedBook ? linkedBook.title : ''}
                </p>
              )}
            </div>

            {/* Optional Prompts */}
            <div className="space-y-2">
              <p className="text-xs tracking-[0.14em] uppercase text-[#632F39] font-semibold">
                {dict.journal.promptsHeading} (click to insert)
              </p>
              <div className="flex flex-wrap gap-2">
                {dict.journal.prompts.map((promptText) => (
                  <button
                    key={promptText}
                    type="button"
                    onClick={() => handlePromptClick(promptText)}
                    className="text-left text-xs px-3 py-1.5 bg-[#25201C]/8 hover:bg-[#25201C]/14 text-[#25201C] border border-[#25201C]/20 rounded-sm transition-colors cursor-pointer"
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="daily-reflection"
                className="block text-xs tracking-[0.14em] uppercase text-[#4B4036] font-semibold mb-1.5"
              >
                Daily Reflections
              </label>
              <textarea
                id="daily-reflection"
                rows={5}
                value={dailyReflection}
                onChange={(e) => setDailyReflection(e.target.value)}
                placeholder="Write freely on what stood out in your thinking or experience today..."
                className="w-full p-3.5 bg-[#FAF6EC]/85 border border-[#25201C]/25 rounded-sm text-sm text-[#25201C] placeholder-[#6E6153] leading-relaxed focus:outline-none focus:border-[#632F39]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="card-notes"
                  className="block text-xs tracking-[0.14em] uppercase text-[#4B4036] font-semibold mb-1.5"
                >
                  Tarot Card Interpretation
                </label>
                <textarea
                  id="card-notes"
                  rows={4}
                  value={cardInterpretation}
                  onChange={(e) => setCardInterpretation(e.target.value)}
                  placeholder={
                    linkedCard
                      ? `Personal reading of ${linkedCard.name}...`
                      : 'Record your own interpretation of today’s symbol...'
                  }
                  className="w-full p-3.5 bg-[#FAF6EC]/85 border border-[#25201C]/25 rounded-sm text-sm text-[#25201C] placeholder-[#6E6153] leading-relaxed focus:outline-none focus:border-[#632F39]"
                />
              </div>

              <div>
                <label
                  htmlFor="book-notes"
                  className="block text-xs tracking-[0.14em] uppercase text-[#4B4036] font-semibold mb-1.5"
                >
                  Book Notes
                </label>
                <textarea
                  id="book-notes"
                  rows={4}
                  value={bookNotes}
                  onChange={(e) => setBookNotes(e.target.value)}
                  placeholder={
                    linkedBook
                      ? `Notes on "${linkedBook.title}"...`
                      : 'Capture arguments, ideas, or chapters to revisit...'
                  }
                  className="w-full p-3.5 bg-[#FAF6EC]/85 border border-[#25201C]/25 rounded-sm text-sm text-[#25201C] placeholder-[#6E6153] leading-relaxed focus:outline-none focus:border-[#632F39]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="questions-notes"
                className="block text-xs tracking-[0.14em] uppercase text-[#4B4036] font-semibold mb-1.5"
              >
                Questions & Observations
              </label>
              <textarea
                id="questions-notes"
                rows={3}
                value={questionsAndObservations}
                onChange={(e) => setQuestionsAndObservations(e.target.value)}
                placeholder="Open questions to carry into tomorrow or explore with the Companion..."
                className="w-full p-3.5 bg-[#FAF6EC]/85 border border-[#25201C]/25 rounded-sm text-sm text-[#25201C] placeholder-[#6E6153] leading-relaxed focus:outline-none focus:border-[#632F39]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#25201C]/15">
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#17271F] text-[#F3ECDC] text-xs font-semibold tracking-wide rounded-sm hover:bg-[#22382D] transition-colors cursor-pointer"
                >
                  {dict.journal.saveEntry}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteEntry(editingId);
                      setDailyReflection('');
                      setCardInterpretation('');
                      setBookNotes('');
                      setQuestionsAndObservations('');
                      setEditingId(null);
                    }}
                    className="px-4 py-2.5 border border-[#632F39]/45 text-[#632F39] text-xs font-medium rounded-sm hover:bg-[#632F39]/10 transition-colors cursor-pointer"
                  >
                    {dict.journal.deleteEntry}
                  </button>
                )}
              </div>

              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#17271F]">
                  <Check className="w-4 h-4" />
                  <span>Entry saved privately to this device</span>
                </span>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};
