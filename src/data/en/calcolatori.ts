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
    descrizione: 'Calculate net pay from gross annual salary (RAL): INPS contributions, 2026 IRPEF (income tax), local surtaxes and deductions, with official sources.',
    sommario:
      'Enter the gross annual salary: see how much it really comes out to, item for item. Each number is an estimate, and we tell you how much it can be wrong.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Is the net I see what I will actually take?',
        risposta:
          'It\'s an estimate. The bill applies the 2026 rules to RAL (gross annual salary), region and working days, and the typical deviation is 1-3%. The employer also applies adjustments, additional payments from the previous year and items written in your contract: the actual pay slip may be higher or lower.',
      },
      {
        domanda: 'Why does the monthly net change with 12, 13 or 14 monthly payments?',
        risposta:
          'The gross annual salary remains the same: only how it is divided changes. With 13 months the monthly net is lower, but the thirteenth arrives in December. The annual net, however, does not change.',
      },
      {
        domanda: 'Why is the deduction lower with fewer days worked?',
        risposta:
          'The deduction for employee work is related to the period of work: it is multiplied by the days and divided by 365 (art. 13 TUIR). However, a minimum of €690 remains, which rises to €1,380 for fixed-term contracts.',
      },
      {
        domanda: 'What doesn\'t enter into the calculation?',
        risposta:
          'Overtime, bonuses, benefits, meal vouchers, dependent family members, other income, part-time with complex hours and end-of-year adjustments are not included. Contributions other than 9.19% are not included either: for example 0.30% CIGS, 1% above €56,224 and the rates for apprentices and agricultural workers.',
      },
      {
        domanda: 'Why does the surcharge change from region to region and from municipality to municipality?',
        risposta:
          'The regional surtax is set by each Region, with rates starting from 1.23% and rising in increments. The municipal surtax is decided by the Municipality, usually up to 0.8%, and many Municipalities provide an exemption threshold. The calculation uses the Ministry of Economy table for 2026 and the municipal rate you enter.',
      },
    ],
    link: [
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'The adjustment IRPEF (Italian personal income tax)',
        perche: 'To understand why the salary changes in December.',
      },
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How is IRPEF (Italian personal income tax) calculated',
        perche: 'To see the echelons one by one.',
      },
      {
        href: '/en/busta-paga/voci-della-busta-paga/',
        testo: 'The items of the pay slip',
        perche: 'To recognize each line of the payslip.',
      },
      {
        href: '/en/trucchi/conguaglio-irpef-busta-paga/',
        testo: 'Read the balance in the envelope',
        perche: 'To check credit and debit at the end of the year.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — rates and calculation of IRPEF (Italian personal income tax) (2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        consultato,
      },
      {
        nome: 'Law 30 December 2025, n. 199 - budget law 2026, rate at 33%',
        url: 'https://www.gazzettaufficiale.it/eli/id/2025/12/30/25G00212/SG',
        consultato,
      },
      {
        nome: 'Art. 13 TUIR - deductions for employed work and additional deduction',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00131&art.dataPubblicazioneGazzetta=2026-07-03&art.flagTipoArticolo=1&art.idArticolo=13&art.idGruppo=1&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — circular 4/E of 16 May 2025, deductions and tax wedge',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare%20lavoro%20dipendente%20LB2025%20DD%20IRPEF%20n.%204%20del%2016%20maggio%202025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91',
        consultato,
      },
      {
        nome: 'INPS (Italian social security institute) — contribution rates (worker\'s IVS share 9.19%)',
        url: 'https://www.inps.it/it/it/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/per-le-imprese/aliquote-contributive.html',
        consultato,
      },
      {
        nome: 'MEF — regional surcharge at IRPEF (Italian personal income tax), 2026 rates',
        url: 'https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/addregirpef/download/tabella.htm',
        consultato,
      },
      {
        nome: 'MEF - municipal surcharge to IRPEF (Italian personal income tax), tax regulations',
        url: 'https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-comunale-allIRPEF/disciplina-del-tributo',
        consultato,
      },
    ],
  },
  {
    slug: 'rata-mutuo',
    titolo: 'Mortgage payment and total cost',
    descrizione: 'French-style mortgage payment: monthly instalment, total interest, cost and year-by-year table, plus how much of your net pay it takes.',
    sommario:
      'Amount, duration and rate: the installment comes from three numbers. Here you can also see how much interest costs and how much the installment weighs on your salary.',
    verificato: consultato,
    faq: [
      {
        domanda: 'What type of depreciation does the calculator use?',
        risposta:
          'Use French-style amortisation (constant monthly instalments): constant installment, interest portion that decreases every month and principal portion that rises. It is the most widespread method in Italian fixed rate mortgages.',
      },
      {
        domanda: 'Is the variable rate simulation reliable?',
        risposta:
          'No, it\'s a simulation. With the variable rate the calculator uses the same rate for all years, as if it remained fixed. A real mortgage changes with the reference index: use the calculator to see what happens if the rate rises or falls by one or two points.',
      },
      {
        domanda: 'Does the installment include all mortgage costs?',
        risposta:
          'No. Investigation costs, appraisals, insurance, substitute tax and notary fees are excluded. For this reason, the real cost of the credit, i.e. the APR, is higher than just the sum of the installments.',
      },
      {
        domanda: 'What is the net payment with the tax deduction?',
        risposta:
          'It is the installment minus the first year\'s tax savings. The interest on the first home loan is deducted at 19%, on a maximum of €4,000 of interest per year. Here the benefit is divided by 12 and removed from the instalment. It only applies if you are entitled to the deduction and if you have enough IRPEF (Italian personal income tax).',
      },
      {
        domanda: 'How much of my salary can the payment take?',
        risposta:
          'No rule fixes a percentage. Banks assess whether you can afford the debt: a payment within one third of your net pay is a common practice, not a legal obligation. Above that level, there is less room for unexpected costs.',
      },
    ],
    link: [
      {
        href: '/en/trucchi/surroga-gratuita/',
        testo: 'The mortgage transfer (surroga) is free',
        perche: 'To change banks without fees when the rate drops.',
      },
      {
        href: '/en/trucchi/estinzione-anticipata/',
        testo: 'Early termination',
        perche: 'To understand how much it costs to close the mortgage early.',
      },
      {
        href: '/en/trucchi/interessi-mutuo-detrazione/',
        testo: 'Interest deduction',
        perche: 'For 19% on the interest on the first home.',
      },
      {
        href: '/en/trucchi/rinegoziare-mutuo/',
        testo: 'Renegotiate the mortgage',
        perche: 'To ask for new conditions from the same bank.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy — the mortgage loan in simple words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        consultato,
      },
      {
        nome: 'Art. 15 TUIR - deduction of interest on the first home loan',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1986-12-22;917~art15',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — interest expense for mortgages, 2026 guidance',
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
    titolo: 'Net salary from RAL (gross annual salary)',
    descrizione: 'Contributions, IRPEF (Italian personal income tax), additions and deductions: the annual and monthly net.',
    grande: true,
  },
  {
    href: '/en/calcolatori/rata-mutuo/',
    titolo: 'Mortgage installment and cost',
    descrizione: 'Installment, total interest, year-by-year table and weight on the salary.',
    grande: true,
  },
  {
    href: '/en/calcolatori/isee/',
    titolo: 'Estimate of ISEE (means-tested income indicator)',
    descrizione: 'Core, income and assets: the number who use the benefits.',
    grande: true,
  },
  {
    href: '/en/calcolatori/bolletta/',
    titolo: 'Cost of a bill',
    descrizione: 'kWh, price per kWh and VAT (IVA, value added tax): how much actually arrives on the invoice.',
    grande: true,
  },
  {
    href: '/en/tasse/come-si-calcola-irpef/',
    titolo: 'IRPEF (Italian personal income tax) in stages',
    descrizione: 'Gross tax, deduction and average rate.',
    grande: false,
  },
  {
    href: '/en/risparmio/consumi-elettrodomestici/',
    titolo: 'Consumption of a household appliance',
    descrizione: 'Watts, hours and price: cost per month and per year.',
    grande: false,
  },
];
