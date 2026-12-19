import type { Calcolatore } from './calcolatori';

const consultato = 'December 17, 2026';

export const calcolatoriExtra: Calcolatore[] = [
  {
    slug: 'gas',
    titolo: 'Gas bill: from Smc to euro',
    descrizione: 'Convert gas from Smc (standard cubic metres) to euro and back with the ARERA formula: price, kWh, 10% VAT and a step-by-step example bill.',
    sommario:
      'Write the Smc or the euros and the price of gas: you see the cost of gas supply in one direction and the other. With the formula ARERA (Italian energy regulator) and an example bill.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Is the result my gas bill?',
        risposta:
          'No. It is the expense for the gas consumed, i.e. the item gas supply. Fixed quotas, transport, charges and taxes are added to the bill. This is why the true total is higher.',
      },
      {
        domanda: 'How do I switch from Smc to kWh?',
        risposta:
          'Multiply the Smc by 0.03852 and then by 277.78. In practice, one Smc is worth approximately 10.7 kWh. The value 0.03852 is the conventional heating value used by ARERA (Italian energy regulator) in contracts.',
      },
      {
        domanda: 'Why is the price in €/Smc and not in €/GJ?',
        risposta:
          'The offers use €/Smc because the meter measures cubic metres. If the offer is in €/GJ, ARERA (Italian energy regulator) converts like this: price in €/Smc = price in €/GJ × 0.03852.',
      },
      {
        domanda: 'Is the VAT (IVA, value added tax) on gas always 10%?',
        risposta:
          'No. For civil uses it is 10% on the first 480 Scm of the year. Above that threshold and on fixed quotas the rate rises to 22%.',
      },
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-gas/',
        testo: 'How to read your gas bill',
        perche: 'To find Smc, PDR (gas supply point code) and items of expenditure.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare the price of gas with that of electricity.',
      },
      {
        href: '/en/trucchi/autolettura-luce-gas/',
        testo: 'Self-reading of electricity and gas',
        perche: 'To include real consumption in the bill and not an estimate.',
      },
      {
        href: '/en/trucchi/bioraria-o-monoraria/',
        testo: 'Bioraria or monoraria',
        perche: 'To understand when the time slots are convenient.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer: what is the higher calorific value P indicated on the bill (0.03852 GJ/conventional Smc)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/letture-e-consumi/cosa-e-il-potere-calorifico-superiore-p-indicato-in-bolletta',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Glossary:  standard cubic meter (Smc) and correction coefficient C',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/standard-metro-cubo',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Glossary:  correction coefficient (C), example 110 mc × 1.027235',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/coefficiente-correttivo-c',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — TIVG, resolution 161/2026/R/gas, article 11.4: formula Tv = Te × P',
        url: 'https://www.arera.it/fileadmin/allegati/docs/26/161-2026-R-gas_Testo_integrato_100-23-AllegatoA-NuovoTIVG.pdf',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Guide to reading the items gas expenditure (VAT (IVA, value added tax) 10% on the first 480 m3/year, 22% on the rest and on the fixed quotas)',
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
      'Enter your consumption in F1 and F2/F3 and the flat-rate and two-rate prices. See at once which plan costs less, and how much consumption in F1 makes it worth it.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Which rate is worth it?',
        risposta:
          'It depends on how much energy you use in F1 and on the gap between the prices. With the example on the page, 1,200 kWh in F1 out of 3,000 makes the two-rate plan worth it. If your share in F1 goes above 66.7%, with those same prices the flat rate is cheaper.',
      },
      {
        domanda: 'How do I find the consumption in F1 and F2/F3?',
        risposta:
          'They are written on the bill, usually in a table with the kWh per band. If you cannot find them, look in the supplier\'s customer area or ask customer service.',
      },
      {
        domanda: 'Is a two-rate plan always cheaper in the evening?',
        risposta:
          'No. The F23 band costs less only if the offer has a lower price for that band. In the free market the supplier sets the prices, so check the offer summary sheet.',
      },
      {
        domanda: 'Do I have to change supplier to switch rate?',
        risposta:
          'No. You can ask your current supplier for a rate change. First compare the offer summary sheet, which shows prices, fixed fee and contract duration.',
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
        perche: 'For the total of the bill, with VAT (IVA, value added tax) and itemised charges.',
      },
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'How much does an appliance consume',
        perche: 'To find out how many kWh you really move in F2 and F3.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To read the price in €/kWh without jargon.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — What are the prices by bands',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Glossary:  time slots (F1, F2, F3)',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/fasce-orarie',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — TIV, resolution 362/2023/R/eel, Table 6: time slots (updated 1 October 2026)',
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
    descrizione: 'Smc, price, kWh and VAT (IVA, value added tax): the formula ARERA (Italian energy regulator) with an example of a bill.',
    grande: true,
  },
  {
    href: '/en/calcolatori/bioraria-monoraria/',
    titolo: 'Two-rate or flat rate: which costs less',
    descrizione: 'Enter F1 and F2/F3 consumption and prices: see the cheapest plan and the break-even share.',
    grande: true,
  },
];
