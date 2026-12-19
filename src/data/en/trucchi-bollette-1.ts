import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

const tiqv = {
  nome: 'ARERA (Italian energy regulator) — TIQV (retail service quality rules), resolution 399/2025/R/com, Annex A updated with resolution 213/2026/R/com',
  url: 'https://www.arera.it/fileadmin/allegati/docs/26/213-2026-R-com-ALLEGATO_A.pdf',
  consultato,
};

export const trucchiBollette1: Trucco[] = [
  {
    slug: 'indennizzo-automatico-bolletta',
    gruppo: 'bollette',
    titolo: 'Automatic compensation on your bill',
    descrizione: 'If the supplier misses the deadline for a complaint or a correction, an automatic compensation arrives on your bill: amounts and what to do.',
    sommario:
      'You don\'t have to ask. If the supplier exceeds the quality times, the compensation arrives on its own in the bill.',
    verificato: 'December 10, 2026',
    cosa: [
      'The supplier has fixed times to respond to a written complaint and to rectify an incorrect bill. If it exceeds these, it must pay you automatic compensation.',
      'Automatic means that you don\'t have to sue: the amount is deducted from the first useful bill. ARERA (Italian energy regulator) decides it, not the supplier.',
      'Few check it, and few claim it when it doesn\'t arrive. It is one of the few items that the customer can verify line by line.',
    ],
    regola:
      'The rule. TIQV (retail service quality rules) sets the standards and the amount: €30 basic. The compensation rises to €60 if the delay is more than double the time. It reaches €90 if the delay is more than triple.',
    funziona: [
      'There are three standards with automatic compensation: reasoned response to a written complaint within 30 calendar days; correction of a bill within 60 calendar days (90 if the bill is quarterly); correction of a double billing within 15 calendar days.',
      'The TIQV (retail service quality rules) (Integrated Text on the Quality of Sales Services) is the annex to resolution ARERA (Italian energy regulator) 399/2025/R/com, in force from 1 January 2026. The amounts are in article 19, the times in articles 15 and 21.',
      'Compensation is not a courtesy: it is a consequence of failure to meet a standard. This applies to electricity and gas, in the free market and in regulated services.',
    ],
    passi: [
      'Open your bill and look for the period and item of the complaint or correction you requested. Note the date supplier received the request.',
      'Count the days: 30 for the response to the complaint, 60 for the billing adjustment (90 if quarterly), 15 for double billing.',
      'Look for the item “automatic compensation” or “quality standard” on the bill. It must be indicated with the reason.',
      'If there is no compensation, send a written complaint from the customer area requesting the compensation provided for in article 19 of TIQV (retail service quality rules), citing the date of the original request.',
      'If they do not respond within 30 days, contact the Energy and Environment Consumer Help Desk: there is a procedure dedicated to the failure to pay automatic compensation.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The basic compensation is €30 and multiplies with the delay: €60 over double the time, €90 over triple the time. It must be paid within 6 months of the complaint (8 months for quarterly invoicing).',
        'With the same logic, the distributor pays its own compensation: €40.25 for a low voltage domestic customer, €35 for a gas meter up to class G6.',
      ],
      tabella: {
        titolo: 'Supplier compensation (TIQV, retail service quality rules, Article 19)',
        colonne: ['Delay compared to standard', 'Compensation'],
        righe: [
          ['No delays', 'No compensation'],
          ['Over time, within double', '30 €'],
          ['Over double, within triple', '60 €'],
          ['Over triple', '90 €'],
        ],
        nota:
          'Standard: 30 days for complaints, 60 for billing adjustments (90 if quarterly), 15 for double billing. Source: TIQV (retail service quality rules), resolution 399/2025/R/com and update 213/2026/R/com.',
      },
    },
    limiti: [
      'It does not apply if the delay is due to force majeure or your error, for example a wrong self-reading or a document not sent.',
      'For the delay in responding to a complaint, a second compensation will not be cumulated if it has already been paid for the same complaint in the same calendar year.',
      'It is not compensation for damages: it is a fixed sum. For real damage, another path is needed, with evidence.',
      'If the bill is lower than the compensation, the supplier must show a credit or pay you with direct remittance: it cannot disappear.',
    ],
    link: [
      {
        href: '/en/trucchi/bolletta-stimata-rettifica/',
        testo: 'Request an adjustment to an estimated bill',
        perche: 'To start the 60 days with the right request.',
      },
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the items and dates needed for the complaint.',
      },
    ],
    fonti: [
      tiqv,
      {
        nome: 'ARERA (Italian energy regulator) — Consumer Atlas, what happens if a standard is not respected',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/diritti-e-tutele/qualita-del-servizio-di-vendita/cosa-succede-se-uno-standard-non-viene-rispettato',
        consultato,
      },
    ],
  },
  {
    slug: 'bolletta-stimata-rettifica',
    gruppo: 'bollette',
    titolo: 'Estimated bills can be corrected',
    descrizione: 'If your bill is based on an estimated reading instead of the real meter reading, you can ask for a correction and get a refund on the next bill.',
    sommario:
      'The estimate is an assumption written on the invoice. With a true reading you can ask for recalculation, and the supplier must justify the answer.',
    verificato: 'December 10, 2026',
    cosa: [
      'When the meter is not read, the supplier estimates consumption based on your historical data. It\'s not a mistake: it\'s a rule.',
      'It becomes a problem when the estimate deviates from true consumption and no one corrects it. The balance comes later, all together.',
      'The self-reading has value: the supplier must take it into account, unless it is clearly wrong, and transmit it to the distributor.',
    ],
    regola:
      'The estimate must minimize the deviation from actual consumption. The self-reading is taken care of and sent to the distributor within 4 working days.',
    funziona: [
      'The rule is in the TIF (Integrated Text of Transmission, Distribution and Metering), resolution ARERA (Italian energy regulator) 463/2016/R/com, articles 6, 7, 8 and 9.',
      'The recalculation on the bill must indicate the period, the initial and final reading and the reason: incorrect reading, self-reading, reconstruction of consumption.',
      'The response to a written request for rectification arrives within 30 calendar days and must say where the readings used came from and why a possible self-reading was not considered.',
    ],
    passi: [
      'Read the meter and photograph the number with the date visible.',
      'Communicate the self-reading from the channel indicated on the bill, in the time window that the supplier must write on the invoice. Keep the sending confirmation.',
      'Open a written request for rectification from the customer area, attaching the photo and the reading. Indicate the disputed period and the kWh that you are responsible for.',
      'Request the recalculation of the invoices issued with estimated reading and the compensation in the first available bill.',
      'If the response does not arrive in 30 days or is not justified, it goes to the Consumer Help Desk: the rectification has a standard 60 days, with compensation if it is exceeded.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'The value of the adjustment depends on how far the estimate has deviated from real consumption: there is no fixed amount.',
        'What is certain is the time: 30 days for the response, 60 for the bill adjustment. If the supplier exceeds them, the compensation of the TIQV (retail service quality rules) is triggered.',
      ],
      daCosa: [
        'From kWh estimated more or less than the true reading.',
        'From the price applied in that period: the same kWh difference costs different with a different price.',
        'From the number of invoices issued with the estimate, which can be more than one.',
      ],
    },
    limiti: [
      'The self-reading is not taken into account if it is clearly incorrect: for example a number of an order of magnitude different from the last actual reading.',
      'The rectification does not cancel the debt: if you really consumed that energy, you pay for it, only with the right calculation.',
      'After a change supplier the passing reading is done by the distributor, not the seller: the request must be opened with the supplier who issued the disputed bill.',
    ],
    link: [
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To immediately recognize the type of reading on the invoice.',
      },
      {
        href: '/en/trucchi/indennizzo-automatico-bolletta/',
        testo: 'Automatic compensation',
        perche: 'To find out what you are entitled to if the rectification arrives late.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — TIF, resolution 463/2016/R/com, articles 6-9 (readings, estimates, self-reading)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/letture-e-consumi/cosa-sono-e-come-vengono-calcolati-i-consumi-stimati',
        consultato,
      },
      tiqv,
    ],
  },
  {
    slug: 'bioraria-o-monoraria',
    gruppo: 'bollette',
    titolo: 'Time-of-use rates: when they save',
    descrizione: 'Time-of-use electricity rates cost less only if you use power in the right hours. Here are the F1, F2 and F3 slots and when the rate pays off.',
    sommario:
      'A two-rate plan is not cheaper by definition. It is cheaper if you shift consumption to the hours when energy costs less.',
    verificato: 'December 10, 2026',
    cosa: [
      'With a two-rate plan you pay a different price depending on the time band. The difference is not an automatic saving: it depends on when you use energy.',
      'The bands are fixed ARERA (Italian energy regulator): F1 is the heart of the working day, F2 and F3 cover evening, night, Saturday afternoon and holidays.',
      'In the free market the supplier is not obliged to use these bands: it can offer a flat rate or its own bands. The choice is commercial, not regulated.',
    ],
    regola:
      'F1: Monday-Friday 8am-7pm. F2: Monday-Friday 7:00-8:00 and 19:00-23:00, Saturday 7:00-23:00. F3: Monday-Saturday 11pm-7am and Sunday and holidays all day.',
    funziona: [
      'The bands are in Table 6 of the TIV, resolution ARERA (Italian energy regulator) 362/2023/R/eel. Public holidays are listed in the same table: 1st and 6th January, Easter Monday, 25th April, 1st May, 2nd June, 15th August, 4th October, 1st November, 8th and 25th and 26th December.',
      'In the free market the price per band is the choice of the supplier: you can find flat-rate, two-rate or three-band offers. In the Gradual Protection Service there are three bands, with values  published every quarter by ARERA (Italian energy regulator).',
      'The electronic meter records consumption by band even if you have a flat-rate contract: the data is there, it only changes how it is billed.',
    ],
    passi: [
      'Take two bills and see how many kWh fall in F1 and how many in F2 and F3. If your bill doesn\'t say so, ask supplier for the details.',
      'Estimate the evening fee: washing machine, dishwasher, car charging, boiler. These are the consumptions that you can really move.',
      'Ask supplier the price in €/kWh for F1 and for F2-F3 of your current offer.',
      'Count on your annual kWh, not on typical consumption. If the difference is just a few euros, the exchange is not worth the effort.',
      'Before signing, check the summary sheet: it contains the estimate of the annual expenditure for a typical customer and the complete economic conditions.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'There is no guaranteed saving. Worked example: flat-rate price €0.20/kWh, F1 price €0.22/kWh and F2-F3 price €0.16/kWh.',
        'Profile A, 3,000 kWh with 70% in F1: 2,100 × 0.22 + 900 × 0.16 = €606. With the flat rate: 3,000 × 0.20 = €600. The two-rate plan costs €6 more.',
        'Profile B, 3,000 kWh with 40% in F1: 1,200 × 0.22 + 1,800 × 0.16 = €552. With the flat rate: €600. The two-rate plan saves €48.',
      ],
      tabella: {
        titolo: 'Two profiles, same consumption, same price',
        colonne: ['Profile', 'Share in F1', 'Two-rate', 'Flat rate', 'Difference'],
        righe: [
          ['A — daytime consumption', '70%', '606 €', '600 €', '+€6 with the two-rate plan'],
          ['B — evening consumption', '40%', '552 €', '600 €', '−€48 with the two-rate plan'],
        ],
        nota:
          'Worked example with prices made up for the calculation only: the real prices are in the summary sheet of your offer. Bands: TIV, resolution 362/2023/R/eel, Table 6.',
      },
    },
    limiti: [
      'If you live in a house with everything electric and consume mainly in the evening, the dual schedule may be convenient; if you work from home and turn on during the day, often not.',
      'In the free market the supplier can apply bands different from F1, F2 and F3: read the contract, don\'t take the ARERA (Italian energy regulator) bands for granted.',
      'The meter must be configured for the bands. With an old meter or a single band measurement, the banded offer does not produce the desired effect.',
      'The change supplier does not change whether the two-rate plan is cheaper: only the price changes. The consumption profile remains yours.',
    ],
    link: [
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare offers on the real cost, not on the label.',
      },
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'The consumption of household appliances',
        perche: 'To understand what consumption you can really move to the evening.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — prices by time slots and Table 6 of the TIV (resolution 362/2023/R/eel)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Gradual Protection Service',
        url: 'https://www.arera.it/consumatori/il-servizio-a-tutele-graduali',
        consultato,
      },
    ],
  },
];
