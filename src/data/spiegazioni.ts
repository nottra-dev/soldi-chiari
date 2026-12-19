import { spiegazioniNuoveA } from './spiegazioni-nuove-a';
import { spiegazioniNuoveB } from './spiegazioni-nuove-b';
import { spiegazioniExtra } from './spiegazioni-extra';
import { spiegazioniSegreti } from './spiegazioni-segreti';
import { spiegazioniMondo } from './spiegazioni-mondo';

const tutte: Record<string, Spiegazione> = {
  ...spiegazioniNuoveA,
  ...spiegazioniNuoveB,
  ...spiegazioniExtra,
  ...spiegazioniSegreti,
  ...spiegazioniMondo,
};
