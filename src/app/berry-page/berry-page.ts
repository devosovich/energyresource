import { isPlatformServer } from '@angular/common';
import {
  DOCUMENT,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';

import { CookieBanner } from '../cookie-consent/cookie-banner';
import { CookieConsent } from '../cookie-consent/cookie-consent';
import { CurrentPage } from '../current-page';
import { LegalDialog } from '../legal/legal-dialog';
import { berryPageSeo, writeSeo } from '../seo';
import { SITE } from '../site';
import { BerryLinks } from './berry-links';
import { Contacts } from './contacts';
import { startEffects } from './effects';
import { restorePlace } from './place';
import { SiteHeader } from './site-header';

/**
 * The page of one berry in one language. Components attach to plain elements as attributes, because
 * src/styles.css relies on the order and nesting of the sections.
 */
@Component({
  selector: 'app-berry-page',
  imports: [SiteHeader, BerryLinks, Contacts, CookieBanner, LegalDialog],
  templateUrl: './berry-page.html',
  styles: ':host { display: contents }',
})
export default class BerryPage {
  private readonly page = inject(CurrentPage);
  protected readonly consent = inject(CookieConsent);
  protected readonly site = SITE;
  protected readonly t = this.page.content;
  protected readonly b = this.page.berryContent;
  protected readonly photo = `/assets/${this.page.berry}`;
  protected readonly words = this.b.about.split(' ');

  constructor() {
    if (isPlatformServer(inject(PLATFORM_ID))) {
      writeSeo(inject(DOCUMENT), berryPageSeo(this.page.lang, this.page.berry, this.t));
    }
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    // Browser only: the pre-rendered HTML always shows every section fully.
    afterNextRender(() => {
      restorePlace(host.querySelector('main')!);
      destroyRef.onDestroy(startEffects(host));
      this.consent.restore();
    });
  }
}
