import { APP_BASE_HREF, LocationStrategy, TrailingSlashPathLocationStrategy } from '@angular/common';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideFileRouter } from '@analogjs/router';

import { CurrentPage } from './current-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(),
    provideClientHydration(),
    // Instead of a <base> tag, which would turn `#order` links into links to the root page.
    { provide: APP_BASE_HREF, useValue: '/' },
    // Keeps `/en/` as it is: by default the router would change the address to `/en`.
    { provide: LocationStrategy, useClass: TrailingSlashPathLocationStrategy },
    provideAppInitializer(() => inject(CurrentPage).load()),
  ],
};
