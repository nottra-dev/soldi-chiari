import type { Spiegazione } from '../tipi';
import { spiegazioniBollette } from './spiegazioni-bollette';
import { spiegazioniBustaPaga } from './spiegazioni-busta-paga';
import { spiegazioniTasse } from './spiegazioni-tasse';
import { spiegazioniRisparmio } from './spiegazioni-risparmio';
import { spiegazioniNuoveA } from './spiegazioni-nuove-a';
import { spiegazioniNuoveB } from './spiegazioni-nuove-b';
import { spiegazioniExtra } from './spiegazioni-extra';
import { spiegazioniSecrets } from './spiegazioni-secrets';
import { spiegazioniWorld } from './spiegazioni-world';
import { spiegazioni2027 } from './spiegazioni-2027';

const tutte: Record<string, Spiegazione> = {
  ...spiegazioniBollette,
  ...spiegazioniBustaPaga,
  ...spiegazioniTasse,
  ...spiegazioniRisparmio,
  ...spiegazioniNuoveA,
  ...spiegazioniNuoveB,
  ...spiegazioniExtra,
  ...spiegazioniSecrets,
  ...spiegazioniWorld,
  ...spiegazioni2027,
};

export const spiegazioneDi = (slug: string): Spiegazione => {
  const spiegazione = tutte[slug];
  if (!spiegazione) throw new Error(`The rewritten text for the guide is missing: ${slug}`);
  return spiegazione;
};

export const spiegazioni = tutte;
