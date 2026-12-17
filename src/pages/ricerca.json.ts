import type { APIRoute } from 'astro';
import { SEZIONI } from '../data/site';
import { guide, percorso, sezioneDi } from '../data/guide';
import { trucchi, percorsoTrucco } from '../data/trucchi';
import { elencoCalcolatori } from '../data/calcolatori';
import { elencoCalcolatoriExtra } from '../data/calcolatori-extra';

type VoceRicerca = {
  titolo: string;
  url: string;
  categoria: string;
  testo: string;
};

const voci = new Map<string, VoceRicerca>();

const aggiungi = (voce: VoceRicerca) => {
  if (!voci.has(voce.url)) voci.set(voce.url, voce);
};

for (const guida of guide) {
  const extra = [
    ...guida.aCosaServe,
    ...guida.passi.map((passo) => passo.titolo),
    ...(guida.voci?.elenco.map((voce) => voce.nome) ?? []),
  ];
  aggiungi({
    titolo: guida.titolo,
    url: percorso(guida),
    categoria: sezioneDi(guida.sezione).nome,
    testo: [guida.sommario, guida.descrizione, ...extra].join(' '),
  });
}

for (const trucco of trucchi) {
  aggiungi({
    titolo: trucco.titolo,
    url: percorsoTrucco(trucco),
    categoria: 'Trucchi',
    testo: [trucco.sommario, trucco.descrizione, trucco.gruppo].join(' '),
  });
}

for (const calcolatore of [...elencoCalcolatori, ...elencoCalcolatoriExtra]) {
  aggiungi({
    titolo: calcolatore.titolo,
    url: calcolatore.href,
    categoria: 'Calcolatori',
    testo: calcolatore.descrizione,
  });
}

for (const sezione of SEZIONI) {
  aggiungi({
    titolo: sezione.titolo,
    url: sezione.path,
    categoria: sezione.nome,
    testo: `${sezione.sommario} ${sezione.descrizione}`,
  });
}

const statiche: VoceRicerca[] = [
  {
    titolo: 'Soldi Chiari — capire bollette, busta paga e tasse',
    url: '/',
    categoria: 'Home',
    testo: 'Guide brevi, fonti ufficiali e calcolatori per capire bollette, busta paga, tasse e risparmio in pochi minuti.',
  },
  {
    titolo: 'Tutte le guide',
    url: '/guide/',
    categoria: 'Guide',
    testo: 'Elenco completo delle guide su bollette, busta paga, tasse e risparmio.',
  },
  {
    titolo: 'Tutti i calcolatori',
    url: '/calcolatori/',
    categoria: 'Calcolatori',
    testo: 'Calcolatori per stipendio netto, rata del mutuo, ISEE, bolletta, gas, bioraria, IRPEF e consumi.',
  },
  {
    titolo: 'Tutti i trucchi',
    url: '/trucchi/',
    categoria: 'Trucchi',
    testo: 'Regole, indennizzi e diritti poco conosciuti divisi in bollette, spesa, tasse, mutuo, multe e sconti.',
  },
  {
    titolo: 'Chi siamo',
    url: '/chi-siamo/',
    categoria: 'Il sito',
    testo: 'Il progetto Soldi Chiari, il metodo, le fonti e il marchio NOTTRA.',
  },
  {
    titolo: 'Contatti',
    url: '/contatti/',
    categoria: 'Il sito',
    testo: 'Scrivi a contact@nottra.is-a.dev per segnalazioni, correzioni e proposte.',
  },
  {
    titolo: 'Dichiarazione di accessibilità',
    url: '/accessibilita/',
    categoria: 'Il sito',
    testo: 'Accessibilità del sito: verifiche fatte, strumenti automatici, limiti e contatto.',
  },
  {
    titolo: 'Glossario',
    url: '/glossario/',
    categoria: 'Il sito',
    testo: 'Tutti i termini usati nelle guide e nei calcolatori, spiegati in una frase.',
  },
  {
    titolo: 'Aggiornamenti dei contenuti',
    url: '/aggiornamenti/',
    categoria: 'Il sito',
    testo: 'Quando ogni guida e ogni calcolatore è stato aggiornato l’ultima volta.',
  },
  {
    titolo: 'Privacy',
    url: '/privacy/',
    categoria: 'Legale',
    testo: 'Dati personali, misure delle visite, consenso e diritti.',
  },
  {
    titolo: 'Cookie',
    url: '/cookie/',
    categoria: 'Legale',
    testo: 'Cookie usati dal sito e come accettare o rifiutare le misure delle visite.',
  },
  {
    titolo: 'Termini',
    url: '/termini/',
    categoria: 'Legale',
    testo: 'Condizioni d’uso, contenuti informativi e responsabilità.',
  },
  {
    titolo: 'Disclosure',
    url: '/disclosure/',
    categoria: 'Legale',
    testo: 'Come il sito si finanzia e come sceglie le fonti.',
  },
];

for (const voce of statiche) aggiungi(voce);

const indice = Array.from(voci.values());

export const GET: APIRoute = () =>
  new Response(JSON.stringify(indice), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
