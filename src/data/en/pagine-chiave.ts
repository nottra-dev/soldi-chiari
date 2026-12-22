import type { PaginaChiave } from '../tipi';
import { pagineChiaveParte2A } from './pagine-chiave-parte2-a';
import { pagineChiaveParte2B1 } from './pagine-chiave-parte2-b1';
import { pagineChiaveParte2B2 } from './pagine-chiave-parte2-b2';
import { pagineChiaveParte2C } from './pagine-chiave-parte2-c';

export const pagineChiave: Record<string, PaginaChiave> = {
  ...pagineChiaveParte2A,
  ...pagineChiaveParte2B1,
  ...pagineChiaveParte2B2,
  ...pagineChiaveParte2C,
  'come-leggere-bolletta-luce': {
    inBreve: {
      lead:
        'Five facts are enough to read an electricity bill. With them you can see why you pay that amount.',
      punti: [
        'Check the POD (electricity supply point code): it must always be the same.',
        'Subtract the starting reading from the ending reading to get the kWh (kilowatt hours) you used.',
        'Divide the total by the kWh to find the real cost of each kWh.',
      ],
    },
    aChiServe: [
      'People who have an electricity bill and want to understand every item.',
      'People who want to check whether the reading is actual or estimated.',
    ],
    aChiNo: [
      'People looking for advice on changing supplier: this page only covers reading the bill.',
      'People holding someone else’s bill: first check the POD (electricity supply point code).',
    ],
    esempio: {
      titolo: 'Example: 250 kWh at €0.15/kWh',
      righe: [
        'Ending reading 10,750 minus starting reading 10,500: 250 kWh.',
        'Energy: 250 kWh × €0.15 = €37.50.',
        'VAT (IVA, value added tax) at 10%: €3.75.',
        'Subtotal: €41.25.',
      ],
      totale: 'The real bill costs more: transport, system charges and excise duty come on top.',
      nota: 'These numbers are an example, not a market price.',
    },
    dati: {
      titolo: 'The five facts on the bill',
      colonne: ['Fact', 'Where to find it', 'Example'],
      righe: [
        ['POD (electricity supply point code)', 'At the top, near the customer number', 'Starts with IT'],
        ['Billing period', 'At the top, next to the issue date', 'One month'],
        ['Consumption', 'Ending reading minus starting reading', '250 kWh'],
        ['Energy price', 'In the price conditions', '€0.15/kWh (example)'],
        ['Total to pay', 'Last line of the bill', 'Includes everything'],
      ],
      nota: 'Teaching example. Real prices change with your contract.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, the electricity bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'Where do I find the POD on my electricity bill?',
        risposta:
          'Usually at the top, near the customer number and the period. It starts with IT and stays the same if you change supplier.',
      },
      {
        domanda: 'How do I work out the kWh I used?',
        risposta:
          'Subtract the starting reading from the ending reading. The difference is your consumption in kWh (kilowatt hours, the unit of energy).',
      },
      {
        domanda: 'How much does a kWh cost on my electricity bill?',
        risposta:
          'It depends on the total and on your consumption. Divide the total by the kWh: you get the real cost of each kWh, taxes included.',
      },
      {
        domanda: 'What does estimated reading mean?',
        risposta:
          'It means the supplier did not read the meter and calculated the consumption. You can send your own reading and ask for a correction.',
      },
      {
        domanda: 'Why is the total higher than the energy alone?',
        risposta:
          'Because transport, system charges, excise duty and VAT (IVA, value added tax) are added on the bill.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Enter kWh and price: see the energy and VAT (IVA, value added tax) at 10%.',
    },
  },

  'come-leggere-bolletta-gas': {
    inBreve: {
      lead:
        'Start with three facts to read a gas bill: PDR (gas supply point code), Smc (standard cubic metres) used, and the conversion to kWh (kilowatt hours).',
      punti: [
        'The PDR (gas supply point code) identifies the meter and stays the same if you change supplier.',
        'Gas use is measured in Smc. The supplier converts it to kWh and prints the value on the bill.',
        'Fixed charges, transport and system charges apply even when you use little gas.',
      ],
    },
    aChiServe: [
      'People who have a gas bill and want to understand Smc and kWh.',
      'People who want to split fixed charges from the cost of gas used.',
    ],
    aChiNo: [
      'People looking for today’s gas price: it is not published here, check the offer and ARERA (Italian energy regulator).',
      'People who want to compare Smc and kWh directly: they are different units.',
    ],
    esempio: {
      titolo: 'Example: 100 Smc of gas',
      righe: [
        '100 Smc become about 1,050 kWh. The conversion depends on the heating value of gas in your area.',
        'Gas supply: 100 Smc × €0.50/Smc = €50.',
        'Fixed charges, transport, system charges and taxes are added after that.',
      ],
      totale: 'The real bill total is higher than €50.',
      nota: 'Teaching example, not a market price.',
    },
    dati: {
      titolo: 'Key facts on a gas bill',
      colonne: ['Fact', 'Where to find it', 'What it is for'],
      righe: [
        ['PDR (gas supply point code)', 'At the top, near the customer number', 'Identifies the gas meter'],
        ['Consumption in Smc (standard cubic metres)', 'Ending reading minus starting reading', 'Measures the gas you used'],
        ['Conversion to kWh (kilowatt hours)', 'In the consumption item', 'Helps you compare offers'],
        ['Fixed charge', 'In the price conditions', 'Paid even when you use no gas'],
        ['Total to pay', 'Last line of the bill', 'Includes everything'],
      ],
      nota: 'Teaching example. The conversion to kWh changes with the heating value in your area.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, the gas bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read my gas bill?',
        risposta:
          'Start with the PDR (gas supply point code). Then look at the Smc (standard cubic metres) used, the conversion to kWh (kilowatt hours) and the total.',
      },
      {
        domanda: 'How many kWh are 100 Smc of gas?',
        risposta:
          'About 1,050 kWh. The supplier uses the heating value for your area and prints it on the bill.',
      },
      {
        domanda: 'What is the PDR?',
        risposta: 'It is the code that identifies your gas meter. It stays the same if you change supplier.',
      },
      {
        domanda: 'Why is my gas bill high in summer?',
        risposta: 'Often because of fixed charges. You pay them even when you use little gas.',
      },
      {
        domanda: 'Are Smc and kWh the same thing?',
        risposta:
          'No. Smc (standard cubic metres) measure the volume of gas. kWh (kilowatt hours) measure energy.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/gas/',
      nome: 'Gas calculator',
      perche: 'Convert Smc to euro and euro to Smc with the ARERA (Italian energy regulator) formula.',
    },
  },

  'costo-al-kwh': {
    inBreve: {
      lead:
        'The real cost of a kWh (kilowatt hour) is the bill total divided by the kWh you used. This is the number to compare.',
      punti: [
        'The €/kWh price in an offer covers only the energy supply.',
        'Transport, system charges and taxes always come on top.',
        'Compare two offers on the same yearly consumption and on the total, not on the discount.',
      ],
    },
    aChiServe: [
      'People comparing two electricity or gas offers.',
      'People who want to see how much each bill item weighs.',
    ],
    aChiNo: [
      'People who only have an advertised price: you need a bill with total and kWh.',
      'People looking for one national price: the cost changes with the offer and with use.',
    ],
    esempio: {
      titolo: 'Example: a €90 bill for 300 kWh',
      righe: [
        'Real cost: €90 ÷ 300 kWh = €0.30/kWh.',
        'Energy supply: 300 kWh × €0.15/kWh = €45.',
        'Other items (transport, charges, taxes): €90 − €45 = €45.',
      ],
      totale: 'The offer price is €0.15/kWh. The real cost is €0.30/kWh.',
      nota: 'Teaching example. The offer price does not include transport, charges and taxes.',
    },
    dati: {
      titolo: 'The cost of a kWh, step by step',
      colonne: ['Item', 'How it is worked out', 'Result'],
      righe: [
        ['Real cost', 'Bill total ÷ kWh', '€90 ÷ 300 = €0.30/kWh'],
        ['Energy supply', 'kWh × offer price', '300 × 0.15 = €45'],
        ['Other items', 'Total minus energy supply', '90 − 45 = €45'],
        ['VAT (IVA, value added tax)', '10% on household electricity', 'Included in the total'],
      ],
      nota: 'Teaching example. Real numbers depend on your bill.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, what you pay on your bill',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How much does 1 kWh cost in 2026?',
        risposta:
          'There is no single price: it depends on the offer and on your use. The real cost comes from dividing the bill total by the kWh (kilowatt hours).',
      },
      {
        domanda: 'How do I work out the cost per kWh?',
        risposta:
          'Take the bill total with taxes and divide it by the kWh for the period. You get the real cost of one kWh.',
      },
      {
        domanda: 'Why is the offer price not the final cost?',
        risposta:
          'Because the offer shows only the energy supply. Transport, system charges and taxes are added after that.',
      },
      {
        domanda: 'Is VAT included in the cost per kWh?',
        risposta:
          'Yes, if you use the bill total. VAT (IVA, value added tax) on household electricity is 10%.',
      },
      {
        domanda: 'How much does energy supply weigh?',
        risposta:
          'In our example it is €45 out of €90, half of the total. The rest does not depend on the supplier.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Enter your kWh and price: see the energy with VAT (IVA, value added tax) at 10%.',
    },
  },

  'bolletta-troppo-alta': {
    inBreve: {
      lead:
        'A high bill usually has a reason written on the bill. First check consumption, estimates, adjustments, price and extra services.',
      punti: [
        'Compare the bill with the same period last year.',
        'Look for the words “estimated” and “adjustment”.',
        'Check the price, the committed power and the optional items.',
      ],
    },
    aChiServe: [
      'People who receive a higher bill than usual.',
      'People who want to know whether it is a mistake or real consumption.',
    ],
    aChiNo: [
      'People who changed home, family or heating: the consumption may be real.',
      'People with a broken meter: the network operator must step in, not only the supplier.',
    ],
    esempio: {
      titolo: 'Example: a €90 bill against €66 last year',
      righe: [
        'This year: 300 kWh (kilowatt hours) at a real cost of €0.30/kWh = €90.',
        'Last year: 220 kWh at the same cost = €66.',
        'Gap: 80 kWh more, that is €24 more.',
      ],
      totale: 'If the kWh were the same, the rise would come from the price or from extra items.',
      nota: 'Teaching example with a real cost of €0.30/kWh.',
    },
    dati: {
      titolo: 'The most common causes, in order',
      colonne: ['Cause', 'How to spot it', 'What to do'],
      righe: [
        ['Higher consumption', 'kWh up, longer period', 'Compare with last year'],
        ['Estimated reading', 'The bill says “estimated”', 'Send your reading and ask for a correction'],
        ['Adjustment', 'Recalculation of past months', 'Ask for the breakdown'],
        ['Extra services', 'Optional items on the bill', 'Ask to cancel them'],
        ['Expired offer', 'Price different from the contract', 'Check the price conditions'],
      ],
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer help desk, complaints and conciliation',
        url: 'https://www.arera.it/consumatori',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'Why has my electricity bill gone up?',
        risposta:
          'Usually because of higher use, an estimated reading, an adjustment or a price change. Compare the bill with the same period last year.',
      },
      {
        domanda: 'How do I know if my bill is wrong?',
        risposta:
          'Look at kWh (kilowatt hours), price per kWh and billed days. If the numbers do not add up, ask the supplier for a written breakdown.',
      },
      {
        domanda: 'What should I do if my bill is too high?',
        risposta:
          'Check estimates, adjustments and extra services. Then write to the supplier and ask for an item-by-item breakdown.',
      },
      {
        domanda: 'What does adjustment on a bill mean?',
        risposta:
          'It is the difference between the estimates you paid earlier and your real use. It can be in your favour or against you.',
      },
      {
        domanda: 'Can I dispute a bill?',
        risposta:
          'Yes. Ask for a correction in writing and keep your request and the reply. Do not ignore the payment deadline.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Run the numbers again with your kWh (kilowatt hours) and price.',
    },
  },

  'come-leggerla': {
    inBreve: {
      lead:
        'Read a payslip from the bottom up. Start with the net pay, then check the withholdings and the earnings.',
      punti: [
        'Net pay is at the bottom of the payslip: it is what reaches your bank account.',
        'Contributions are usually about 9.19% of gross pay.',
        'Compare the payslip with the month before and with your contract.',
      ],
    },
    aChiServe: [
      'People who receive a payslip and want to check it.',
      'People who want to find a wrong item before it repeats.',
    ],
    aChiNo: [
      'People looking for the exact net figure: it changes with contract, region and municipality.',
      'People with a VAT number (the tax number for self-employed work): a payslip does not apply.',
    ],
    esempio: {
      titolo: 'Example: from €1,500 gross to €1,200 net',
      righe: [
        'Gross pay for the month: €1,500.',
        'Withholdings (contributions and taxes): €300.',
        'Net pay at the bottom: €1,500 − €300 = €1,200.',
      ],
      totale: 'If your net pay is very different, check the items one by one.',
      nota: 'Teaching example. Real withholdings depend on contract, region and municipality.',
    },
    dati: {
      titolo: 'The parts of a payslip',
      colonne: ['Part', 'What it contains', 'What to check'],
      righe: [
        ['Employment details', 'Grade, level, period, days', 'They match the contract'],
        ['Earnings', 'Base pay, allowances, overtime', 'They make up your gross pay'],
        ['Withholdings', 'Contributions, IRPEF (income tax), local surtaxes', 'Each one has an explanation'],
        ['TFR (end-of-service severance pay)', 'Amount set aside by the employer', 'It is not in net pay'],
        ['Net pay', 'Gross pay minus withholdings', 'It is the amount in your bank'],
      ],
      nota: 'Teaching example. Amounts change with the contract.',
      fonte: {
        nome: 'INPS (Italian social security institute) — Contributions and payslips',
        url: 'https://www.inps.it',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read my payslip?',
        risposta:
          'Start with net pay at the bottom. Then go back to the withholdings and the earnings for the month. Compare the numbers with your contract.',
      },
      {
        domanda: 'How much is taken from gross pay?',
        risposta:
          'It depends on contributions and taxes. Contributions are usually about 9.19% of gross pay. The rest depends on income, region and municipality.',
      },
      {
        domanda: 'Where do I find net pay on my payslip?',
        risposta: 'Usually at the bottom of the payslip, on the line for net pay.',
      },
      {
        domanda: 'What are withholdings on a payslip?',
        risposta:
          'They are the amounts taken from gross pay. They include contributions, IRPEF (income tax) and local surtaxes.',
      },
      {
        domanda: 'Why is net pay different from gross pay?',
        risposta:
          'Because gross pay is before withholdings. Net pay is what reaches you after contributions and taxes.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/stipendio-netto/',
      nome: 'Net salary calculator',
      perche: 'Start from RAL (gross annual salary) and see net pay item by item.',
    },
  },

  '730-precompilato': {
    inBreve: {
      lead:
        'The pre-filled Form 730 is a tax return already completed by the Agenzia delle Entrate (Italian tax agency). You check the data, add what is missing and send it.',
      punti: [
        'As of December 22, 2026 the 2027 calendar is not published yet: check the official page.',
        'Compare the income with your Single Certification and the expenses with your receipts.',
        'Keep the filing receipt and the expense documents.',
      ],
    },
    aChiServe: [
      'People who work or receive a pension and have expenses to deduct.',
      'People who want to check the form without copying the data already there.',
    ],
    aChiNo: [
      'People with a VAT number (the tax number for self-employed work): you need the full tax return.',
      'People with foreign income or complex cases: a CAF (tax assistance centre) or a professional is safer.',
    ],
    esempio: {
      titolo: 'Example: a €1,000 school expense',
      righe: [
        'The pre-filled form already shows mortgage interest and the medical expenses reported to it.',
        'You add a €1,000 school expense that is missing.',
        'The deduction is 19%: €1,000 × 19% = €190.',
      ],
      totale: 'The deduction cuts your tax by €190, if you have enough tax to pay.',
      nota: 'Teaching example. Check limits and conditions in the guide on deductible expenses.',
    },
    dati: {
      titolo: 'The 2027 pre-filled Form 730 at a glance',
      colonne: ['Fact', 'Status or value', 'Source'],
      righe: [
        ['2027 calendar', 'Not published yet as of December 22, 2026', 'Agenzia delle Entrate'],
        ['2026 deadline (previous year)', 'September 30, 2026', 'Agenzia delle Entrate'],
        ['Direct online filing', 'Free', 'Agenzia delle Entrate'],
        ['CAF (tax assistance centre) fee', 'Not published: each CAF sets its own', 'Ask your CAF first'],
        ['Documents to keep', 'Receipts and form for 5 years', 'Agenzia delle Entrate'],
      ],
      nota: 'The 2027 calendar can change: always check the official page.',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — The pre-filled tax return',
        url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261',
        verificato: 'December 22, 2026',
      },
    },
    faq: [
      {
        domanda: 'When is the 2027 pre-filled Form 730 released?',
        risposta:
          'As of December 22, 2026 the 2027 calendar has not been published. Check the official Agenzia delle Entrate page.',
      },
      {
        domanda: 'How does the pre-filled Form 730 work?',
        risposta:
          'The Agenzia delle Entrate prepares the form with the data it receives. You check it, add missing expenses and send it.',
      },
      {
        domanda: 'What happens if I edit my pre-filled Form 730?',
        risposta:
          'Checks also cover the data you edit. Keep the receipts for the expenses you add.',
      },
      {
        domanda: 'How much does it cost to file Form 730?',
        risposta:
          'Direct online filing is free. A CAF (tax assistance centre) fee is not set by law: ask before you go.',
      },
      {
        domanda: 'Do I need to keep receipts for Form 730?',
        risposta:
          'Yes. Keep the filing receipt, the form and the expense documents in case of later checks.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write the expense or question about Form 730: it points you to the right guide.',
    },
  },

  'come-si-calcola-irpef': {
    inBreve: {
      lead:
        'IRPEF (Italian personal income tax) is calculated in brackets. Each band has its own rate, and you do not pay the top rate on all your income.',
      punti: [
        'First €28,000: 23%. From €28,000 to €50,000: 33%. Above €50,000: 43%.',
        'With €30,000 of taxable income the gross tax is €7,100.',
        'Subtract the deduction and add the local surtaxes.',
      ],
    },
    aChiServe: [
      'People who want to check the IRPEF (income tax) withheld on their payslip.',
      'People who want to understand why a gross rise does not fully reach net pay.',
    ],
    aChiNo: [
      'People looking for the exact net figure: contributions, deductions and surtaxes also matter.',
      'People with self-employed income or more than one employer: the result can change.',
    ],
    esempio: {
      titolo: 'Example: €30,000 of taxable income',
      righe: [
        'First bracket: €28,000 × 23% = €6,440.',
        'Second bracket: €2,000 × 33% = €660.',
        'Gross IRPEF (income tax): €6,440 + €660 = €7,100.',
        'Work deduction (estimate for this income): about €1,736.',
      ],
      totale: 'Net IRPEF: about €5,364. Local surtaxes are added after that.',
      nota: 'Teaching example with the 2026 rates.',
    },
    dati: {
      titolo: 'IRPEF (income tax) brackets 2026',
      colonne: ['Income bracket', 'Rate', 'Tax at the limit'],
      righe: [
        ['Up to €28,000', '23%', '€6,440'],
        ['From €28,000 to €50,000', '33%', '€13,700 in total at €50,000'],
        ['Over €50,000', '43%', '€13,700 plus 43% on the excess'],
      ],
      nota:
        'Rates in force from January 1, 2026. The second rate fell from 35% to 33% with the 2026 budget law (law no. 199/2025). For 2027 check the budget law and the official page.',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — IRPEF rates and calculation',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How is IRPEF 2026 calculated?',
        risposta:
          'Split your taxable income into brackets. Apply each band’s rate and add the results. Then subtract the deductions.',
      },
      {
        domanda: 'How much IRPEF do I pay on €30,000?',
        risposta:
          'Gross IRPEF (income tax) is €7,100: €6,440 on the first €28,000 and €660 on the extra €2,000. With the work deduction it drops to about €5,364.',
      },
      {
        domanda: 'What are the IRPEF brackets for 2026?',
        risposta: '23% up to €28,000, 33% from €28,000 to €50,000, 43% above €50,000.',
      },
      {
        domanda: 'Do I pay the top rate on all my income?',
        risposta: 'No. Each rate applies only to the part of income that falls in that band.',
      },
      {
        domanda: 'Are local surtaxes included in IRPEF?',
        risposta:
          'No. Regional and municipal surtaxes are added to IRPEF (income tax). The Region and the Municipality set them.',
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
        'A bank statement is read with four columns. Start with the amount, check the balance and look for entries you do not recognise.',
      punti: [
        'Booking date and value date are two different dates.',
        'The book balance adds up the entries already recorded.',
        'The available balance also counts money already committed.',
      ],
    },
    aChiServe: [
      'People who want to know why the available balance differs from the book balance.',
      'People who want to spot debits they do not recognise.',
    ],
    aChiNo: [
      'People with a joint account: some entries were made by the other holder.',
      'People who want to dispute a debit: this page explains how to read, not how to file a claim.',
    ],
    esempio: {
      titolo: 'Example: book balance and available balance',
      righe: [
        'Book balance: €1,000.',
        'Cheque still to be cleared: €200.',
        'Available balance: €1,000 − €200 = €800, until the cheque clears.',
      ],
      totale: 'Always check the available balance before you pay.',
      nota: 'Teaching example. The exact rules are in your account contract.',
    },
    dati: {
      titolo: 'The columns that matter',
      colonne: ['Column', 'Meaning', 'What it is for'],
      righe: [
        ['Transaction date', 'When you made the transaction', 'To link it to your memory'],
        ['Value date', 'From when it counts for interest', 'To work out interest and charges'],
        ['Description', 'Type of transaction', 'To recognise the debit'],
        ['Amount', 'Money in or out', 'To redo the sums'],
        ['Balance', 'Total after the transaction', 'To check the running total'],
      ],
      nota: 'Teaching example. Column names change from bank to bank.',
      fonte: {
        nome: 'Banca d’Italia (Italian central bank) — Bank statements and transparency',
        url: 'https://www.bancaditalia.it',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read a bank statement?',
        risposta:
          'Follow the dates, the description, the amount and the balance. Check the entries you do not recognise, one by one.',
      },
      {
        domanda: 'What is the difference between book balance and available balance?',
        risposta:
          'The book balance adds up recorded entries. The available balance also counts money already committed.',
      },
      {
        domanda: 'What is the value date?',
        risposta:
          'It is the date from which a transaction earns or costs interest. It can differ from the booking date.',
      },
      {
        domanda: 'What should I do if I find a debit I do not recognise?',
        risposta:
          'Contact your bank straight away and ask for a copy of the document behind it. Keep the statement.',
      },
      {
        domanda: 'How often do I get a bank statement?',
        risposta:
          'It depends on your contract. You can choose monthly, quarterly or yearly statements and check them online.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/spese-mensili/',
      nome: 'Monthly spending calculator',
      perche: 'Enter your fixed costs and see what is left each month.',
    },
  },

  'ridurre-bolletta-luce': {
    inBreve: {
      lead:
        'To cut your electricity bill you can use two levers: use less energy and pay less for each kWh (kilowatt hour).',
      punti: [
        'Start with your yearly use in kWh (kilowatt hours).',
        'Turn off standby and switch to LED (light-emitting diode) bulbs.',
        'Compare offers on the yearly total, not on the discount.',
      ],
    },
    aChiServe: [
      'People who want to lower the bill without spending much.',
      'People who want to know whether a new offer or new habits help more.',
    ],
    aChiNo: [
      'People with electric heating: use depends on climate and insulation.',
      'People who rent and cannot change the appliances.',
    ],
    esempio: {
      titolo: 'Example: 300 kWh less in a year',
      righe: [
        'Starting use: 3,000 kWh a year.',
        'Saving of 10%: 300 kWh less.',
        'At a real cost of €0.30/kWh: 300 × €0.30 = €90 less.',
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
        ['Replace bulbs with LED (light-emitting diode) ones', 'Low', 'On lighting use'],
        ['Turn off standby', 'Zero', 'On continuous use'],
        ['High-class appliances', 'High', 'On use, over time'],
      ],
      nota: 'The effect depends on your use. Measure before you buy anything.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, time slots and consumption',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How can I lower my electricity bill?',
        risposta:
          'Use less and check the price. Turn off standby, use LED (light-emitting diode) bulbs and compare offers on the yearly total.',
      },
      {
        domanda: 'How much do LED bulbs save?',
        risposta:
          'It depends on how many bulbs you change and how many hours they are on. The real saving shows over a year.',
      },
      {
        domanda: 'Is it worth changing supplier to save?',
        risposta:
          'It can be, if you compare the yearly total with your real use. Do not look only at the first-month discount.',
      },
      {
        domanda: 'Do time slots save money?',
        risposta:
          'Only with a two-rate plan and if the price gap is real. With a single price, little changes.',
      },
      {
        domanda: 'What is standby?',
        risposta:
          'It is the power an appliance uses when it is off but still plugged in. Over a year it can add up.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/confronto-offerte/',
      nome: 'Electricity and gas offer comparison',
      perche: 'Compare two offers on the total yearly cost.',
    },
  },

  'stipendio-netto': {
    inBreve: {
      lead:
        'Net salary is gross yearly pay minus contributions, IRPEF (income tax) and local surtaxes, plus deductions.',
      punti: [
        'RAL (gross annual salary) is the gross figure in your contract.',
        'Contributions are usually about 9.19% of RAL (gross annual salary).',
        'IRPEF (income tax) is calculated in brackets: 23%, 33% and 43%.',
      ],
    },
    aChiServe: [
      'People with a job offer showing RAL (gross annual salary) who want to know what reaches their bank.',
      'People comparing two job offers.',
    ],
    aChiNo: [
      'People looking for the exact payslip figure: the calculator gives an estimate.',
      'People with a VAT number (the tax number for self-employed work) or income from other sources.',
    ],
    esempio: {
      titolo: 'Example: €30,000 of RAL (gross annual salary)',
      righe: [
        'RAL (gross annual salary): €30,000.',
        'Monthly payments: 13.',
        'Region: Lombardy.',
        'Estimated yearly net pay: about €23,426.',
      ],
      totale: 'Estimated monthly net pay: about €1,802.',
      nota: 'Estimate, not a payslip. The real figure depends on your contract, year-end adjustment and extra items.',
    },
    dati: {
      titolo: 'The 2026 calculation figures',
      colonne: ['Item', '2026 value', 'Source'],
      righe: [
        ['Employee contributions', '9.19% of RAL (gross annual salary)', 'INPS (Italian social security institute)'],
        ['IRPEF (income tax) – first bracket', '23% up to €28,000', 'Agenzia delle Entrate'],
        ['IRPEF – second bracket', '33% from €28,000 to €50,000', 'Agenzia delle Entrate'],
        ['IRPEF – third bracket', '43% above €50,000', 'Agenzia delle Entrate'],
        ['Work deduction', '€1,955 up to €15,000, then it falls', 'Agenzia delle Entrate'],
      ],
      nota:
        '2026 figures. Rates can change with the budget law: check the verification date.',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — IRPEF rates and calculation',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        verificato: 'December 11, 2026',
      },
    },
    faq: [
      {
        domanda: 'How is net salary calculated from RAL?',
        risposta:
          'Take off contributions (about 9.19%), work out IRPEF (income tax) in brackets, remove deductions and add local surtaxes.',
      },
      {
        domanda: 'What is the net salary for €30,000 gross?',
        risposta:
          'With 13 monthly payments and living in Lombardy, the estimate is about €23,426 a year, or €1,802 a month.',
      },
      {
        domanda: 'How much is taken from gross salary?',
        risposta:
          'It depends on income and region. On average, contributions and taxes take about a quarter of gross pay. The calculator shows the sum item by item.',
      },
      {
        domanda: 'What is the difference between RAL and net salary?',
        risposta:
          'RAL (gross annual salary) is the gross figure in the contract. Net salary is what reaches your bank after contributions and taxes.',
      },
      {
        domanda: 'Is the calculator’s net figure exact?',
        risposta:
          'It is an estimate using the 2026 rules. The typical gap is 1–3%. Your real payslip also includes year-end adjustments and contract items.',
      },
    ],
    strumento: {
      href: '/en/busta-paga/come-leggerla/',
      nome: 'How to read your payslip',
      perche: 'To check the real payslip, item by item.',
    },
  },
};
