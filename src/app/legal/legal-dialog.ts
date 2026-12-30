import { Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';

import { loadLegal } from '../content';
import { CurrentPage } from '../current-page';
import { SITE } from '../site';

interface LegalDocument {
  title: string;
  sections: { heading: string; text: string }[];
}

/** Privacy policy and terms, opened by the `#privacy` and `#terms` addresses. */
@Component({
  selector: 'dialog[app-legal-dialog]',
  template: `
    @if (doc(); as doc) {
      <button type="button" (click)="dialog.close()">{{ close }} ✕</button>
      <h2>{{ doc.title }}</h2>
      <p class="date">{{ updated }}</p>
      @for (section of doc.sections; track $index) {
        <h3>{{ section.heading }}</h3>
        <p>{{ section.text }}</p>
      }
    }
  `,
  host: { '(close)': 'clearHash()', '(window:hashchange)': 'route()' },
})
export class LegalDialog {
  private readonly page = inject(CurrentPage);
  protected readonly dialog = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
  protected readonly close = this.page.content.legal.close;
  protected readonly updated = SITE.legalUpdated;
  protected readonly doc = signal<LegalDocument | null>(null);

  constructor() {
    afterNextRender(() => this.route());
  }

  protected async route(): Promise<void> {
    const name = location.hash.slice(1);
    if (name !== 'privacy' && name !== 'terms') {
      if (this.dialog.open) this.dialog.close();
      return;
    }
    const legal = await loadLegal(this.page.lang);
    if (location.hash.slice(1) !== name) return;
    const values: Record<string, string> = { ...SITE, address: legal.address };
    this.doc.set({
      title: this.page.content.legal[name],
      sections: legal[name].map(([heading, text]) => ({
        heading,
        text: text.replace(/\{(\w+)\}/g, (_, key: string) => values[key]),
      })),
    });
    if (!this.dialog.open) this.dialog.showModal();
    this.dialog.scrollTop = 0;
  }

  protected clearHash(): void {
    if (/^#(privacy|terms)$/.test(location.hash)) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
  }
}
