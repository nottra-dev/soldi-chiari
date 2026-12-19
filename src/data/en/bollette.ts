import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const bollette: Articolo[] = [
  {
    slug: 'come-leggere-bolletta-luce',
    sezione: 'bollette',
    titolo: 'How to read your electricity bill',
    descrizione: 'A guide to the electricity bill: POD (supply code), period, kWh and bill items. With examples and a one-minute check.',
    sommario:
      'An electricity bill always has the same structure. If you find five facts, you have everything else figured out.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It is used to answer three questions: how much I consumed, how much each kWh costs, and which items formed the total.',
      'It also helps to find out if you are paying estimated consumption instead of the actual consumption.',
    ],
    passi: [
      {
        titolo: 'Find the data that identifies the supply',
        testo:
          'At the top there are the customer number and the POD (electricity supply point code), the code that identifies your meter. The POD starts with IT and stays the same even if you change supplier. Next to it you will find the billing period and the issue date.',
      },
      {
        titolo: 'Read consumption and reading',
        testo:
          'The bill shows the departure and arrival readings, the difference in kWh and whether the reading is actual, estimated or reported by you. If the two dates do not coincide with the period written above, ask for a correction.',
      },
      {
        titolo: 'Follow the items until the total',
        testo:
          'Expenditure is divided into four groups: energy supply, transport and meter management, system charges, taxes. Each has its own logic and not all depend on the supplier you chose.',
      },
    ],
    voci: {
      titolo: 'The main itemss, one by one',
      elenco: [
        {
          nome: 'energy supply charges',
          significato:
            'It is the price of the energy you consumed, plus the fixed amounts of the contract. It is the item on which the supplier makes its bid.',
          esito: 'evitabile',
        },
        {
          nome: 'transport and meter management',
          significato:
            'Pay for transportation on the network and meter reading. Rates are set by ARERA (Italian energy regulator) and are the same for everyone.',
          esito: 'non-evitabile',
        },
        {
          nome: 'system charges',
          significato:
            'They cover incentives for renewables and other items decided by the State, not by supplier. They appear with the same amount in all offers.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Excise duties and VAT (IVA, value added tax)',
          significato:
            'It\'s the taxes. On domestic supplies the VAT (IVA, value added tax) is 10%. Excise duty and VAT is collected by the State, not by supplier.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Additional services and contributions',
          significato:
            'items optional such as the protection of household appliances or the contribution to the social bonus. If you didn\'t ask for them, you can have them removed.',
          esito: 'evitabile',
        },
      ],
    },
    tabella: {
      titolo: 'Example: 250 kWh in a €41.25 energy-only bill',
      colonne: ['item', 'How it is calculated', 'Amount'],
      righe: [
        ['Energy', '250 kWh × €0.15/kWh', '37,50 €'],
        ['IVA', '10% of €37.50', '3,75 €'],
        ['Subtotal', 'Energy plus VAT (IVA, value added tax)', '41,25 €'],
        ['Transport and charges', 'Not included in this example', 'apart'],
      ],
      nota: 'The numbers are an educational example, not a market price. Transportation, charges and excise duties always raise the total.',
      numeriDopoLaPrima: false,
    },
    errori: [
      {
        titolo: 'Just look at the total',
        testo:
          'Two bills with the same total can have different consumption and prices. Always compare the total, kWh and price per kWh together.',
      },
      {
        titolo: 'Confusing the period with the readings',
        testo:
          'The period written above is the billing period. The dates of the readings may be different: this is normal, but if the difference is large, ask for correction.',
      },
      {
        titolo: 'Believing that the bid price is the final cost',
        testo: 'The price in €/kWh covers only one item. Freight, charges and taxes always add.',
      },
    ],
    controllo: [
      'Open the bill and look for the POD (electricity supply point code): it must be the same as the previous bill.',
      'Compare the kWh with the bill for the same period last year.',
      'Look for the word “estimated”: if it is there, the reading is not real.',
      'Divide the total by kWh: you get the real cost of each kWh, the only number to compare between offers.',
    ],
    link: [
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh cost',
        perche: 'To transform your bill total into a comparable number.',
      },
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To understand if the consumption you pay is the one you actually made.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, the electricity bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — General rules and rates VAT (IVA, value added tax)',
        url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
        consultato,
      },
    ],
  },
  {
    slug: 'come-leggere-bolletta-gas',
    sezione: 'bollette',
    titolo: 'How to read your gas bill',
    descrizione: 'How to read your gas bill: Smc (standard cubic metres), meter reading, fixed fees and taxes, with a concrete example in euros.',
    sommario: 'Gas is measured in cubic meters, not kWh. The rest of the bill starts from there.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand why the consumption written in Smc does not coincide with the kWh you read in the offer comparison sheet.',
      'It also serves to distinguish the items that you can change from those set by law.',
    ],
    passi: [
      {
        titolo: 'Start from the meter and the PDR (gas supply point code)',
        testo:
          'The PDR (gas supply point code) is the code of the redelivery point: it identifies the gas meter and remains the same if you change supplier. Also look for the meter class and current reading.',
      },
      {
        titolo: 'Read the Smc and the conversion into kWh',
        testo:
          'Consumption is in Smc, standard cubic metres. To compare offers in €/kWh you need the conversion: it is done on supplier and written on your bill, because it depends on the calorific value of the gas in your area.',
      },
      {
        titolo: 'Divide the fixed items from the payable ones',
        testo:
          'Fixed rates, transport and charges are paid even with low consumption. The raw material gas and taxes follow consumption. If the bill is high in the summer, it is often the fixed rates.',
      },
    ],
    voci: {
      titolo: 'The items of the gas bill',
      elenco: [
        {
          nome: 'Gas raw material',
          significato: 'The price of the gas you consumed, plus any fixed amount of the contract.',
          esito: 'evitabile',
        },
        {
          nome: 'Transportation and distribution',
          significato: 'The cost of the network and meter reading. Rates are decided by ARERA (Italian energy regulator).',
          esito: 'non-evitabile',
        },
        {
          nome: 'system charges',
          significato: 'items decided by the State, the same for all suppliers.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Excise duty and regional surcharge',
          significato:
            'Gas taxes. The regional surcharge changes from region to region and is applied on supplier on behalf of the Region.',
          esito: 'non-evitabile',
        },
        {
          nome: 'IVA',
          significato:
            'For domestic supplies the rate is reduced. The exact amount and the basis on which it applies are in the tax section of the bill.',
          esito: 'non-evitabile',
        },
      ],
    },
    tabella: {
      titolo: 'What changes between electricity and gas',
      colonne: ['I wait', 'Light', 'Gas'],
      righe: [
        ['Unit of measurement', 'kWh', 'Smc, then converted into kWh'],
        ['Supply code', 'POD', 'PDR'],
        ['Reading', 'Electronic meter', 'Meter or self-reading'],
        ['Local taxes', 'None', 'Regional surcharge'],
      ],
    },
    errori: [
      {
        titolo: 'Compare Smc with kWh',
        testo: 'They are different units. To compare two offers always use the total cost in euros, or kWh.',
      },
      {
        titolo: 'Forget about fixed odds',
        testo: 'With low consumption, fixed quotas weigh more than gas. A high summer bill is not a mistake.',
      },
      {
        titolo: 'Don\'t do self-reading',
        testo: 'If the meter is not read, the supplier estimates. The estimates are corrected later, but in the meantime you pay unreal amounts.',
      },
    ],
    controllo: [
      'Look for the PDR (gas supply point code) and verify that it is always the same.',
      'See if the reading is actual or estimated.',
      'Compare consumption with the same month the year before.',
      'Add the fixed quotas: if they are more than half of the total, consumption is low and the weight is all there.',
    ],
    link: [
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To learn how to do a self-reading and ask for rectification.',
      },
      {
        href: '/en/bollette/mercato-libero-e-tutelato/',
        testo: 'Free and protected market',
        perche: 'To find out what regime your supply is in today.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, the gas bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
    ],
  },
  {
    slug: 'costo-al-kwh',
    sezione: 'bollette',
    titolo: 'What a kWh really costs',
    descrizione: 'The price in the offer is not the final cost. Divide the total bill by the kWh you used to find the real cost of one kilowatt-hour.',
    sommario:
      'The price in €/kWh of the offer is only a part. The true cost can be found by dividing the total bill by the kWh.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It is used to compare two offers without being fooled by the advertising price.',
      'It is also useful to understand how much the items which do not depend on the supplier weigh.',
    ],
    passi: [
      {
        titolo: 'Calculate the real cost with the bill you have',
        testo:
          'Take the total bill, remove any additional services and divide by the kWh for the period. That number is the real cost of a kWh, including taxes.',
      },
      {
        titolo: 'Separate the price of energy from the others items',
        testo:
          'In the comparison sheet the supplier indicates the price of the energy supply. Shipping, system charges and taxes are added later, and are the same for all bidders in the same area.',
      },
      {
        titolo: 'Compare only what is comparable',
        testo:
          'Compare two offers with the same kWh and the same period. If the price is one fixed and the other indexed, compare the total cost you would have paid, not the label.',
      },
    ],
    widget: 'bolletta',
    tabella: {
      titolo: 'Calculation example on 250 kWh',
      colonne: ['item', 'Calculation', 'Amount'],
      righe: [
        ['Energy', '250 × 0.15', '37,50 €'],
        ['VAT (IVA, value added tax) 10%', '10% of 37.50', '3,75 €'],
        ['Total energy and VAT (IVA, value added tax)', '37,50 + 3,75', '41,25 €'],
        ['Cost per kWh of this part', '41,25 / 250', '0,165 €'],
      ],
      nota: 'Teaching example. The actual bill adds transportation, meter management, system charges and excise taxes.',
    },
    errori: [
      {
        titolo: 'Compare only €/kWh',
        testo: 'Two offers with the same price can have very different fixed odds. With low consumption the fixed quota decides the total.',
      },
      {
        titolo: 'Ignore annual consumption',
        testo: 'A convenient offer on 3,000 kWh may not be convenient on 1,200. Always use your real annual consumption.',
      },
      {
        titolo: 'Forget the VAT (IVA, value added tax)',
        testo: 'The VAT (IVA, value added tax) applies to almost all items, including excise duties. An account without VAT is not the bill account.',
      },
    ],
    controllo: [
      'Find the total bill and kWh for the period.',
      'Divide the total by kWh: you get the real cost of one kWh.',
      'Redo the calculation on the previous bill: if the cost per kWh has increased, the problem is in the price, not in consumption.',
      'If you are considering a switch, compare the real cost per kWh, not just the offer price.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the kWh and items to add.',
      },
      {
        href: '/en/risparmio/ridurre-bolletta-luce/',
        testo: 'Reduce your electricity bill',
        perche: 'To understand what consumption really matters.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, what you pay in your bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Rates VAT (IVA, value added tax), 10% for electricity for domestic use',
        url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
        consultato,
      },
    ],
  },
];
