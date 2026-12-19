import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const bolletteAltre: Articolo[] = [
  {
    slug: 'bolletta-stimata-o-effettiva',
    sezione: 'bollette',
    titolo: 'Estimated or actual bill: the difference',
    descrizione:
      'How to recognize an estimated bill from an actual one, how the adjustment works and how to do the self-reading to avoid incorrect amounts.',
    sommario:
      'If the reading is estimated, you are paying a guess. The compensation comes later, and sometimes with a surprising amount.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand why two consecutive bills can have very different amounts.',
      'It also serves to avoid the high adjustment, the one that arrives when the supplier recovers months of incorrect estimates.',
    ],
    passi: [
      {
        titolo: 'Look for the right word on the bill',
        testo:
          'Next to the reading appears “actual”, “estimated” or “reported”. Effective means read by the meter, communicated means that you gave it. Estimated means calculated on your past consumption.',
      },
      {
        titolo: 'Do the self-reading',
        testo:
          'Read the meter and communicate the numbers to supplier on the days indicated on the bill. The channel changes from supplier to supplier: customer area, app, telephone or toll-free number. Keep the confirmation.',
      },
      {
        titolo: 'Check the balance',
        testo:
          'When the true reading arrives, the supplier recalculates the estimated months. If you overpaid, the difference goes to credit; if you paid less, you pay it now. Ask for the recalculation detail if it doesn\'t add up.',
      },
    ],
    tabella: {
      titolo: 'The three possible readings',
      colonne: ['Type of reading', 'What does it mean', 'What to do'],
      righe: [
        ['Effective', 'The meter was read by the distributor', 'Nothing, it\'s the real thing'],
        ['Communicated', 'You gave the meter numbers', 'Keep the sending confirmation'],
        ['Estimated', 'Consumption was assumed over past months', 'Do the self-reading as soon as possible'],
      ],
    },
    errori: [
      {
        titolo: 'Wait for the settlement',
        testo: 'The estimates pile up. The more months that pass, the greater the difference will be to recover.',
      },
      {
        titolo: 'Do not check the reading number',
        testo: 'A wrong number or an extra digit produces enormous consumption. Always compare the starting reading with that of the previous bill.',
      },
      {
        titolo: 'Thinking that the estimate is an error of supplier',
        testo: 'The estimate is expected when the meter is not reachable or the reading does not arrive in time. It only becomes a problem if it is not corrected.',
      },
    ],
    controllo: [
      'Look for “estimated” next to the reading.',
      'Compare the starting reading with the arrival reading of the previous bill: they must match.',
      'Read your meter today and compare the number to the number on your bill.',
      'If the deviation is large, request rectification at supplier indicating the actual reading and the date.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find readings and billing period.',
      },
      {
        href: '/en/bollette/bolletta-troppo-alta/',
        testo: 'Bill too high',
        perche: 'To understand if the amount depends on an estimate or something else.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, readings and adjustments',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'cambiare-fornitore',
    sezione: 'bollette',
    titolo: 'Change supplier of electricity and gas',
    descrizione:
      'How to change supplier electricity and gas: what is needed, how much it costs, what stays the same and how to avoid problems with passing reading.',
    sommario:
      'Changing supplier does not change the meter, the cables or the POD (electricity supply point code). Change who sends you the bill and at what price.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand that the change is free and does not require technical interventions at home.',
      'It also helps you know what data to prepare and what to check after the transition.',
    ],
    passi: [
      {
        titolo: 'Choose the offer and prepare the data',
        testo:
          'You need the code POD (electricity supply point code) for electricity and PDR (gas supply point code) for gas, which you can find on your bill, plus the owner\'s details and the supply address. With these the new supplier activates the passage.',
      },
      {
        titolo: 'Sign the contract and wait for the effective date',
        testo:
          'The new supplier communicates the changeover to the distributor. The change becomes effective from the first day of the month indicated in the contract. Until that day you pay the old supplier.',
      },
      {
        titolo: 'Check your closing bill',
        testo:
          'The old supplier issues the last bill with the passing reading. Check that consumption stops on the changeover date and that there are no charges after.',
      },
    ],
    voci: {
      titolo: 'What changes and what doesn\'t',
      elenco: [
        {
          nome: 'The meter',
          significato: 'It stays the same, with the same POD (electricity supply point code) or PDR (gas supply point code). No technician should enter the house for the change.',
          esito: 'non-evitabile',
          etichettaEsito: 'It doesn\'t change',
        },
        {
          nome: 'The cost of the change',
          significato: 'Switching to another supplier is free. There are no penalties for the change.',
          esito: 'evitabile',
          etichettaEsito: 'Zero',
        },
        {
          nome: 'Reading in passing',
          significato: 'The distributor measures it. If it doesn\'t come back, you can contest it with a photo of the meter.',
          esito: 'dipende',
          etichettaEsito: 'To check',
        },
        {
          nome: 'The old contract',
          significato: 'It ends with the change. If you have unpaid installments or bills, they remain owed to the old supplier.',
          esito: 'dipende',
          etichettaEsito: 'To be verified',
        },
      ],
    },
    errori: [
      {
        titolo: 'Taking the change for granted without confirmation',
        testo: 'Ask the new supplier for the effective date and keep it. Without written confirmation, the passage may be postponed.',
      },
      {
        titolo: 'Leave bills open',
        testo: 'The arrears follow the old contract. Close your accounts before you change, if you can.',
      },
      {
        titolo: 'Change without reading the price',
        testo: 'An offer with a high fixed fee is only worthwhile with high consumption. Check the total annual cost, not just the price per kWh.',
      },
    ],
    controllo: [
      'Make sure you have POD (electricity supply point code) and PDR (gas supply point code) on hand.',
      'Ask for the exact starting date of the new contract.',
      'Check the closing reading on your final bill.',
      'If nothing has changed after two bills, ask the new supplier about the status of the case.',
    ],
    link: [
      {
        href: '/en/bollette/mercato-libero-e-tutelato/',
        testo: 'Free and protected market',
        perche: 'To find out which regime you are starting from.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare offers on the real cost.',
      },
      {
        href: '/en/bollette/disdetta-recesso-luce-gas/',
        testo: 'Cancel electricity and gas: withdrawal and closure',
        perche: 'To understand who communicates the withdrawal and what changes with the termination.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — The Gradual Protection Service and the transition to the free market',
        url: 'https://www.arera.it/consumatori/il-servizio-a-tutele-graduali',
        consultato,
      },
    ],
  },
  {
    slug: 'bolletta-troppo-alta',
    sezione: 'bollette',
    titolo: 'Bill too high: what to check',
    descrizione:
      'Is your bill higher than usual? Here are the checks in order of probability: consumption, estimates, power, expired offer, additional services and arrears.',
    sommario:
      'Before you call the supplier, look at five things. In most cases the answer is already in the bill.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It is used to distinguish a higher consumption from a billing error.',
      'It also helps you know what to ask and to whom, without wasting time on the phone.',
    ],
    passi: [
      {
        titolo: 'Compare consumption and period',
        testo:
          'Look at the kWh and days billed. A bill with more days or with the heating on costs more even for the same price. Compare with the same period the year before.',
      },
      {
        titolo: 'Look for estimates, adjustments and extra services',
        testo:
          'An estimated reading or adjustment explains many sudden increases. Also check the optional items: protections, assistance, contributions that you did not ask for.',
      },
      {
        titolo: 'Check price and power',
        testo:
          'If the contract is indexed price, the price changes with the market. If you have increased the committed power, the fixed quota increases. Both items can be seen on the bill.',
      },
    ],
    tabella: {
      titolo: 'The most common causes, from the most frequent',
      colonne: ['Cause', 'How do you recognize it', 'What to do'],
      righe: [
        ['Higher consumption', 'kWh increasing, longer period', 'Compare with the year before'],
        ['Estimated reading', 'The bill says “estimated”', 'Do the self-reading and ask for correction'],
        ['Adjustment', 'item recalculation on past months', 'Ask for the details of the calculation'],
        ['Additional services', 'items optional on the invoice', 'Ask for deactivation'],
        ['Offer expired', 'Price different from that of the contract', 'Check the economic conditions'],
      ],
    },
    errori: [
      {
        titolo: 'Immediately think about a mistake',
        testo: 'Nine times out of ten the increase has a reason written in the bill. Look it up before contesting.',
      },
      {
        titolo: 'Don\'t ask for the detail',
        testo: 'The supplier must explain how he calculated the adjustment. Request it in writing from the customer area.',
      },
      {
        titolo: 'Pay without understanding',
        testo: 'If the amount is disputed, ask for correction before paying. Always keep the request and the response.',
      },
    ],
    controllo: [
      'Compare the kWh with the previous bill and with that of the previous year.',
      'Look for the words “estimated” and “adjustment”.',
      'Check the optional items and the price applied.',
      'If you cannot find the cause, open a written complaint and ask for a recalculation.',
    ],
    link: [
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To understand if the increase comes from an estimate.',
      },
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the items and numbers to check.',
      },
      {
        href: '/en/risparmio/truffe-e-costi-nascosti/',
        testo: 'Scams and hidden costs',
        perche: 'To recognize a service never requested or a suspicious activation.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Help desk for consumers, complaints and conciliation',
        url: 'https://www.arera.it/consumatori',
        consultato,
      },
    ],
  },
  {
    slug: 'mercato-libero-e-tutelato',
    sezione: 'bollette',
    titolo: 'Free and protected market: where are you now',
    descrizione:
      'Electricity and gas protection is over for non-vulnerable customers. Here\'s what the Gradual Protection Service is, who is vulnerable and what happens next.',
    sommario:
      'The protected market is no longer the rule. If you have not chosen an offer, you are on a temporary service with an expiration date.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps you understand which regime your supply is in, without looking for the name of the contract.',
      'It is also useful to know what happens if you do nothing: the transition is automatic, not free by chance.',
    ],
    passi: [
      {
        titolo: 'Recognize the regime from the bill',
        testo:
          'Search for the name of the offer and the item “economic conditions”. If the conditions are decided by the Authority, you are in a regulated service. If I\'m from supplier, you\'re on the free market.',
      },
      {
        titolo: 'Know if you are a vulnerable customer',
        testo:
          'Vulnerability gives the right to remain in a regulated service. The cases envisaged concern advanced age, economic hardship with social bonus, disability and other conditions indicated by ARERA (Italian energy regulator).',
      },
      {
        titolo: 'Look at the date, not the name',
        testo:
          'The Gradual Protection Service is temporary. ARERA (Italian energy regulator) has set the end of this service for non-vulnerable customers to 1 April 2027: those who do not choose switch to the free market offer of their seller.',
      },
    ],
    tabella: {
      titolo: 'The three regimes, in brief',
      colonne: ['Regime', 'Who\'s there', 'Who decides the price'],
      righe: [
        ['Free market', 'Who has chosen an offer', 'On supplier, according to the contract'],
        ['Gradual protections', 'Non-vulnerable customers without offer', 'ARERA (Italian energy regulator), with defined auctions and conditions'],
        ['Protection for the vulnerable', 'Vulnerable customers', 'ARERA (Italian energy regulator)'],
      ],
      nota: 'The Gradual Protection Service for non-vulnerable customers ends on 1 April 2027 according to ARERA (Italian energy regulator).',
    },
    errori: [
      {
        titolo: 'Believing that protection is still open to everyone',
        testo: 'It is closed for non-vulnerable customers. Those who do not choose remain in a temporary service with an expiry date.',
      },
      {
        titolo: 'Confusing vulnerable with “domestic customer”',
        testo: 'Not all domestic customers are vulnerable. The condition depends on precise requirements.',
      },
      {
        titolo: 'Wait until the last day',
        testo: 'Auto Switch does not compare offers for you. Choosing first means choosing the price.',
      },
    ],
    controllo: [
      'Look for the name of the offer and service on the bill.',
      'Check whether the economic conditions are indicated as defined by the Authority.',
      'Check if you fall into a vulnerable condition.',
      'Mark the date April 1, 2027 if you are on graduated guardianships.',
    ],
    link: [
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier',
        perche: 'To understand how the passage works, step by step.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare offers with the same yardstick.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Termination of Gradual Protection Service',
        url: 'https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — End of electricity protection',
        url: 'https://www.arera.it/consumatori/fine-tutela-ele',
        consultato,
      },
    ],
  },
];
