import { loadContent } from './content';
import { ROOT_SEO, berryPageSeo, writeSeo } from './seo';
import { LANGUAGES, SITE } from './site';

describe('writeSeo', () => {
  it('writes everything search engines and link previews read', async () => {
    const page = document.implementation.createHTMLDocument();
    writeSeo(page, berryPageSeo('sr', 'cherry', await loadContent('sr')));

    const meta = (name: string) =>
      page.head.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.getAttribute('content');
    const url = `${SITE.origin}/sr/cherry/`;
    expect(page.documentElement.getAttribute('lang')).toBe('sr-Latn');
    expect(page.title).toContain(' | Energy Resource');
    expect(meta('og:title')).toBe(page.title.replace(' | Energy Resource', ''));
    expect(meta('description')).toBe(meta('og:description'));
    expect(page.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(url);
    expect(meta('og:url')).toBe(url);
    expect(meta('og:image')).toBe(`${SITE.origin}/assets/share-cherry.jpg`);
    expect(page.head.querySelectorAll('link[rel="alternate"]')).toHaveLength(LANGUAGES.length + 1);
    const data = JSON.parse(page.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(data['@type']).toBe('Organization');
  });

  it('gives every page its own title and description', async () => {
    const pages = [ROOT_SEO];
    for (const { code } of LANGUAGES) {
      const content = await loadContent(code);
      pages.push(berryPageSeo(code, 'rasp', content), berryPageSeo(code, 'cherry', content), berryPageSeo(code, 'straw', content));
    }
    expect(new Set(pages.map((p) => p.title)).size).toBe(34);
    expect(new Set(pages.map((p) => p.description)).size).toBe(34);
  });
});
