import type { Spiegazione } from '../tipi';
import { spiegazioniWorldPaesi } from './spiegazioni-world-paesi';
import { spiegazioniWorldTrasversali } from './spiegazioni-world-trasversali';

export const spiegazioniWorld: Record<string, Spiegazione> = {
  ...spiegazioniWorldPaesi,
  ...spiegazioniWorldTrasversali,
};
