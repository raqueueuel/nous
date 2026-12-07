export type SupportedLocale = 'en' | 'pt';

export interface LocaleDictionary {
  brand: {
    name: string;
    tagline: string;
    motto: string;
  };
  welcome: {
    heading: string;
    subtitle: string;
    pillars: [string, string, string];
    enterButton: string;
    readerNameLabel: string;
    readerNamePlaceholder: string;
  };
  nav: {
    home: string;
    oracle: string;
    library: string;
    journal: string;
    archive: string;
    consultCompanion: string;
  };
  home: {
    greetingPrefix: string;
    defaultReaderName: string;
    introSentence: string;
    dailyCardSection: string;
    revealCardAction: string;
    cardUnrevealedHint: string;
    cardRevealedNotice: string;
    dailyBookSection: string;
    connectionSection: string;
    connectionDisclaimer: string;
    generateInterpretation: string;
    generateConnection: string;
    openInJournal: string;
    discussWithCompanion: string;
  };
  oracle: {
    title: string;
    subtitle: string;
    dailyDrawHeading: string;
    optionalShuffleHeading: string;
    shuffleButton: string;
    compendiumHeading: string;
    searchPlaceholder: string;
    allArcana: string;
  };
  library: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    markAsRead: string;
    markedRead: string;
    saveForLater: string;
    savedForLater: string;
    allCategories: string;
  };
  journal: {
    title: string;
    subtitle: string;
    privacyNote: string;
    saveEntry: string;
    deleteEntry: string;
    promptsHeading: string;
    prompts: string[];
  };
  archive: {
    title: string;
    subtitle: string;
    calendarHeading: string;
    recordsHeading: string;
  };
  companion: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    disclaimer: string;
  };
}
