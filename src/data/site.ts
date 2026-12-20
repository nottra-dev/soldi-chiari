export const SITE = {
  nome: 'Soldi Chiari',
  dominio: 'soldi-chiari.pages.dev',
  url: 'https://soldi-chiari.pages.dev',
  tagline: 'Bollette, busta paga e tasse spiegati in parole semplici.',
  promessa: 'In ogni pagina capisci una cosa che prima non capivi, in meno di 3 minuti.',
  locale: 'it_IT',
};

export type SezioneId = 'bollette' | 'busta-paga' | 'tasse' | 'risparmio' | 'segreti' | 'mondo' | 'secrets' | 'world';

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
    titolo: 'Bollette di luce e gas: come si leggono',
    descrizione:
      'Guide alle bollette di luce e gas: voci della fattura, costo al kWh, letture stimate, cambio fornitore e mercato libero. Una bolletta è una somma di voci.',
    sommario:
      'Una bolletta è una somma di voci. Ogni voce ha la sua regola. Qui impari a riconoscerle e a controllarle.',
  },
  {
    id: 'busta-paga',
    nome: 'Busta paga',
    path: '/busta-paga/',
    titolo: 'Busta paga: come leggerla senza essere un commercialista',
    descrizione:
      'Come leggere la busta paga: voci del cedolino, conguaglio IRPEF, detrazioni, TFR e controllo dello stipendio netto. Il cedolino è scritto. Guida',
    sommario: 'Il cedolino è scritto per chi lo compila, non per chi lo riceve. Con le guide giuste diventa leggibile anche per te.',
  },
  {
    id: 'tasse',
    nome: 'Tasse',
    path: '/tasse/',
    titolo: 'Tasse sul lavoro: imposte, addizionali e dichiarazione',
    descrizione:
      'Come si calcola l\'IRPEF a scaglioni, cosa sono le addizionali, chi deve dichiarare e come funziona il 730 precompilato. Le tasse seguono poche regole.',
    sommario: 'Le tasse seguono poche regole. Se capisci gli scaglioni, capisci quasi tutto il resto.',
  },
  {
    id: 'risparmio',
    nome: 'Risparmio',
    path: '/risparmio/',
    titolo: 'Risparmio: bolletta, conto corrente e aiuti',
    descrizione:
      'Come ridurre la bolletta della luce, misurare i consumi degli elettrodomestici, leggere l\'estratto conto e usare il bonus sociale. Guida pratica',
    sommario: 'Risparmiare non vuol dire spendere meno a caso. Vuol dire sapere dove finiscono i soldi.',
  },
  {
    id: 'segreti',
    nome: 'I segreti del sistema',
    path: '/segreti/',
    titolo: 'I segreti del sistema: evasione, accertamento e cartella',
    descrizione:
      'Come funziona l\'evasione fiscale, come viene scoperta, cosa rischi, e il percorso dalla lettera dell\'Agenzia alla cartella. Spiegato in parole semplici.',
    sommario:
      'Capire come funziona il sistema è il primo passo per non finirci dentro. Qui spieghiamo i meccanismi, non come aggirarli.',
  },
  {
    id: 'mondo',
    nome: 'Nel mondo',
    path: '/mondo/',
    titolo: "Comprare casa all'estero: tasse e costi per paese",
    descrizione:
      "Guide per comprare casa all'estero: costi di acquisto, imposte, mutuo, residenza fiscale e trappole per 10 paesi. Più 12 guide pratiche trasversali.",
    sommario:
      "Comprare casa fuori dall'Italia è possibile. Ma le regole, le tasse e i costi cambiano. Qui trovi paese per paese cosa aspettarti.",
  },
];

export const NAV = [
  { href: '/bollette/', label: 'Bollette' },
  { href: '/busta-paga/', label: 'Busta paga' },
  { href: '/tasse/', label: 'Tasse' },
  { href: '/risparmio/', label: 'Risparmio' },
  { href: '/segreti/', label: 'I segreti del sistema' },
  { href: '/mondo/', label: 'Nel mondo' },
  { href: '/trucchi/', label: 'Trucchi' },
  { href: '/calcolatori/', label: 'Calcolatori' },
  { href: '/guide/', label: 'Tutte le guide' },
];
