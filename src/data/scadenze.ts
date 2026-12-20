import { guide, percorso } from './guide';
import { guide as guideEn, percorso as percorsoEn } from './en/guide';
import { trucchi, percorsoTrucco } from './trucchi';
import { trucchi as trucchiEn, percorsoTrucco as percorsoTruccoEn } from './en/trucchi';
import { calcolatoriGrandi, percorsoCalcolatore } from './calcolatori';
import { calcolatoriExtra, percorsoCalcolatoreExtra } from './calcolatori-extra';
import { calcolatoriGrandi as calcolatoriGrandiEn, percorsoCalcolatore as percorsoCalcolatoreEn } from './en/calcolatori';
import { calcolatoriExtra as calcolatoriExtraEn, percorsoCalcolatoreExtra as percorsoCalcolatoreExtraEn } from './en/calcolatori-extra';

export type Lingua = 'it' | 'en';
export type CategoriaScadenza = 'guide' | 'calcolatori' | 'legale' | 'pagine-informative' | 'altro';

export const DATA_CONTROLLO = '2026-12-20';
export const DATA_CONTROLLO_IT = '20 dicembre 2026';
export const DATA_CONTROLLO_EN = 'December 20, 2026';
export const GIORNI_SCADENZA = 90;

export const CATEGORIE: { id: CategoriaScadenza; it: string; en: string }[] = [
  { id: 'guide', it: 'Guide', en: 'Guides' },
  { id: 'calcolatori', it: 'Calcolatori', en: 'Calculators' },
  { id: 'legale', it: 'Legale', en: 'Legal' },
  { id: 'pagine-informative', it: 'Pagine informative', en: 'Informative pages' },
  { id: 'altro', it: 'Altro', en: 'Other' },
];

export type VoceScadenza = {
  url: string;
  titolo: string;
  lingua: Lingua;
  categoria: CategoriaScadenza;
  tipo: 'Guida' | 'Trucco' | 'Calcolatore' | 'Pagina';
  data: string | null;
  dataIso: string | null;
  giorni: number | null;
  oltre90: boolean;
};

const MESI: Record<string, number> = {
  gennaio: 1,
  febbraio: 2,
  marzo: 3,
  aprile: 4,
  maggio: 5,
  giugno: 6,
  luglio: 7,
  agosto: 8,
  settembre: 9,
  ottobre: 10,
  novembre: 11,
  dicembre: 12,
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
};

const parseData = (testo: string): string | null => {
  const parti = testo.trim().replace(/,/g, '').split(/\s+/);
  if (parti.length !== 3) return null;
  const [primo, secondo, anno] = parti;
  const giornoTesto = /^\d+$/.test(primo) ? primo : /^\d+$/.test(secondo) ? secondo : null;
  const meseTesto = /^\d+$/.test(primo) ? secondo : primo;
  const mese = MESI[meseTesto.toLowerCase()];
  if (!giornoTesto || !mese || !/^\d{4}$/.test(anno)) return null;
  return `${anno}-${String(mese).padStart(2, '0')}-${String(Number(giornoTesto)).padStart(2, '0')}`;
};

const giorniTrascorsi = (iso: string): number => {
  const [anno, mese, giorno] = iso.split('-').map(Number);
  const [annoC, meseC, giornoC] = DATA_CONTROLLO.split('-').map(Number);
  const data = Date.UTC(anno, mese - 1, giorno);
  const controllo = Date.UTC(annoC, meseC - 1, giornoC);
  return Math.round((controllo - data) / 86400000);
};

const conData = (
  url: string,
  titolo: string,
  lingua: Lingua,
  categoria: CategoriaScadenza,
  tipo: VoceScadenza['tipo'],
  verificato: string | undefined
): VoceScadenza => {
  const dataIso = verificato ? parseData(verificato) : null;
  const giorni = dataIso ? giorniTrascorsi(dataIso) : null;
  return {
    url,
    titolo,
    lingua,
    categoria,
    tipo,
    data: verificato ?? null,
    dataIso,
    giorni,
    oltre90: giorni !== null && giorni > GIORNI_SCADENZA,
  };
};

const senzaData = (
  url: string,
  titolo: string,
  lingua: Lingua,
  categoria: CategoriaScadenza,
  tipo: VoceScadenza['tipo'] = 'Pagina'
): VoceScadenza => conData(url, titolo, lingua, categoria, tipo, undefined);

const voci: VoceScadenza[] = [];

for (const guida of guide) {
  voci.push(conData(percorso(guida), guida.titolo, 'it', 'guide', 'Guida', guida.verificato));
}
for (const guida of guideEn) {
  voci.push(conData(percorsoEn(guida), guida.titolo, 'en', 'guide', 'Guida', guida.verificato));
}
for (const trucco of trucchi) {
  voci.push(conData(percorsoTrucco(trucco), trucco.titolo, 'it', 'guide', 'Trucco', trucco.verificato));
}
for (const trucco of trucchiEn) {
  voci.push(conData(percorsoTruccoEn(trucco), trucco.titolo, 'en', 'guide', 'Trucco', trucco.verificato));
}
for (const calcolatore of calcolatoriGrandi) {
  voci.push(conData(percorsoCalcolatore(calcolatore), calcolatore.titolo, 'it', 'calcolatori', 'Calcolatore', calcolatore.verificato));
}
for (const calcolatore of calcolatoriExtra) {
  voci.push(conData(percorsoCalcolatoreExtra(calcolatore), calcolatore.titolo, 'it', 'calcolatori', 'Calcolatore', calcolatore.verificato));
}
for (const calcolatore of calcolatoriGrandiEn) {
  voci.push(conData(percorsoCalcolatoreEn(calcolatore), calcolatore.titolo, 'en', 'calcolatori', 'Calcolatore', calcolatore.verificato));
}
for (const calcolatore of calcolatoriExtraEn) {
  voci.push(conData(percorsoCalcolatoreExtraEn(calcolatore), calcolatore.titolo, 'en', 'calcolatori', 'Calcolatore', calcolatore.verificato));
}

const pagineSenzaData: [string, string, string, string, CategoriaScadenza][] = [
  ['/', '/en/', 'Home', 'Home', 'altro'],
  ['/about/', '/en/about/', 'About', 'About', 'altro'],
  ['/accessibilita/', '/en/accessibilita/', 'Accessibilità', 'Accessibility', 'pagine-informative'],
  ['/aggiornamenti/', '/en/aggiornamenti/', 'Aggiornamenti', 'Updates', 'pagine-informative'],
  ['/assistente/', '/en/assistente/', 'Assistente del risparmio', 'Savings assistant', 'pagine-informative'],
  ['/bollette/', '/en/bollette/', 'Bollette', 'Bills', 'altro'],
  ['/busta-paga/', '/en/busta-paga/', 'Busta paga', 'Payslip', 'altro'],
  ['/calcolatori/', '/en/calcolatori/', 'Calcolatori', 'Calculators', 'calcolatori'],
  ['/calcolatori/aumento-stipendio/', '/en/calcolatori/aumento-stipendio/', 'Simulatore aumento dello stipendio', 'Salary raise simulator', 'calcolatori'],
  ['/calcolatori/bolletta/', '/en/calcolatori/bolletta/', 'Costo di una bolletta', 'Bill cost calculator', 'calcolatori'],
  ['/calcolatori/confronto-offerte/', '/en/calcolatori/confronto-offerte/', 'Confronto offerte luce e gas', 'Electricity and gas offer comparison', 'calcolatori'],
  ['/calcolatori/conto-deposito/', '/en/calcolatori/conto-deposito/', 'Interessi del conto deposito', 'Deposit account interest', 'calcolatori'],
  ['/calcolatori/costo-finanziamento/', '/en/calcolatori/costo-finanziamento/', 'Costo reale di un finanziamento', 'Real cost of a loan', 'calcolatori'],
  ['/calcolatori/isee/', '/en/calcolatori/isee/', 'Stima dell’ISEE', 'ISEE estimate', 'calcolatori'],
  ['/calcolatori/risparmio-annuale/', '/en/calcolatori/risparmio-annuale/', 'Risparmio annuale', 'Yearly savings', 'calcolatori'],
  ['/calcolatori/spese-mensili/', '/en/calcolatori/spese-mensili/', 'Spese mensili', 'Monthly expenses', 'calcolatori'],
  ['/chi-siamo/', '/en/chi-siamo/', 'Chi siamo', 'About us', 'pagine-informative'],
  ['/confronto-situazioni/', '/en/confronto-situazioni/', 'Confronto tra situazioni economiche', 'Compare economic situations', 'altro'],
  ['/contact/', '/en/contact/', 'Contatti (reindirizzamento)', 'Contact', 'altro'],
  ['/contatti/', '/en/contatti/', 'Contatti', 'Contact', 'pagine-informative'],
  ['/cookie/', '/en/cookie/', 'Cookie', 'Cookie policy', 'legale'],
  ['/correzioni/', '/en/corrections/', 'Correzioni e verifiche', 'Corrections and checks', 'pagine-informative'],
  ['/disclosure/', '/en/disclosure/', 'Disclosure', 'Disclosure', 'legale'],
  ['/glossario/', '/en/glossario/', 'Glossario', 'Glossary', 'pagine-informative'],
  ['/guide/', '/en/guide/', 'Tutte le guide', 'All guides', 'altro'],
  ['/mondo/', '/en/world/', 'Nel mondo', 'World', 'altro'],
  ['/offline/', '/en/offline/', 'Sei offline', 'You are offline', 'pagine-informative'],
  ['/privacy/', '/en/privacy/', 'Informativa privacy', 'Privacy notice', 'legale'],
  ['/risparmio/', '/en/risparmio/', 'Risparmio', 'Saving', 'altro'],
  ['/segreti/', '/en/secrets/', 'I segreti del sistema', 'Secrets', 'altro'],
  ['/tasse/', '/en/tasse/', 'Tasse', 'Taxes', 'altro'],
  ['/termini/', '/en/termini/', 'Termini di uso', 'Terms of use', 'legale'],
  ['/trucchi/', '/en/trucchi/', 'Trucchi', 'Tips', 'altro'],
  ['/trucchi/autolettura-luce-gas/', '/en/trucchi/autolettura-luce-gas/', 'Autolettura: come si fa e cosa succede se sbagli', 'Meter self-reading: how to do it', 'guide'],
];

for (const [urlIt, urlEn, titoloIt, titoloEn, categoria] of pagineSenzaData) {
  voci.push(senzaData(urlIt, titoloIt, 'it', categoria, urlIt === '/trucchi/autolettura-luce-gas/' ? 'Trucco' : 'Pagina'));
  voci.push(senzaData(urlEn, titoloEn, 'en', categoria, urlEn === '/en/trucchi/autolettura-luce-gas/' ? 'Trucco' : 'Pagina'));
}

voci.push(senzaData('/404.html', 'Pagina non trovata (404)', 'it', 'altro'));

export const SCADENZE: VoceScadenza[] = voci;

export const daRicontrollare = (lingua: Lingua): VoceScadenza[] =>
  SCADENZE.filter((voce) => voce.lingua === lingua && voce.oltre90).sort((a, b) => {
    const perData = (a.dataIso ?? '').localeCompare(b.dataIso ?? '');
    if (perData !== 0) return perData;
    return a.titolo.localeCompare(b.titolo, lingua === 'it' ? 'it' : 'en', { sensitivity: 'base' });
  });
