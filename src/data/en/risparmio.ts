import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const risparmio: Articolo[] = [
  {
    slug: 'ridurre-bolletta-luce',
    sezione: 'risparmio',
    titolo: 'Cut your electricity bill',
    descrizione: 'Concrete ways to cut your electricity bill: LEDs, standby, time slots, tariff comparison and social bonus, with clear numbers. With examples in euros and.',
    sommario:
      'You cannot control much of the bill. The rest depends on three or four habits, and you can change them.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see where you really use energy, before buying anything new.',
      'It also helps you tell savings on consumption apart from savings on price.',
    ],
    passi: [
      {
        titolo: 'Look at the time slots',
        testo:
          'With a two-rate plan, F1 covers weekdays from 8am to 7pm, F2 covers other weekday hours and Saturday daytime, F3 covers nights, Sundays and holidays. Moving the washing machine and dishwasher to F3 only makes sense if the price difference is real.',
      },
      {
        titolo: 'Cut the consumption you do not see',
        testo:
          'Standby, chargers left plugged in, lamps on in empty rooms: these are small continuous uses. Each one matters little on its own, but over a year they add up.',
      },
      {
        titolo: 'Check the power and the supply',
        testo:
          'If the power you use is higher than you need, you pay a higher fixed fee. If the offer has expired or is indexed, the price may have gone up without you doing anything.',
      },
    ],
    tabella: {
      titolo: 'Where you save, in order of impact',
      colonne: ['Action', 'Cost', 'Effect'],
      righe: [
        ['Change offer or supplier', 'Zero', 'On the price per kWh'],
        ['Reduce the power used', 'Zero or low', 'On the fixed fee'],
        ['Replace lamps with LEDs', 'Low', 'On lighting consumption'],
        ['Turn off standbys', 'Zero', 'On continuous consumption'],
        ['High-class appliances', 'High', 'On consumption, over time'],
      ],
    },
    errori: [
      {
        titolo: 'Buy before measuring',
        testo: 'Without knowing what you use, a new purchase may solve nothing. Measure with a plug-in meter or the label.',
      },
      {
        titolo: 'Change offer every month',
        testo: 'Savings show over a year. Changing too often confuses the sums and is not always worth it.',
      },
      {
        titolo: 'Ignore the fixed fee',
        testo: 'With low consumption the fixed part is the biggest item. Cutting it is worth more than switching off a lamp.',
      },
    ],
    controllo: [
      'Take the latest bill and look at the kWh for the period.',
      'Compare with the same period the year before.',
      'Look for the F1, F2, F3 bands and see where you use the most.',
      'Check the committed power and the price of the current offer.',
    ],
    link: [
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'How much appliances use',
        perche: 'To measure before changing habits.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much a kWh really costs',
        perche: 'To understand which part of the bill you can lower.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, time slots and consumption',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'consumi-elettrodomestici',
    sezione: 'risparmio',
    titolo: 'What each appliance costs you',
    descrizione: 'How much a household appliance costs per month and per year: watts, hours of use, kWh and price, plus the energy label tip. With examples in euros and.',
    sommario:
      'Watts are not consumption. Consumption is power over time, and you pay it in kWh.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see how much it costs to keep an appliance running, before using or buying it.',
      'It also helps you read the energy label without confusing watts and kWh.',
    ],
    passi: [
      {
        titolo: 'Find the power in watts',
        testo:
          'It is written on the appliance label or in the manual. An oven can declare 2,000 W, an LED lamp 9 W.',
      },
      {
        titolo: 'Multiply by time',
        testo:
          'Power in kW times hours of use gives kWh. A 2 kW oven on for one hour uses 2 kWh. The calculation must use real running hours, not the hours it stays plugged in.',
      },
      {
        titolo: 'Multiply by the price',
        testo:
          'kWh times price in €/kWh gives the cost. At €0.15/kWh, 2 kWh costs €0.30. The price to use is the energy part of your bill.',
      },
    ],
    widget: 'elettrodomestico',
    tabella: {
      titolo: 'Example: three appliances, same price per kWh',
      colonne: ['Appliance', 'Power', 'Use', 'Cost per month'],
      righe: [
        ['Electric oven', '2,000 W', '1 hour, 8 times a month', '€2.40'],
        ['LED lamp', '9 W', '4 hours a day', '€0.16'],
        ['Hairdryer', '1,800 W', '10 minutes a day', '€1.35'],
      ],
      nota: 'Teaching examples at €0.15/kWh. Real costs depend on your offer price.',
    },
    errori: [
      {
        titolo: 'Confusing watts and kWh',
        testo: 'Watts measure power, kWh measure consumption over time. The bill is paid in kWh.',
      },
      {
        titolo: 'Using maximum power for the fridge',
        testo: 'The fridge runs the compressor on and off. The useful figure is on the label: kWh per year.',
      },
      {
        titolo: 'Forgetting standby hours',
        testo: 'An appliance on standby uses little per hour, but for 8,760 hours a year.',
      },
    ],
    controllo: [
      'Read the power on the appliance label.',
      'Estimate real daily use in hours.',
      'Look for the price in €/kWh on your bill.',
      'Use the calculator and compare the result with the weight of the bill.',
    ],
    link: [
      {
        href: '/en/risparmio/ridurre-bolletta-luce/',
        testo: 'Cut your electricity bill',
        perche: 'To turn the calculation into habits.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much a kWh really costs',
        perche: 'To find the right price to enter.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, consumption and bands',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'bonus-sociale',
    sezione: 'risparmio',
    titolo: 'Social bonus for bills',
    descrizione: 'What the social bonus is, who can get it for electricity, gas and water, how the ISEE (income indicator) threshold works and how to apply. With examples in.',
    sommario:
      'You do not need a separate application. You need a valid ISEE (means-tested income indicator) and a supply registered to someone in the household.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see whether you are entitled to the bonus and why it sometimes does not arrive even with a low ISEE (means-tested income indicator).',
      'It is also useful to know how much it is worth, so you can spot it on the bill.',
    ],
    passi: [
      {
        titolo: 'Check the ISEE (means-tested income indicator) threshold',
        testo:
          'From 1 January 2026 the threshold is €9,796 for families with up to three dependent children and €20,000 for families with at least four dependent children. ARERA (Italian energy regulator) updates the value every three years.',
      },
      {
        titolo: 'Check the supply',
        testo:
          'The contract must be registered in the name of a person in the family unit shown in the DSU (single self-declaration for ISEE), the supply must be active and for domestic use. If the bill is in the landlord\'s name, the bonus will not arrive.',
      },
      {
        titolo: 'File the DSU (single self-declaration for ISEE) and wait',
        testo:
          'The bonus is not applied for: it is activated with the Single Self-Declaration filed with INPS (Italian social security institute). Recognition on the bill usually arrives a few months after the ISEE (means-tested income indicator) certification.',
      },
    ],
    tabella: {
      titolo: 'Electricity social bonus 2026, annual amounts',
      colonne: ['Family members', 'Annual bonus', 'Monthly bonus'],
      righe: [
        ['1 or 2 members', '€146.00', '€12.00'],
        ['3 or 4 members', '€186.15', '€15.30'],
        ['More than 4 members', '€204.40', '€16.80'],
      ],
      nota: 'Values from ARERA (Italian energy regulator) in force from the first quarter of 2026 until 31 December 2026. The discount is the same every month and is added to those for gas and water, if applicable.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Thinking a low ISEE (means-tested income indicator) is enough',
        testo: 'The supply in the name of a household member and domestic use are also needed.',
      },
      {
        titolo: 'Looking for a bonus form',
        testo: 'For economic hardship there is no separate application: the DSU (single self-declaration for ISEE) is enough. The application is for the bonus for physical hardship.',
      },
      {
        titolo: 'Forgetting the annual renewal',
        testo: 'The DSU (single self-declaration for ISEE) must be redone every year. Without it, the bonus stops.',
      },
    ],
    controllo: [
      'Check the ISEE (means-tested income indicator) value in the INPS (Italian social security institute) claim.',
      'Check whose name the bill is in.',
      'Look for the item "social bonus" and the amount on the bill.',
      'If it does not appear, check that the DSU (single self-declaration for ISEE) is valid and that the supply is active.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the bonus item and the taxes.',
      },
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'What your bank account really costs',
        perche: 'To keep fixed expenses under control, including bonuses.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Requirements for the social bonus',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Amounts of the 2026 electricity social bonus',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/a-quanto-ammontano',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Resolution 2/2026/R/com, ISEE (means-tested income indicator) threshold update',
        url: 'https://www.arera.it/atti-e-provvedimenti/dettaglio/26/2-26',
        consultato,
      },
    ],
  },
  {
    slug: 'costi-conto-corrente',
    sezione: 'risparmio',
    titolo: 'What your bank account really costs',
    descrizione: 'How much a bank account costs: fixed fees, stamp duty, card fees, withdrawals and transfers, and how to compare two offers. With examples in euros and.',
    sommario:
      'A checking account is only cheap if you know how many times you use each service. The rest is marketing.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you work out the real annual cost of the account, not just the fee.',
      'It also helps you see which document lists all the expense items.',
    ],
    passi: [
      {
        titolo: 'Find the summary document',
        testo:
          'The bank must give you the summary document with the economic conditions. It lists fees, stamp duty, withdrawals, transfers, card and other services, with items depending on your use.',
      },
      {
        titolo: 'Count how many operations you make',
        testo:
          'Take a three-month statement and count withdrawals and transfers. "Operations" items cost a lot to people who make many of them.',
      },
      {
        titolo: 'Add the taxes',
        testo:
          'On current accounts you pay the stamp duty (bollo) of €34.20 per year for individuals, if the average balance exceeds €5,000. It is not a bank expense and cannot be negotiated.',
      },
    ],
    voci: {
      titolo: 'The items that make up the cost',
      elenco: [
        { nome: 'Monthly fee', significato: 'The fixed part of the account. It can be waived with conditions of use.', esito: 'evitabile' },
        { nome: 'Stamp duty (bollo)', significato: '€34.20 per year for individuals, with average balance above €5,000.', esito: 'non-evitabile' },
        { nome: 'Withdrawals and deposits', significato: 'Often free at your bank, paid at other institutions.', esito: 'evitabile' },
        { nome: 'Transfers', significato: 'Ordinary transfers may have a cost per operation. Euro SEPA transfers follow common rules.', esito: 'evitabile' },
        { nome: 'Debit or credit card', significato: 'Annual fee and costs for extra operations. Check if it is included in the fee.', esito: 'dipende' },
      ],
    },
    tabella: {
      titolo: 'Example: two accounts, same use',
      colonne: ['Item', 'Account A', 'Account B'],
      righe: [
        ['Annual fee', '€0', '€72'],
        ['Withdrawals, 24 per year', '€0', '24 × €1 = €24'],
        ['Transfers, 12 per year', '€0', '12 × €1.50 = €18'],
        ['Total without stamp duty (bollo)', '€0', '€114'],
      ],
      nota: 'Teaching example with hypothetical costs. The real conditions are in your bank\'s summary document.',
    },
    errori: [
      {
        titolo: 'Just looking at the fee',
        testo: 'A zero-fee account can cost more than a fee-based one if you pay for every transaction.',
      },
      {
        titolo: 'Forgetting the stamp duty (bollo)',
        testo: 'The stamp duty (bollo) is paid on the average balance, not the year-end balance. It is not the bank\'s choice.',
      },
      {
        titolo: 'Not checking the conditions after one year',
        testo: 'Conditions may change with notice. The communication arrives, but is often ignored.',
      },
    ],
    controllo: [
      'Find the summary document in the customer area.',
      'Count three months of withdrawals and transfers.',
      'Multiply by four and add the annual fee.',
      'Add €34.20 if the average balance exceeds €5,000.',
    ],
    link: [
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read your account statement',
        perche: 'To find the items that cost the most.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus',
        perche: 'To recover part of the fixed household expenses.',
      },
      {
        href: '/en/risparmio/conti-e-carte-senza-costi/',
        testo: 'Accounts and cards without costs',
        perche: 'To see when the basic account is free and how to avoid the stamp duty (bollo).',
      },
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Errors in contracts',
        perche: 'To read clauses, signatures and extra costs.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy - Current account, documents and costs',
        url: 'https://www.bancaditalia.it',
        consultato,
      },
    ],
  },
  {
    slug: 'leggere-estratto-conto',
    sezione: 'risparmio',
    titolo: 'Read your bank statement',
    descrizione: 'How to read a bank account statement without mistakes: booking date, value date, fees, interest and direct debits to check. With examples in euros and.',
    sommario:
      'Two columns, two dates, many lines. Once you understand the order of the columns, a statement takes two minutes to read.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see why the available balance does not match the accounting one.',
      'It also helps you find charges you do not recognise before they become a problem.',
    ],
    passi: [
      {
        titolo: 'Tell booking and value dates apart',
        testo:
          'The booking date is when the transaction is recorded. The value date is when it earns interest. They are used for two different calculations, so they are two columns.',
      },
      {
        titolo: 'Read the two balances',
        testo:
          'The accounting balance sums the recorded transactions. The available balance also takes into account what is already committed, such as cheques not yet cashed.',
      },
      {
        titolo: 'Check the accrued items',
        testo:
          'Interest, fees and taxes appear once a quarter or a year. That is the right moment to compare the real cost with the summary document.',
      },
    ],
    tabella: {
      titolo: 'The columns that matter',
      colonne: ['Column', 'Meaning', 'What it is for'],
      righe: [
        ['Operation date', 'When you made the operation', 'To link it to your memory'],
        ['Value date', 'Since when it counts for interest', 'To calculate interest and stamp duty'],
        ['Description', 'Type of operation', 'To recognise the charge'],
        ['Amount', 'In or out', 'To redo the sums'],
        ['Balance', 'Total after the operation', 'To check the progression'],
      ],
    },
    errori: [
      {
        titolo: 'Confusing the two balances',
        testo: 'The available is what you can use. The accounting is what results from the recording.',
      },
      {
        titolo: 'Skipping the small lines',
        testo: 'Small commissions and fees, repeated every month, are the most expensive item of the year.',
      },
      {
        titolo: 'Not disputing straight away',
        testo: 'Unrecognised debits must be reported to the bank quickly, statement in hand.',
      },
    ],
    controllo: [
      'Open your latest bank statement and look for the value dates.',
      'Find the accounting and available balance.',
      'Highlight the items you do not recognise.',
      'Compare the sum of the commissions with the summary document.',
    ],
    link: [
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'What your bank account really costs',
        perche: 'To link the single items to the annual cost.',
      },
      {
        href: '/en/bollette/bolletta-troppo-alta/',
        testo: 'Bill too high',
        perche: 'To apply the same control method to an invoice.',
      },
      {
        href: '/en/risparmio/risparmiare-sulla-spesa/',
        testo: 'Save on groceries',
        perche: 'To apply the same control to receipts and prices per kilo.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy - Account statement and transparency',
        url: 'https://www.bancaditalia.it',
        consultato,
      },
    ],
  },
];
