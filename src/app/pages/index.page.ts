import { isPlatformServer } from '@angular/common';
import { DOCUMENT, Component, PLATFORM_ID, inject } from '@angular/core';

import { ROOT_SEO, writeSeo } from '../seo';
import { DEFAULT_LANG, LANGUAGES } from '../site';

/** Sends visitors to the language they chose before, or to the first browser language we have. */
const REDIRECT = `(()=>{const L=${JSON.stringify(LANGUAGES.map((l) => l.code))};let s;try{s=localStorage.getItem('lang')}catch{}
const l=[s,...(navigator.languages||[navigator.language||'']).map(x=>x.slice(0,2).toLowerCase())].find(x=>L.includes(x))||'${DEFAULT_LANG}';
location.replace('/'+l+'/'+location.search+location.hash)})()`;

/** Root page: redirects by language; the list is for search engines and browsers without JavaScript. */
@Component({
  selector: 'app-language-page',
  template: `
    <h1>Energy Resource</h1>
    <ul>
      @for (l of languages; track l.code) {
        <li><a [href]="'/' + l.code + '/'" [attr.hreflang]="l.tag">{{ l.name }}</a></li>
      }
    </ul>
  `,
  styles: `
    :host { display: block; font: 18px/2.2 system-ui, sans-serif; text-align: center }
    h1 { font: 700 2em/2.2 system-ui, sans-serif }
    ul { list-style: none; padding: 0 }
    a { text-decoration: underline }
  `,
})
export default class LanguagePage {
  protected readonly languages = LANGUAGES;

  constructor() {
    if (!isPlatformServer(inject(PLATFORM_ID))) return;
    const document = inject(DOCUMENT);
    writeSeo(document, ROOT_SEO);
    const script = document.createElement('script');
    script.textContent = REDIRECT;
    document.head.appendChild(script);
  }
}
