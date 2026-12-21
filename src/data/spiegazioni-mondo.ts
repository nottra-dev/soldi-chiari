import type { Spiegazione } from './tipi';
import { spiegazioniMondoPaesi } from './spiegazioni-mondo-paesi';
import { spiegazioniMondoTrasversali } from './spiegazioni-mondo-trasversali';
import { spiegazioniMondoNuovi } from './spiegazioni-mondo-nuovi';

export const spiegazioniMondo: Record<string, Spiegazione> = {
  ...spiegazioniMondoPaesi,
  ...spiegazioniMondoTrasversali,
  ...spiegazioniMondoNuovi,
};
