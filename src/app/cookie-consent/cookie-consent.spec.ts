import { TestBed } from '@angular/core/testing';

import { GOOGLE } from '../google';
import { CookieConsent, parseConsent } from './cookie-consent';

describe('CookieConsent', () => {
  beforeEach(() => localStorage.clear());

  it('asks when there is no choice, and remembers the one made', () => {
    const consent = TestBed.inject(CookieConsent);
    consent.restore();
    expect(consent.view()).toBe('banner');

    consent.choose(true, false);
    expect(consent.view()).toBeNull();
    expect(JSON.parse(localStorage.getItem('consent')!)).toMatchObject({ a: true, m: false });
  });

  it('does not ask again while the choice is valid', () => {
    localStorage.setItem('consent', JSON.stringify({ a: false, m: false, t: Date.now() }));
    const consent = TestBed.inject(CookieConsent);
    consent.restore();
    expect(consent.view()).toBeNull();
  });

  it('loads nothing from Google without consent', () => {
    GOOGLE.tagId = 'G-TEST';
    TestBed.inject(CookieConsent).choose(false, false);
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  });

  it('loads Google Analytics after consent, but not Ads', () => {
    GOOGLE.tagId = 'G-TEST';
    GOOGLE.adsId = 'AW-TEST';
    TestBed.inject(CookieConsent).choose(true, false);

    const script = document.querySelector<HTMLScriptElement>('script[src*="googletagmanager"]');
    expect(script?.src).toBe('https://www.googletagmanager.com/gtag/js?id=G-TEST');
    const calls = (window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer.map((c) => Array.from(c));
    expect(calls).toContainEqual(['config', 'G-TEST']);
    expect(calls).not.toContainEqual(['config', 'AW-TEST']);
    expect(calls).toContainEqual(['consent', 'update', expect.objectContaining({ analytics_storage: 'granted', ad_storage: 'denied' })]);
    script?.remove();
  });

  it('forgets broken records and those older than a year', () => {
    const now = Date.now();
    expect(parseConsent('{oops', now)).toBeNull();
    expect(parseConsent(null, now)).toBeNull();
    expect(parseConsent(JSON.stringify({ a: true, m: true, t: now - 366 * 864e5 }), now)).toBeNull();
    expect(parseConsent(JSON.stringify({ a: true, m: true, t: now - 864e5 }), now)).not.toBeNull();
  });
});
