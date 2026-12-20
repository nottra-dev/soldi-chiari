import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const bolletteAltre: Articolo[] = [
  {
    slug: 'bolletta-stimata-o-effettiva',
    sezione: 'bollette',
    titolo: 'Estimated or actual bill: the difference',
    descrizione:
      'How to tell an estimated bill from an actual one, how the adjustment works, and how to send a self-reading to avoid wrong amounts. Guida pratica',
    sommario:
      'When the reading is estimated, you pay for a guess. The adjustment comes later, and sometimes it is a surprise.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It explains why two bills in a row can ask for very different amounts.',
      'It also helps you avoid a big adjustment, the one that lands when a supplier recovers months of wrong estimates.',
    ],
    passi: [
      {
        titolo: 'Look for the right word on the bill',
        testo:
          'Next to the reading you find “actual”, “estimated” or “customer”. Actual means someone read the meter. Customer means you sent the number. Estimated means it was worked out from your past consumption.',
      },
      {
        titolo: 'Send a self-reading',
        testo:
          'Read the meter and send the number to your supplier on the days shown on the bill. Each supplier has its own channel: customer area, app, phone or toll-free number. Keep the confirmation.',
      },
      {
        titolo: 'Check the adjustment',
        testo:
          'When the real reading arrives, the supplier recalculates the estimated months. If you paid too much, the difference goes to your credit. If you paid too little, you pay it now. Ask for the breakdown if the numbers do not add up.',
      },
    ],
    tabella: {
      titolo: 'The three kinds of reading',
      colonne: ['Kind of reading', 'What it means', 'What to do'],
      righe: [
        ['Actual', 'The distributor read the meter', 'Nothing: it is the real number'],
        ['Customer', 'You sent the meter number', 'Keep the confirmation of sending'],
        ['Estimated', 'Consumption was guessed from past months', 'Send a self-reading as soon as you can'],
      ],
    },
    errori: [
      {
        titolo: 'You wait for the adjustment',
        testo: 'Estimates pile up. The more months pass, the bigger the difference you will have to settle.',
      },
      {
        titolo: 'You do not check the reading',
        testo: 'A wrong number or an extra digit gives enormous consumption. Always compare the starting reading with the ending reading on your previous bill.',
      },
      {
        titolo: 'You think the estimate is a supplier mistake',
        testo: 'An estimate is allowed when the meter cannot be reached or the reading does not arrive in time. It only becomes a problem when nobody corrects it.',
      },
    ],
    controllo: [
      'Look for “estimated” next to the reading.',
      'Compare the starting reading with the ending reading on the previous bill: they must match.',
      'Read the meter today and compare the number with the one on the bill.',
      'If the gap is big, ask your supplier for a correction and give the real reading and the date.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the readings and the billing period.',
      },
      {
        href: '/en/bollette/bolletta-troppo-alta/',
        testo: 'Bill too high',
        perche: 'To see whether the amount comes from an estimate or from something else.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, readings and adjustments',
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
      'How to change electricity and gas supplier: what you need, what it costs, what stays the same and how to avoid problems with the switch reading.',
    sommario:
      'Changing supplier does not change the meter, the cables or the POD (electricity supply point code). It only changes who sends the bill, and at what price.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It shows that the switch is free and needs no work at home.',
      'It also tells you which data to prepare and what to check after the switch.',
    ],
    passi: [
      {
        titolo: 'Pick the offer and get your details ready',
        testo:
          'You need the POD (electricity supply point code) for electricity and the PDR (gas supply point code) for gas. Both are on your bill. You also need the account holder’s details and the supply address. With these, the new supplier starts the switch.',
      },
      {
        titolo: 'Sign the contract and wait for the effective date',
        testo:
          'The new supplier tells the distributor about the switch. The change starts on the first day of the month shown in the contract. Until that day you pay the old supplier.',
      },
      {
        titolo: 'Check your closing bill',
        testo:
          'The old supplier sends a final bill with the switch reading. Check that consumption ends on the switch date and that nothing is charged after it.',
      },
    ],
    voci: {
      titolo: 'What changes and what does not',
      elenco: [
        {
          nome: 'The meter',
          significato: 'It stays the same, with the same POD (electricity supply point code) or PDR (gas supply point code). No technician should need to enter your home for the switch.',
          esito: 'non-evitabile',
          etichettaEsito: 'It does not change',
        },
        {
          nome: 'The cost of the switch',
          significato: 'Moving to another supplier is free. There are no penalties for the change.',
          esito: 'evitabile',
          etichettaEsito: 'Zero',
        },
        {
          nome: 'Switch reading',
          significato: 'The distributor takes it. If it looks wrong, you can challenge it with a photo of the meter.',
          esito: 'dipende',
          etichettaEsito: 'To check',
        },
        {
          nome: 'The old contract',
          significato: 'It ends with the switch. Any unpaid bills or instalments are still owed to the old supplier.',
          esito: 'dipende',
          etichettaEsito: 'To be checked',
        },
      ],
    },
    errori: [
      {
        titolo: 'You take the switch for granted without a confirmation',
        testo: 'Ask the new supplier for the effective date and keep the answer. Without written confirmation, the switch can be delayed.',
      },
      {
        titolo: 'You leave bills unpaid',
        testo: 'Old debts stay with the old contract. Settle your account before the switch if you can.',
      },
      {
        titolo: 'You switch without reading the price',
        testo: 'An offer with a high fixed fee only pays off if you use a lot. Check the yearly total, not just the price per kWh.',
      },
    ],
    controllo: [
      'Make sure you have the POD (electricity supply point code) and the PDR (gas supply point code) to hand.',
      'Ask for the exact start date of the new contract.',
      'Check the switch reading on your final bill.',
      'If nothing has changed after two bills, ask the new supplier where the case stands.',
    ],
    link: [
      {
        href: '/en/bollette/mercato-libero-e-tutelato/',
        testo: 'Free and protected market',
        perche: 'To find out which market you are starting from.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare offers on the real cost.',
      },
      {
        href: '/en/bollette/disdetta-recesso-luce-gas/',
        testo: 'Cancel electricity and gas: withdrawal and closure',
        perche: 'To see who sends the withdrawal and what changes when the contract ends.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — The Gradual Protection Service and the move to the free market',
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
      'Is your bill higher than usual? Here are the checks, in order of likelihood: consumption, estimates, power, expired offer, extra services and arrears.',
    sommario:
      'Before you call your supplier, look at five things. Most of the time the answer is already on the bill.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you tell higher consumption apart from a billing mistake.',
      'It also tells you what to ask, and who to ask, without wasting time on the phone.',
    ],
    passi: [
      {
        titolo: 'Compare consumption and period',
        testo:
          'Look at the kWh and the number of days billed. A bill with more days, or with the heating on, costs more even at the same price. Compare with the same period last year.',
      },
      {
        titolo: 'Look for estimates, adjustments and extra services',
        testo:
          'An estimated reading or an adjustment explains many sudden jumps. Check the optional items too: cover, assistance and contributions you never asked for.',
      },
      {
        titolo: 'Check the price and the power limit',
        testo:
          'If your contract has an indexed price, the price moves with the market. If you raised your power limit, the fixed fee goes up. Both are shown on the bill.',
      },
    ],
    tabella: {
      titolo: 'The most common causes, most frequent first',
      colonne: ['Cause', 'How to spot it', 'What to do'],
      righe: [
        ['Higher consumption', 'kWh up, longer period', 'Compare with last year'],
        ['Estimated reading', 'The bill says “estimated”', 'Send a self-reading and ask for a correction'],
        ['Adjustment', 'A recalculated item for past months', 'Ask for the breakdown of the sum'],
        ['Extra services', 'Optional items on the bill', 'Ask to cancel them'],
        ['Expired offer', 'Price different from the contract', 'Check the economic terms'],
      ],
    },
    errori: [
      {
        titolo: 'You assume a mistake straight away',
        testo: 'Nine times out of ten the increase has a reason written on the bill. Find it before you complain.',
      },
      {
        titolo: 'You do not ask for the breakdown',
        testo: 'The supplier must explain how it worked out the adjustment. Ask in writing, from your customer area.',
      },
      {
        titolo: 'You pay without understanding',
        testo: 'If an amount is disputed, ask for a correction before you pay. Always keep your request and the reply.',
      },
    ],
    controllo: [
      'Compare the kWh with the previous bill and with last year’s bill.',
      'Look for the words “estimated” and “adjustment”.',
      'Check the optional items and the price applied.',
      'If you cannot find the cause, file a written complaint and ask for a recalculation.',
    ],
    link: [
      {
        href: '/en/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Estimated or actual bill',
        perche: 'To see whether the rise comes from an estimate.',
      },
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the items and numbers to check.',
      },
      {
        href: '/en/risparmio/truffe-e-costi-nascosti/',
        testo: 'Scams and hidden costs',
        perche: 'To spot a service you never asked for, or a strange activation.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Consumer help desk, complaints and conciliation',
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
      'The protected electricity and gas service is gone for most customers. Here is what the Gradual Protection Service is, who is vulnerable and what comes next.',
    sommario:
      'The protected market is no longer the rule. If you have not chosen an offer, you are on a temporary service with an end date.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It shows which market your supply is in, without hunting for the name of the contract.',
      'It also explains what happens if you do nothing: the switch is automatic, and it is not free by chance.',
    ],
    passi: [
      {
        titolo: 'Find your market on the bill',
        testo:
          'Look for the name of the offer and the item “economic conditions”. If the conditions are set by the Authority, you are in a regulated service. If they come from your supplier, you are in the free market.',
      },
      {
        titolo: 'Check whether you are a vulnerable customer',
        testo:
          'Vulnerability gives you the right to stay on a regulated service. The cases cover advanced age, financial hardship with the social bonus, disability and other conditions set by ARERA (Italian energy regulator).',
      },
      {
        titolo: 'Look at the date, not the name',
        testo:
          'The Gradual Protection Service is temporary. ARERA (Italian energy regulator) has set its end for customers who are not vulnerable at 1 April 2027: anyone who has not chosen moves to the free market offer of their supplier.',
      },
    ],
    tabella: {
      titolo: 'The three systems, in short',
      colonne: ['System', 'Who is in it', 'Who sets the price'],
      righe: [
        ['Free market', 'People who picked an offer', 'The supplier, under the contract'],
        ['Gradual protection', 'Customers who are not vulnerable and have no offer', 'ARERA (Italian energy regulator), with set auctions and conditions'],
        ['Protection for vulnerable customers', 'Vulnerable customers', 'ARERA (Italian energy regulator)'],
      ],
      nota: 'The Gradual Protection Service for customers who are not vulnerable ends on 1 April 2027, according to ARERA (Italian energy regulator).',
    },
    errori: [
      {
        titolo: 'You think protection is still open to everyone',
        testo: 'It is closed to customers who are not vulnerable. People who choose nothing stay on a temporary service with an end date.',
      },
      {
        titolo: 'You confuse “vulnerable” with “household customer”',
        testo: 'Not every household customer is vulnerable. It depends on specific conditions.',
      },
      {
        titolo: 'You wait until the last day',
        testo: 'The automatic switch does not compare offers for you. Choosing early means choosing your price.',
      },
    ],
    controllo: [
      'Look for the name of the offer and the service on the bill.',
      'Check whether the economic conditions are marked as set by the Authority.',
      'Check whether you fall into a vulnerable group.',
      'Mark the date 1 April 2027 if you are on the Gradual Protection Service.',
    ],
    link: [
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier',
        perche: 'To see how the switch works, step by step.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare offers on the same measure.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — End of the Gradual Protection Service',
        url: 'https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — End of protection in electricity',
        url: 'https://www.arera.it/consumatori/fine-tutela-ele',
        consultato,
      },
    ],
  },
];
