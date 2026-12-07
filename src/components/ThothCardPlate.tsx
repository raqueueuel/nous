import React, { useState } from 'react';
import { ElementType, ThothCard } from '../types/nous';

const CARD_BACK_IMAGE = '/src/assets/images/grimoire_card_back_1796663735323.jpg';

const ELEMENT_COLOR: Record<ElementType, { bg: string; accent: string; ink: string }> = {
  Fire: { bg: '#2B1618', accent: '#C5A66A', ink: '#E9DFC9' },
  Water: { bg: '#132324', accent: '#C5A66A', ink: '#E9DFC9' },
  Air: { bg: '#1D2722', accent: '#D8BE86', ink: '#E9DFC9' },
  Earth: { bg: '#211D18', accent: '#C5A66A', ink: '#E9DFC9' },
  Spirit: { bg: '#17271F', accent: '#DFC38C', ink: '#F3ECDC' },
};

function ElementSigil({ element }: { element: ElementType }) {
  // Alchemical elemental triangles
  if (element === 'Fire') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
        <polygon points="32,12 52,48 12,48" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="32" cy="36" r="4" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8" />
      </svg>
    );
  }
  if (element === 'Water') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
        <polygon points="12,16 52,16 32,52" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 27 Q32 32 42 27" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8" />
      </svg>
    );
  }
  if (element === 'Air') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
        <polygon points="32,12 52,48 12,48" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <line x1="17" y1="29" x2="47" y2="29" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }
  if (element === 'Earth') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
        <polygon points="12,16 52,16 32,52" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <line x1="17" y1="35" x2="47" y2="35" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
      <polygon points="32,10 50,42 14,42" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <polygon points="14,22 50,22 32,54" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

interface ThothCardPlateProps {
  card: ThothCard;
  compact?: boolean;
}

/**
 * Hermetic Typographic & Geometric Engraving Plate for Thoth Tarot cards.
 * Intentionally avoids fabricating unauthorized tarot illustrations.
 */
export const ThothCardPlate: React.FC<ThothCardPlateProps> = ({ card, compact = false }) => {
  const palette = ELEMENT_COLOR[card.element];
  const numeralDisplay =
    card.arcana === 'Major Arcana'
      ? card.romanNumeral ?? '0'
      : card.rankLabel ?? '';

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between select-none overflow-hidden rounded-sm ${
        compact ? 'p-4' : 'p-6'
      }`}
      style={{
        background: `radial-gradient(circle at 50% 35%, rgba(197, 166, 106, 0.14), transparent 62%), linear-gradient(180deg, ${palette.bg} 0%, #111915 100%)`,
        color: palette.ink,
        border: '1px solid rgba(197, 166, 106, 0.42)',
        boxShadow: 'inset 0 0 0 1px rgba(197, 166, 106, 0.12)',
      }}
    >
      {/* Inner Art Nouveau hairline frame */}
      <div
        className="absolute inset-2.5 pointer-events-none rounded-[2px]"
        style={{ border: '1px solid rgba(197, 166, 106, 0.25)' }}
      />

      {/* Corner geometric ticks */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="34" fill="none" stroke="#C5A66A" strokeWidth="0.35" strokeDasharray="1.5 2" />
        <line x1="50" y1="8" x2="50" y2="16" stroke="#C5A66A" strokeWidth="0.4" />
        <line x1="50" y1="84" x2="50" y2="92" stroke="#C5A66A" strokeWidth="0.4" />
      </svg>

      {/* Top Numeral & Hebrew / Suit Index */}
      <div className="relative z-10 flex items-baseline justify-between border-b border-[#C5A66A]/20 pb-2">
        <span className="font-editorial text-sm tracking-[0.22em] text-[#C5A66A] uppercase tabular-nums">
          {card.arcana === 'Major Arcana' ? `Atu ${numeralDisplay}` : card.suit}
        </span>
        <span className="text-xs tracking-[0.14em] text-[#E9DFC9]/80 uppercase">
          {card.hebrewLetter ? card.hebrewLetter : numeralDisplay}
        </span>
      </div>

      {/* Central Hermetic Seal */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto py-3">
        <div className="text-[#C5A66A] mb-3">
          <ElementSigil element={card.element} />
        </div>

        <h3
          className={`font-editorial font-medium tracking-wide text-[#F3ECDC] leading-tight text-balance ${
            compact ? 'text-xl' : 'text-3xl'
          }`}
        >
          {card.name}
        </h3>

        {card.officialSubtitle && (
          <p className="font-editorial italic text-[#C5A66A] text-sm mt-1">
            {card.officialSubtitle}
          </p>
        )}

        {!compact && (
          <p className="text-xs text-[#ADB8A6] mt-3 max-w-[24ch] leading-relaxed">
            {card.astrological}
          </p>
        )}
      </div>

      {/* Bottom Qabalistic & Elemental Footer */}
      <div className="relative z-10 border-t border-[#C5A66A]/20 pt-2.5 text-center">
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#C5A66A]/90 truncate">
          {card.element} · {card.qabalahPathOrSephirah.split('·')[0].trim()}
        </p>
      </div>
    </div>
  );
};

interface DailyTarotFlipCardProps {
  card: ThothCard;
  isRevealed: boolean;
  onReveal: () => void;
}

export const DailyTarotFlipCard: React.FC<DailyTarotFlipCardProps> = ({
  card,
  isRevealed,
  onReveal,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-full max-w-[290px] mx-auto aspect-[3/4.35] card-perspective">
      <div className={`card-inner-3d ${isRevealed ? 'is-flipped' : ''}`}>
        {/* Face-Down Grimoire Card Back */}
        <button
          type="button"
          onClick={onReveal}
          disabled={isRevealed}
          aria-label="Reveal today's Thoth Tarot card"
          className="card-face-back group w-full h-full rounded-sm overflow-hidden border border-[#C5A66A]/45 bg-[#17271F] shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A66A] text-left"
        >
          {!imgError ? (
            <img
              src={CARD_BACK_IMAGE}
              alt="Gold-tooled forest green grimoire card back"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover scale-[1.08] transition-transform duration-700 group-hover:scale-[1.11]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#17271F] text-[#C5A66A] border border-[#C5A66A]/30">
              <span className="font-editorial text-2xl tracking-[0.2em]">NOÛS</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1611]/90 via-transparent to-[#0D1611]/35 flex flex-col justify-end p-5">
            <span className="text-[11px] tracking-[0.22em] uppercase text-[#C5A66A]">
              Daily Plate · Unrevealed
            </span>
            <span className="font-editorial text-xl text-[#F3ECDC] mt-0.5 group-hover:text-[#D9BD84] transition-colors">
              Tap to Turn the Card
            </span>
          </div>
        </button>

        {/* Face-Up Hermetic Card Plate */}
        <div className="card-face-front rounded-sm shadow-2xl">
          <ThothCardPlate card={card} />
        </div>
      </div>
    </div>
  );
};
