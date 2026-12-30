import { loadContent, loadLegal } from './content';
import { LANGUAGES } from './site';

/** Paths of all texts in a content object, e.g. `berries.cherry.seo.title`. */
function textPaths(value: unknown, path = ''): string[] {
  if (typeof value !== 'object' || value === null) return [path];
  return Object.entries(value).flatMap(([key, child]) => textPaths(child, path ? `${path}.${key}` : key));
}

function texts(value: unknown): unknown[] {
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(texts) : [value];
}

describe.each(LANGUAGES.map((l) => l.code))('texts: %s', (lang) => {
  it('has every text of the English version, none empty', async () => {
    const content = await loadContent(lang);
    expect(textPaths(content)).toEqual(textPaths(await loadContent('en')));
    expect(texts(content).filter((text) => typeof text !== 'string' || !text.trim())).toEqual([]);
  });

  it('has complete legal documents with known placeholders only', async () => {
    const legal = await loadLegal(lang);
    expect(textPaths(legal)).toEqual(textPaths(await loadLegal('en')));
    const placeholders = JSON.stringify(legal).match(/\{\w+\}/g) ?? [];
    expect(placeholders.filter((p) => !['{company}', '{uic}', '{address}', '{email}'].includes(p))).toEqual([]);
  });
});
