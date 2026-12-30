import { BERRIES, LANGUAGES, PAGES, SITE, alternates, buildRobots, buildSitemap, pagePath, parsePath } from './site';

describe('addresses', () => {
  it('builds and parses every page address', () => {
    for (const { code } of LANGUAGES) {
      for (const { id } of BERRIES) {
        expect(parsePath(pagePath(code, id))).toEqual({ lang: code, berry: id });
      }
    }
    expect(pagePath('de', 'straw')).toBe('/de/strawberry/');
    expect(parsePath('/uk/cherry?x=1#order')).toEqual({ lang: 'uk', berry: 'cherry' });
  });

  it('rejects unknown addresses', () => {
    for (const path of ['/', '/xx/', '/en/apple/', '/en/cherry/more/']) expect(parsePath(path)).toBeNull();
  });
});

describe('search engine files', () => {
  it('lists every page once, with all language versions', () => {
    const locations = [...buildSitemap().matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(locations).toHaveLength(34);
    expect(new Set(locations).size).toBe(34);
    expect(locations).toEqual(PAGES.map((page) => SITE.origin + page.path));
    expect(alternates('cherry')).toHaveLength(LANGUAGES.length + 1);
  });

  it('points other languages to the root page or to English', () => {
    expect(alternates('rasp').at(-1)).toEqual({ hreflang: 'x-default', href: `${SITE.origin}/` });
    expect(alternates('straw').at(-1)?.href).toBe(`${SITE.origin}/en/strawberry/`);
    expect(alternates('rasp')).toContainEqual({ hreflang: 'sr-Latn', href: `${SITE.origin}/sr/` });
  });

  it('allows crawling', () => {
    expect(buildRobots()).toContain(`Sitemap: ${SITE.origin}/sitemap.xml`);
  });
});
