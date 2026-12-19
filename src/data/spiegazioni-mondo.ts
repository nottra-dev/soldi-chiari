import type { Spiegazione } from './tipi';
import { spiegazioniMondoPaesi } from './spiegazioni-mondo-paesi';
import { spiegazioniMondoTrasversali } from './spiegazioni-mondo-trasversali';

export const spiegazioniMondo: Record<string, Spiegazione> = {
  ...spiegazioniMondoPaesi,
  ...spiegazioniMondoTrasversali,
};
