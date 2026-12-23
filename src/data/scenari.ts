import { scenariGrezzi, type ScenarioGrezzo } from './scenari-dati';

export type ScenarioPagina = {
  slug: string;
  calcolatore: string;
  hrefCalcolatore: string;
  h1: string;
  title: string;
  description: string;
  inBreve: { lead: string; punti: string[] };
  tabellaTitolo: string;
  colonne: string[];
  righe: { voce: string; calcolo: string; valore: string }[];
  come: string[];
  nota: string;
  faq: { domanda: string; risposta: string }[];
  link: { href: string; testo: string; perche: string }[];
  fonti: { nome: string; url: string }[];
};

export function formatoIt(s: ScenarioGrezzo): ScenarioPagina {
  return {
    slug: s.slug,
    calcolatore: s.calcolatore,
    hrefCalcolatore: s.hrefCalcolatore.it,
    h1: s.h1.it,
    title: s.title.it,
    description: s.description.it,
    inBreve: { lead: s.inBreveLead.it, punti: s.inBrevePunti.map((p) => p.it) },
    tabellaTitolo: s.tabellaTitolo.it,
    colonne: s.colonne.it,
    righe: s.righe.map((riga) => ({ voce: riga.voce.it, calcolo: riga.calcolo.it, valore: riga.valore.it })),
    come: s.come.map((p) => p.it),
    nota: s.nota.it,
    faq: s.faq.map((voce) => ({ domanda: voce.domanda.it, risposta: voce.risposta.it })),
    link: s.link.map((voce) => ({ href: voce.href.it, testo: voce.testo.it, perche: voce.perche.it })),
    fonti: s.fonti.map((fonte) => ({ nome: fonte.nome.it, url: fonte.url })),
  };
}

export function formatoEn(s: ScenarioGrezzo): ScenarioPagina {
  return {
    slug: s.slug,
    calcolatore: s.calcolatore,
    hrefCalcolatore: s.hrefCalcolatore.en,
    h1: s.h1.en,
    title: s.title.en,
    description: s.description.en,
    inBreve: { lead: s.inBreveLead.en, punti: s.inBrevePunti.map((p) => p.en) },
    tabellaTitolo: s.tabellaTitolo.en,
    colonne: s.colonne.en,
    righe: s.righe.map((riga) => ({ voce: riga.voce.en, calcolo: riga.calcolo.en, valore: riga.valore.en })),
    come: s.come.map((p) => p.en),
    nota: s.nota.en,
    faq: s.faq.map((voce) => ({ domanda: voce.domanda.en, risposta: voce.risposta.en })),
    link: s.link.map((voce) => ({ href: voce.href.en, testo: voce.testo.en, perche: voce.perche.en })),
    fonti: s.fonti.map((fonte) => ({ nome: fonte.nome.en, url: fonte.url })),
  };
}

export const scenari: ScenarioPagina[] = scenariGrezzi.map(formatoIt);
export { scenariGrezzi };
