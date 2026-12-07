import { ThothCard } from '../types/nous';
import { THOTH_MAJOR_ARCANA } from './thothMajorArcana';
import { THOTH_MINOR_ARCANA } from './thothMinorArcana';

export const THOTH_DECK: ThothCard[] = [
  ...THOTH_MAJOR_ARCANA,
  ...THOTH_MINOR_ARCANA,
];

export function getThothCardById(id: string): ThothCard | undefined {
  return THOTH_DECK.find((card) => card.id === id);
}

export function drawRandomThothCard(excludeIds: string[] = []): ThothCard {
  const pool = THOTH_DECK.filter((card) => !excludeIds.includes(card.id));
  const source = pool.length > 0 ? pool : THOTH_DECK;
  const index = Math.floor(Math.random() * source.length);
  return source[index];
}
