import React, { useMemo, useState } from 'react';
import { MessageSquareQuote, Search, Shuffle, X } from 'lucide-react';
import { THOTH_DECK, drawRandomThothCard } from '../data/thothDeck';
import { LocaleDictionary } from '../i18n/types';
import { fetchCardInterpretation } from '../services/geminiApi';
import { DailyEncounterRecord, ThothCard } from '../types/nous';
import { ThothCardPlate } from './ThothCardPlate';

interface OracleViewProps {
  dict: LocaleDictionary;
  todayEncounter: DailyEncounterRecord;
  todayCard: ThothCard;
  onRevealToday: () => void;
  onConsultCard: (card: ThothCard) => void;
}

type FilterTab = 'All' | 'Major Arcana' | 'Wands' | 'Cups' | 'Swords' | 'Disks';

export const OracleView: React.FC<OracleViewProps> = ({
  dict,
  todayEncounter,
  todayCard,
  onRevealToday,
  onConsultCard,
}) => {
  const [filterTab, setFilterTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [studyCard, setStudyCard] = useState<ThothCard | null>(null);
  const [studyReading, setStudyReading] = useState<string | null>(null);
  const [isReadingStudy, setIsReadingStudy] = useState(false);
  const [studyError, setStudyError] = useState<string | null>(null);
  const [inspectedCard, setInspectedCard] = useState<ThothCard | null>(null);

  const filteredDeck = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return THOTH_DECK.filter((card) => {
      if (filterTab === 'Major Arcana' && card.arcana !== 'Major Arcana') return false;
      if (
        filterTab !== 'All' &&
        filterTab !== 'Major Arcana' &&
        card.suit !== filterTab
      ) {
        return false;
      }
      if (!q) return true;
      return (
        card.name.toLowerCase().includes(q) ||
        (card.officialSubtitle?.toLowerCase().includes(q) ?? false) ||
        (card.hebrewLetter?.toLowerCase().includes(q) ?? false) ||
        (card.astrological?.toLowerCase().includes(q) ?? false) ||
        card.qabalahPathOrSephirah.toLowerCase().includes(q)
      );
    });
  }, [filterTab, searchQuery]);

  const handleStudyShuffle = () => {
    const exclude = studyCard ? [studyCard.id, todayCard.id] : [todayCard.id];
    const drawn = drawRandomThothCard(exclude);
    setStudyCard(drawn);
    setStudyReading(null);
    setStudyError(null);
  };

  const handleInterpretStudyCard = async (card: ThothCard) => {
    setIsReadingStudy(true);
    setStudyError(null);
    try {
      const text = await fetchCardInterpretation(card);
      setStudyReading(text);
    } catch (err) {
      setStudyError(
        err instanceof Error ? err.message : 'Unable to generate card interpretation.'
      );
    } finally {
      setIsReadingStudy(false);
    }
  };

  const tabs: FilterTab[] = ['All', 'Major Arcana', 'Wands', 'Cups', 'Swords', 'Disks'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-14">
      {/* Header */}
      <section className="border-b border-[#C5A66A]/20 pb-8 space-y-3">
        <p className="text-xs tracking-[0.22em] uppercase text-[#C5A66A]">
          Complete 78-Card Deck
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F3ECDC]">
          {dict.oracle.title}
        </h1>
        <p className="text-sm sm:text-base text-[#D6CEBC]/88 max-w-2xl leading-relaxed">
          {dict.oracle.subtitle}
        </p>
      </section>

      {/* Top Grid: Today's Anchored Card vs. Optional Contemplative Study Shuffle */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Anchored Daily Card */}
        <div className="bg-[#1B2A22]/75 nous-frame rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2 border-b border-[#C5A66A]/18 pb-4">
            <h2 className="font-editorial text-2xl font-medium text-[#F3ECDC]">
              {dict.oracle.dailyDrawHeading}
            </h2>
            <p className="text-xs text-[#ADB8A6]">
              Locked to {todayEncounter.date} so refreshing never alters your daily encounter.
            </p>
          </div>

          {!todayEncounter.isRevealed ? (
            <div className="py-10 text-center space-y-4">
              <p className="font-editorial italic text-2xl text-[#E9DFC9]">
                Your daily plate remains face-down.
              </p>
              <button
                type="button"
                onClick={onRevealToday}
                className="px-5 py-2.5 bg-[#C5A66A] text-[#17271F] text-xs font-semibold rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer"
              >
                {dict.home.revealCardAction}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 aspect-[3/4.3]">
                <ThothCardPlate card={todayCard} compact />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                  {todayCard.arcana} · {todayCard.element}
                </p>
                <h3 className="font-editorial text-2xl text-[#F3ECDC]">{todayCard.name}</h3>
                <p className="text-sm text-[#D6CEBC]/90 leading-relaxed">
                  {todayCard.philosophicalInterpretation}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setInspectedCard(todayCard)}
                    className="text-xs underline text-[#C5A66A] hover:text-[#D9BD84] cursor-pointer"
                  >
                    Full Card Dossier
                  </button>
                  <button
                    type="button"
                    onClick={() => onConsultCard(todayCard)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#E9DFC9] hover:text-[#C5A66A] cursor-pointer"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>Discuss</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Optional Contemplative Shuffle */}
        <div className="bg-[#25201C]/85 nous-frame rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A66A]/18 pb-4">
            <div>
              <h2 className="font-editorial text-2xl font-medium text-[#F3ECDC]">
                {dict.oracle.optionalShuffleHeading}
              </h2>
              <p className="text-xs text-[#ADB8A6] mt-0.5">
                Draw an additional card for study without affecting today’s daily anchor.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStudyShuffle}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#C5A66A] text-[#17271F] text-xs font-semibold rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{dict.oracle.shuffleButton}</span>
            </button>
          </div>

          {!studyCard ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-editorial italic text-xl text-[#D6CEBC]">
                Shuffle the 78 plates to examine an additional symbol or compare correspondences.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 aspect-[3/4.3]">
                  <ThothCardPlate card={studyCard} compact />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                    {studyCard.arcana} · {studyCard.element}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#F3ECDC]">{studyCard.name}</h3>
                  <p className="text-sm text-[#D6CEBC]/90 leading-relaxed">
                    {studyCard.traditionalSymbolism}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleInterpretStudyCard(studyCard)}
                      disabled={isReadingStudy}
                      className="px-3.5 py-1.5 border border-[#C5A66A]/45 text-xs text-[#C5A66A] rounded-sm hover:bg-[#C5A66A]/10 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {isReadingStudy ? 'Interpreting...' : 'AI Reflection'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectedCard(studyCard)}
                      className="text-xs underline text-[#D6CEBC] hover:text-[#C5A66A] cursor-pointer"
                    >
                      Inspect Full Record
                    </button>
                  </div>
                </div>
              </div>

              {studyError && (
                <p className="text-xs text-[#F3ECDC] bg-[#632F39]/35 p-3 rounded-sm">
                  {studyError}
                </p>
              )}

              {studyReading && (
                <div className="pt-3 border-t border-[#C5A66A]/20 text-sm text-[#E9DFC9]/92 leading-relaxed whitespace-pre-line">
                  {studyReading}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Complete 78-Card Compendium */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C5A66A]/18 pb-5">
          <div>
            <h2 className="font-editorial text-3xl font-medium text-[#F3ECDC]">
              {dict.oracle.compendiumHeading}
            </h2>
            <p className="text-xs text-[#ADB8A6] mt-1 tabular-nums">
              Showing {filteredDeck.length} of {THOTH_DECK.length} cards
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#ADB8A6] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={dict.oracle.searchPlaceholder}
              className="w-full pl-9 pr-4 py-2 bg-[#14211A] border border-[#C5A66A]/28 rounded-sm text-sm text-[#F3ECDC] placeholder-[#899681] focus:outline-none focus:border-[#C5A66A]"
            />
          </div>
        </div>

        {/* Filter Segmented Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = filterTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterTab(tab)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#C5A66A] text-[#17271F] border-[#C5A66A]'
                    : 'bg-[#17271F]/60 text-[#D6CEBC] border-[#C5A66A]/22 hover:border-[#C5A66A]/55'
                }`}
              >
                {tab === 'All' ? dict.oracle.allArcana : tab}
              </button>
            );
          })}
        </div>

        {filteredDeck.length === 0 ? (
          <div className="py-12 text-center border border-[#C5A66A]/18 rounded-sm bg-[#16231C]/50">
            <p className="font-editorial text-xl text-[#D6CEBC]">
              No Thoth plates match your search filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {filteredDeck.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setInspectedCard(c)}
                className="group text-left aspect-[3/4.35] transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A66A]"
              >
                <ThothCardPlate card={c} compact />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Card Dossier Modal */}
      {inspectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="card-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setInspectedCard(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#16231C] nous-frame rounded-sm p-6 sm:p-9 my-auto max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#C5A66A]/20 pb-4 mb-6">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#C5A66A]">
                  {inspectedCard.arcana} · {inspectedCard.element}
                </p>
                <h3 id="card-modal-title" className="font-editorial text-3xl text-[#F3ECDC] mt-1">
                  {inspectedCard.name}
                  {inspectedCard.officialSubtitle ? ` — ${inspectedCard.officialSubtitle}` : ''}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close card dossier"
                onClick={() => setInspectedCard(null)}
                className="p-2 text-[#ADB8A6] hover:text-[#F3ECDC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-start">
              <div className="sm:col-span-5 aspect-[3/4.35]">
                <ThothCardPlate card={inspectedCard} />
              </div>

              <div className="sm:col-span-7 space-y-5 text-sm">
                <dl className="divide-y divide-[#C5A66A]/15 border-y border-[#C5A66A]/15">
                  {inspectedCard.suit && (
                    <div className="py-2 flex justify-between gap-4">
                      <dt className="text-[#ADB8A6]">Suit</dt>
                      <dd className="text-[#F3ECDC]">{inspectedCard.suit}</dd>
                    </div>
                  )}
                  {inspectedCard.astrological && (
                    <div className="py-2 flex justify-between gap-4">
                      <dt className="text-[#ADB8A6]">Astrology</dt>
                      <dd className="text-[#F3ECDC] text-right">{inspectedCard.astrological}</dd>
                    </div>
                  )}
                  {inspectedCard.hebrewLetter && (
                    <div className="py-2 flex justify-between gap-4">
                      <dt className="text-[#ADB8A6]">Hebrew Letter</dt>
                      <dd className="text-[#F3ECDC]">{inspectedCard.hebrewLetter}</dd>
                    </div>
                  )}
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#ADB8A6]">Qabalah</dt>
                    <dd className="text-[#F3ECDC] text-right">
                      {inspectedCard.qabalahPathOrSephirah}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-1.5">
                  <h4 className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                    Traditional Thoth Symbolism
                  </h4>
                  <p className="text-[#E9DFC9]/92 leading-relaxed">
                    {inspectedCard.traditionalSymbolism}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                    Philosophical & Psychological Reading
                  </h4>
                  <p className="text-[#E9DFC9]/92 leading-relaxed">
                    {inspectedCard.philosophicalInterpretation}
                  </p>
                  <p className="text-xs text-[#ADB8A6] pt-1">
                    {inspectedCard.centralThemes.join(' · ')}
                  </p>
                </div>

                <p className="font-editorial italic text-lg text-[#D9BD84] pt-1">
                  “{inspectedCard.reflectionQuestion}”
                </p>

                <button
                  type="button"
                  onClick={() => {
                    onConsultCard(inspectedCard);
                    setInspectedCard(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#C5A66A] text-[#17271F] text-xs font-semibold rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer"
                >
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>Explore with Philosophical Companion</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
