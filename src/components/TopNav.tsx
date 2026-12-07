import React from 'react';
import { MessageSquareQuote } from 'lucide-react';
import { LocaleDictionary } from '../i18n/types';
import { AppView } from '../types/nous';

interface TopNavProps {
  dict: LocaleDictionary;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenCompanion: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  dict,
  activeView,
  onNavigate,
  onOpenCompanion,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: dict.nav.home },
    { id: 'oracle', label: dict.nav.oracle },
    { id: 'library', label: dict.nav.library },
    { id: 'journal', label: dict.nav.journal },
    { id: 'archive', label: dict.nav.archive },
  ];

  return (
    <>
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#132019]/92 backdrop-blur-md border-b border-[#C5A66A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-editorial text-2xl font-semibold tracking-[0.18em] text-[#E9DFC9] hover:text-[#C5A66A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dict.brand.name}
          </button>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#C5A66A]'
                      : 'text-[#D6CEBC]/80 hover:text-[#F3ECDC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C5A66A]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCompanion}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#C5A66A] text-[#17271F] text-xs font-semibold tracking-wide rounded-sm hover:bg-[#D9BD84] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>{dict.nav.consultCompanion}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Compact Mobile Navigation Strip (<15% viewport height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#132019]/96 backdrop-blur-md border-t border-[#C5A66A]/20 px-2 py-1.5 flex items-center justify-around"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2 py-2 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive ? 'text-[#C5A66A]' : 'text-[#D6CEBC]/75'
              }`}
            >
              {item.label.replace('The ', '').replace('Daily ', '')}
            </button>
          );
        })}
      </nav>
    </>
  );
};
