import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { LANGUAGES } from './site';

/** `/:lang/...` renders only for languages we have; anything else goes to the root page. */
export const knownLanguage: CanActivateFn = (route) =>
  LANGUAGES.some((l) => l.code === route.paramMap.get('lang')) || inject(Router).createUrlTree(['/']);
