import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Send, X } from 'lucide-react';
import { LocaleDictionary } from '../i18n/types';
import { sendCompanionInquiry } from '../services/geminiApi';
import { CompanionMessage, LibraryBook, ThothCard } from '../types/nous';

interface CompanionDrawerProps {
  dict: LocaleDictionary;
  isOpen: boolean;
  messages: CompanionMessage[];
  activeCard?: ThothCard;
  activeBook?: LibraryBook;
  pendingPrompt?: string | null;
  onConsumePendingPrompt: () => void;
  onUpdateMessages: (next: CompanionMessage[]) => void;
  onClose: () => void;
}

const STARTER_INQUIRIES = [
  'How does the Thoth Tarot’s Qabalistic structure differ from the Rider–Waite–Smith deck?',
  'Compare Stoic equanimity with existentialist responsibility.',
  'How do Hermeticism and Jungian depth psychology approach symbolic imagery?',
];

export const CompanionDrawer: React.FC<CompanionDrawerProps> = ({
  dict,
  isOpen,
  messages,
  activeCard,
  activeBook,
  pendingPrompt,
  onConsumePendingPrompt,
  onUpdateMessages,
  onClose,
}) => {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isSending]);

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      setInput(pendingPrompt);
      onConsumePendingPrompt();
    }
  }, [isOpen, pendingPrompt, onConsumePendingPrompt]);

  if (!isOpen) return null;

  const submitQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isSending) return;

    const userMsg: CompanionMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    onUpdateMessages(nextHistory);
    setInput('');
    setIsSending(true);
    setErrorMsg(null);

    try {
      const reply = await sendCompanionInquiry({
        message: trimmed,
        history: messages,
        card: activeCard,
        book: activeBook,
      });

      const assistantMsg: CompanionMessage = {
        id: `msg-${Date.now()}-a`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toISOString(),
      };
      onUpdateMessages([...nextHistory, assistantMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the Philosophical Companion right now.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="companion-drawer-title"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-xl h-full bg-[#14211A] border-l border-[#C5A66A]/30 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 sm:p-6 border-b border-[#C5A66A]/20 flex items-start justify-between gap-4 bg-[#101A15]">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A66A]">
              Erudite Research Tutor
            </p>
            <h2
              id="companion-drawer-title"
              className="font-editorial text-2xl sm:text-3xl font-medium text-[#F3ECDC] mt-0.5"
            >
              {dict.companion.title}
            </h2>
            <p className="text-xs text-[#ADB8A6] mt-1">{dict.companion.subtitle}</p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                aria-label="Clear conversation"
                title="Clear conversation"
                onClick={() => {
                  onUpdateMessages([]);
                  setErrorMsg(null);
                }}
                className="p-2 text-[#ADB8A6] hover:text-[#C5A66A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              aria-label="Close companion"
              onClick={onClose}
              className="p-2 text-[#ADB8A6] hover:text-[#F3ECDC] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Daily Context Ribbon */}
        {(activeCard || activeBook) && (
          <div className="px-5 py-2.5 bg-[#1B2A22] border-b border-[#C5A66A]/15 text-[11px] text-[#D6CEBC] flex flex-wrap gap-x-3 gap-y-1">
            <span className="text-[#C5A66A] uppercase tracking-wider">Context:</span>
            {activeCard && <span>{activeCard.name}</span>}
            {activeCard && activeBook && <span aria-hidden="true">·</span>}
            {activeBook && <span>{activeBook.title}</span>}
          </div>
        )}

        {/* Messages Thread */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {messages.length === 0 && (
            <div className="space-y-6 py-4">
              <p className="font-editorial italic text-xl text-[#E9DFC9]/90 leading-relaxed">
                “Ask of concepts, traditions, symbols, or texts. We shall examine what is historically grounded and what remains open to interpretation.”
              </p>

              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                  Suggested Inquiries
                </p>
                {STARTER_INQUIRIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void submitQuestion(q)}
                    className="w-full text-left p-3.5 bg-[#1A2820] border border-[#C5A66A]/22 hover:border-[#C5A66A]/60 rounded-sm text-xs text-[#E9DFC9] leading-relaxed transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#ADB8A6] mb-1">
                {msg.role === 'user' ? 'Reader' : 'NOÛS Companion'}
              </span>
              <div
                className={`max-w-[92%] rounded-sm px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-[#25201C] border border-[#C5A66A]/28 text-[#F3ECDC]'
                    : 'bg-[#1B2A22] border border-[#C5A66A]/18 text-[#E9DFC9]'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isSending && (
            <div className="space-y-2 py-2" aria-live="polite">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#C5A66A]">
                Considering inquiry...
              </span>
              <div className="h-3.5 bg-[#C5A66A]/15 rounded-sm w-4/5 animate-pulse" />
              <div className="h-3.5 bg-[#C5A66A]/15 rounded-sm w-2/3 animate-pulse" />
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 bg-[#632F39]/35 border border-[#C5A66A]/30 rounded-sm text-xs text-[#F3ECDC]">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleFormSubmit}
          className="p-4 sm:p-5 border-t border-[#C5A66A]/20 bg-[#101A15] space-y-2.5"
        >
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={2500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={dict.companion.placeholder}
              className="flex-1 px-3.5 py-2.5 bg-[#17271F] border border-[#C5A66A]/30 rounded-sm text-sm text-[#F3ECDC] placeholder-[#899681] focus:outline-none focus:border-[#C5A66A]"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label={dict.companion.send}
              className="px-4 py-2.5 bg-[#C5A66A] text-[#17271F] rounded-sm hover:bg-[#D9BD84] transition-colors cursor-pointer disabled:opacity-45"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-[#ADB8A6] leading-snug">
            {dict.companion.disclaimer}
          </p>
        </form>
      </aside>
    </div>
  );
};
