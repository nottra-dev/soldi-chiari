import type { Spiegazione } from '../tipi';
import { spiegazioniWorldPaesi } from './spiegazioni-world-paesi';
import { spiegazioniWorldTrasversali } from './spiegazioni-world-trasversali';
import { spiegazioniWorldNuovi } from './spiegazioni-world-nuovi';

export const spiegazioniWorld: Record<string, Spiegazione> = {
  ...spiegazioniWorldPaesi,
  ...spiegazioniWorldTrasversali,
  ...spiegazioniWorldNuovi,
};
