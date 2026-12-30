import type { Content } from './content';
import { Alternate, Berry, LANGUAGES, Lang, SITE, alternates, pagePath } from './site';

export interface PageSeo {
  readonly path: string;
  readonly htmlLang: string;
  readonly ogLocale: string;
  readonly title: string;
  readonly description: string;
  /** Berry whose photo is used for link previews. */
  readonly image: Berry;
  readonly alternates: readonly Alternate[];
  readonly jsonLd: object;
}

const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE.origin}/#organization`,
  name: SITE.company,
  alternateName: ['Energy Resource', 'Енърджи Ресурс', 'Енерджі Ресурс', 'Энерджи Ресурс'],
  url: `${SITE.origin}/`,
  logo: `${SITE.origin}/assets/touch-icon.png`,
  image: `${SITE.origin}/assets/share-rasp.jpg`,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '19 27-mi Yuli Str., floor 2, apt. 4, Odesos district',
    addressLocality: 'Varna',
    postalCode: '9000',
    addressCountry: 'BG',
  },
  identifier: { '@type': 'PropertyValue', propertyID: 'UIC', value: SITE.uic },
  areaServed: { '@type': 'Continent', name: 'Europe' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: SITE.email,
    telephone: SITE.phone,
  },
};

export function berryPageSeo(lang: Lang, berry: Berry, content: Content): PageSeo {
  const language = LANGUAGES.find((l) => l.code === lang)!;
  return {
    path: pagePath(lang, berry),
    htmlLang: lang === 'en' ? 'en-GB' : language.tag,
    ogLocale: language.og,
    ...content.berries[berry].seo,
    image: berry,
    alternates: alternates(berry),
    jsonLd: { '@context': 'https://schema.org', ...ORGANIZATION },
  };
}

export const ROOT_SEO: PageSeo = {
  path: '/',
  htmlLang: 'en',
  ogLocale: 'en_GB',
  title: 'Energy Resource · Frozen raspberries, cherries and strawberries',
  description:
    'Energy Resource supplies frozen raspberries, cherries and strawberries to businesses across Europe. Choose your language to see products and contacts.',
  image: 'rasp',
  alternates: alternates('rasp'),
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      {
        '@type': 'WebSite',
        '@id': `${SITE.origin}/#website`,
        name: 'Energy Resource',
        url: `${SITE.origin}/`,
        publisher: { '@id': `${SITE.origin}/#organization` },
      },
    ],
  },
};

/** Writes everything search engines and link previews read. Needed only while pre-rendering. */
export function writeSeo(document: Document, seo: PageSeo): void {
  const url = SITE.origin + seo.path;
  // setAttribute rather than the `lang` property, which the server-side DOM does not serialize.
  document.documentElement.setAttribute('lang', seo.htmlLang);
  document.title = seo.title;

  const add = (tag: string, attributes: Record<string, string>, text = '') => {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    if (text) element.textContent = text;
    document.head.appendChild(element);
  };

  add('meta', { name: 'description', content: seo.description });
  add('link', { rel: 'canonical', href: url });
  for (const a of seo.alternates) add('link', { rel: 'alternate', hreflang: a.hreflang, href: a.href });

  const og = {
    type: 'website',
    site_name: 'Energy Resource',
    title: seo.title.replace(/ \| .*$/, ''),
    description: seo.description,
    url,
    locale: seo.ogLocale,
    image: `${SITE.origin}/assets/share-${seo.image}.jpg`,
    'image:width': '1200',
    'image:height': '630',
  };
  for (const [name, content] of Object.entries(og)) add('meta', { property: `og:${name}`, content });
  add('meta', { name: 'twitter:card', content: 'summary_large_image' });
  add('script', { type: 'application/ld+json' }, JSON.stringify(seo.jsonLd));
}
