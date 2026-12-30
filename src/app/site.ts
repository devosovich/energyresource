/**
 * Facts about the site that both the app and the build (vite.config.ts) need: contacts, languages,
 * berries and addresses. Plain TypeScript with no framework imports, so the build can import it too.
 */

export const SITE = {
  origin: 'https://energyresource.online',
  company: 'Energy Resource Ltd',
  uic: '206423564',
  email: 'sales@berrytrace.com',
  phone: '+380964212094',
  /** Digits only, with the country code. */
  whatsapp: '380964212094',
  /** Date of the privacy policy and terms. */
  legalUpdated: '28.12.2026',
} as const;

/** Languages in the order the switcher shows them. `tag` is the BCP 47 tag for `hreflang`. */
export const LANGUAGES = [
  { code: 'bg', tag: 'bg', og: 'bg_BG', name: 'Български' },
  { code: 'en', tag: 'en', og: 'en_GB', name: 'English' },
  { code: 'uk', tag: 'uk', og: 'uk_UA', name: 'Українська' },
  { code: 'ru', tag: 'ru', og: 'ru_RU', name: 'Русский' },
  { code: 'pl', tag: 'pl', og: 'pl_PL', name: 'Polski' },
  { code: 'cs', tag: 'cs', og: 'cs_CZ', name: 'Čeština' },
  { code: 'sk', tag: 'sk', og: 'sk_SK', name: 'Slovenčina' },
  { code: 'de', tag: 'de', og: 'de_DE', name: 'Deutsch' },
  { code: 'nl', tag: 'nl', og: 'nl_NL', name: 'Nederlands' },
  { code: 'fr', tag: 'fr', og: 'fr_FR', name: 'Français' },
  { code: 'sr', tag: 'sr-Latn', og: 'sr_RS', name: 'Srpski' },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];

export const DEFAULT_LANG: Lang = 'en';

/** Berries in display order. `id` prefixes the photo files, `slug` is the part of the address. */
export const BERRIES = [
  { id: 'rasp', slug: '' },
  { id: 'cherry', slug: 'cherry' },
  { id: 'straw', slug: 'strawberry' },
] as const;

export type Berry = (typeof BERRIES)[number]['id'];

/** Address of a berry page, e.g. `/de/cherry/`. The trailing slash is part of the canonical address. */
export function pagePath(lang: Lang, berry: Berry): string {
  const { slug } = BERRIES.find((b) => b.id === berry)!;
  return `/${lang}/${slug ? `${slug}/` : ''}`;
}

/** Language and berry of an address, or `null` for the root page and unknown addresses. */
export function parsePath(url: string): { lang: Lang; berry: Berry } | null {
  const [code, slug = '', ...rest] = url.split(/[?#]/)[0].split('/').filter(Boolean);
  const lang = LANGUAGES.find((l) => l.code === code);
  const berry = BERRIES.find((b) => b.slug === slug);
  return lang && berry && !rest.length ? { lang: lang.code, berry: berry.id } : null;
}

export interface Alternate {
  readonly hreflang: string;
  readonly href: string;
}

/** Language versions of a page. Visitors with another language get the root page, or English. */
export function alternates(berry: Berry): Alternate[] {
  const fallback = berry === 'rasp' ? '/' : pagePath(DEFAULT_LANG, berry);
  return [
    ...LANGUAGES.map((l) => ({ hreflang: l.tag, href: SITE.origin + pagePath(l.code, berry) })),
    { hreflang: 'x-default', href: SITE.origin + fallback },
  ];
}

/** Every page of the site: the root language page, then each berry in each language. */
export const PAGES: readonly { path: string; berry: Berry }[] = [
  { path: '/', berry: 'rasp' },
  ...LANGUAGES.flatMap((l) => BERRIES.map((b) => ({ path: pagePath(l.code, b.id), berry: b.id }))),
];

export function buildSitemap(): string {
  const urls = PAGES.map(({ path, berry }) => {
    const links = alternates(berry)
      .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
      .join('');
    return `<url><loc>${SITE.origin}${path}</loc>${links}</url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

export function buildRobots(): string {
  return `User-agent: *\nAllow: /\nSitemap: ${SITE.origin}/sitemap.xml\n`;
}
