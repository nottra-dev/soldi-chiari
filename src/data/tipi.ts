import type { SezioneId } from './site';

export type EsitoVoce = 'evitabile' | 'non-evitabile' | 'dipende';

export type Voce = {
  nome: string;
  significato: string;
  esito: EsitoVoce;
  etichettaEsito?: string;
};

export type Passo = {
  titolo: string;
  testo: string;
};

export type Errore = {
  titolo: string;
  testo: string;
};

export type Tabella = {
  titolo: string;
  colonne: string[];
  righe: string[][];
  nota?: string;
  numeriDopoLaPrima?: boolean;
};

export type LinkUtile = {
  href: string;
  testo: string;
  perche: string;
};

export type Fonte = {
  nome: string;
  url: string;
  consultato: string;
};

export type Widget = 'bolletta' | 'irpef' | 'elettrodomestico';

export type PaginaChiave = {
  inBreve: { lead: string; punti: string[] };
  aChiServe: string[];
  aChiNo: string[];
  esempio: { titolo: string; righe: string[]; totale?: string; nota?: string };
  dati: {
    titolo: string;
    colonne: string[];
    righe: string[][];
    nota?: string;
    fonte: { nome: string; url: string; verificato: string };
  };
  faq: { domanda: string; risposta: string }[];
  strumento?: { href: string; nome: string; perche: string };
};

export type Spiegazione = {
  dueRighe: string;
  paroleSemplici: string[];
  glossario: { termine: string; spiegazione: string }[];
  passi: Passo[];
  controlli: string[];
  quantoCiVuole: string[];
  quandoNo: string[];
  seSbagli: Errore[];
  faq?: { domanda: string; risposta: string }[];
  professionista?: string[];
  tabella?: Tabella;
};

export type GruppoId = 'bollette' | 'spesa' | 'tasse' | 'mutuo' | 'multe' | 'sconti';

export type QuantoVale = {
  tipo: 'documentato' | 'dipende';
  testo: string[];
  daCosa?: string[];
  tabella?: Tabella;
};

export type Trucco = {
  slug: string;
  gruppo: GruppoId;
  titolo: string;
  descrizione: string;
  sommario: string;
  verificato: string;
  cosa: string[];
  regola: string;
  funziona: string[];
  passi: (Passo | string)[];
  quantoVale: QuantoVale;
  limiti: string[];
  glossario?: { termine: string; spiegazione: string }[];
  seSbagli?: Errore[];
  link: LinkUtile[];
  fonti: Fonte[];
};

export type Articolo = {
  slug: string;
  sezione: SezioneId;
  titolo: string;
  descrizione: string;
  sommario: string;
  minuti: number;
  verificato: string;
  limiti?: string[];
  aCosaServe: string[];
  passi: Passo[];
  voci?: { titolo: string; elenco: Voce[] };
  tabella?: Tabella;
  elenco?: { titolo: string; punti: string[] };
  widget?: Widget;
  errori: Errore[];
  controllo: string[];
  link: LinkUtile[];
  fonti: Fonte[];
};
