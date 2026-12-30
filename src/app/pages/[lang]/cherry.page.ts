import { RouteMeta } from '@analogjs/router';

import { knownLanguage } from '../../known-language.guard';

export const routeMeta: RouteMeta = { canActivate: [knownLanguage] };

export { default } from '../../berry-page/berry-page';
