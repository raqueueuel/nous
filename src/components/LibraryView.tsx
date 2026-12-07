import React, { useMemo, useState } from 'react';
import { Bookmark, Check, MessageSquareQuote, Search, X } from 'lucide-react';
import { BOOK_CATEGORIES, LIBRARY_CATALOG } from '../data/libraryCatalog';
import { LocaleDictionary } from '../i18n/types';
import { BookCategory, BookStatus, LibraryBook } from '../types/nous';
import { BookCoverPlate } from './BookCoverPlate';

const LIBRARY_PLATE = '/src/assets/images/library_ex_libris_1796663735996.jpg';

interface LibraryViewProps {
  dict: LocaleDictionary;
  bookStatuses: Record<string, BookStatus>;
  onToggleStatus: (bookId: string, status: BookStatus) => void;
  onConsultBook: (book: LibraryBook) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  dict,
  bookStatuses,
  onToggleStatus,
  onConsultBook,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'reading_list' | 'read'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null);
  const [bannerError, setBannerError] = useState(false);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LIBRARY_CATALOG.filter((book) => {
      if (selectedCategory !== 'All' && book.category !== selectedCategory) return false;
      const st = bookStatuses[book.id] ?? 'unread';
      if (statusFilter === 'read' && st !== 'read') return false;
      if (statusFilter === 'reading_list' && st !== 'reading_list') return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.themes.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, statusFilter, searchQuery, bookStatuses]);

  const readCount = Object.values(bookStatuses).filter((s) => s === 'read').length;
  const savedCount = Object.values(bookStatuses).filter((s) => s === 'reading_list').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#C5A66A]/20 pb-10">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C5A66A] tabular-nums">
              Curated Archive · {LIBRARY_CATALOG.length} Volumes · 15 Traditions
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F3ECDC]">
              {dict.library.title}
            </h1>
            <p className="text-sm sm:text-base text-[#D6CEBC]/90 leading-relaxed max-w-prose">
              {dict.library.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#ADB8A6] tabular-nums">
            <span>{readCount} Read</span>
            <span aria-hidden="true">·</span>
            <span>{savedCount} In Reading List</span>
            <span aria-hidden="true">·</span>
            <span>{LIBRARY_CATALOG.length} Indexed Works</span>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-sm overflow-hidden border border-[#C5A66A]/25 bg-[#1B2A22] min-h-[210px]">
          {!bannerError ? (
            <img
              src={LIBRARY_PLATE}
              alt="Open antique vellum manuscripts, botanical specimens, and brass dividers"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 font-editorial italic text-2xl text-[#C5A66A]">
              Ex Libris NOÛS
            </div>
          )}
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 text-[#ADB8A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={dict.library.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-[#14211A] border border-[#C5A66A]/28 rounded-sm text-sm text-[#F3ECDC] placeholder-[#899681] focus:outline-none focus:border-[#C5A66A]"
            />
          </div>

          {/* Category Dropdown & Reading Status Tabs */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by tradition category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as BookCategory | 'All')}
              className="px-3.5 py-2.5 bg-[#14211A] border border-[#C5A66A]/28 rounded-sm text-xs text-[#F3ECDC] focus:outline-none focus:border-[#C5A66A] cursor-pointer"
            >
              <option value="All">{dict.library.allCategories}</option>
              {BOOK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="flex items-center border border-[#C5A66A]/28 rounded-sm overflow-hidden">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'reading_list', label: 'Reading List' },
                  { id: 'read', label: 'Read' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === tab.id
                      ? 'bg-[#C5A66A] text-[#17271F]'
                      : 'bg-[#14211A] text-[#D6CEBC] hover:text-[#F3ECDC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#ADB8A6] tabular-nums">
          Displaying {filteredBooks.length} volume{filteredBooks.length === 1 ? '' : 's'}
        </p>
      </section>

      {/* Book Catalog Grid */}
      {filteredBooks.length === 0 ? (
        <div className="py-16 text-center border border-[#C5A66A]/18 rounded-sm bg-[#16231C]/50 space-y-2">
          <p className="font-editorial text-2xl text-[#E9DFC9]">
            No volumes match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="text-xs underline text-[#C5A66A] hover:text-[#D9BD84] cursor-pointer"
          >
            Reset library filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredBooks.map((book) => {
            const st = bookStatuses[book.id] ?? 'unread';
            return (
              <article
                key={book.id}
                className="bg-[#192820]/85 border border-[#C5A66A]/20 rounded-sm p-5 flex gap-5 hover:border-[#C5A66A]/45 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className="w-24 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A66A]"
                  aria-label={`Inspect ${book.title}`}
                >
                  <BookCoverPlate book={book} size="sm" />
                </button>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#C5A66A] truncate">
                      {book.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedBook(book)}
                      className="text-left font-editorial text-xl font-medium text-[#F3ECDC] hover:text-[#C5A66A] transition-colors leading-snug line-clamp-2 cursor-pointer"
                    >
                      {book.title}
                    </button>
                    <p className="text-xs text-[#ADB8A6] truncate">
                      {book.author} · <span className="tabular-nums">{book.publicationDate}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-[#C5A66A]/15 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        onToggleStatus(book.id, st === 'read' ? 'unread' : 'read')
                      }
                      className={`inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                        st === 'read' ? 'text-[#C5A66A] font-medium' : 'text-[#ADB8A6] hover:text-[#F3ECDC]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{st === 'read' ? 'Read' : 'Mark Read'}</span>
                    </button>

                    <span className="text-[#C5A66A]/25" aria-hidden="true">
                      ·
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleStatus(book.id, st === 'reading_list' ? 'unread' : 'reading_list')
                      }
                      className={`inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                        st === 'reading_list'
                          ? 'text-[#D9BD84] font-medium'
                          : 'text-[#ADB8A6] hover:text-[#F3ECDC]'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{st === 'reading_list' ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Book Detail Modal */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-3xl parchment-plate nous-frame rounded-sm p-6 sm:p-9 my-auto max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#25201C]/15 pb-4 mb-6">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#632F39] font-semibold">
                  {selectedBook.category}
                </p>
                <h3 id="book-modal-title" className="font-editorial text-3xl font-semibold text-[#25201C] mt-1">
                  {selectedBook.title}
                </h3>
                <p className="text-sm text-[#4B4036] mt-0.5">
                  {selectedBook.author} · <span className="tabular-nums">{selectedBook.publicationDate}</span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close volume dossier"
                onClick={() => setSelectedBook(null)}
                className="p-2 text-[#4B4036] hover:text-[#25201C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-start">
              <div className="sm:col-span-4 flex justify-center sm:justify-start">
                <BookCoverPlate book={selectedBook} size="md" />
              </div>

              <div className="sm:col-span-8 space-y-4 text-sm text-[#25201C]">
                <div>
                  <h4 className="text-xs tracking-[0.16em] uppercase text-[#632F39] font-semibold mb-1">
                    Synopsis
                  </h4>
                  <p className="leading-relaxed">{selectedBook.synopsis}</p>
                </div>

                <div>
                  <h4 className="text-xs tracking-[0.16em] uppercase text-[#632F39] font-semibold mb-1">
                    Historical Context
                  </h4>
                  <p className="leading-relaxed">{selectedBook.historicalContext}</p>
                </div>

                <div>
                  <h4 className="text-xs tracking-[0.16em] uppercase text-[#632F39] font-semibold mb-1">
                    Why Read It Today
                  </h4>
                  <p className="leading-relaxed">{selectedBook.whyReadToday}</p>
                </div>

                {selectedBook.suggestedStart && (
                  <p className="text-xs text-[#4B4036]">
                    <span className="font-semibold">Suggested Starting Point:</span>{' '}
                    {selectedBook.suggestedStart}
                  </p>
                )}

                <p className="text-xs text-[#594B3F]">
                  {selectedBook.themes.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#25201C]/15">
                  <button
                    type="button"
                    onClick={() =>
                      onToggleStatus(
                        selectedBook.id,
                        bookStatuses[selectedBook.id] === 'read' ? 'unread' : 'read'
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-sm border cursor-pointer ${
                      bookStatuses[selectedBook.id] === 'read'
                        ? 'bg-[#17271F] text-[#F3ECDC] border-[#17271F]'
                        : 'border-[#25201C]/35 text-[#25201C]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {bookStatuses[selectedBook.id] === 'read' ? 'Read' : 'Mark as Read'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onToggleStatus(
                        selectedBook.id,
                        bookStatuses[selectedBook.id] === 'reading_list' ? 'unread' : 'reading_list'
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-sm border cursor-pointer ${
                      bookStatuses[selectedBook.id] === 'reading_list'
                        ? 'bg-[#632F39] text-[#F3ECDC] border-[#632F39]'
                        : 'border-[#25201C]/35 text-[#25201C]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>
                      {bookStatuses[selectedBook.id] === 'reading_list'
                        ? 'In Reading List'
                        : 'Save to Reading List'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onConsultBook(selectedBook);
                      setSelectedBook(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#17271F] text-[#C5A66A] text-xs font-medium rounded-sm hover:bg-[#1E3328] cursor-pointer"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>Discuss with Companion</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
