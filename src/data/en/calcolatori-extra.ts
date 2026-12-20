import type { Calcolatore } from './calcolatori';

const consultato = 'December 17, 2026';

export const calcolatoriExtra: Calcolatore[] = [
  {
    slug: 'gas',
    titolo: 'Gas bill: from Smc to euro',
    descrizione: 'Convert gas from Smc (standard cubic metres) to euro and back with the ARERA formula: price, kWh, 10% VAT and a step-by-step example bill. Enter your numbers.',
    sommario:
      'Enter the Smc or the euros and the price of gas: you get the cost of the gas supply one way or the other. It uses the ARERA (Italian energy regulator) formula, with an example bill.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Is this result my gas bill?',
        risposta:
          'No. It is the cost of the gas you used, the “gas supply” item. Fixed fees, transport, system charges and taxes come on top. That is why the real total is higher.',
      },
      {
        domanda: 'How do I convert Smc to kWh?',
        risposta:
          'Multiply the Smc by 0.03852, then by 277.78. In practice, one Smc is worth about 10.7 kWh. The number 0.03852 is the standard heating value that ARERA (Italian energy regulator) uses in contracts.',
      },
      {
        domanda: 'Why is the price in €/Smc and not in €/GJ?',
        risposta:
          'Offers use €/Smc because the meter measures cubic metres. If an offer is priced in €/GJ, ARERA (Italian energy regulator) converts it like this: price in €/Smc = price in €/GJ × 0.03852.',
      },
      {
        domanda: 'Is VAT (IVA, value added tax) on gas always 10%?',
        risposta:
          'No. For households it is 10% on the first 480 Scm of the year. Above that, and on the fixed fees, it rises to 22%.',
      },
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-gas/',
        testo: 'How to read your gas bill',
        perche: 'To find the Smc, the PDR (gas supply point code) and each item of the bill.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much is a kWh really worth',
        perche: 'To compare the price of gas with the price of electricity.',
      },
      {
        href: '/en/trucchi/autolettura-luce-gas/',
        testo: 'Sending your own meter reading',
        perche: 'So your bill uses real consumption and not an estimate.',
      },
      {
        href: '/en/trucchi/bioraria-o-monoraria/',
        testo: 'Two-rate or flat rate',
        perche: 'To understand when time bands pay off.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Consumer guide: the heating value P shown on the bill (0.03852 GJ/conventional Smc)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/letture-e-consumi/cosa-e-il-potere-calorifico-superiore-p-indicato-in-bolletta',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Glossary: standard cubic metre (Smc) and correction coefficient C',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/standard-metro-cubo',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Glossary: correction coefficient (C), example 110 mc × 1.027235',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/coefficiente-correttivo-c',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — TIVG, resolution 161/2026/R/gas, article 11.4: formula Tv = Te × P',
        url: 'https://www.arera.it/fileadmin/allegati/docs/26/161-2026-R-gas_Testo_integrato_100-23-AllegatoA-NuovoTIVG.pdf',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — How to read the items on a gas bill (VAT 10% on the first 480 m3/year, 22% on the rest and on fixed fees)',
        url: 'https://www.arera.it/bolletta/guida-alla-lettura-delle-voci-di-spesa-gas',
        consultato,
      },
    ],
  },
  {
    slug: 'bioraria-monoraria',
    titolo: 'Two-rate or flat electricity rate',
    descrizione: 'Enter your F1 and F2/F3 consumption and the prices of two offers to see which electricity rate costs less per year and when a two-rate plan pays off.',
    sommario:
      'Enter your consumption in F1 and F2/F3, then the flat-rate and two-rate prices. See at once which plan costs less, and how much consumption in F1 makes it worth it.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Which rate is worth it?',
        risposta:
          'It depends on how much energy you use in F1 and on the gap between the prices. With the example on this page, 1,200 kWh in F1 out of 3,000 makes the two-rate plan cheaper. If your share in F1 goes above 66.7%, with those same prices the flat rate is cheaper.',
      },
      {
        domanda: 'How do I find my consumption in F1 and F2/F3?',
        risposta:
          'Your bill shows it, usually in a table with the kWh per band. If you cannot find it, look in your supplier’s customer area or ask customer service.',
      },
      {
        domanda: 'Is a two-rate plan always cheaper in the evening?',
        risposta:
          'No. The F23 band costs less only if the offer gives it a lower price. In the free market the supplier sets the prices, so check the offer sheet.',
      },
      {
        domanda: 'Do I have to change supplier to switch rate?',
        risposta:
          'No. You can ask your current supplier for a rate change. First read the offer sheet, which shows prices, fixed fee and contract length.',
      },
    ],
    link: [
      {
        href: '/en/trucchi/bioraria-o-monoraria/',
        testo: 'Two-rate or flat rate: the time-band trick',
        perche: 'The time bands explained with examples and the ARERA (Italian energy regulator) source.',
      },
      {
        href: '/en/calcolatori/bolletta/',
        testo: 'The electricity bill calculator',
        perche: 'For the total of the bill, with VAT (IVA, value added tax) and each charge.',
      },
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'What an appliance uses',
        perche: 'To work out how many kWh you really move to F2 and F3.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much is a kWh really worth',
        perche: 'To read the price in €/kWh without jargon.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — What are time-band prices',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Glossary: time bands (F1, F2, F3)',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/fasce-orarie',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — TIV, resolution 362/2023/R/eel, Table 6: time bands (updated 1 October 2026)',
        url: 'https://www.arera.it/fileadmin/allegati/docs/23/Allegato_A_TIV_Aggiornato_1_ottobre.pdf',
        consultato,
      },
    ],
  },
];

export const calcolatoreExtraDi = (slug: string) => calcolatoriExtra.find((c) => c.slug === slug)!;

export const percorsoCalcolatoreExtra = (calcolatore: Calcolatore) => `/en/calcolatori/${calcolatore.slug}/`;

export const elencoCalcolatoriExtra = [
  {
    href: '/en/calcolatori/gas/',
    titolo: 'Gas bill: from Smc to euro and back',
    descrizione: 'Smc, price, kWh and VAT (IVA, value added tax): the ARERA (Italian energy regulator) formula, with an example bill. Passi pratici,. Guida pratica',
    grande: true,
  },
  {
    href: '/en/calcolatori/bioraria-monoraria/',
    titolo: 'Two-rate or flat rate: which costs less',
    descrizione: 'Enter F1 and F2/F3 consumption and prices: see the cheapest plan and the break-even share. Passi pratici, controlli e fonti ufficiali inclusi.',
    grande: true,
  },
  { href: '/en/calcolatori/spese-mensili/', titolo: 'Monthly spending: where the money goes', descrizione: 'Categories, total, percentages and comparison with the 50/30/20 rule. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi', grande: true },
  { href: '/en/calcolatori/risparmio-annuale/', titolo: 'Yearly saving', descrizione: 'How much you set aside in 12 months from a weekly or monthly amount, with simple interest. Passi pratici, controlli e fonti ufficiali inclusi.', grande: true },
  { href: '/en/calcolatori/conto-deposito/', titolo: 'Deposit account interest', descrizione: 'Capital, gross rate, duration, tax and stamp duty: final net amount and net interest. Passi pratici, controlli e fonti ufficiali inclusi. Guida', grande: true },
  { href: '/en/calcolatori/aumento-stipendio/', titolo: 'Salary increase simulator', descrizione: 'Current and new gross salary: monthly net and yearly difference, with 2026 IRPEF and INPS. Passi pratici, controlli e fonti ufficiali inclusi.', grande: true },
  { href: '/en/calcolatori/confronto-offerte/', titolo: 'Compare electricity and gas offers', descrizione: 'Two offers with prices and consumption: the cheaper one and the yearly difference. Passi pratici, controlli e fonti ufficiali inclusi. Guida', grande: true },
  { href: '/en/calcolatori/costo-finanziamento/', titolo: 'Real cost of a loan', descrizione: 'Amount, APR and instalments: payment, total paid and cost of credit. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi', grande: true },
];
