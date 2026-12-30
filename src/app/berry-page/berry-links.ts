import { Component, booleanAttribute, inject, input } from '@angular/core';

import { CurrentPage } from '../current-page';
import { BERRIES, pagePath } from '../site';
import { rememberPlace } from './place';

/** Links to the three berries: header tabs, photo cards at the top, names at the bottom. */
@Component({
  selector: '[app-berry-links]',
  template: `
    @for (link of links; track link.id) {
      <a [href]="link.href" [class.on]="link.current" [attr.aria-current]="link.current ? 'page' : null" (click)="open($event, link.current)">
        @if (photos()) {
          <img [src]="'/assets/' + link.id + '-thumb.webp'" width="480" height="853" alt="" draggable="false" />
        }
        <span>{{ link.name }}</span>
      </a>
    }
  `,
})
export class BerryLinks {
  private readonly page = inject(CurrentPage);
  readonly photos = input(false, { transform: booleanAttribute });

  protected readonly links = BERRIES.map(({ id }) => ({
    id,
    href: pagePath(this.page.lang, id),
    name: this.page.content.berries[id].name,
    current: id === this.page.berry,
  }));

  protected open(event: MouseEvent, current: boolean): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (current) event.preventDefault();
    else rememberPlace(event.currentTarget as HTMLElement);
  }
}
