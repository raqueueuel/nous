import React from 'react';
import { LibraryBook } from '../types/nous';

const TONE_MAP: Record<
  LibraryBook['spineTone'],
  { cloth: string; spine: string; text: string; accent: string }
> = {
  forest: {
    cloth: 'linear-gradient(160deg, #1D3328 0%, #122019 100%)',
    spine: '#0E1913',
    text: '#E9DFC9',
    accent: '#C5A66A',
  },
  burgundy: {
    cloth: 'linear-gradient(160deg, #5C2B35 0%, #3C1A21 100%)',
    spine: '#2D1218',
    text: '#EFE4CE',
    accent: '#D4B67B',
  },
  brown: {
    cloth: 'linear-gradient(160deg, #3A3028 0%, #241D18 100%)',
    spine: '#1A1410',
    text: '#E9DFC9',
    accent: '#C5A66A',
  },
  sage: {
    cloth: 'linear-gradient(160deg, #3D4A3B 0%, #263025 100%)',
    spine: '#1D251C',
    text: '#EFE8D8',
    accent: '#D2B57A',
  },
  ochre: {
    cloth: 'linear-gradient(160deg, #5E4B2B 0%, #3E301A 100%)',
    spine: '#2D2211',
    text: '#F3ECDC',
    accent: '#DFC38C',
  },
};

interface BookCoverPlateProps {
  book: LibraryBook;
  size?: 'sm' | 'md' | 'lg';
}

export const BookCoverPlate: React.FC<BookCoverPlateProps> = ({ book, size = 'md' }) => {
  const tone = TONE_MAP[book.spineTone];
  const dims =
    size === 'sm'
      ? 'w-24 aspect-[3/4.2] p-2.5'
      : size === 'lg'
        ? 'w-full max-w-[250px] aspect-[3/4.2] p-5'
        : 'w-full aspect-[3/4.1] p-4';

  return (
    <div
      className={`relative rounded-[3px] flex flex-col justify-between overflow-hidden shadow-xl select-none ${dims}`}
      style={{
        background: tone.cloth,
        color: tone.text,
        border: '1px solid rgba(197, 166, 106, 0.32)',
      }}
    >
      {/* Book spine binding shadow */}
      <div
        className="absolute inset-y-0 left-0 w-3.5 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, ${tone.spine} 0%, rgba(0,0,0,0.22) 60%, transparent 100%)`,
          borderRight: '1px solid rgba(197, 166, 106, 0.14)',
        }}
      />

      {/* Double gilt border */}
      <div
        className="absolute inset-2 left-4 pointer-events-none"
        style={{ border: '1px solid rgba(197, 166, 106, 0.3)' }}
      />

      {/* Top Author */}
      <div className="relative z-10 pl-3 pt-1">
        <p
          className={`uppercase tracking-[0.14em] truncate ${
            size === 'sm' ? 'text-[8px]' : 'text-[10px]'
          }`}
          style={{ color: tone.accent }}
        >
          {book.author.split('(')[0].trim()}
        </p>
      </div>

      {/* Center Embossed Title */}
      <div className="relative z-10 pl-3 my-auto py-2">
        <h4
          className={`font-editorial font-semibold leading-snug text-balance ${
            size === 'sm'
              ? 'text-xs line-clamp-3'
              : size === 'lg'
                ? 'text-2xl'
                : 'text-lg line-clamp-3'
          }`}
        >
          {book.title}
        </h4>
      </div>

      {/* Bottom Publication Date & Category Seal */}
      <div className="relative z-10 pl-3 pb-1 border-t border-[#C5A66A]/20 pt-1.5 flex items-center justify-between gap-2">
        <span
          className={`tabular-nums truncate ${size === 'sm' ? 'text-[8px]' : 'text-[10px]'}`}
          style={{ color: 'rgba(233, 223, 201, 0.78)' }}
        >
          {book.publicationDate}
        </span>
        {size !== 'sm' && (
          <span className="text-[9px] uppercase tracking-[0.14em] truncate" style={{ color: tone.accent }}>
            {book.category.split(' ')[0]}
          </span>
        )}
      </div>
    </div>
  );
};
