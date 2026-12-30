import { Component, inject } from '@angular/core';

import { CurrentPage } from '../current-page';
import { LANGUAGES, Lang, pagePath } from '../site';
import { BerryLinks } from './berry-links';

@Component({
  selector: 'header[app-site-header]',
  imports: [BerryLinks],
  template: `
    <b>{{ t.brand }}</b>
    <select id="langs" aria-label="Language" #select (change)="switchTo(select.value)">
      @for (l of languages; track l.code) {
        <option [value]="l.code" [attr.selected]="l.code === lang ? '' : null">{{ l.code === 'uk' ? 'UA' : l.code.toUpperCase() }}</option>
      }
    </select>
    <a class="btn small" href="#order">{{ t.order }}</a>
    <nav class="tabs" app-berry-links></nav>
  `,
})
export class SiteHeader {
  private readonly page = inject(CurrentPage);
  protected readonly languages = LANGUAGES;
  protected readonly lang = this.page.lang;
  protected readonly t = this.page.content;

  /** Every language has its own address; the choice is remembered for the root page. */
  protected switchTo(lang: string): void {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Storage is blocked: the language still changes, it is just not remembered.
    }
    location.href = pagePath(lang as Lang, this.page.berry) + location.hash;
  }
}
