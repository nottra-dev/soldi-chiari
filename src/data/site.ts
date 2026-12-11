export const SITE = {
  nome: 'Soldi Chiari',
  dominio: 'soldi-chiari.pages.dev',
  url: 'https://soldi-chiari.pages.dev',
  tagline: 'Bollette, busta paga e tasse spiegati in parole semplici.',
  promessa: 'In ogni pagina capisci una cosa che prima non capivi, in meno di 3 minuti.',
  locale: 'it_IT',
};

export type SezioneId = 'bollette' | 'busta-paga' | 'tasse' | 'risparmio';

export type Sezione = {
  id: SezioneId;
  nome: string;
  path: string;
  titolo: string;
  descrizione: string;
  sommario: string;
};

export const SEZIONI: Sezione[] = [
  {
    id: 'bollette',
    nome: 'Bollette',
    path: '/bollette/',
    titolo: 'Bollette di luce e gas: come si leggono e cosa controllare',
    descrizione:
      'Guide alle bollette di luce e gas: voci della fattura, costo al kWh, letture stimate, cambio fornitore e mercato libero.',
    sommario:
      'Una bolletta non è un numero casuale. È una somma di voci, ognuna con una regola. Qui impari a riconoscerle.',
  },
  {
    id: 'busta-paga',
    nome: 'Busta paga',
    path: '/busta-paga/',
    titolo: 'Busta paga: come leggerla senza essere un commercialista',
    descrizione:
      'Come leggere la busta paga: voci del cedolino, conguaglio IRPEF, detrazioni, TFR e controllo dello stipendio netto.',
    sommario:
      'Il cedolino è scritto per chi lo compila, non per chi lo riceve. Con sei guide diventa leggibile.',
  },
  {
    id: 'tasse',
    nome: 'Tasse',
    path: '/tasse/',
    titolo: 'Tasse sul lavoro: IRPEF, addizionali e dichiarazione',
    descrizione:
      'Come si calcola l’IRPEF a scaglioni, cosa sono le addizionali, chi deve dichiarare e come funziona il 730 precompilato.',
    sommario: 'Le tasse sul lavoro seguono poche regole. Se conosci gli scaglioni, capisci quasi tutto il resto.',
  },
  {
    id: 'risparmio',
    nome: 'Risparmio',
    path: '/risparmio/',
    titolo: 'Risparmio: bolletta, conto corrente e aiuti',
    descrizione:
      'Come ridurre la bolletta della luce, misurare i consumi degli elettrodomestici, leggere l’estratto conto e usare il bonus sociale.',
    sommario: 'Risparmiare non vuol dire spendere meno a caso. Vuol dire sapere dove finiscono i soldi.',
  },
];

export const NAV = [
  { href: '/bollette/', label: 'Bollette' },
  { href: '/busta-paga/', label: 'Busta paga' },
  { href: '/tasse/', label: 'Tasse' },
  { href: '/risparmio/', label: 'Risparmio' },
  { href: '/trucchi/', label: 'Trucchi' },
  { href: '/calcolatori/', label: 'Calcolatori' },
  { href: '/guide/', label: 'Tutte le guide' },
];
