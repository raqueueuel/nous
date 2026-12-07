/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchiveView } from './components/ArchiveView';
import { CompanionDrawer } from './components/CompanionDrawer';
import { HomeView } from './components/HomeView';
import { JournalView } from './components/JournalView';
import { LibraryView } from './components/LibraryView';
import { OracleView } from './components/OracleView';
import { TopNav } from './components/TopNav';
import { WelcomeScreen } from './components/WelcomeScreen';
import { getBookById, LIBRARY_CATALOG } from './data/libraryCatalog';
import { getThothCardById, THOTH_DECK } from './data/thothDeck';
import { getDictionary } from './i18n';
import { fetchCardInterpretation, fetchDailyConnection } from './services/geminiApi';
import {
  AppView,
  BookStatus,
  CompanionMessage,
  DailyEncounterRecord,
  JournalEntry,
  LibraryBook,
  ThothCard,
} from './types/nous';
import {
  ensureTodayEncounter,
  getTodayDateKey,
  loadBookStatuses,
  loadCompanionHistory,
  loadDailyHistory,
  loadHasEntered,
  loadJournalEntries,
  loadReaderName,
  saveBookStatuses,
  saveCompanionHistory,
  saveDailyHistory,
  saveHasEntered,
  saveJournalEntries,
  saveReaderName,
} from './utils/storage';

export default function App() {
  const dict = useMemo(() => getDictionary('en'), []);

  const [hasEntered, setHasEntered] = useState<boolean>(() => loadHasEntered());
  const [readerName, setReaderName] = useState<string>(() => loadReaderName());
  const [activeView, setActiveView] = useState<AppView>('home');

  const [history, setHistory] = useState<Record<string, DailyEncounterRecord>>(() => {
    const initial = loadDailyHistory();
    return ensureTodayEncounter(initial).history;
  });

  const [bookStatuses, setBookStatuses] = useState<Record<string, BookStatus>>(() =>
    loadBookStatuses()
  );
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() =>
    loadJournalEntries()
  );
  const [journalInitialDate, setJournalInitialDate] = useState<string | undefined>(undefined);

  const [companionOpen, setCompanionOpen] = useState(false);
  const [companionMessages, setCompanionMessages] = useState<CompanionMessage[]>(() =>
    loadCompanionHistory()
  );
  const [companionPrompt, setCompanionPrompt] = useState<string | null>(null);
  const [companionFocusCard, setCompanionFocusCard] = useState<ThothCard | undefined>(undefined);
  const [companionFocusBook, setCompanionFocusBook] = useState<LibraryBook | undefined>(undefined);

  const [isInterpretingCard, setIsInterpretingCard] = useState(false);
  const [cardInterpretError, setCardInterpretError] = useState<string | null>(null);
  const [isGeneratingConnection, setIsGeneratingConnection] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const todayKey = getTodayDateKey();
  const todayEncounter = useMemo(() => {
    return history[todayKey] ?? ensureTodayEncounter(history).todayRecord;
  }, [history, todayKey]);

  const todayCard = useMemo(
    () => getThothCardById(todayEncounter.cardId) ?? THOTH_DECK[0],
    [todayEncounter.cardId]
  );

  const todayBook = useMemo(
    () => getBookById(todayEncounter.bookId) ?? LIBRARY_CATALOG[0],
    [todayEncounter.bookId]
  );

  const updateTodayRecord = useCallback(
    (patch: Partial<DailyEncounterRecord>) => {
      setHistory((prev) => {
        const current = prev[todayKey] ?? todayEncounter;
        const next = {
          ...prev,
          [todayKey]: { ...current, ...patch },
        };
        saveDailyHistory(next);
        return next;
      });
    },
    [todayKey, todayEncounter]
  );

  const generateCardReading = useCallback(async () => {
    setIsInterpretingCard(true);
    setCardInterpretError(null);
    try {
      const interpretation = await fetchCardInterpretation(todayCard);
      updateTodayRecord({ aiCardInterpretation: interpretation });
    } catch (err) {
      setCardInterpretError(
        err instanceof Error ? err.message : 'Unable to generate card interpretation.'
      );
    } finally {
      setIsInterpretingCard(false);
    }
  }, [todayCard, updateTodayRecord]);

  const generateConnectionSynthesis = useCallback(async () => {
    setIsGeneratingConnection(true);
    setConnectionError(null);
    try {
      const reflection = await fetchDailyConnection(todayCard, todayBook);
      updateTodayRecord({ aiConnectionReflection: reflection });
    } catch (err) {
      setConnectionError(
        err instanceof Error ? err.message : 'Unable to generate daily reflection.'
      );
    } finally {
      setIsGeneratingConnection(false);
    }
  }, [todayCard, todayBook, updateTodayRecord]);

  const handleRevealCard = useCallback(() => {
    if (todayEncounter.isRevealed) return;
    updateTodayRecord({
      isRevealed: true,
      revealedAt: new Date().toISOString(),
    });
    if (!todayEncounter.aiCardInterpretation) {
      void generateCardReading();
    }
    if (!todayEncounter.aiConnectionReflection) {
      void generateConnectionSynthesis();
    }
  }, [
    todayEncounter.isRevealed,
    todayEncounter.aiCardInterpretation,
    todayEncounter.aiConnectionReflection,
    updateTodayRecord,
    generateCardReading,
    generateConnectionSynthesis,
  ]);

  // If user reloads after revealing today's card, ensure AI insights exist if not yet cached
  useEffect(() => {
    if (!hasEntered || !todayEncounter.isRevealed) return;
    if (!todayEncounter.aiCardInterpretation && !isInterpretingCard && !cardInterpretError) {
      void generateCardReading();
    }
    if (!todayEncounter.aiConnectionReflection && !isGeneratingConnection && !connectionError) {
      void generateConnectionSynthesis();
    }
    // Only trigger when entering or revealing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasEntered, todayEncounter.isRevealed]);

  const handleEnterLibrary = (name: string) => {
    saveReaderName(name);
    setReaderName(name.trim());
    saveHasEntered(true);
    setHasEntered(true);
  };

  const handleToggleBookStatus = (bookId: string, nextStatus: BookStatus) => {
    setBookStatuses((prev) => {
      const next = { ...prev, [bookId]: nextStatus };
      saveBookStatuses(next);
      return next;
    });
  };

  const handleSaveJournalEntry = (entry: JournalEntry) => {
    setJournalEntries((prev) => {
      const existsIndex = prev.findIndex((e) => e.id === entry.id || e.date === entry.date);
      const next =
        existsIndex >= 0
          ? prev.map((item, idx) => (idx === existsIndex ? entry : item))
          : [entry, ...prev];
      saveJournalEntries(next);
      return next;
    });
  };

  const handleDeleteJournalEntry = (entryId: string) => {
    setJournalEntries((prev) => {
      const next = prev.filter((e) => e.id !== entryId);
      saveJournalEntries(next);
      return next;
    });
  };

  const handleUpdateCompanionMessages = (next: CompanionMessage[]) => {
    setCompanionMessages(next);
    saveCompanionHistory(next);
  };

  const openCompanion = (opts?: { card?: ThothCard; book?: LibraryBook; prompt?: string }) => {
    setCompanionFocusCard(opts?.card ?? (todayEncounter.isRevealed ? todayCard : undefined));
    setCompanionFocusBook(opts?.book ?? todayBook);
    setCompanionPrompt(opts?.prompt ?? null);
    setCompanionOpen(true);
  };

  if (!hasEntered) {
    return (
      <WelcomeScreen
        dict={dict}
        initialName={readerName}
        onEnter={handleEnterLibrary}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-14 md:pb-0">
      <TopNav
        dict={dict}
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCompanion={() => openCompanion()}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            dict={dict}
            readerName={readerName}
            encounter={todayEncounter}
            card={todayCard}
            book={todayBook}
            bookStatus={bookStatuses[todayBook.id] ?? 'unread'}
            isInterpretingCard={isInterpretingCard}
            cardInterpretError={cardInterpretError}
            isGeneratingConnection={isGeneratingConnection}
            connectionError={connectionError}
            onRevealCard={handleRevealCard}
            onRetryCardInterpretation={() => void generateCardReading()}
            onRetryConnection={() => void generateConnectionSynthesis()}
            onToggleBookStatus={handleToggleBookStatus}
            onOpenJournal={() => {
              setJournalInitialDate(todayKey);
              setActiveView('journal');
            }}
            onOpenCompanionWithContext={(prompt) => openCompanion({ prompt })}
          />
        )}

        {activeView === 'oracle' && (
          <OracleView
            dict={dict}
            todayEncounter={todayEncounter}
            todayCard={todayCard}
            onRevealToday={handleRevealCard}
            onConsultCard={(card) =>
              openCompanion({
                card,
                prompt: `Explain the Qabalistic and philosophical symbolism of ${card.name} in the Thoth Tarot.`,
              })
            }
          />
        )}

        {activeView === 'library' && (
          <LibraryView
            dict={dict}
            bookStatuses={bookStatuses}
            onToggleStatus={handleToggleBookStatus}
            onConsultBook={(book) =>
              openCompanion({
                book,
                prompt: `Discuss the core philosophical ideas and historical context of "${book.title}" by ${book.author}.`,
              })
            }
          />
        )}

        {activeView === 'journal' && (
          <JournalView
            dict={dict}
            entries={journalEntries}
            history={history}
            initialDate={journalInitialDate}
            onSaveEntry={handleSaveJournalEntry}
            onDeleteEntry={handleDeleteJournalEntry}
          />
        )}

        {activeView === 'archive' && (
          <ArchiveView
            dict={dict}
            history={history}
            journalEntries={journalEntries}
            onEditJournalForDate={(date) => {
              setJournalInitialDate(date);
              setActiveView('journal');
            }}
          />
        )}
      </main>

      {/* Quiet Manuscript Footer */}
      <footer className="border-t border-[#C5A66A]/18 bg-[#111B16]/80 py-7 px-4 sm:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#ADB8A6]">
          <p className="font-editorial italic text-base text-[#C5A66A]">
            {dict.brand.name} — {dict.brand.motto}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setHasEntered(false)}
              className="hover:text-[#E9DFC9] transition-colors cursor-pointer"
            >
              Revisit Welcome Vestibule
            </button>
            <span aria-hidden="true">·</span>
            <span>Thoth Tarot & Curated Philosophy</span>
          </div>
        </div>
      </footer>

      <CompanionDrawer
        dict={dict}
        isOpen={companionOpen}
        messages={companionMessages}
        activeCard={companionFocusCard}
        activeBook={companionFocusBook}
        pendingPrompt={companionPrompt}
        onConsumePendingPrompt={() => setCompanionPrompt(null)}
        onUpdateMessages={handleUpdateCompanionMessages}
        onClose={() => setCompanionOpen(false)}
      />
    </div>
  );
}
