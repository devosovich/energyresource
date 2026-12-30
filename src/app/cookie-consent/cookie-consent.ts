import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

import { GOOGLE } from '../google';

/** Stored choice: analytics, marketing, time. The keys are short because visitors already have them. */
export interface ConsentRecord {
  a: boolean;
  m: boolean;
  t: number;
}

const KEY = 'consent';
/** The privacy policy promises to ask again after 12 months. */
const MAX_AGE = 365 * 864e5;

type GtagWindow = Window & { dataLayer?: unknown[] };

/** Parses a stored record; `null` when there is none, it is broken or older than a year. */
export function parseConsent(raw: string | null, now = Date.now()): ConsentRecord | null {
  try {
    const value = JSON.parse(raw ?? 'null') as ConsentRecord | null;
    return value && now - value.t < MAX_AGE ? value : null;
  } catch {
    return null;
  }
}

/** Cookie consent. Google Analytics and Ads load only after the visitor allows them. */
@Injectable({ providedIn: 'root' })
export class CookieConsent {
  private readonly document = inject(DOCUMENT);
  private loaded = false;

  readonly record = signal<ConsentRecord | null>(null);
  /** What the banner shows; `null` while it is closed. */
  readonly view = signal<'banner' | 'settings' | null>(null);

  /** Reads the stored choice, or asks for one. Browser only. */
  restore(): void {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(KEY);
    } catch {
      // Storage is blocked: ask every time.
    }
    this.record.set(parseConsent(raw));
    if (this.record()) this.apply();
    else this.view.set('banner');
  }

  choose(analytics: boolean, marketing: boolean): void {
    const previous = this.record();
    const record = { a: analytics, m: marketing, t: Date.now() };
    this.record.set(record);
    try {
      localStorage.setItem(KEY, JSON.stringify(record));
    } catch {
      // Storage is blocked: the choice lasts until the page is closed.
    }
    this.view.set(null);
    this.apply();
    if ((previous?.a && !analytics) || (previous?.m && !marketing)) {
      this.dropGoogleCookies();
      // A loaded Google tag cannot be unloaded.
      if (this.loaded) location.reload();
    }
  }

  /** A click on an order button is the lead event for Analytics and Ads. */
  trackLead(): void {
    if (this.loaded) this.gtag('event', 'generate_lead');
  }

  private apply(): void {
    const { a, m } = this.record()!;
    const ids = [a ? GOOGLE.tagId : '', m ? GOOGLE.adsId : ''].filter(Boolean);
    if (!this.loaded && !ids.length) return;
    const consent = (analytics: boolean, ads: boolean) => {
      const state = (granted: boolean) => (granted ? 'granted' : 'denied');
      return {
        analytics_storage: state(analytics),
        ad_storage: state(ads),
        ad_user_data: state(ads),
        ad_personalization: state(ads),
      };
    };
    if (!this.loaded) this.gtag('consent', 'default', consent(false, false));
    this.gtag('consent', 'update', consent(a, m));
    if (this.loaded) return;
    this.loaded = true;
    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ids[0]}`;
    this.document.head.append(script);
    this.gtag('js', new Date());
    ids.forEach((id) => this.gtag('config', id));
  }

  private gtag(..._args: unknown[]): void {
    const layer = ((window as GtagWindow).dataLayer ??= []);
    // gtag.js expects the `arguments` object itself, not an array.
    layer.push(arguments);
  }

  private dropGoogleCookies(): void {
    const host = location.hostname.split('.');
    const domains = ['', ...host.map((_, i) => `;domain=.${host.slice(i).join('.')}`)];
    this.document.cookie
      .split(';')
      .map((cookie) => cookie.split('=')[0].trim())
      .filter((name) => /^_(ga|gid|gcl)/.test(name))
      .forEach((name) => {
        for (const domain of domains) this.document.cookie = `${name}=;max-age=0;path=/${domain}`;
      });
  }
}
