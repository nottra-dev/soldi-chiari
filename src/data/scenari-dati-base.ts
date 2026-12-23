export type Testo = { it: string; en: string };
export type RigaGrezza = { voce: Testo; calcolo: Testo; valore: Testo };

export type ScenarioGrezzo = {
  slug: string;
  calcolatore: string;
  hrefCalcolatore: Testo;
  h1: Testo;
  title: Testo;
  description: Testo;
  inBreveLead: Testo;
  inBrevePunti: Testo[];
  tabellaTitolo: Testo;
  colonne: { it: string[]; en: string[] };
  righe: RigaGrezza[];
  come: Testo[];
  nota: Testo;
  faq: { domanda: Testo; risposta: Testo }[];
  link: { href: Testo; testo: Testo; perche: Testo }[];
  fonti: { nome: Testo; url: string }[];
};

export const t = (it: string, en: string): Testo => ({ it, en });
export const r = (voceIt: string, voceEn: string, calcoloIt: string, calcoloEn: string, valore: Testo): RigaGrezza => ({
  voce: t(voceIt, voceEn),
  calcolo: t(calcoloIt, calcoloEn),
  valore,
});

export const fmt = (lang: 'it' | 'en', opts: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-GB', opts);

export const euro = (v: number, decimals: 0 | 2): Testo => ({
  it: fmt('it', { style: 'currency', currency: 'EUR', useGrouping: 'always', minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v),
  en: fmt('en', { style: 'currency', currency: 'EUR', useGrouping: 'always', minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v),
});
export const e0 = (v: number) => euro(v, 0);
export const e2 = (v: number) => euro(v, 2);

export const num = (v: number, max: number): Testo => ({
  it: fmt('it', { maximumFractionDigits: max, useGrouping: 'always' }).format(v),
  en: fmt('en', { maximumFractionDigits: max, useGrouping: 'always' }).format(v),
});
export const n0 = (v: number) => num(v, 0);
export const n1 = (v: number) => num(v, 1);
export const n2 = (v: number) => num(v, 2);
export const n4 = (v: number) => num(v, 4);
export const pct1 = (v: number): Testo => ({
  it: fmt('it', { style: 'percent', maximumFractionDigits: 1 }).format(v / 100),
  en: fmt('en', { style: 'percent', maximumFractionDigits: 1 }).format(v / 100),
});

export const SO = {
  irpef: {
    nome: t('Agenzia delle Entrate — Aliquote e calcolo dell’IRPEF', 'Agenzia delle Entrate — IRPEF rates and calculation'),
    url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
  },
  legge: {
    nome: t('Gazzetta Ufficiale — Legge 30 dicembre 2025, n. 199 (aliquota al 33%)', 'Gazzetta Ufficiale — Law 30 December 2025, no. 199 (33% rate)'),
    url: 'https://www.gazzettaufficiale.it/eli/id/2025/12/30/25G00212/SG',
  },
  tuir: {
    nome: t('Gazzetta Ufficiale — Art. 13 TUIR, detrazioni e detrazione aggiuntiva', 'Gazzetta Ufficiale — Art. 13 TUIR, tax credits and extra credit'),
    url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00131&art.dataPubblicazioneGazzetta=2026-07-03&art.flagTipoArticolo=1&art.idArticolo=13&art.idGruppo=1&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
  },
  inps: {
    nome: t('INPS — Aliquote contributive (quota IVS del lavoratore 9,19%)', 'INPS — Contribution rates (employee IVS share 9.19%)'),
    url: 'https://www.inps.it/it/it/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/per-le-imprese/aliquote-contributive.html',
  },
  mefReg: {
    nome: t('MEF — Addizionale regionale all’IRPEF, aliquote 2026', 'MEF — Regional IRPEF surcharge, 2026 rates'),
    url: 'https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/addregirpef/download/tabella.htm',
  },
  mefCom: {
    nome: t('MEF — Addizionale comunale all’IRPEF, disciplina del tributo', 'MEF — Municipal IRPEF surcharge rules'),
    url: 'https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-comunale-allIRPEF/disciplina-del-tributo',
  },
  isee: {
    nome: t('INPS — Portale unico ISEE (DSU e regole di calcolo)', 'INPS — Single ISEE portal (DSU and calculation rules)'),
    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-strumenti.Portale-unico-ISEE.html',
  },
  iva: {
    nome: t('Agenzia delle Entrate — Aliquote IVA', 'Agenzia delle Entrate — VAT rates'),
    url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
  },
  areraLuce: {
    nome: t('ARERA — Atlante per il consumatore: la bolletta elettrica', 'ARERA — Consumer guide: the electricity bill'),
    url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
  },
  areraGas: {
    nome: t('ARERA — Atlante per il consumatore: bolletta gas e potere calorifico (0,03852 GJ/Smc)', 'ARERA — Consumer guide: gas bill and calorific value (0.03852 GJ/Smc)'),
    url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/letture-e-consumi/cosa-e-il-potere-calorifico-superiore-p-indicato-in-bolletta',
  },
  areraFasce: {
    nome: t('ARERA — Fasce orarie F1, F2 e F3', 'ARERA — Time bands F1, F2 and F3'),
    url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/fasce-orarie',
  },
  areraPrezzi: {
    nome: t('ARERA — Prezzi per fasce e mercato libero', 'ARERA — Time-band prices and the free market'),
    url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
  },
  mutuo: {
    nome: t('Banca d’Italia — Il mutuo ipotecario in parole semplici', 'Banca d’Italia — The mortgage in plain words'),
    url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
  },
  interessi: {
    nome: t('Agenzia delle Entrate — Interessi passivi per mutui', 'Agenzia delle Entrate — Mortgage interest relief'),
    url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
  },
  tassi: {
    nome: t('Banca d’Italia — Tassi di interesse', 'Banca d’Italia — Interest rates'),
    url: 'https://statistiche.bancaditalia.it/argomenti/banche-moneta-e-istituzioni-finanziarie/tassi-di-interesse',
  },
  bollo: {
    nome: t('Agenzia delle Entrate — Imposta di bollo', 'Agenzia delle Entrate — Stamp duty'),
    url: 'https://agenziaentrate.gov.it/portale/documents/20143/299337/Circolare+48+imposta+bollo_cir48e+del+21+12+12.pdf/82024aae-3b12-b5e2-6800-9fc7a939dd8b',
  },
  credito: {
    nome: t('Banca d’Italia — Credito al consumo e TAEG', 'Banca d’Italia — Consumer credit and APR'),
    url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/prestiti/credito-revolving/index.html',
  },
  istat: {
    nome: t('ISTAT — Spese delle famiglie', 'ISTAT — Household spending'),
    url: 'https://www.istat.it/',
  },
};

export const DATA_IT = '23 dicembre 2026';
export const DATA_EN = 'December 23, 2026';

// --- Stipendio netto: stesse formule del calcolatore (Lombardia, 13 mensilità, 365 giorni, 0,8% comunale). ---
export const SCAGLIONI_LOMBARDIA = [1.23, 1.58, 1.72, 1.73];

export function impostaLorda(base: number) {
  const primo = Math.min(base, 28000);
  const secondo = Math.min(Math.max(base - 28000, 0), 22000);
  const terzo = Math.max(base - 50000, 0);
  return primo * 0.23 + secondo * 0.33 + terzo * 0.43;
}

export function detrazioneLavoro(reddito: number, giorni: number) {
  let annua: number;
  if (reddito <= 15000) annua = 1955;
  else if (reddito <= 28000) annua = 1910 + (1190 * (28000 - reddito)) / 13000;
  else if (reddito <= 50000) annua = (1910 * (50000 - reddito)) / 22000;
  else annua = 0;
  let spettante = (annua * giorni) / 365;
  if (reddito <= 15000) spettante = Math.max(spettante, Math.min(690, annua));
  return Math.max(spettante, 0);
}

export function ulterioreDetrazione(reddito: number, giorni: number) {
  if (reddito <= 20000 || reddito > 40000) return 0;
  const annua = reddito <= 32000 ? 1000 : (1000 * (40000 - reddito)) / 8000;
  return (annua * giorni) / 365;
}

export function sommaEsente(reddito: number, giorni: number) {
  if (reddito > 20000 || giorni <= 0) return 0;
  const annualizzato = (reddito * 365) / giorni;
  const percentuale = annualizzato <= 8500 ? 0.071 : annualizzato <= 15000 ? 0.053 : 0.048;
  return reddito * percentuale;
}

export function addizionaleRegionale(base: number, scaglioni: number[]) {
  const soglie = [15000, 28000, 50000, Number.POSITIVE_INFINITY];
  let totale = 0;
  let precedente = 0;
  for (let i = 0; i < 4; i += 1) {
    const tetto = Math.min(base, soglie[i]);
    const parte = tetto - precedente;
    if (parte > 0) totale += (parte * scaglioni[i]) / 100;
    precedente = tetto;
    if (base <= soglie[i]) break;
  }
  return totale;
}

export function stipendio(ral: number, mensilita = 13) {
  const contributi = ral * 0.0919;
  const reddito = ral - contributi;
  const esente = sommaEsente(reddito, 365);
  const imponibile = reddito - esente;
  const lorda = impostaLorda(imponibile);
  let detrazioni = detrazioneLavoro(reddito, 365);
  if (reddito > 25000 && reddito <= 35000) detrazioni += 65;
  detrazioni += ulterioreDetrazione(reddito, 365);
  detrazioni = Math.min(detrazioni, lorda);
  const netta = Math.max(lorda - detrazioni, 0);
  const regionale = addizionaleRegionale(imponibile, SCAGLIONI_LOMBARDIA);
  const comunale = imponibile * 0.008;
  const netto = ral - contributi - netta - regionale - comunale;
  return { ral, contributi, imponibile, lorda, detrazioni, netta, regionale, comunale, netto, mensile: netto / mensilita };
}

// --- Mutuo: ammortamento alla francese, come nel calcolatore. ---
export function mutuo(importo: number, anni: number, tasso: number) {
  const rate = anni * 12;
  const i = tasso / 100 / 12;
  const rata = i === 0 ? importo / rate : (importo * i) / (1 - Math.pow(1 + i, -rate));
  let saldo = importo;
  let interessiTotali = 0;
  let interessiPrimoAnno = 0;
  for (let mese = 1; mese <= rate; mese += 1) {
    const interessiMese = saldo * i;
    const capitaleMese = Math.min(rata - interessiMese, saldo);
    saldo = Math.max(saldo - capitaleMese, 0);
    interessiTotali += interessiMese;
    if (mese <= 12) interessiPrimoAnno += interessiMese;
  }
  const detrazione = Math.min(interessiPrimoAnno, 4000) * 0.19;
  return { rata, interessiTotali, costo: importo + interessiTotali, rataNetta: rata - detrazione / 12, interessiPrimoAnno };
}

// --- ISEE: stesse franchigie e scala del calcolatore. ---
type DatiIsee = {
  componenti: number;
  figli: number;
  lavoro?: number;
  pensione?: number;
  altro?: number;
  mobiliare?: number;
  immobiliare?: number;
  mutuo?: number;
  affitto?: number;
  proprieta?: boolean;
  genitori?: boolean;
  bimbo?: boolean;
};

export function isee(dati: DatiIsee) {
  const { componenti, figli } = dati;
  const lavoro = dati.lavoro ?? 0;
  const pensione = dati.pensione ?? 0;
  const altro = dati.altro ?? 0;
  const mobiliare = dati.mobiliare ?? 0;
  const immobiliare = dati.immobiliare ?? 0;
  const mutuoResiduo = dati.mutuo ?? 0;
  const affitto = dati.affitto ?? 0;
  const franchigiaLavoro = Math.min(lavoro * 0.2, 3000);
  const franchigiaPensione = franchigiaLavoro > 0 ? 0 : Math.min(pensione * 0.2, 1000);
  const figliOltreDue = Math.max(0, figli - 2);
  const franchigiaAffitto = affitto > 0 ? Math.min(affitto, 7000 + 500 * figliOltreDue) : 0;
  const isr = Math.max(0, lavoro + pensione + altro - franchigiaLavoro - franchigiaPensione - franchigiaAffitto);
  const franchigiaMobiliare = Math.min(6000 + 2000 * (componenti - 1), 10000) + 1000 * figliOltreDue;
  const mobiliareNetto = Math.max(0, mobiliare - franchigiaMobiliare);
  const immobiliareNetto = Math.max(0, immobiliare - mutuoResiduo);
  let immobiliareIsee = immobiliareNetto;
  let sogliaCasa = 0;
  let eccedenzaCasa = 0;
  if (dati.proprieta && immobiliare > 0) {
    sogliaCasa = 52500 + 2500 * figliOltreDue;
    eccedenzaCasa = Math.max(0, immobiliareNetto - sogliaCasa);
    immobiliareIsee = eccedenzaCasa * (2 / 3);
  }
  const base = [0, 1, 1.57, 2.04, 2.46, 2.85];
  let scala = componenti <= 5 ? base[componenti] : 2.85 + 0.35 * (componenti - 5);
  if (figli >= 5) scala += 0.5;
  else if (figli === 4) scala += 0.35;
  else if (figli === 3) scala += 0.2;
  if (dati.genitori && figli > 0) scala += dati.bimbo ? 0.3 : 0.2;
  const isp = mobiliareNetto + immobiliareIsee;
  const ise = isr + isp * 0.2;
  return {
    isr,
    isp,
    ise,
    scala,
    isee: ise / scala,
    franchigiaLavoro,
    franchigiaAffitto,
    franchigiaMobiliare,
    mobiliareNetto,
    immobiliareNetto,
    sogliaCasa,
    eccedenzaCasa,
    immobiliareIsee,
  };
}

// --- Altre formule dei calcolatori. ---
export function bolletta(kwh: number, prezzo: number) {
  const energia = kwh * prezzo;
  const iva = energia * 0.1;
  return { energia, iva, totale: energia + iva };
}

export const KWH_PER_SMC = Number((0.03852 * 277.7777778).toFixed(2));

export function finanziamento(importo: number, taeg: number, rate: number, spese = 0, contanti = 0) {
  const i = taeg / 100 / 12;
  const rata = i === 0 ? importo / rate : (importo * i * Math.pow(1 + i, rate)) / (Math.pow(1 + i, rate) - 1);
  const totale = rata * rate + spese;
  const prezzoContanti = contanti > 0 ? contanti : importo;
  return { rata, totale, costo: totale - importo, diffContanti: totale - prezzoContanti };
}

export function contoDeposito(capitale: number, tasso: number, mesi: number) {
  const lordi = (capitale * tasso * mesi) / 12 / 100;
  const ritenuta = lordi * 0.26;
  const bolloDovuto = (capitale * 0.002 * mesi) / 12;
  const netti = lordi - ritenuta - bolloDovuto;
  return { lordi, ritenuta, bolloDovuto, netti, finale: capitale + netti };
}

export function irpefReddito(reddito: number) {
  const primo = Math.min(reddito, 28000);
  const secondo = Math.min(Math.max(reddito - 28000, 0), 22000);
  const terzo = Math.max(reddito - 50000, 0);
  const lorda = primo * 0.23 + secondo * 0.33 + terzo * 0.43;
  const detrazione = Math.min(detrazioneLavoro(reddito, 365), lorda);
  return { primo, secondo, terzo, lorda, detrazione, netta: lorda - detrazione, netto: reddito - (lorda - detrazione), media: (lorda / reddito) * 100 };
}

export function aumento(ralAtt: number, ralNuova: number) {
  const netto = (ral: number) => {
    const contributi = ral * 0.0919;
    const imponibile = ral - contributi;
    let imposta = Math.min(imponibile, 28000) * 0.23;
    if (imponibile > 28000) imposta += (Math.min(imponibile, 50000) - 28000) * 0.33;
    if (imponibile > 50000) imposta += (imponibile - 50000) * 0.43;
    const detrazione = 1955;
    const addizionali = imponibile * 0.025;
    return ral - contributi - Math.max(0, imposta - detrazione) - addizionali;
  };
  const attuale = netto(ralAtt);
  const nuova = netto(ralNuova);
  return { attuale, nuova, diffAnno: nuova - attuale };
}

export function elettrodomestico(potenza: number, ore: number, prezzo: number, giorni: number) {
  const kwhGiorno = (potenza / 1000) * ore;
  const costoGiorno = kwhGiorno * prezzo;
  return {
    kwhGiorno,
    costoGiorno,
    kwhMese: kwhGiorno * giorni,
    costoMese: costoGiorno * giorni,
    costoAnno: costoGiorno * 365,
    costo10Anni: costoGiorno * 365 * 10,
  };
}
