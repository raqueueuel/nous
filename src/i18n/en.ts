import { LocaleDictionary } from './types';

export const enDictionary: LocaleDictionary = {
  brand: {
    name: 'NOÛS',
    tagline: 'The Daily Oracle of Wisdom',
    motto: 'A card. A book. A universe within.',
  },
  welcome: {
    heading: 'Welcome to NOÛS.',
    subtitle: 'A daily encounter with symbols, ideas and the wisdom of ages.',
    pillars: [
      'One card to contemplate.',
      'One book to discover.',
      'One new perspective to explore.',
    ],
    enterButton: 'Enter the Library',
    readerNameLabel: 'How may the library address you? (optional)',
    readerNamePlaceholder: 'Seeker, Reader, or your name',
  },
  nav: {
    home: 'Daily Encounter',
    oracle: 'The Oracle',
    library: 'The Library',
    journal: 'The Journal',
    archive: 'The Archive',
    consultCompanion: 'Consult Companion',
  },
  home: {
    greetingPrefix: 'Good day,',
    defaultReaderName: 'Reader',
    introSentence:
      'Pause before the day unfolds. Draw today’s symbolic mirror, discover an enduring work of thought, and trace the dialogue between them.',
    dailyCardSection: 'Today’s Thoth Tarot',
    revealCardAction: 'Reveal Today’s Card',
    cardUnrevealedHint:
      'Turn the plate deliberately when you are ready to contemplate today’s symbol.',
    cardRevealedNotice:
      'Anchored for today’s calendar date. Your daily card remains fixed until midnight.',
    dailyBookSection: 'Today’s Curated Volume',
    connectionSection: 'The Connection — Daily Philosophical Reflection',
    connectionDisclaimer:
      'AI-generated interpretive synthesis. Resonances proposed below are contemplative parallels rather than historical or doctrinal claims.',
    generateInterpretation: 'Interpret Symbolism',
    generateConnection: 'Synthesize Connection',
    openInJournal: 'Record in Journal',
    discussWithCompanion: 'Discuss with Companion',
  },
  oracle: {
    title: 'The Oracle — Thoth Tarot',
    subtitle:
      'The complete 78-card Aleister Crowley and Lady Frieda Harris Thoth tradition, structured by Qabalistic path, astrological decan, and elemental correspondence.',
    dailyDrawHeading: 'Today’s Anchored Draw',
    optionalShuffleHeading: 'Contemplative Study Draw',
    shuffleButton: 'Draw Study Card',
    compendiumHeading: 'Complete 78-Card Compendium',
    searchPlaceholder: 'Search by card title, Hebrew letter, or astrological correspondence...',
    allArcana: 'All Cards',
  },
  library: {
    title: 'The Library',
    subtitle:
      'Over one hundred foundational works across philosophy, esotericism, mysticism, psychology, and world literature.',
    searchPlaceholder: 'Filter by title, author, or theme...',
    markAsRead: 'Mark as Read',
    markedRead: 'Read',
    saveForLater: 'Save to Reading List',
    savedForLater: 'In Reading List',
    allCategories: 'All Traditions',
  },
  journal: {
    title: 'The Journal',
    subtitle:
      'An intimate notebook for daily contemplation, symbolic notes, and philosophical inquiry.',
    privacyNote:
      'Private notebook stored exclusively in your browser on this device.',
    saveEntry: 'Save Entry',
    deleteEntry: 'Delete Entry',
    promptsHeading: 'Contemplative Prompts',
    prompts: [
      'What did this symbol evoke in me?',
      'What idea challenged my assumptions today?',
      'What did I discover about my own thinking?',
      'How does today’s reading relate to my experiences?',
    ],
  },
  archive: {
    title: 'The Archive',
    subtitle:
      'Chronicle of past daily draws, recommended volumes, reflections, and personal journal entries.',
    calendarHeading: 'Calendar Chronicle',
    recordsHeading: 'Recorded Encounters',
  },
  companion: {
    title: 'Philosophical Companion',
    subtitle:
      'An erudite research tutor for philosophy, esoteric traditions, and Thoth symbolism.',
    placeholder:
      'Inquire about a philosophical concept, Qabalistic correspondence, or reading connection...',
    send: 'Send Inquiry',
    disclaimer:
      'AI interpretive dialogue. Historical facts are distinguished from symbolic interpretation; no divinatory certainty is claimed.',
  },
};
