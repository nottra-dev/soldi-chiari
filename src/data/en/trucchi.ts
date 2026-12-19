import type { GruppoId, Trucco } from '../tipi';
import { trucchiBollette1 } from './trucchi-bollette-1';
import { trucchiBollette2 } from './trucchi-bollette-2';
import { trucchiMutuo1 } from './trucchi-mutuo-1';
import { trucchiMutuo2 } from './trucchi-mutuo-2';
import { trucchiMulte1 } from './trucchi-multe-1';
import { trucchiMulte2 } from './trucchi-multe-2';
import { trucchiSconti } from './trucchi-sconti';
import { trucchiSpesa } from './trucchi-spesa';
import { trucchiTasse } from './trucchi-tasse';
import { trucchiMulte3 } from './trucchi-multe-3';
import { testoTrucchi1 } from './trucchi-testo-1';
import { testoTrucchi2 } from './trucchi-testo-2';

const testi = { ...testoTrucchi1, ...testoTrucchi2 };

export const GRUPPI: { id: GruppoId; nome: string; descrizione: string }[] = [
  {
    id: 'bollette',
    nome: 'Bills',
    descrizione: 'Compensation, estimates, time slots, standby and meters.',
  },
  {
    id: 'spesa',
    nome: 'Groceries',
    descrizione: 'Displayed price, expiry dates, discounts and supermarket brands.',
  },
  {
    id: 'tasse',
    nome: 'Taxes',
    descrizione: 'Forgotten deductions and payslip adjustments.',
  },
  {
    id: 'mutuo',
    nome: 'Mortgage',
    descrizione: 'Switching banks (surroga), early repayment, payment holidays and tax relief.',
  },
  {
    id: 'multe',
    nome: 'Fines',
    descrizione: 'Notification deadlines, appeals, speed cameras and the 30% discount.',
  },
  {
    id: 'sconti',
    nome: 'Discounts',
    descrizione: 'Too-good-to-be-true offers and current account fees.',
  },
];

const elenco: Trucco[] = [
  ...trucchiBollette1,
  ...trucchiBollette2,
  ...trucchiSpesa,
  ...trucchiTasse,
  ...trucchiMutuo1,
  ...trucchiMutuo2,
  ...trucchiMulte1,
  ...trucchiMulte2,
  ...trucchiMulte3,
  ...trucchiSconti,
];

export const trucchi: Trucco[] = elenco.map((trucco) => ({ ...trucco, ...testi[trucco.slug] }));

export const perGruppo = (gruppo: GruppoId) => trucchi.filter((t) => t.gruppo === gruppo);

export const percorsoTrucco = (trucco: Trucco) => `/en/trucchi/${trucco.slug}/`;
