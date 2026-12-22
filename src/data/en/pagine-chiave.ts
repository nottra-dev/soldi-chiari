import type { PaginaChiave } from '../tipi';

export const pagineChiave: Record<string, PaginaChiave> = {
  'come-leggere-bolletta-luce': {
    inBreve: {
      lead:
        'To read an electricity bill you need five facts. They show you at once why you pay that amount.',
      punti: [
        'Check the POD (the meter code): it must always be the same.',
        'Subtract the start reading from the end reading: you get the kWh (kilowatt-hours) used.',
        'Divide the total by the kWh: you find the real cost of each kWh.',
      ],
    },
    aChiServe: [
      'For people with an electricity bill who want to understand every line.',
      'For people who want to check whether a reading is real or estimated.',
    ],
    aChiNo: [
      'For people looking for advice on switching supplier: this page only reads the bill.',
      'For people holding someone else’s bill: check the POD (the meter code) first.',
    ],
    esempio: {
      titolo: 'Example: 250 kWh at €0.15/kWh',
      righe: [
        'End reading 10,750 minus start reading 10,500: 250 kWh.',
        'Energy: 250 kWh × €0.15 = €37.50.',
        'VAT (value added tax) at 10%: €3.75.',
        'Subtotal: €41.25.',
      ],
      totale: 'The real bill costs more: transport, levies and excise duties are added.',
      nota: 'Example numbers, not a market price.',
    },
    dati: {
      titolo: 'The five facts on the bill',
      colonne: ['Fact', 'Where to find it', 'Example'],
      righe: [
        ['POD (meter code)', 'At the top, next to the customer number', 'Starts with IT'],
        ['Billing period', 'At the top, next to the issue date', 'One month'],
        ['Consumption', 'End reading minus start reading', '250 kWh'],
        ['Energy price', 'In the economic terms', '€0.15/kWh (example)'],
        ['Total to pay', 'Last line of the bill', 'Includes everything'],
      ],
      nota: 'Teaching example. Real prices change with the contract.',
      fonte: {
        nome: 'ARERA — Consumer Atlas, the electricity bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'Where do I find the POD on my electricity bill?',
        risposta:
          'It is usually at the top, near the customer number and the period. It starts with IT and does not change when you switch supplier.',
      },
      {
        domanda: 'How do I calculate the kWh used?',
        risposta:
          'Subtract the start reading from the end reading. The difference is the consumption in kWh (kilowatt-hours, the unit of energy).',
      },
      {
        domanda: 'How much does one kWh cost on an electricity bill?',
        risposta:
          'It depends on the total and on consumption. Divide the total by the kWh: you get the real cost of each kWh, taxes included.',
      },
      {
        domanda: 'What does estimated reading mean?',
        risposta:
          'It means the supplier did not read the meter and estimated consumption. You can submit your own reading and ask for a correction.',
      },
      {
        domanda: 'Why is the total higher than energy alone?',
        risposta:
          'Because the bill adds transport, system levies, excise duties and VAT (value added tax).',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Enter kWh and price: see energy and 10% VAT (value added tax).',
    },
  },

  'come-leggere-bolletta-gas': {
    inBreve: {
      lead:
        'To read a gas bill start from three facts: PDR (the meter code), Smc (standard cubic metres) used and conversion to kWh (kilowatt-hours).',
      punti: [
        'The PDR (the delivery point code) identifies the meter and does not change when you switch supplier.',
        'Consumption is in Smc. The supplier converts it to kWh and prints the value on the bill.',
        'Fixed charges, transport and levies apply even when consumption is low.',
      ],
    },
    aChiServe: [
      'For people with a gas bill who want to understand Smc and kWh.',
      'For people who want to separate fixed charges from consumption costs.',
    ],
    aChiNo: [
      'For people looking for today’s gas price: it is not published here, check the offer and ARERA.',
      'For people who want to compare Smc and kWh directly: they are different units.',
    ],
    esempio: {
      titolo: 'Example: 100 Smc of gas',
      righe: [
        '100 Smc become about 1,050 kWh. The conversion depends on the heating value of gas in your area.',
        'Gas commodity: 100 Smc × €0.50/Smc = €50.',
        'Then fixed charges, transport, levies and taxes are added.',
      ],
      totale: 'The real bill total is higher than €50.',
      nota: 'Teaching example, not a market price.',
    },
    dati: {
      titolo: 'Key facts on a gas bill',
      colonne: ['Fact', 'Where to find it', 'What it is for'],
      righe: [
        ['PDR (delivery point code)', 'At the top, next to the customer number', 'Identifies the gas meter'],
        ['Consumption in Smc (standard cubic metres)', 'End reading minus start reading', 'Measures the gas you used'],
        ['Conversion to kWh (kilowatt-hours)', 'In the consumption line', 'Helps compare offers'],
        ['Fixed charge', 'In the economic terms', 'Paid even with zero consumption'],
        ['Total to pay', 'Last line of the bill', 'Includes everything'],
      ],
      nota: 'Teaching example. Conversion to kWh changes with the heating value of your area.',
      fonte: {
        nome: 'ARERA — Consumer Atlas, the gas bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read a gas bill?',
        risposta:
          'Start from the PDR (the meter code). Then look at the Smc (standard cubic metres) used, the conversion to kWh (kilowatt-hours) and the total.',
      },
      {
        domanda: 'How many kWh is 100 Smc of gas?',
        risposta:
          'About 1,050 kWh. The supplier uses the heating value of your area and shows it on the bill.',
      },
      {
        domanda: 'What is the PDR?',
        risposta: 'It is the code that identifies your gas meter. It stays the same even when you switch supplier.',
      },
      {
        domanda: 'Why is the gas bill high in summer?',
        risposta: 'Often it is the fixed charges. You pay them even when you use little gas.',
      },
      {
        domanda: 'Are Smc and kWh the same thing?',
        risposta:
          'No. The Smc (standard cubic metre) measures the volume of gas. The kWh (kilowatt-hour) measures energy.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/gas/',
      nome: 'Gas calculator',
      perche: 'Convert Smc to euros and euros to Smc, with the ARERA (the energy authority) formula.',
    },
  },

  'costo-al-kwh': {
    inBreve: {
      lead:
        'The real cost of one kWh (kilowatt-hour) is the bill total divided by the kWh used. This is the number to compare.',
      punti: [
        'The €/kWh price in an offer covers only the energy commodity.',
        'Transport, system levies and taxes are always added.',
        'Compare two offers on the same yearly consumption and on the total, not on the discount.',
      ],
    },
    aChiServe: [
      'For people comparing two electricity or gas offers.',
      'For people who want to see how much each item on the bill weighs.',
    ],
    aChiNo: [
      'For people who only have the advertised price: you need a bill with total and kWh.',
      'For people looking for one national price: the cost changes with the offer and with consumption.',
    ],
    esempio: {
      titolo: 'Example: a €90 bill for 300 kWh',
      righe: [
        'Real cost: €90 ÷ 300 kWh = €0.30/kWh.',
        'Energy commodity: 300 kWh × €0.15/kWh = €45.',
        'Other items (transport, levies, taxes): €90 − €45 = €45.',
      ],
      totale: 'The offer price is €0.15/kWh. The real cost is €0.30/kWh.',
      nota: 'Teaching example. The offer price does not include transport, levies and taxes.',
    },
    dati: {
      titolo: 'The cost of one kWh, step by step',
      colonne: ['Item', 'Calculation', 'Result'],
      righe: [
        ['Real cost', 'Bill total ÷ kWh', '€90 ÷ 300 = €0.30/kWh'],
        ['Energy commodity', 'kWh × offer price', '300 × €0.15 = €45'],
        ['Other items', 'Total minus energy commodity', '€90 − €45 = €45'],
        ['VAT (value added tax)', '10% on household energy', 'Included in the total'],
      ],
      nota: 'Teaching example. Real numbers depend on your bill.',
      fonte: {
        nome: 'ARERA — Consumer Atlas, what you pay on the bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How much does 1 kWh cost in 2026?',
        risposta:
          'There is no single price: it depends on the offer and on consumption. Find the real cost by dividing the bill total by the kWh (kilowatt-hours).',
      },
      {
        domanda: 'How do I calculate the cost per kWh?',
        risposta:
          'Take the bill total with taxes and divide it by the kWh in the period. You get the real cost of one kWh.',
      },
      {
        domanda: 'Why is the offer price not the final cost?',
        risposta:
          'Because the offer only states the energy commodity. Transport, system levies and taxes are added afterwards.',
      },
      {
        domanda: 'Is VAT included in the cost per kWh?',
        risposta:
          'Yes, if you use the bill total. VAT (value added tax) on household energy is 10%.',
      },
      {
        domanda: 'How much does the energy commodity weigh?',
        risposta:
          'In our example it is €45 out of €90, half of the total. The rest does not depend on the supplier.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Enter your kWh and price: see energy with 10% VAT (value added tax).',
    },
  },

  'bolletta-troppo-alta': {
    inBreve: {
      lead:
        'A high bill usually has a cause written on the bill. Look first at consumption, estimates, adjustments, price and extra services.',
      punti: [
        'Compare the bill with the same period last year.',
        'Look for the words “estimated” and “adjustment”.',
        'Check the price, the committed power and optional items.',
      ],
    },
    aChiServe: [
      'For people who receive a higher bill than usual.',
      'For people who want to know whether it is a mistake or real consumption.',
    ],
    aChiNo: [
      'For people who moved house, changed family size or heating: the consumption may be real.',
      'For people with a faulty meter: you need the distributor, not just the supplier.',
    ],
    esempio: {
      titolo: 'Example: a €90 bill against €66 last year',
      righe: [
        'This year: 300 kWh (kilowatt-hours) at €0.30/kWh real cost = €90.',
        'Last year: 220 kWh at the same cost = €66.',
        'Difference: 80 kWh more, that is €24 more.',
      ],
      totale: 'If the kWh were the same, the increase would come from price or extra items.',
      nota: 'Teaching example with a real cost of €0.30/kWh.',
    },
    dati: {
      titolo: 'The most common causes, in order',
      colonne: ['Cause', 'How to recognise it', 'What to do'],
      righe: [
        ['Higher consumption', 'kWh up, longer period', 'Compare with last year'],
        ['Estimated reading', 'The bill says “estimated”', 'Submit your reading and ask for a correction'],
        ['Adjustment', 'Recalculation for past months', 'Ask for the detailed calculation'],
        ['Extra services', 'Optional items on the bill', 'Ask to cancel them'],
        ['Expired offer', 'Price different from the contract', 'Check the economic terms'],
      ],
      fonte: {
        nome: 'ARERA — Consumer desk, complaints and conciliation',
        url: 'https://www.arera.it/consumatori',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'Why has my electricity bill gone up?',
        risposta:
          'Usually because of higher consumption, an estimated reading, an adjustment or a changed price. Compare the bill with the same period last year.',
      },
      {
        domanda: 'How do I know if my bill is wrong?',
        risposta:
          'Check kWh (kilowatt-hours), price per kWh and days billed. If the numbers do not add up, ask the supplier for a written breakdown.',
      },
      {
        domanda: 'What should I do if the bill is too high?',
        risposta:
          'Check estimates, adjustments and extra services. Then write to the supplier and ask for a line-by-line calculation.',
      },
      {
        domanda: 'What does adjustment mean on a bill?',
        risposta:
          'It is the difference between earlier estimates and real consumption. It can be a credit or a debit.',
      },
      {
        domanda: 'Can I dispute a bill?',
        risposta:
          'Yes. Ask for a correction in writing and keep the request and the reply. Do not ignore the payment deadline.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Recalculate with your kWh (kilowatt-hours) and your price.',
    },
  },

  'come-leggerla': {
    inBreve: {
      lead:
        'Read a payslip from the bottom up. Start from net pay, then check deductions and earnings.',
      punti: [
        'Net pay is at the bottom of the payslip: it is what reaches your bank.',
        'Social contributions are usually about 9.19% of gross pay.',
        'Compare the payslip with the previous month and with your contract.',
      ],
    },
    aChiServe: [
      'For people who get a payslip and want to check it.',
      'For people who want to find a wrong item before it repeats.',
    ],
    aChiNo: [
      'For people looking for exact net pay with contributions and local taxes: it changes with contract, region and town.',
      'For people with a VAT number (the number for self-employment): the payslip is not for you.',
    ],
    esempio: {
      titolo: 'Example: from €1,500 gross to €1,200 net',
      righe: [
        'Gross for the month: €1,500.',
        'Deductions (contributions and taxes): €300.',
        'Net at the bottom of the payslip: €1,500 − €300 = €1,200.',
      ],
      totale: 'If net pay is very different, check the lines one by one.',
      nota: 'Teaching example. Real deductions depend on contract, region and town.',
    },
    dati: {
      titolo: 'The parts of a payslip',
      colonne: ['Part', 'What it contains', 'What to check'],
      righe: [
        ['Employment details', 'Role, level, period, days', 'They match the contract'],
        ['Earnings', 'Base pay, allowances, overtime', 'They make up your gross pay'],
        ['Deductions', 'Contributions, IRPEF (income tax), local taxes', 'They have an explanation'],
        ['TFR (severance fund)', 'Amount set aside by the employer', 'It is not in net pay'],
        ['Net pay', 'Gross minus deductions', 'It is the amount in your bank'],
      ],
      nota: 'Teaching example. Amounts change with the contract.',
      fonte: {
        nome: 'INPS — Contributions and payslips',
        url: 'https://www.inps.it',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read a payslip?',
        risposta:
          'Start from net pay at the bottom. Then go up through deductions and earnings for the month. Compare the numbers with your contract.',
      },
      {
        domanda: 'How much is taken from gross salary?',
        risposta:
          'It depends on contributions and taxes. Contributions are usually about 9.19% of gross pay. The rest depends on income, region and town.',
      },
      {
        domanda: 'Where do I find net pay on a payslip?',
        risposta: 'Usually at the bottom of the payslip, on the net pay line.',
      },
      {
        domanda: 'What are deductions on a payslip?',
        risposta:
          'They are amounts taken from gross pay. They include contributions, IRPEF (income tax) and local taxes.',
      },
      {
        domanda: 'Why is net pay different from gross pay?',
        risposta:
          'Because gross pay is before deductions. Net pay is what arrives after contributions and taxes.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/stipendio-netto/',
      nome: 'Net salary calculator',
      perche: 'Start from gross annual salary and see net pay line by line.',
    },
  },

  '730-precompilato': {
    inBreve: {
      lead:
        'The 730 pre-filled form is a tax return already filled in by the Revenue Agency. You check the data, add what is missing and submit it.',
      punti: [
        'As of 22 December 2026 the 2027 calendar is not published yet: check the official page.',
        'Compare income with the withholding certificate and expenses with receipts.',
        'Keep the submission receipt and the documents for your expenses.',
      ],
    },
    aChiServe: [
      'For employees and pensioners with expenses to deduct.',
      'For people who want to check the form without copying data already present.',
    ],
    aChiNo: [
      'For people with a VAT number: you need the full return.',
      'For people with foreign income or complex cases: a CAF (tax assistance centre) or a professional is better.',
    ],
    esempio: {
      titolo: 'Example: a €1,000 school expense',
      righe: [
        'The pre-filled form already includes mortgage interest and medical expenses reported to the Agency.',
        'You add a €1,000 school expense that is missing.',
        'The deduction is 19%: €1,000 × 19% = €190.',
      ],
      totale: 'The deduction reduces tax by €190, if you have enough tax to pay.',
      nota: 'Teaching example. Check limits and conditions in the guide to deductible expenses.',
    },
    dati: {
      titolo: 'The 2027 pre-filled 730, in short',
      colonne: ['Fact', 'Status or value', 'Source'],
      righe: [
        ['2027 calendar', 'Not published yet as of 22 December 2026', 'Revenue Agency'],
        ['2026 deadline (previous year)', '30 September 2026', 'Revenue Agency'],
        ['Direct online submission', 'Free', 'Revenue Agency'],
        ['CAF (tax assistance centre) fee', 'Not published: the CAF sets it', 'Ask the CAF first'],
        ['Documents to keep', 'Receipts and form for 5 years', 'Revenue Agency'],
      ],
      nota: 'The 2027 calendar may change: always check the official page.',
      fonte: {
        nome: 'Agenzia delle Entrate — The pre-filled tax return',
        url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261',
        verificato: '22 December 2026',
      },
    },
    faq: [
      {
        domanda: 'When does the 2027 pre-filled 730 come out?',
        risposta:
          'As of 22 December 2026 the 2027 calendar is not published yet. Check the official Revenue Agency page.',
      },
      {
        domanda: 'How does the pre-filled 730 work?',
        risposta:
          'The Revenue Agency prepares the form with the data it receives. You check it, add missing expenses and submit it.',
      },
      {
        domanda: 'What happens if I change the pre-filled 730?',
        risposta:
          'Checks also cover the data you change. Keep the receipts for the expenses you add.',
      },
      {
        domanda: 'How much does the pre-filled 730 cost?',
        risposta:
          'Direct online submission is free. The fee of a CAF (tax assistance centre) is not set by law: ask first.',
      },
      {
        domanda: 'Do I need to keep receipts for the 730?',
        risposta:
          'Yes. Keep the submission receipt, the form and the documents for your expenses in case of checks.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Describe the expense or the question about your 730: it points you to the right guide.',
    },
  },

  'come-si-calcola-irpef': {
    inBreve: {
      lead:
        'IRPEF (personal income tax) is calculated in brackets. Each band has its own rate, and you do not pay the top rate on all your income.',
      punti: [
        'First €28,000: 23%. From €28,000 to €50,000: 33%. Above €50,000: 43%.',
        'With €30,000 of taxable income, gross tax is €7,100.',
        'Subtract tax deductions and add local surcharges.',
      ],
    },
    aChiServe: [
      'For people who want to check the IRPEF (income tax) withheld from their pay.',
      'For people who want to know why a gross raise does not reach net pay in full.',
    ],
    aChiNo: [
      'For people looking for exact net pay: contributions, deductions and surcharges also apply.',
      'For people with self-employment income or more than one employer: the calculation can change.',
    ],
    esempio: {
      titolo: 'Example: €30,000 of taxable income',
      righe: [
        'First bracket: €28,000 × 23% = €6,440.',
        'Second bracket: €2,000 × 33% = €660.',
        'Gross IRPEF (income tax): €6,440 + €660 = €7,100.',
        'Employment tax deduction (estimate for this income): about €1,736.',
      ],
      totale: 'Net IRPEF: about €5,364. Local surcharges are added afterwards.',
      nota: 'Teaching example with 2026 rates.',
    },
    dati: {
      titolo: 'IRPEF brackets 2026',
      colonne: ['Income bracket', 'Rate', 'Tax at the limit'],
      righe: [
        ['Up to €28,000', '23%', '€6,440'],
        ['From €28,000 to €50,000', '33%', '€13,700 cumulative at €50,000'],
        ['Above €50,000', '43%', '€13,700 plus 43% on the excess'],
      ],
      nota:
        'Rates in force from 1 January 2026. The second rate fell from 35% to 33% with the 2026 budget law (Law No. 199/2025). For 2027 check the budget law and the official page.',
      fonte: {
        nome: 'Agenzia delle Entrate — IRPEF rates and calculation',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How is IRPEF calculated for 2026?',
        risposta:
          'Split taxable income into brackets. Apply each band’s rate and add the results. Then subtract deductions.',
      },
      {
        domanda: 'How much IRPEF do I pay on €30,000?',
        risposta:
          'Gross IRPEF (income tax) is €7,100: €6,440 on the first €28,000 and €660 on the extra €2,000. With the employment deduction it drops to about €5,364.',
      },
      {
        domanda: 'What are the 2026 IRPEF brackets?',
        risposta: '23% up to €28,000, 33% from €28,000 to €50,000, 43% above €50,000.',
      },
      {
        domanda: 'Do I pay the top rate on all my income?',
        risposta: 'No. Each rate applies only to the part of income that falls in that band.',
      },
      {
        domanda: 'Are local surcharges included in IRPEF?',
        risposta:
          'No. Regional and municipal surcharges are added to IRPEF (income tax). The region and the town set them.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/stipendio-netto/',
      nome: 'Net salary calculator',
      perche: 'See IRPEF and net pay with your own numbers.',
    },
  },

  'leggere-estratto-conto': {
    inBreve: {
      lead:
        'Read a bank statement through four columns. Start from the amount, check the balance and look for transactions you do not recognise.',
      punti: [
        'Accounting date and value date are two different dates.',
        'The accounting balance adds up recorded transactions.',
        'The available balance also accounts for money already committed.',
      ],
    },
    aChiServe: [
      'For people who want to know why the available balance differs from the accounting balance.',
      'For people who want to find charges they do not recognise.',
    ],
    aChiNo: [
      'For people with a joint account: the other holder may have made some transactions.',
      'For people who want to dispute a charge: this page explains how to read, not how to open a case.',
    ],
    esempio: {
      titolo: 'Example: accounting and available balance',
      righe: [
        'Accounting balance: €1,000.',
        'Cheque arriving that has not been cashed yet: €200.',
        'Available balance: €1,000 − €200 = €800, until the cheque is cashed.',
      ],
      totale: 'Always check the available balance for payments.',
      nota: 'Teaching example. Exact rules are in your account contract.',
    },
    dati: {
      titolo: 'The columns that matter',
      colonne: ['Column', 'Meaning', 'What it is for'],
      righe: [
        ['Transaction date', 'When you made the transaction', 'To link it to your memory'],
        ['Value date', 'From when it counts for interest', 'To calculate interest and fees'],
        ['Description', 'Type of transaction', 'To recognise the charge'],
        ['Amount', 'Money in or out', 'To redo the maths'],
        ['Balance', 'Total after the transaction', 'To check the running total'],
      ],
      nota: 'Teaching example. Exact column names change from bank to bank.',
      fonte: {
        nome: 'Banca d’Italia — Bank statements and transparency',
        url: 'https://www.bancaditalia.it',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read a bank statement?',
        risposta:
          'Follow the dates, the description, the amount and the balance. Check the lines you do not recognise, one by one.',
      },
      {
        domanda: 'What is the difference between accounting and available balance?',
        risposta:
          'The accounting balance adds recorded transactions. The available balance also accounts for money already committed.',
      },
      {
        domanda: 'What is the value date?',
        risposta:
          'It is the date from which a transaction produces interest. It can differ from the accounting date.',
      },
      {
        domanda: 'What should I do if I find a charge I do not recognise?',
        risposta:
          'Contact your bank at once and ask for a copy of the document that justifies it. Keep the bank statement.',
      },
      {
        domanda: 'How often does the bank statement arrive?',
        risposta:
          'It depends on the contract. You can choose monthly, quarterly or yearly delivery and check it online.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/spese-mensili/',
      nome: 'Monthly expenses calculator',
      perche: 'Add your fixed costs and see what is left each month.',
    },
  },

  'ridurre-bolletta-luce': {
    inBreve: {
      lead:
        'To cut your electricity bill you can work on two levers: use less energy and pay less for each kWh (kilowatt-hour).',
      punti: [
        'Start from your yearly consumption in kWh (kilowatt-hours).',
        'Switch off standby devices and move to LED (light-emitting diode) bulbs.',
        'Compare offers on the yearly total, not on the discount.',
      ],
    },
    aChiServe: [
      'For people who want to lower the bill without spending much.',
      'For people who want to know whether a new offer or new habits pay off.',
    ],
    aChiNo: [
      'For people with electric heating: consumption depends on climate and insulation.',
      'For renters who cannot change appliances.',
    ],
    esempio: {
      titolo: 'Example: 300 kWh less in a year',
      righe: [
        'Starting consumption: 3,000 kWh per year.',
        'Saving of 10%: 300 kWh less.',
        'At €0.30/kWh real cost: 300 × €0.30 = €90 less.',
      ],
      totale: 'The real saving depends on your cost per kWh and on how many kWh you cut.',
      nota: 'Teaching example.',
    },
    dati: {
      titolo: 'Where you save, in order of impact',
      colonne: ['Action', 'Cost', 'Effect'],
      righe: [
        ['Change offer or supplier', 'Zero', 'On the price per kWh'],
        ['Reduce committed power', 'Zero or low', 'On the fixed charge'],
        ['Replace bulbs with LEDs (light-emitting diodes)', 'Low', 'On lighting consumption'],
        ['Switch off standby devices', 'Zero', 'On continuous consumption'],
        ['High-class appliances', 'High', 'On consumption, over time'],
      ],
      nota: 'The effect depends on your consumption. Measure before you buy anything.',
      fonte: {
        nome: 'ARERA — Consumer Atlas, time bands and consumption',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        verificato: '10 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I cut my electricity bill?',
        risposta:
          'Use less and check the price. Switch off standby devices, use LED (light-emitting diode) bulbs and compare offers on the yearly total.',
      },
      {
        domanda: 'How much do LED bulbs save?',
        risposta:
          'It depends on how many bulbs you change and how many hours they are on. The real saving shows over the year.',
      },
      {
        domanda: 'Is switching supplier worth it?',
        risposta:
          'It can be, if you compare the yearly total cost with your real consumption. Do not look only at the first-month discount.',
      },
      {
        domanda: 'Do time bands save money?',
        risposta:
          'Only with a two-rate tariff and if the price difference is real. With a single price, little changes.',
      },
      {
        domanda: 'What is standby?',
        risposta:
          'It is the consumption of devices that are off but still plugged in. Over a year it can add up.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/confronto-offerte/',
      nome: 'Electricity and gas offer comparison',
      perche: 'Compare two offers on the yearly total cost.',
    },
  },

  'stipendio-netto': {
    inBreve: {
      lead:
        'Net salary is gross yearly pay minus contributions, IRPEF (income tax) and local surcharges, plus tax deductions.',
      punti: [
        'Gross annual salary is the gross figure written in your contract.',
        'Contributions are usually about 9.19% of gross annual salary.',
        'IRPEF (income tax) has brackets: 23%, 33% and 43%.',
      ],
    },
    aChiServe: [
      'For people who receive a job offer with a gross annual salary and want to know what reaches their bank.',
      'For people who want to compare two job offers.',
    ],
    aChiNo: [
      'For people looking for the exact payslip figure: the calculator gives an estimate.',
      'For people with a VAT number (the number for self-employment) or income from other sources.',
    ],
    esempio: {
      titolo: 'Example: €30,000 gross annual salary',
      righe: [
        'Gross annual salary: €30,000.',
        'Monthly payments: 13.',
        'Region: Lombardy.',
        'Estimated yearly net: about €23,426.',
      ],
      totale: 'Estimated monthly net: about €1,802.',
      nota: 'Calculator estimate, not a payslip. The real result depends on contract, adjustments and extra items.',
    },
    dati: {
      titolo: 'The 2026 calculation figures',
      colonne: ['Item', '2026 value', 'Source'],
      righe: [
        ['Employee contributions', '9.19% of gross annual salary', 'INPS'],
        ['IRPEF (income tax) — first bracket', '23% up to €28,000', 'Revenue Agency'],
        ['IRPEF — second bracket', '33% from €28,000 to €50,000', 'Revenue Agency'],
        ['IRPEF — third bracket', '43% above €50,000', 'Revenue Agency'],
        ['Employment tax deduction', '€1,955 up to €15,000, then it decreases', 'Revenue Agency'],
      ],
      nota:
        '2026 data. Rates can change with the budget law: check the verification date.',
      fonte: {
        nome: 'Agenzia delle Entrate — IRPEF rates and calculation',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        verificato: '11 December 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I calculate net salary from gross annual salary?',
        risposta:
          'Subtract contributions (about 9.19%), calculate IRPEF (income tax) in brackets, subtract deductions and add local surcharges.',
      },
      {
        domanda: 'What is the net salary of €30,000 gross?',
        risposta:
          'With 13 monthly payments and residence in Lombardy, the estimate is about €23,426 per year, that is €1,802 per month.',
      },
      {
        domanda: 'How much is taken from gross salary?',
        risposta:
          'It depends on income and region. On average, contributions and taxes take about a quarter of gross pay. The calculator shows the sum line by line.',
      },
      {
        domanda: 'What is the difference between gross and net salary?',
        risposta:
          'Gross annual salary is the contract figure before deductions. Net salary is what reaches your bank after contributions and taxes.',
      },
      {
        domanda: 'Is the calculator’s net figure exact?',
        risposta:
          'It is an estimate using 2026 rules. The typical gap is 1–3%. The real payslip also includes adjustments and contract items.',
      },
    ],
    strumento: {
      href: '/en/busta-paga/come-leggerla/',
      nome: 'How to read your payslip',
      perche: 'To check the real payslip, line by line.',
    },
  },
};
