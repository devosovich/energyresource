import { Injectable, InjectionToken, inject } from '@angular/core';

import { Content, loadContent } from './content';
import { Berry, DEFAULT_LANG, Lang, parsePath } from './site';

/** Address of the page being rendered. The server config replaces it with the requested one. */
export const PAGE_PATH = new InjectionToken<string>('PAGE_PATH', {
  providedIn: 'root',
  factory: () => location.pathname,
});

/**
 * Language, berry and texts of the current page. Links between pages are plain links that load a new
 * document, so this is read once, before the first render, and never changes afterwards.
 */
@Injectable({ providedIn: 'root' })
export class CurrentPage {
  private readonly page = parsePath(inject(PAGE_PATH));

  readonly lang: Lang = this.page?.lang ?? DEFAULT_LANG;
  readonly berry: Berry = this.page?.berry ?? 'rasp';
  content!: Content;

  get berryContent() {
    return this.content.berries[this.berry];
  }

  async load(): Promise<void> {
    this.content = await loadContent(this.lang);
  }
}
