import { Component, inject, signal } from '@angular/core';

import { CookieConsent } from '../cookie-consent/cookie-consent';
import { CurrentPage } from '../current-page';
import { SITE } from '../site';

@Component({
  selector: '[app-contacts]',
  template: `
    <div class="more">
      <p class="lbl">Tel · WhatsApp</p>
      <p class="num">{{ phone }}</p>
      <a class="btn write call" [href]="'tel:' + site.phone" (click)="consent.trackLead()">{{ t.call }}</a>
      <a class="btn write wa" target="_blank" rel="noopener" [href]="'https://wa.me/' + site.whatsapp" (click)="consent.trackLead()">{{ t.whatsapp }}</a>
    </div>
    <svg class="env" viewBox="0 0 48 36" aria-hidden="true"><rect x="2" y="2" width="44" height="32" rx="5" /><path d="M4 6l20 15L44 6" /></svg>
    <p class="lbl">{{ t.emailLabel }}</p>
    <p class="addr" #address>{{ site.email }}</p>
    <a class="btn write" [href]="mailto" (click)="consent.trackLead()">{{ t.write }}</a>
    <button type="button" class="copy" (click)="copy(address)">{{ copied() ? t.copied : t.copy }}</button>
    <p class="tip">{{ t.tip }}</p>
    <ul>
      @for (tip of t.tips; track tip) {
        <li>{{ tip }}</li>
      }
    </ul>
  `,
})
export class Contacts {
  private readonly page = inject(CurrentPage);
  protected readonly consent = inject(CookieConsent);
  protected readonly site = SITE;
  protected readonly t = this.page.content.contacts;
  protected readonly phone = SITE.phone.replace(/^(\+380)(\d\d)(\d{3})(\d{4})$/, '$1 $2 $3 $4');
  protected readonly mailto =
    `mailto:${SITE.email}?subject=${encodeURIComponent(this.page.berryContent.order)}` +
    `&body=${encodeURIComponent(this.t.tips.map((tip) => `${tip}: `).join('\n'))}`;
  protected readonly copied = signal(false);

  protected async copy(address: HTMLElement): Promise<void> {
    this.consent.trackLead();
    try {
      await navigator.clipboard.writeText(SITE.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // No clipboard access: select the address so it can be copied by hand.
      getSelection()?.selectAllChildren(address);
    }
  }
}
