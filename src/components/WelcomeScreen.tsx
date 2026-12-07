import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LocaleDictionary } from '../i18n/types';

const WELCOME_BACKDROP = '/src/assets/images/welcome_sanctuary_1796663736068.jpg';

interface WelcomeScreenProps {
  dict: LocaleDictionary;
  initialName: string;
  onEnter: (readerName: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  dict,
  initialName,
  onEnter,
}) => {
  const [name, setName] = useState(initialName);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEnter(name);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#101A15] px-4 py-10 sm:px-8">
      {/* Atmospheric Sanctuary Engraving Backdrop */}
      {!imgError && (
        <img
          src={WELCOME_BACKDROP}
          alt="Candlelit antique philosophical library with armillary sphere"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(23, 39, 31, 0.55) 0%, rgba(16, 26, 21, 0.94) 75%)',
        }}
      />

      <main className="relative z-10 w-full max-w-2xl bg-[#16231C]/92 backdrop-blur-md nous-frame rounded-sm p-8 sm:p-14 text-center">
        {/* Ornamental Celestial Emblem */}
        <div className="flex justify-center mb-6">
          <svg
            viewBox="0 0 80 48"
            className="w-16 h-10 text-[#C5A66A]"
            aria-hidden="true"
          >
            <circle cx="40" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="40" cy="24" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
            <line x1="6" y1="24" x2="22" y2="24" stroke="currentColor" strokeWidth="0.8" />
            <line x1="58" y1="24" x2="74" y2="24" stroke="currentColor" strokeWidth="0.8" />
            <path d="M40 4 L40 10 M40 38 L40 44" stroke="currentColor" strokeWidth="0.8" />
          </svg>
        </div>

        <p className="text-xs tracking-[0.28em] uppercase text-[#C5A66A] mb-3">
          {dict.brand.name} · {dict.brand.tagline}
        </p>

        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F3ECDC] tracking-tight text-balance">
          {dict.welcome.heading}
        </h1>

        <p className="font-editorial italic text-xl sm:text-2xl text-[#E9DFC9]/90 mt-4 leading-relaxed max-w-xl mx-auto">
          {dict.welcome.subtitle}
        </p>

        {/* Three Contemplative Pillars */}
        <div className="my-8 py-6 border-y border-[#C5A66A]/22 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm text-[#D6CEBC]">
          {dict.welcome.pillars.map((pillar, idx) => (
            <div key={pillar} className="space-y-1">
              <span className="font-editorial text-lg text-[#C5A66A] tabular-nums">
                0{idx + 1}.
              </span>
              <p className="leading-snug">{pillar}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-5">
          <div className="text-left">
            <label
              htmlFor="reader-name"
              className="block text-xs tracking-wide text-[#ADB8A6] mb-2"
            >
              {dict.welcome.readerNameLabel}
            </label>
            <input
              id="reader-name"
              type="text"
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dict.welcome.readerNamePlaceholder}
              className="w-full px-4 py-2.5 bg-[#101A15] border border-[#C5A66A]/30 rounded-sm text-sm text-[#F3ECDC] placeholder-[#899681] focus:outline-none focus:border-[#C5A66A] transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#C5A66A] text-[#17271F] font-medium text-sm tracking-wide rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{dict.welcome.enterButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="font-editorial italic text-sm text-[#ADB8A6] mt-8">
          {dict.brand.motto}
        </p>
      </main>
    </div>
  );
};
