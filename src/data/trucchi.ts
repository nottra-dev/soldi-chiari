import type { GruppoId, Trucco } from './tipi';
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

export const GRUPPI: { id: GruppoId; nome: string; descrizione: string }[] = [
  {
    id: 'bollette',
    nome: 'Bollette',
    descrizione: 'Indennizzi, stime, fasce orarie, standby e contatore.',
  },
  {
    id: 'spesa',
    nome: 'Spesa',
    descrizione: 'Prezzo esposto, scadenze, sconti e marca del supermercato.',
  },
  {
    id: 'tasse',
    nome: 'Tasse',
    descrizione: 'Detrazioni dimenticate e conguaglio IRPEF in busta paga.',
  },
  {
    id: 'mutuo',
    nome: 'Mutuo',
    descrizione: 'Surroga, estinzione anticipata, sospensione delle rate e detrazione.',
  },
  {
    id: 'multe',
    nome: 'Multe',
    descrizione: 'Termini di notifica, ricorso, autovelox e sconto del 30%.',
  },
  {
    id: 'sconti',
    nome: 'Sconti',
    descrizione: 'Offerte civetta e voci del conto corrente.',
  },
];

export const trucchi: Trucco[] = [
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

export const perGruppo = (gruppo: GruppoId) => trucchi.filter((t) => t.gruppo === gruppo);

export const percorsoTrucco = (trucco: Trucco) => `/trucchi/${trucco.slug}/`;
