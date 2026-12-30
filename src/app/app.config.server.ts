import { ApplicationConfig, inject, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { REQUEST } from '@analogjs/router/tokens';

import { appConfig } from './app.config';
import { PAGE_PATH } from './current-page';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    {
      provide: PAGE_PATH,
      useFactory: () => {
        const request = inject(REQUEST, { optional: true });
        return request?.originalUrl ?? request?.url ?? '/';
      },
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
