import type { Lang } from './site';

/** Texts of one language; `en.json` defines the shape for all of them. */
export type Content = typeof import('../i18n/en.json');
export type LegalContent = { address: string; privacy: string[][]; terms: string[][] };

const CONTENT: Record<Lang, () => Promise<{ default: Content }>> = {
  bg: () => import('../i18n/bg.json'),
  en: () => import('../i18n/en.json'),
  uk: () => import('../i18n/uk.json'),
  ru: () => import('../i18n/ru.json'),
  pl: () => import('../i18n/pl.json'),
  cs: () => import('../i18n/cs.json'),
  sk: () => import('../i18n/sk.json'),
  de: () => import('../i18n/de.json'),
  nl: () => import('../i18n/nl.json'),
  fr: () => import('../i18n/fr.json'),
  sr: () => import('../i18n/sr.json'),
};

const LEGAL: Record<Lang, () => Promise<{ default: LegalContent }>> = {
  bg: () => import('../i18n/legal/bg.json'),
  en: () => import('../i18n/legal/en.json'),
  uk: () => import('../i18n/legal/uk.json'),
  ru: () => import('../i18n/legal/ru.json'),
  pl: () => import('../i18n/legal/pl.json'),
  cs: () => import('../i18n/legal/cs.json'),
  sk: () => import('../i18n/legal/sk.json'),
  de: () => import('../i18n/legal/de.json'),
  nl: () => import('../i18n/legal/nl.json'),
  fr: () => import('../i18n/legal/fr.json'),
  sr: () => import('../i18n/legal/sr.json'),
};

/** Each language is a separate file, so visitors download only their own. */
export const loadContent = async (lang: Lang): Promise<Content> => (await CONTENT[lang]()).default;

/** Legal documents are long and rarely opened, so they load on demand. */
export const loadLegal = async (lang: Lang): Promise<LegalContent> => (await LEGAL[lang]()).default;
