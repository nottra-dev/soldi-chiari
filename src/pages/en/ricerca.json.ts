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
    categoria: 'Tips',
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
    testo: `${sezione.sommario} ${sezione.descrizione}`.trim(),
  });
}

const statiche: VoceRicerca[] = [
  {
    titolo: 'Soldi Chiari — bills, payslips and taxes in plain words',
    url: '/en/',
    categoria: 'Home',
    testo: 'Short guides, official sources and calculators that help you understand bills, payslips, taxes and saving in a few minutes.',
  },
  {
    titolo: 'All guides',
    url: '/en/guide/',
    categoria: 'Guides',
    testo: 'The full list of guides on bills, payslips, taxes and saving.',
  },
  {
    titolo: 'All calculators',
    url: '/en/calcolatori/',
    categoria: 'Calculators',
    testo: 'Calculators for net pay, mortgage payment, ISEE (means-tested income indicator), electricity bill, gas, two-rate plans, IRPEF (Italian personal income tax) and appliance use.',
  },
  {
    titolo: 'All tips',
    url: '/en/trucchi/',
    categoria: 'Tips',
    testo: 'Little-known rules, compensation and rights, grouped by bills, groceries, taxes, mortgage, fines and discounts.',
  },
  {
    titolo: 'Who we are',
    url: '/en/chi-siamo/',
    categoria: 'The site',
    testo: 'The Soldi Chiari project, how we work, our sources and the NOTTRA name.',
  },
  {
    titolo: 'Contact',
    url: '/en/contatti/',
    categoria: 'The site',
    testo: 'How to report an error in a guide, and where to go for help with your own case.',
  },
  {
    titolo: 'Accessibility statement',
    url: '/en/accessibilita/',
    categoria: 'The site',
    testo: 'Accessibility of the site: checks done, tools used, limits and contact.',
  },
  {
    titolo: 'Glossary',
    url: '/en/glossario/',
    categoria: 'The site',
    testo: 'Every word used in the guides and calculators, explained in one sentence.',
  },
  {
    titolo: 'Content updates',
    url: '/en/aggiornamenti/',
    categoria: 'The site',
    testo: 'When each guide and calculator was last checked.',
  },
  {
    titolo: 'Privacy',
    url: '/en/privacy/',
    categoria: 'Legal',
    testo: 'Personal data, visit statistics, consent and your rights.',
  },
  {
    titolo: 'Cookies',
    url: '/en/cookie/',
    categoria: 'Legal',
    testo: 'Cookies used by the site and how to accept or refuse visit statistics.',
  },
  {
    titolo: 'Terms of use',
    url: '/en/termini/',
    categoria: 'Legal',
    testo: 'Rules of use, information content and liability.',
  },
  {
    titolo: 'Disclosure',
    url: '/en/disclosure/',
    categoria: 'Legal',
    testo: 'How the site is funded and how we choose our sources.',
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
