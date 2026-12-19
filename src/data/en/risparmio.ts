import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const risparmio: Articolo[] = [
  {
    slug: 'ridurre-bolletta-luce',
    sezione: 'risparmio',
    titolo: 'Cut your electricity bill',
    descrizione: 'Concrete ways to cut your electricity bill: LEDs, standby, time slots, tariff comparison and social bonus, with clear numbers.',
    sommario:
      'You don\'t decide much of the bill. The other part depends on three or four habits, and it can be changed.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand where you really consume it, before buying something new.',
      'It also serves to distinguish savings on consumption from savings on price.',
    ],
    passi: [
      {
        titolo: 'Look at the time slots',
        testo:
          'With a two-rate plan, F1 covers weekdays from 8am to 7pm, F2 covers other weekday hours and Saturdays during the day, F3 covers nights, Sundays and holidays. Moving washing machine and dishwasher to F3 only makes sense if the price difference is real.',
      },
      {
        titolo: 'Eliminate consumption you don\'t see',
        testo:
          'Standby, chargers left plugged in, lamps turned on in empty rooms: these are small continuous consumptions. They matter little on their own, but over a year they add up.',
      },
      {
        titolo: 'Check the power and supply',
        testo:
          'If the power used is higher than necessary you pay a higher fixed fee. If the offer has expired or indexed, the price may have gone up without you doing anything.',
      },
    ],
    tabella: {
      titolo: 'Where you save, in order of impact',
      colonne: ['Intervention', 'Cost', 'Effect'],
      righe: [
        ['Change offer or supplier', 'Zero', 'On the price per kWh'],
        ['Reduce the power used', 'Zero or low', 'On the fixed fee'],
        ['Replace lamps with LEDs', 'Bass', 'On lighting consumption'],
        ['Turn off the standbys', 'Zero', 'On continuous consumption'],
        ['High class household appliances', 'High', 'On consumption, over time'],
      ],
    },
    errori: [
      {
        titolo: 'Buy before measuring',
        testo: 'Without knowing what you consume, a new purchase may not solve anything. Measure with a grip gauge or label.',
      },
      {
        titolo: 'Change offer every month',
        testo: 'The savings can be seen over a year. Changing too often confuses the accounts and is not always convenient.',
      },
      {
        titolo: 'Ignore the fixed fee',
        testo: 'With low consumption the fixed quota is the largest item. Reducing it is worth more than turning off a lamp.',
      },
    ],
    controllo: [
      'Take the latest bill and look at the kWh for the period.',
      'Compare the same period the year before.',
      'Look for the F1, F2, F3 bands and see where you consume the most.',
      'Check the committed power and the price of the current offer.',
    ],
    link: [
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'How much do household appliances consume',
        perche: 'To measure before changing habits.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To understand what part of the bill you can lower.',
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
    descrizione: 'How much a household appliance costs per month and per year: watts, hours of use, kWh and price, plus the energy label tip.',
    sommario:
      'The number of watts is not consumption. Consumption is power per time, and is paid in kWh.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It is used to understand how much it costs to keep an appliance turned on, before using or buying it.',
      'It is also used to read the energy label without confusing watts and kWh.',
    ],
    passi: [
      {
        titolo: 'Find the power in watts',
        testo:
          'It is written on the appliance label or in the booklet. An oven can declare 2,000 W, an LED lamp 9 W.',
      },
      {
        titolo: 'Multiply by time',
        testo:
          'Power in kW per hours of use gives kWh. A 2 kW oven turned on for one hour consumes 2 kWh. The calculation must be made on the actual hours of operation, not on those in which it is connected.',
      },
      {
        titolo: 'Multiply by the price',
        testo:
          'kWh by price in €/kWh gives the cost. With €0.15/kWh, 2 kWh costs €0.30. The price to use is that of the energy supply of your bill.',
      },
    ],
    widget: 'elettrodomestico',
    tabella: {
      titolo: 'Example: three appliances, same price per kWh',
      colonne: ['Device', 'Power', 'Use', 'Cost per month'],
      righe: [
        ['Electric oven', '2,000W', '1 hour, 8 times a month', '2,40 €'],
        ['LED lamp', '9W', '4 hours a day', '0,16 €'],
        ['Hairdryer', '1,800W', '10 minutes a day', '1,35 €'],
      ],
      nota: 'Didactic examples with 0.15 €/kWh. The actual costs depend on the price of your offer.',
    },
    errori: [
      {
        titolo: 'Confusing watts and kWh',
        testo: 'Watts indicate power, kWh indicate consumption over time. The bill is paid in kWh.',
      },
      {
        titolo: 'Use the maximum power for the refrigerator',
        testo: 'The fridge turns on the compressor intermittently. The useful data is that of the label: kWh per year.',
      },
      {
        titolo: 'Forget about standby hours',
        testo: 'An appliance on standby consumes little per hour, but for 8,760 hours per year.',
      },
    ],
    controllo: [
      'Read the power on the appliance label.',
      'Estimate real usage hours in a day.',
      'Look for the price in €/kWh on your bill.',
      'Use the calculator and compare the result with the weight of the bill.',
    ],
    link: [
      {
        href: '/en/risparmio/ridurre-bolletta-luce/',
        testo: 'Reduce your electricity bill',
        perche: 'To transform calculation into habits.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To find the right price to enter.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, consumption and ranges',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'bonus-sociale',
    sezione: 'risparmio',
    titolo: 'Social bonus for bills',
    descrizione: 'What the social bonus is, who can get it for electricity, gas and water, how the ISEE (income indicator) threshold works and how to apply.',
    sommario:
      'A separate application is not needed. You need a valid ISEE (means-tested income indicator) and a supply registered to someone in the household.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand if you are entitled to the bonus and why sometimes it doesn\'t arrive even with a low ISEE (means-tested income indicator).',
      'It is also useful to know how much it is worth, to recognize it on the bill.',
    ],
    passi: [
      {
        titolo: 'Check the threshold ISEE (means-tested income indicator)',
        testo:
          'From 1 January 2026 the threshold is €9,796 for families with a maximum of three dependent children and €20,000 for families with at least four dependent children. The value is updated by ARERA (Italian energy regulator) every three years.',
      },
      {
        titolo: 'Check the supply',
        testo:
          'The contract must be registered in the name of a person from the family unit that appears in DSU (single self-declaration for ISEE), the supply must be active and for domestic use. If the bill is made out to the homeowner, the bonus will not arrive.',
      },
      {
        titolo: 'Present the DSU (single self-declaration for ISEE) and wait',
        testo:
          'The bonus is not requested: it is activated with the Single Self-Declaration presented at INPS (Italian social security institute). Recognition on the bill usually arrives a few months after the certification ISEE (means-tested income indicator).',
      },
    ],
    tabella: {
      titolo: 'Electricity social bonus 2026, annual amounts',
      colonne: ['Core components', 'Annual bonus', 'Monthly bonus'],
      righe: [
        ['1 or 2 components', '146,00 €', '12,00 €'],
        ['3 or 4 components', '186,15 €', '15,30 €'],
        ['Over 4 components', '204,40 €', '16,80 €'],
      ],
      nota: 'Values  ARERA (Italian energy regulator) in force from the first quarter of 2026 until 31 December 2026. The discount is the same every month and is added to that of gas and water, if applicable.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Thinking that a low ISEE (means-tested income indicator) is enough',
        testo: 'The supply in the name of a person in the household and domestic use are also needed.',
      },
      {
        titolo: 'Look for a bonus form',
        testo: 'For economic hardship there is no separate question: the DSU (single self-declaration for ISEE) is enough. The application is for the bonus for physical discomfort.',
      },
      {
        titolo: 'Forget the annual renewal',
        testo: 'The DSU (single self-declaration for ISEE) must be redone every year. Without it, the bonus stops.',
      },
    ],
    controllo: [
      'Check the ISEE (means-tested income indicator) value in the INPS (Italian social security institute) claim.',
      'Check who the bill is made out to.',
      'Look for the item "social bonus" and the amount on the bill.',
      'If it does not appear, check that the DSU (single self-declaration for ISEE) is valid and that the supply is active.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the item of the bonus and the taxes.',
      },
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'How much does a checking account cost',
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
        nome: 'ARERA (Italian energy regulator) — Resolution 2/2026/R/com, threshold update ISEE (means-tested income indicator)',
        url: 'https://www.arera.it/atti-e-provvedimenti/dettaglio/26/2-26',
        consultato,
      },
    ],
  },
  {
    slug: 'costi-conto-corrente',
    sezione: 'risparmio',
    titolo: 'What your bank account really costs',
    descrizione: 'How much a bank account costs: fixed fees, stamp duty, card fees, withdrawals and transfers, and how to compare two offers.',
    sommario:
      'A checking account is only cheap if you know how many times you use each service. The rest is marketing.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It is used to calculate the real annual cost of the account, not just the fee.',
      'It is also used to understand which document contains all the items expenses.',
    ],
    passi: [
      {
        titolo: 'Find the summary document',
        testo:
          'The bank must give you the summary document with the economic conditions. It lists fees, stamp duty, withdrawals, bank transfers, card and other services, with the items depending on your use.',
      },
      {
        titolo: 'Count how many operations you make',
        testo:
          'Take a three-month bank statement and count withdrawals, transfers, card payments. items “operations” cost a lot to those who do many of them.',
      },
      {
        titolo: 'Add taxes',
        testo:
          'On current accounts you pay the tax of bollo (tax stamp or car tax) of €34.20 per year for natural persons, if the average balance exceeds €5,000. It is not a bank expense and cannot be negotiated.',
      },
    ],
    voci: {
      titolo: 'The items that make up the cost',
      elenco: [
        { nome: 'Monthly fee', significato: 'The fixed portion of the account. It can be reset with conditions of use.', esito: 'evitabile' },
        { nome: 'Set of bollo (tax stamp or car tax)', significato: '€34.20 per year for natural persons, with average balance above €5,000.', esito: 'non-evitabile' },
        { nome: 'Withdrawals and deposits', significato: 'Often free at your bank, paid at other institutions.', esito: 'evitabile' },
        { nome: 'Bank transfers', significato: 'Ordinary transfers may have a cost per operation. Euro SEPAs have common rules.', esito: 'evitabile' },
        { nome: 'Debit or credit card', significato: 'Annual fee and costs for extra operations. Check if it is included in the fee.', esito: 'dipende' },
      ],
    },
    tabella: {
      titolo: 'Example: two accounts, same use',
      colonne: ['item', 'Account A', 'Account B'],
      righe: [
        ['Annual fee', '0 €', '72 €'],
        ['Withdrawals, 24 per year', '0 €', '24 × €1 = €24'],
        ['Bank transfers, 12 per year', '0 €', '12 × €1.50 = €18'],
        ['Total without bollo (tax stamp or car tax)', '0 €', '114 €'],
      ],
      nota: 'Teaching example with hypothetical costs. The real conditions are in your bank\'s summary document.',
    },
    errori: [
      {
        titolo: 'Just look at the canon',
        testo: 'A zero-fee account can cost more than a fee-based one if you pay for every transaction.',
      },
      {
        titolo: 'Forget the bollo (tax stamp or car tax)',
        testo: 'The bollo (tax stamp or car tax) is paid on the average stock, not on the year-end balance. It is not the bank\'s choice.',
      },
      {
        titolo: 'Do not check the condition after one year',
        testo: 'Conditions may change with notice. Communication arrives, but is often ignored.',
      },
    ],
    controllo: [
      'Find the summary document in the customer area.',
      'Counts three months\' withdrawals and transfers.',
      'Multiply by four and add the annual rent.',
      'Add €34.20 if the average stock exceeds €5,000.',
    ],
    link: [
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read your account statement',
        perche: 'To find the operations that cost the most.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus',
        perche: 'To recover part of the fixed household expenses.',
      },
      {
        href: '/en/risparmio/conti-e-carte-senza-costi/',
        testo: 'Accounts and cards without costs',
        perche: 'To find out when the basic account is free and how to avoid the bollo (tax stamp or car tax).',
      },
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Errors in contracts',
        perche: 'To read clauses, signatures and additional costs.',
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
    descrizione: 'How to read a bank account statement without mistakes: booking date, value date, fees, interest and direct debits to check.',
    sommario:
      'Two sales, two dates, many lines. Once you understand the order of the columns, the statement can be read in two minutes.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand why the available balance does not coincide with the accounting one.',
      'It also helps find charges you don\'t recognize before they become a problem.',
    ],
    passi: [
      {
        titolo: 'Distinguish currency and accounting',
        testo:
          'The accounting date is when the transaction is recorded. The value date is when it produces interest. They are used for two different calculations and for this reason they are two columns.',
      },
      {
        titolo: 'Read the two balances',
        testo:
          'The accounting balance sums the recorded transactions. The available balance also takes into account what is already committed, such as checks that have not yet been cashed.',
      },
      {
        titolo: 'Check the skills',
        testo:
          'Interest, fees and taxes appear once a quarter or year. Now is the right time to compare the actual cost with the summary document.',
      },
    ],
    tabella: {
      titolo: 'The columns that matter',
      colonne: ['Column', 'Meaning', 'What is it for'],
      righe: [
        ['Operation date', 'When you did the operation', 'To connect it to your memory'],
        ['Value date', 'Since when does it count for interest', 'To calculate interest and stamp duty'],
        ['Description', 'Type of operation', 'To acknowledge the charge'],
        ['Amount', 'Entry or exit', 'To redo the accounts'],
        ['Balance', 'Total after operation', 'To check the progression'],
      ],
    },
    errori: [
      {
        titolo: 'Confusing the two balances',
        testo: 'The available is the one you can use. The accountant is the one who results from the registration.',
      },
      {
        titolo: 'Skip the small lines',
        testo: 'Small commissions and fees, repeated every month, are the most expensive item of the year.',
      },
      {
        titolo: 'Don\'t dispute right away',
        testo: 'Unrecognized debits must be reported quickly to the bank, with the statement in hand.',
      },
    ],
    controllo: [
      'Open your latest bank statement and look for the value dates.',
      'Find the accounting and available balance.',
      'Highlight the items you don\'t recognize.',
      'Compare the sum of the commissions with the summary document.',
    ],
    link: [
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'How much does a checking account cost',
        perche: 'To link the individual items to the annual cost.',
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
