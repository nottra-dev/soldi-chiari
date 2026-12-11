import type { Errore } from './tipi';

export type TestoTrucco = {
  glossario: { termine: string; spiegazione: string }[];
  seSbagli: Errore[];
};
