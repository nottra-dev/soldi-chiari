import { spiegazioniNuoveA } from './spiegazioni-nuove-a';
import { spiegazioniNuoveB } from './spiegazioni-nuove-b';
import { spiegazioniExtra } from './spiegazioni-extra';
import { spiegazioniSegreti } from './spiegazioni-segreti';
import { spiegazioniWorld } from './spiegazioni-world';

const tutte: Record<string, Spiegazione> = {
  ...spiegazioniNuoveA,
  ...spiegazioniNuoveB,
  ...spiegazioniExtra,
  ...spiegazioniSegreti,
  ...spiegazioniWorld,
};
