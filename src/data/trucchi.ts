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
import { testoTrucchi1 } from './trucchi-testo-1';
import { testoTrucchi2 } from './trucchi-testo-2';

const testi = { ...testoTrucchi1, ...testoTrucchi2 };

export const GRUPPI: { id: GruppoId; nome: string; descrizione: string }[] = [
  {
    id: 'bollette',
    nome: 'Bollette',
    descrizione: 'Indennizzi, stime, fasce orarie, standby e contatore. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi reali, controlli',
  },
  {
    id: 'spesa',
    nome: 'Spesa',
    descrizione: 'Prezzo esposto, scadenze, sconti e marca del supermercato. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi reali,',
  },
  {
    id: 'tasse',
    nome: 'Tasse',
    descrizione: 'Detrazioni dimenticate e conguaglio in busta paga. Passi pratici, controlli e fonti ufficiali inclusi. Verifica i numeri con i tuoi dati e le fonti ufficiali.',
  },
  {
    id: 'mutuo',
    nome: 'Mutuo',
    descrizione: 'Surroga, estinzione anticipata, sospensione delle rate e detrazione. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi',
  },
  {
    id: 'multe',
    nome: 'Multe',
    descrizione: 'Termini di notifica, ricorso, autovelox e sconto del 30%. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi reali,',
  },
  {
    id: 'sconti',
    nome: 'Sconti',
    descrizione: 'Offerte civetta e voci del conto corrente. Passi pratici, controlli e fonti ufficiali inclusi. Verifica i numeri con i tuoi dati e le fonti ufficiali.',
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

export const percorsoTrucco = (trucco: Trucco) => `/trucchi/${trucco.slug}/`;
