import React, { useState } from 'react';
import {
  BookOpen,
  Bookmark,
  Check,
  Compass,
  Feather,
  MessageSquareQuote,
  RefreshCw,
} from 'lucide-react';
import { LocaleDictionary } from '../i18n/types';
import {
  BookStatus,
  DailyEncounterRecord,
  LibraryBook,
  ThothCard,
} from '../types/nous';
import { formatDisplayDate } from '../utils/storage';
import { BookCoverPlate } from './BookCoverPlate';
import { DailyTarotFlipCard } from './ThothCardPlate';

const ASTROLABE_SEAL = '/src/assets/images/nous_astrolabe_seal_1796663736298.jpg';

interface HomeViewProps {
  dict: LocaleDictionary;
  readerName: string;
  encounter: DailyEncounterRecord;
  card: ThothCard;
  book: LibraryBook;
  bookStatus: BookStatus;
  isInterpretingCard: boolean;
  cardInterpretError: string | null;
  isGeneratingConnection: boolean;
  connectionError: string | null;
  onRevealCard: () => void;
  onRetryCardInterpretation: () => void;
  onRetryConnection: () => void;
  onToggleBookStatus: (bookId: string, nextStatus: BookStatus) => void;
  onOpenJournal: () => void;
  onOpenCompanionWithContext: (prompt?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  dict,
  readerName,
  encounter,
  card,
  book,
  bookStatus,
  isInterpretingCard,
  cardInterpretError,
  isGeneratingConnection,
  connectionError,
  onRevealCard,
  onRetryCardInterpretation,
  onRetryConnection,
  onToggleBookStatus,
  onOpenJournal,
  onOpenCompanionWithContext,
}) => {
  const [sealImgError, setSealImgError] = useState(false);
  const displayName = readerName.trim() || dict.home.defaultReaderName;
  const formattedDate = formatDisplayDate(encounter.date);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-16">
      {/* Editorial Header / Daily Salutation */}
      <section className="border-b border-[#C5A66A]/20 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C5A66A] tabular-nums">
              {formattedDate}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F3ECDC] tracking-tight text-balance">
              {dict.home.greetingPrefix} {displayName}.
            </h1>
            <p className="text-base text-[#D6CEBC]/90 leading-relaxed max-w-prose">
              {dict.home.introSentence}
            </p>
          </div>
          <p className="font-editorial italic text-xl sm:text-2xl text-[#C5A66A] shrink-0">
            {dict.brand.motto}
          </p>
        </div>
      </section>

      {/* Primary Two-Column Encounter: Today's Card & Today's Book */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Column 1: Today's Thoth Tarot (5 cols) */}
        <div className="lg:col-span-5 bg-[#1B2A22]/75 nous-frame rounded-sm p-6 sm:p-8 space-y-7">
          <div className="flex items-baseline justify-between border-b border-[#C5A66A]/18 pb-3">
            <h2 className="font-editorial text-2xl font-medium text-[#F3ECDC]">
              {dict.home.dailyCardSection}
            </h2>
            <span className="text-xs tracking-[0.16em] uppercase text-[#ADB8A6]">
              {encounter.isRevealed ? card.arcana : 'Sealed'}
            </span>
          </div>

          <DailyTarotFlipCard
            card={card}
            isRevealed={encounter.isRevealed}
            onReveal={onRevealCard}
          />

          {!encounter.isRevealed ? (
            <div className="text-center space-y-4 pt-1">
              <p className="text-sm text-[#D6CEBC]/85 leading-relaxed max-w-xs mx-auto">
                {dict.home.cardUnrevealedHint}
              </p>
              <button
                type="button"
                onClick={onRevealCard}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#C5A66A] text-[#17271F] text-sm font-medium rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4" />
                <span>{dict.home.revealCardAction}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6 pt-2">
              <p className="text-xs text-[#ADB8A6] leading-relaxed">
                {dict.home.cardRevealedNotice}
              </p>

              {/* Verified Correspondences Definition Grid */}
              <dl className="divide-y divide-[#C5A66A]/15 border-y border-[#C5A66A]/15 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#ADB8A6]">Element</dt>
                  <dd className="text-[#F3ECDC] text-right">{card.element}</dd>
                </div>
                {card.astrological && (
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#ADB8A6]">Astrology</dt>
                    <dd className="text-[#F3ECDC] text-right">{card.astrological}</dd>
                  </div>
                )}
                {card.hebrewLetter && (
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#ADB8A6]">Hebrew Letter</dt>
                    <dd className="text-[#F3ECDC] text-right">{card.hebrewLetter}</dd>
                  </div>
                )}
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#ADB8A6] shrink-0">Qabalah</dt>
                  <dd className="text-[#F3ECDC] text-right">{card.qabalahPathOrSephirah}</dd>
                </div>
              </dl>

              {/* Curated Archival Symbolism */}
              <div className="space-y-2">
                <h3 className="text-xs tracking-[0.18em] uppercase text-[#C5A66A]">
                  Verified Thoth Symbolism
                </h3>
                <p className="text-sm text-[#E9DFC9]/90 leading-relaxed">
                  {card.traditionalSymbolism}
                </p>
                <p className="text-xs text-[#ADB8A6] pt-1">
                  {card.centralThemes.join(' · ')}
                </p>
              </div>

              {/* AI-Generated Card Interpretation (Clearly Separated) */}
              <div className="pt-4 border-t border-[#C5A66A]/20 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs tracking-[0.18em] uppercase text-[#C5A66A]">
                    Contemplative Reading (AI)
                  </h3>
                  <button
                    type="button"
                    onClick={onRetryCardInterpretation}
                    disabled={isInterpretingCard}
                    className="inline-flex items-center gap-1.5 text-xs text-[#ADB8A6] hover:text-[#C5A66A] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isInterpretingCard ? 'animate-spin' : ''}`} />
                    <span>{encounter.aiCardInterpretation ? 'Refresh' : 'Generate'}</span>
                  </button>
                </div>

                {isInterpretingCard && !encounter.aiCardInterpretation && (
                  <div className="space-y-2 py-2" aria-live="polite">
                    <div className="h-3.5 bg-[#C5A66A]/15 rounded-sm w-full animate-pulse" />
                    <div className="h-3.5 bg-[#C5A66A]/15 rounded-sm w-11/12 animate-pulse" />
                    <div className="h-3.5 bg-[#C5A66A]/15 rounded-sm w-4/5 animate-pulse" />
                  </div>
                )}

                {cardInterpretError && (
                  <div className="p-3.5 bg-[#632F39]/30 border border-[#C5A66A]/30 rounded-sm text-xs text-[#F3ECDC] space-y-2">
                    <p>{cardInterpretError}</p>
                    <button
                      type="button"
                      onClick={onRetryCardInterpretation}
                      className="underline text-[#C5A66A] hover:text-[#D9BD84] cursor-pointer"
                    >
                      Try again
                    </button>
                  </div>
                )}

                {encounter.aiCardInterpretation && (
                  <div className="text-sm text-[#E9DFC9]/95 leading-relaxed whitespace-pre-line">
                    {encounter.aiCardInterpretation}
                  </div>
                )}

                <div className="pt-2">
                  <p className="font-editorial italic text-lg text-[#D9BD84]">
                    “{card.reflectionQuestion}”
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Today's Recommended Volume (7 cols) */}
        <div className="lg:col-span-7 parchment-plate nous-frame rounded-sm p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#25201C]/15 pb-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#25201C]">
              {dict.home.dailyBookSection}
            </h2>
            <span className="text-xs tracking-[0.16em] uppercase text-[#632F39] font-medium">
              {book.category}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-start">
            <div className="sm:col-span-5 flex justify-center sm:justify-start">
              <BookCoverPlate book={book} size="lg" />
            </div>

            <div className="sm:col-span-7 space-y-4">
              <div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#25201C] leading-tight text-balance">
                  {book.title}
                </h3>
                <p className="text-sm text-[#4B4036] mt-1.5 font-medium">
                  {book.author} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">{book.publicationDate}</span>
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-[#25201C]/90 leading-relaxed">
                {book.synopsis}
              </p>

              <p className="text-xs text-[#594B3F] leading-relaxed">
                {book.themes.join(' · ')}
              </p>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onToggleBookStatus(book.id, bookStatus === 'read' ? 'unread' : 'read')
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                    bookStatus === 'read'
                      ? 'bg-[#17271F] text-[#F3ECDC] border-[#17271F]'
                      : 'bg-transparent text-[#25201C] border-[#25201C]/35 hover:border-[#25201C]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {bookStatus === 'read' ? dict.library.markedRead : dict.library.markAsRead}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onToggleBookStatus(
                      book.id,
                      bookStatus === 'reading_list' ? 'unread' : 'reading_list'
                    )
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                    bookStatus === 'reading_list'
                      ? 'bg-[#632F39] text-[#F3ECDC] border-[#632F39]'
                      : 'bg-transparent text-[#25201C] border-[#25201C]/35 hover:border-[#25201C]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>
                    {bookStatus === 'reading_list'
                      ? dict.library.savedForLater
                      : dict.library.saveForLater}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Historical Context & Reading Guidance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#25201C]/15 text-sm">
            <div className="space-y-1.5">
              <h4 className="text-xs tracking-[0.16em] uppercase text-[#632F39] font-semibold">
                Historical Context
              </h4>
              <p className="text-[#25201C]/88 leading-relaxed">{book.historicalContext}</p>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-xs tracking-[0.16em] uppercase text-[#632F39] font-semibold">
                Why Read It Today
              </h4>
              <p className="text-[#25201C]/88 leading-relaxed">{book.whyReadToday}</p>
              {book.suggestedStart && (
                <p className="text-xs text-[#4B4036] pt-1">
                  <span className="font-semibold">Suggested Entry:</span> {book.suggestedStart}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#25201C]/15 text-xs">
            <button
              type="button"
              onClick={onOpenJournal}
              className="inline-flex items-center gap-1.5 font-medium text-[#17271F] hover:text-[#632F39] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Feather className="w-3.5 h-3.5" />
              <span>{dict.home.openInJournal}</span>
            </button>
            <span className="text-[#25201C]/30" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenCompanionWithContext(
                  `Tell me about the historical significance of "${book.title}" by ${book.author} and its key philosophical concepts.`
                )
              }
              className="inline-flex items-center gap-1.5 font-medium text-[#17271F] hover:text-[#632F39] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Explore this Volume with Companion</span>
            </button>
          </div>
        </div>
      </section>

      {/* The Connection — Daily Philosophical Synthesis */}
      <section className="bg-[#25201C]/88 nous-frame rounded-sm p-7 sm:p-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Editorial Seal & Attribution Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border border-[#C5A66A]/35 bg-[#17271F]">
              {!sealImgError ? (
                <img
                  src={ASTROLABE_SEAL}
                  alt="Antique brass celestial astrolabe seal"
                  referrerPolicy="no-referrer"
                  onError={() => setSealImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-editorial text-xl text-[#C5A66A]">
                  NOÛS
                </div>
              )}
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C5A66A]">
                Daily Synthesis
              </p>
              <h2 className="font-editorial text-3xl font-medium text-[#F3ECDC] mt-1 text-balance">
                {dict.home.connectionSection}
              </h2>
            </div>

            <p className="text-xs text-[#ADB8A6] leading-relaxed">
              {dict.home.connectionDisclaimer}
            </p>

            {encounter.isRevealed && (
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onRetryConnection}
                  disabled={isGeneratingConnection}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#C5A66A]/40 text-xs font-medium text-[#E9DFC9] rounded-sm hover:border-[#C5A66A] hover:text-[#C5A66A] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isGeneratingConnection ? 'animate-spin' : ''}`}
                  />
                  <span>
                    {encounter.aiConnectionReflection
                      ? 'Re-examine Connection'
                      : dict.home.generateConnection}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenCompanionWithContext(
                      `Let us reflect together on today's pairing: ${card.name} and "${book.title}" by ${book.author}.`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#17271F] border border-[#C5A66A]/35 text-xs font-medium text-[#C5A66A] rounded-sm hover:bg-[#1E3328] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>{dict.home.discussWithCompanion}</span>
                </button>
              </div>
            )}
          </div>

          {/* Essay Prose Column */}
          <div className="lg:col-span-8 lg:pl-8">
            {!encounter.isRevealed ? (
              <div className="py-6 space-y-3 max-w-prose">
                <p className="font-editorial italic text-2xl text-[#E9DFC9]/85">
                  Reveal today’s Thoth Tarot plate above to unlock the philosophical dialogue between the card and “{book.title}.”
                </p>
                <p className="text-sm text-[#ADB8A6]">
                  Intentional unveiling preserves the quiet rhythm of daily contemplation.
                </p>
              </div>
            ) : isGeneratingConnection && !encounter.aiConnectionReflection ? (
              <div className="space-y-3 py-4 max-w-prose" aria-live="polite">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C5A66A]">
                  Composing philosophical reflection...
                </p>
                <div className="h-4 bg-[#C5A66A]/15 rounded-sm w-full animate-pulse" />
                <div className="h-4 bg-[#C5A66A]/15 rounded-sm w-11/12 animate-pulse" />
                <div className="h-4 bg-[#C5A66A]/15 rounded-sm w-10/12 animate-pulse" />
                <div className="h-4 bg-[#C5A66A]/15 rounded-sm w-3/4 animate-pulse" />
              </div>
            ) : connectionError ? (
              <div className="p-4 bg-[#632F39]/30 border border-[#C5A66A]/30 rounded-sm text-sm text-[#F3ECDC] space-y-2 max-w-prose">
                <p>{connectionError}</p>
                <button
                  type="button"
                  onClick={onRetryConnection}
                  className="underline text-[#C5A66A] hover:text-[#D9BD84] cursor-pointer"
                >
                  Generate reflection
                </button>
              </div>
            ) : encounter.aiConnectionReflection ? (
              <div className="max-w-prose space-y-4">
                <div className="text-xs tracking-[0.16em] uppercase text-[#ADB8A6]">
                  {card.name} <span aria-hidden="true">·</span> {book.title} ({book.author})
                </div>
                <div className="editorial-drop-cap text-base text-[#E9DFC9]/95 leading-[1.8] whitespace-pre-line">
                  {encounter.aiConnectionReflection}
                </div>
              </div>
            ) : (
              <div className="py-4 space-y-4 max-w-prose">
                <p className="text-sm text-[#D6CEBC]">
                  Today’s card has been revealed. Generate a contemplative reflection exploring the dialogue between {card.name} and {book.author}’s {book.title}.
                </p>
                <button
                  type="button"
                  onClick={onRetryConnection}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C5A66A] text-[#17271F] text-xs font-semibold rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer"
                >
                  <span>{dict.home.generateConnection}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
