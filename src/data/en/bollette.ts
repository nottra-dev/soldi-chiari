import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const bollette: Articolo[] = [
  {
    slug: 'come-leggere-bolletta-luce',
    sezione: 'bollette',
    titolo: 'How to read your electricity bill',
    descrizione: 'A guide to the electricity bill: POD (supply code), period, kWh and bill items. With examples and a one-minute check. An electricity bill. Guida',
    sommario:
      'An electricity bill always has the same structure. Find five facts and you have the rest figured out.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It answers three questions: how much you used, how much each kWh costs, and which items made up the total.',
      'It also shows whether you are paying for estimated consumption instead of real consumption.',
    ],
    passi: [
      {
        titolo: 'Find the details that identify your supply',
        testo:
          'At the top you find the customer number and the POD (electricity supply point code), the code of your meter. The POD starts with IT and stays the same when you change supplier. Next to it are the billing period and the issue date.',
      },
      {
        titolo: 'Read the consumption and the reading',
        testo:
          'The bill shows the starting and ending readings, the difference in kWh, and whether the reading is actual, estimated or sent by you. If the two reading dates do not match the period above, ask for a correction.',
      },
      {
        titolo: 'Follow the items down to the total',
        testo:
          'The charges come in four groups: energy supply, transport and meter management, system charges, taxes. Each one has its own logic, and not all of them depend on the supplier you picked.',
      },
    ],
    voci: {
      titolo: 'The main items, one by one',
      elenco: [
        {
          nome: 'energy supply charges',
          significato:
            'The price of the energy you used, plus the fixed amounts in your contract. This is the item the supplier competes on.',
          esito: 'evitabile',
        },
        {
          nome: 'transport and meter management',
          significato:
            'Pays for transport on the network and for reading the meter. ARERA (Italian energy regulator) sets the rates, and they are the same for everyone.',
          esito: 'non-evitabile',
        },
        {
          nome: 'system charges',
          significato:
            'They pay for renewable energy incentives and other items decided by the State, not by the supplier. The amount is the same in every offer.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Excise duties and VAT (IVA, value added tax)',
          significato:
            'These are taxes. On household supplies VAT (IVA, value added tax) is 10%. The State collects excise duty and VAT, not the supplier.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Additional services and contributions',
          significato:
            'Optional items such as appliance cover or a contribution to the social bonus. If you did not ask for them, you can have them removed.',
          esito: 'evitabile',
        },
      ],
    },
    tabella: {
      titolo: 'Example: 250 kWh in a €41.25 energy-only bill',
      colonne: ['Item', 'How it is worked out', 'Amount'],
      righe: [
        ['Energy', '250 kWh × €0.15/kWh', '37,50 €'],
        ['VAT', '10% of €37.50', '3,75 €'],
        ['Subtotal', 'Energy plus VAT (IVA, value added tax)', '41,25 €'],
        ['Transport and charges', 'Not included in this example', 'apart'],
      ],
      nota: 'These numbers are a teaching example, not a market price. Transport, system charges and excise duties always push the total up.',
      numeriDopoLaPrima: false,
    },
    errori: [
      {
        titolo: 'Looking only at the total',
        testo:
          'Two bills with the same total can hide different consumption and prices. Always compare the total, the kWh and the price per kWh together.',
      },
      {
        titolo: 'Mixing up the period and the readings',
        testo:
          'The period at the top is the billing period. The reading dates can be different: that is normal, but if the gap is big, ask for a correction.',
      },
      {
        titolo: 'Thinking the offer price is the final cost',
        testo: 'The price in €/kWh covers only one item. Transport, system charges and taxes always come on top.',
      },
    ],
    controllo: [
      'Open the bill and find the POD (electricity supply point code): it must match your previous bill.',
      'Compare the kWh with the bill for the same period last year.',
      'Look for the word “estimated”: if it is there, the reading is not real.',
      'Divide the total by the kWh: that gives the real cost of each kWh, the only number worth comparing between offers.',
    ],
    link: [
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh cost',
        perche: 'To turn your bill total into a number you can compare.',
      },
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To check whether you are paying for the power you really used.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, the electricity bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — VAT (IVA, value added tax) rules and rates',
        url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
        consultato,
      },
    ],
  },
  {
    slug: 'come-leggere-bolletta-gas',
    sezione: 'bollette',
    titolo: 'How to read your gas bill',
    descrizione: 'How to read your gas bill: Smc (standard cubic metres), meter reading, fixed fees and taxes, with a concrete example in euros. Gas is. Guida',
    sommario: 'Gas is measured in cubic metres, not kWh. The rest of the bill starts from there.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It explains why the Smc on your bill do not match the kWh in an offer sheet.',
      'It also shows which items you can change and which ones the law sets.',
    ],
    passi: [
      {
        titolo: 'Start with the meter and the PDR (gas supply point code)',
        testo:
          'The PDR (gas supply point code) is the code of your supply point: it identifies the gas meter and stays the same when you change supplier. Also look for the meter class and the current reading.',
      },
      {
        titolo: 'Read the Smc and the conversion to kWh',
        testo:
          'Consumption is in Smc, standard cubic metres. To compare offers in €/kWh you need the conversion. Your supplier does it and writes it on the bill, because it depends on the heating value of the gas in your area.',
      },
      {
        titolo: 'Split the fixed items from the rest',
        testo:
          'Fixed fees, transport and system charges are paid even when you use little gas. The gas itself and the taxes follow your consumption. If a summer bill is high, the fixed fees are usually the reason.',
      },
    ],
    voci: {
      titolo: 'The items of the gas bill',
      elenco: [
        {
          nome: 'Gas itself',
          significato: 'The price of the gas you used, plus any fixed amount in your contract.',
          esito: 'evitabile',
        },
        {
          nome: 'Transport and distribution',
          significato: 'The cost of the network and of reading the meter. ARERA (Italian energy regulator) sets the rates.',
          esito: 'non-evitabile',
        },
        {
          nome: 'system charges',
          significato: 'Items decided by the State, the same for every supplier.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Excise duty and regional surcharge',
          significato:
            'Gas taxes. The regional surcharge changes from region to region, and your supplier collects it for the Region.',
          esito: 'non-evitabile',
        },
        {
          nome: 'IVA',
          significato:
            'For household supplies the rate is lower. The exact rate and the amount it applies to are in the tax section of the bill.',
          esito: 'non-evitabile',
        },
      ],
    },
    tabella: {
      titolo: 'What changes between electricity and gas',
      colonne: ['Point', 'Electricity', 'Gas'],
      righe: [
        ['Unit of measurement', 'kWh', 'Smc, then converted into kWh'],
        ['Supply code', 'POD', 'PDR'],
        ['Reading', 'Electronic meter', 'Meter or self-reading'],
        ['Local taxes', 'None', 'Regional surcharge'],
      ],
    },
    errori: [
      {
        titolo: 'Comparing Smc with kWh',
        testo: 'They are different units. To compare two offers, always use the total cost in euros, or kWh.',
      },
      {
        titolo: 'Forgetting the fixed fees',
        testo: 'When consumption is low, fixed fees weigh more than the gas. A high summer bill is not a mistake.',
      },
      {
        titolo: 'Skipping the self-reading',
        testo: 'If nobody reads the meter, the supplier estimates. Estimates are corrected later, but until then you pay for amounts you did not use.',
      },
    ],
    controllo: [
      'Find the PDR (gas supply point code) and check that it never changes.',
      'Check whether the reading is actual or estimated.',
      'Compare consumption with the same month last year.',
      'Add up the fixed fees: if they are more than half the total, your consumption is low and the weight sits there.',
    ],
    link: [
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To learn how to send a self-reading and ask for a correction.',
      },
      {
        href: '/en/bollette/mercato-libero-e-tutelato/',
        testo: 'Free and protected market',
        perche: 'To find out which market your supply is in today.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, the gas bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
    ],
  },
  {
    slug: 'costo-al-kwh',
    sezione: 'bollette',
    titolo: 'What a kWh really costs',
    descrizione: 'The price in the offer is not the final cost. Divide the total bill by the kWh you used to find the real cost of one kilowatt-hour. Guida pratica',
    sommario:
      'The price in €/kWh on your offer is only one piece. Divide the whole bill by the kWh to find the real cost.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you compare two offers without being fooled by the advertised price.',
      'It also shows how much the items that do not depend on the supplier weigh.',
    ],
    passi: [
      {
        titolo: 'Work out the real cost from the bill you have',
        testo:
          'Take the total bill, remove any extra services and divide by the kWh for the period. That number is the real cost of one kWh, taxes included.',
      },
      {
        titolo: 'Separate the energy price from the rest',
        testo:
          'In the offer sheet the supplier shows the price of the energy supply. Transport, system charges and taxes come later, and they are the same for all suppliers in the same area.',
      },
      {
        titolo: 'Compare only what can be compared',
        testo:
          'Compare two offers using the same kWh and the same period. If one price is fixed and the other indexed, compare the total you would have paid, not the label.',
      },
    ],
    widget: 'bolletta',
    tabella: {
      titolo: 'Worked example on 250 kWh',
      colonne: ['Item', 'Calculation', 'Amount'],
      righe: [
        ['Energy', '250 × 0.15', '37,50 €'],
        ['VAT (IVA, value added tax) 10%', '10% of 37.50', '3,75 €'],
        ['Total energy and VAT (IVA, value added tax)', '37,50 + 3,75', '41,25 €'],
        ['Cost per kWh of this part', '41,25 / 250', '0,165 €'],
      ],
      nota: 'Teaching example. A real bill adds transport, meter management, system charges and excise duty.',
    },
    errori: [
      {
        titolo: 'Comparing only €/kWh',
        testo: 'Two offers at the same price can have very different fixed fees. With low consumption, the fixed fee decides the total.',
      },
      {
        titolo: 'Ignoring your yearly consumption',
        testo: 'An offer that is cheap on 3,000 kWh may not be cheap on 1,200. Always use your real yearly consumption.',
      },
      {
        titolo: 'Forgetting VAT (IVA, value added tax)',
        testo: 'VAT (IVA, value added tax) applies to almost every item, excise duty included. A sum without VAT is not a bill sum.',
      },
    ],
    controllo: [
      'Find the total bill and the kWh for the period.',
      'Divide the total by the kWh: that is the real cost of one kWh.',
      'Do it again on the previous bill: if the cost per kWh went up, the price changed, not your consumption.',
      'If you are thinking of switching, compare the real cost per kWh, not just the offer price.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the kWh and the items you need to add.',
      },
      {
        href: '/en/risparmio/ridurre-bolletta-luce/',
        testo: 'Cut your electricity bill',
        perche: 'To see which consumption really matters.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, what you pay on your bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — VAT (IVA, value added tax) rates, 10% for electricity for household use',
        url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
        consultato,
      },
    ],
  },
];
