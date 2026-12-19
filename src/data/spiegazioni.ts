import type { Spiegazione } from './tipi';
import { spiegazioniBollette } from './spiegazioni-bollette';
import { spiegazioniBustaPaga } from './spiegazioni-busta-paga';
import { spiegazioniTasse } from './spiegazioni-tasse';
import { spiegazioniRisparmio } from './spiegazioni-risparmio';
import { spiegazioniNuoveA } from './spiegazioni-nuove-a';
import { spiegazioniNuoveB } from './spiegazioni-nuove-b';
import { spiegazioniExtra } from './spiegazioni-extra';
import { spiegazioniSegreti } from './spiegazioni-segreti';

const tutte: Record<string, Spiegazione> = {
  ...spiegazioniBollette,
  ...spiegazioniBustaPaga,
  ...spiegazioniTasse,
  ...spiegazioniRisparmio,
  ...spiegazioniNuoveA,
  ...spiegazioniNuoveB,
  ...spiegazioniExtra,
  ...spiegazioniSegreti,
};

export const spiegazioneDi = (slug: string): Spiegazione => {
  const spiegazione = tutte[slug];
  if (!spiegazione) throw new Error(`Manca il testo riscritto per la guida: ${slug}`);
  return spiegazione;
};

export const spiegazioni = tutte;
