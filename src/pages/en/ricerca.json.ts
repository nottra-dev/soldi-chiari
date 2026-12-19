import type { APIRoute } from 'astro';
import { SEZIONI } from '../../data/en/site';
import { guide, percorso, sezioneDi } from '../../data/en/guide';
import { trucchi, percorsoTrucco } from '../../data/en/trucchi';
import { elencoCalcolatori } from '../../data/en/calcolatori';
import { elencoCalcolatoriExtra } from '../../data/en/calcolatori-extra';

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
    categoria: 'Tricks',
    testo: [trucco.sommario, trucco.descrizione, trucco.gruppo].join(' '),
  });
}

for (const calcolatore of [...elencoCalcolatori, ...elencoCalcolatoriExtra]) {
  aggiungi({
    titolo: calcolatore.titolo,
    url: calcolatore.href,
    categoria: 'Calculators',
    testo: calcolatore.descrizione,
  });
}

for (const sezione of SEZIONI) {
  aggiungi({
    titolo: sezione.titolo,
    url: sezione.path,
    categoria: sezione.nome,
    testo: `${sezione.sommario} {sezione.descrizione}`,
  });
}

const statiche: VoceRicerca[] = [
  {
    titolo: 'Soldi Chiari — understand bills, pay stubs and taxes',
    url: '/en/',
    categoria: 'Home',
    testo: 'Short guides, official sources and calculators to understand bills, pay slips, taxes and savings in just a few minutes.',
  },
  {
    titolo: 'All guides',
    url: '/en/guide/',
    categoria: 'Guides',
    testo: 'Complete list of guides on bills, paychecks, taxes and savings.',
  },
  {
    titolo: 'All calculators',
    url: '/en/calcolatori/',
    categoria: 'Calculators',
    testo: 'Calculators for net salary, mortgage payment, ISEE (means-tested income indicator), utility bill, gas, daily rate, IRPEF (Italian personal income tax) and consumption.',
  },
  {
    titolo: 'All the tricks',
    url: '/en/trucchi/',
    categoria: 'Tricks',
    testo: 'Little-known rules, compensation and rights divided into bills, expenses, taxes, mortgage, fines and discounts.',
  },
  {
    titolo: 'Who we are',
    url: '/en/chi-siamo/',
    categoria: 'The site',
    testo: 'The project Soldi Chiari, the method, the sources and the brand NOTTRA.',
  },
  {
    titolo: 'Contacts',
    url: '/en/contatti/',
    categoria: 'The site',
    testo: 'Write to contact@nottra.is-a.dev for reports, corrections and proposals.',
  },
  {
    titolo: 'Accessibility statement',
    url: '/en/accessibilita/',
    categoria: 'The site',
    testo: 'Site accessibility: checks done, automatic tools, limits and contact.',
  },
  {
    titolo: 'Glossary',
    url: '/en/glossario/',
    categoria: 'The site',
    testo: 'All terms used in guides and calculators, explained in one sentence.',
  },
  {
    titolo: 'Content updates',
    url: '/en/aggiornamenti/',
    categoria: 'The site',
    testo: 'When each guide and calculator was last updated.',
  },
  {
    titolo: 'Privacy',
    url: '/en/privacy/',
    categoria: 'Legal',
    testo: 'Personal data, visit measurements, consent and rights.',
  },
  {
    titolo: 'Cookies',
    url: '/en/cookie/',
    categoria: 'Legal',
    testo: 'Cookies used by the site and how to accept or reject visit measurements.',
  },
  {
    titolo: 'Terms',
    url: '/en/termini/',
    categoria: 'Legal',
    testo: 'Conditions of use, information contents and responsibilities.',
  },
  {
    titolo: 'Disclosure',
    url: '/en/disclosure/',
    categoria: 'Legal',
    testo: 'How the site is financed and how it chooses sources.',
  },
];

for (const voce of statiche) aggiungi(voce);

const indice = Array.from(voci.values());

export const GET: APIRoute = () =>
  new Response(JSON.stringify(indice), {
    headers: {
      'Content-Type': 'applications/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
