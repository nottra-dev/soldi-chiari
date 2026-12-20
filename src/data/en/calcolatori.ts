import type { Fonte, LinkUtile } from '../tipi';

export type DomandaFaq = {
  domanda: string;
  risposta: string;
};

export type Calcolatore = {
  slug: string;
  titolo: string;
  descrizione: string;
  sommario: string;
  verificato: string;
  faq: DomandaFaq[];
  link: LinkUtile[];
  fonti: Fonte[];
};

const consultato = 'December 11, 2026';

export const calcolatoriGrandi: Calcolatore[] = [
  {
    slug: 'stipendio-netto',
    titolo: 'Net pay from your gross salary',
    descrizione: 'Work out net pay from your gross annual salary (RAL): INPS contributions, 2026 IRPEF (income tax), local surtaxes and deductions, with official sources.',
    sommario:
      'Enter your gross annual salary and see what really reaches your bank account, item by item. Every number is an estimate, and we tell you how far off it can be.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Is the net figure what I will actually take home?',
        risposta:
          'It is an estimate. The calculator applies the 2026 rules to the RAL (gross annual salary), your region and your working days, and the typical gap is 1–3%. Your employer also applies year-end adjustments, extra payments from the previous year and items written in your contract. Your real payslip may be higher or lower.',
      },
      {
        domanda: 'Why does the monthly net change with 12, 13 or 14 monthly payments?',
        risposta:
          'The gross annual salary stays the same. Only the way it is split changes. With 13 monthly payments the monthly net is lower, but the 13th arrives in December. The yearly net does not change.',
      },
      {
        domanda: 'Why is the deduction lower when I worked fewer days?',
        risposta:
          'The deduction for employment income follows the time you worked: it is multiplied by the days and divided by 365 (art. 13 TUIR). A minimum of €690 still applies, and it rises to €1,380 for fixed-term contracts.',
      },
      {
        domanda: 'What is left out of the calculation?',
        risposta:
          'Overtime, bonuses, benefits, meal vouchers, dependent family members, other income, part-time with irregular hours and year-end adjustments are not included. So are contributions other than 9.19%: for example the 0.30% CIGS, the 1% above €56,224 and the rates for apprentices and farm workers.',
      },
      {
        domanda: 'Why does the surtax change from region to region and from town to town?',
        risposta:
          'Each Region sets its own regional surtax, with rates that start at 1.23% and rise in steps. Each Municipality sets its own municipal surtax, usually up to 0.8%, and many offer an exemption threshold. The calculator uses the Ministry of Economy table for 2026 and the municipal rate you enter.',
      },
    ],
    link: [
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'The IRPEF (Italian personal income tax) adjustment',
        perche: 'To understand why your pay changes in December.',
      },
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How IRPEF (Italian personal income tax) is worked out',
        perche: 'To see the bands one by one.',
      },
      {
        href: '/en/busta-paga/voci-della-busta-paga/',
        testo: 'The items on a payslip',
        perche: 'To recognise every line of your payslip.',
      },
      {
        href: '/en/trucchi/conguaglio-irpef-busta-paga/',
        testo: 'Read the year-end adjustment on your payslip',
        perche: 'To check whether the adjustment is in your favour or against you.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — rates and calculation of IRPEF (Italian personal income tax) (2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        consultato,
      },
      {
        nome: 'Law 30 December 2025, no. 199 — 2026 budget law, rate at 33%',
        url: 'https://www.gazzettaufficiale.it/eli/id/2025/12/30/25G00212/SG',
        consultato,
      },
      {
        nome: 'Art. 13 TUIR — deductions for employment income and extra deduction',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00131&art.dataPubblicazioneGazzetta=2026-07-03&art.flagTipoArticolo=1&art.idArticolo=13&art.idGruppo=1&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — circular 4/E of 16 May 2025, deductions and tax wedge',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare%20lavoro%20dipendente%20LB2025%20DD%20IRPEF%20n.%204%20del%2016%20maggio%202025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91',
        consultato,
      },
      {
        nome: 'INPS (Italian social security institute) — contribution rates (worker’s IVS share 9.19%)',
        url: 'https://www.inps.it/it/it/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/per-le-imprese/aliquote-contributive.html',
        consultato,
      },
      {
        nome: 'MEF — regional surtax on IRPEF (Italian personal income tax), 2026 rates',
        url: 'https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/addregirpef/download/tabella.htm',
        consultato,
      },
      {
        nome: 'MEF — municipal surtax on IRPEF (Italian personal income tax), rules',
        url: 'https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-comunale-allIRPEF/disciplina-del-tributo',
        consultato,
      },
    ],
  },
  {
    slug: 'rata-mutuo',
    titolo: 'Mortgage payment and total cost',
    descrizione: 'French-style mortgage payment: monthly instalment, total interest, cost and year-by-year table, plus how much of your net pay it takes. Guida',
    sommario:
      'Amount, term and rate: three numbers give you the monthly payment. Here you also see how much the interest costs and how much the payment weighs on your net pay.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Which repayment method does the calculator use?',
        risposta:
          'It uses fixed monthly instalments: the payment stays the same, the interest part goes down every month and the capital part goes up. It is the most common method for fixed-rate mortgages in Italy.',
      },
      {
        domanda: 'Can I trust the variable-rate simulation?',
        risposta:
          'No, it is only a simulation. With a variable rate, the calculator uses the same rate for every year, as if it stayed fixed. A real mortgage moves with the reference index. Use the calculator to see what happens if the rate rises or falls by one or two points.',
      },
      {
        domanda: 'Does the payment include all the costs of the mortgage?',
        risposta:
          'No. Survey costs, valuations, insurance, substitute tax and notary fees are left out. That is why the real cost of the credit, the APR, is higher than the sum of the payments alone.',
      },
      {
        domanda: 'What is the net payment with the tax relief?',
        risposta:
          'It is the payment minus the tax saving for the first year. Interest on a loan for your main home gets a 19% tax relief, on at most €4,000 of interest a year. Here the saving is divided by 12 and taken off the payment. It applies only if you qualify for the relief and if you have enough IRPEF (Italian personal income tax) to use it.',
      },
      {
        domanda: 'How much of my salary can the payment take?',
        risposta:
          'No rule sets a percentage. Banks check whether you can afford the debt: a payment within one third of your net pay is common practice, not a legal limit. Above that, there is less room for unexpected costs.',
      },
    ],
    link: [
      {
        href: '/en/trucchi/surroga-gratuita/',
        testo: 'Switching your mortgage to another bank (surroga) is free',
        perche: 'To change banks without fees when the rate drops.',
      },
      {
        href: '/en/trucchi/estinzione-anticipata/',
        testo: 'Paying off your mortgage early',
        perche: 'To understand what it costs to close the mortgage before the end.',
      },
      {
        href: '/en/trucchi/interessi-mutuo-detrazione/',
        testo: 'Tax relief on mortgage interest',
        perche: 'For the 19% relief on interest on your main home.',
      },
      {
        href: '/en/trucchi/rinegoziare-mutuo/',
        testo: 'Renegotiating your mortgage',
        perche: 'To ask your own bank for new terms.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy — the mortgage in plain words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        consultato,
      },
      {
        nome: 'Art. 15 TUIR — deduction of interest on the loan for your main home',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1986-12-22;917~art15',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — mortgage interest, 2026 guide',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
        consultato,
      },
    ],
  },
];

export const calcolatoreDi = (slug: string) => calcolatoriGrandi.find((c) => c.slug === slug)!;

export const percorsoCalcolatore = (calcolatore: Calcolatore) => `/en/calcolatori/${calcolatore.slug}/`;

export const elencoCalcolatori = [
  {
    href: '/en/calcolatori/stipendio-netto/',
    titolo: 'Net pay from RAL (gross annual salary)',
    descrizione: 'Contributions, IRPEF (Italian personal income tax), top-ups and deductions: your yearly and monthly net. Passi pratici, controlli e fonti ufficiali inclusi.',
    grande: true,
  },
  {
    href: '/en/calcolatori/rata-mutuo/',
    titolo: 'Mortgage payment and total cost',
    descrizione: 'Monthly payment, total interest, a year-by-year table and the share of your net pay. Passi pratici, controlli e fonti ufficiali inclusi. Guida',
    grande: true,
  },
  {
    href: '/en/calcolatori/isee/',
    titolo: 'ISEE estimate (means-tested income indicator)',
    descrizione: 'Household, income and savings: the figure benefit offices start from. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi',
    grande: true,
  },
  {
    href: '/en/calcolatori/bolletta/',
    titolo: 'Cost of an electricity bill',
    descrizione: 'kWh, price per kWh and VAT (IVA, value added tax): what the energy on your bill really costs. Passi pratici, controlli e fonti ufficiali inclusi.',
    grande: true,
  },
  {
    href: '/en/tasse/come-si-calcola-irpef/',
    titolo: 'IRPEF (Italian personal income tax) by band',
    descrizione: 'Gross tax, deduction and average rate. Passi pratici, controlli e fonti ufficiali inclusi. Verifica i numeri con i tuoi dati e le fonti ufficiali.',
    grande: false,
  },
  {
    href: '/en/risparmio/consumi-elettrodomestici/',
    titolo: 'What an appliance uses',
    descrizione: 'Watts, hours and price: cost per month and per year. Passi pratici, controlli e fonti ufficiali inclusi. Verifica i numeri con i tuoi dati e le fonti ufficiali.',
    grande: false,
  },
];
