import { Component, inject } from '@angular/core';

import { CurrentPage } from '../current-page';
import { CookieConsent } from './cookie-consent';

@Component({
  selector: '[app-cookie-banner]',
  template: `
    <b class="ct">{{ t.title }}</b>
    <p>{{ t.text }}</p>
    <div class="opts" [hidden]="consent.view() !== 'settings'">
      <label><input type="checkbox" checked disabled /><span><b>{{ t.necessary }}</b><small>{{ t.necessaryText }}</small></span></label>
      <label><input type="checkbox" #analytics [checked]="consent.record()?.a" /><span><b>{{ t.analytics }}</b><small>{{ t.analyticsText }}</small></span></label>
      <label><input type="checkbox" #marketing [checked]="consent.record()?.m" /><span><b>{{ t.marketing }}</b><small>{{ t.marketingText }}</small></span></label>
    </div>
    <div class="row">
      <button type="button" class="choice" (click)="consent.choose(false, false)">{{ t.reject }}</button>
      <button type="button" class="choice" (click)="consent.choose(true, true)">{{ t.accept }}</button>
    </div>
    <div class="row">
      @if (consent.view() === 'settings') {
        <button type="button" class="link" (click)="consent.choose(analytics.checked, marketing.checked)">{{ t.save }}</button>
      } @else {
        <button type="button" class="link" (click)="consent.view.set('settings')">{{ t.settings }}</button>
      }
      <a href="#privacy" class="link">{{ privacy }}</a>
    </div>
  `,
})
export class CookieBanner {
  private readonly content = inject(CurrentPage).content;
  protected readonly consent = inject(CookieConsent);
  protected readonly t = this.content.cookies;
  protected readonly privacy = this.content.legal.privacy;
}
