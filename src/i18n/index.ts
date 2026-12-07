import { enDictionary } from './en';
import { LocaleDictionary, SupportedLocale } from './types';

const dictionaries: Record<SupportedLocale, LocaleDictionary> = {
  en: enDictionary,
  // Placeholder fallback until Portuguese translation is populated
  pt: enDictionary,
};

export function getDictionary(locale: SupportedLocale = 'en'): LocaleDictionary {
  return dictionaries[locale] ?? enDictionary;
}
