import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

const fonteDetrazioni = {
  nome: 'Agenzia delle Entrate (Italian tax agency) — Circular no. 4 of 16 May 2025, deductions for employed work',
  url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare%20lavoro%20dipendente%20LB2025%20DD%20IRPEF%20n.%204%20del%2016%20maggio%202025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91',
  consultato,
};

export const bustaPaga: Articolo[] = [
  {
    slug: 'come-leggerla',
    sezione: 'busta-paga',
    titolo: 'How to read your payslip',
    descrizione: 'How to read an Italian payslip: gross pay, contributions, IRPEF (income tax), deductions and net pay, one item at a time. With examples in euros and practical.',
    sommario:
      'The payslip is read from bottom to top: from the net you go back to the deductions, then to the items that generated them.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps to know if the net amount you received corresponds to the gross amount of the contract.',
      'It also serves to immediately find a wrong item, before the error is repeated for months.',
    ],
    passi: [
      {
        titolo: 'Start from the net and withholdings',
        testo:
          'At the bottom of the payslip there is the net amount to be paid. Above you will find the deductions: contributions, IRPEF (Italian personal income tax), additional and others items. The sum of the withholdings explains the difference between gross and net.',
      },
      {
        titolo: 'Go back to the month\'s earnings',
        testo:
          'Earnings are what you are entitled to: basic pay, allowances, overtime, any arrears. Compare the basic pay with that of your collective agreement and with the previous month.',
      },
      {
        titolo: 'Check period, days and qualification',
        testo:
          'The relevant period and paid days must correspond to the month worked. The qualification and level must also be those of the contract.',
      },
    ],
    voci: {
      titolo: 'The four parts of the payslip',
      elenco: [
        {
          nome: 'Report data',
          significato:
            'Company, worker, qualification, level, period of competence and paid days. It is the identity card of the month.',
          esito: 'non-evitabile',
          etichettaEsito: 'To check',
        },
        {
          nome: 'Earnings',
          significato: 'Everything you are entitled to: basic pay, allowances, overtime, unused holidays, arrears.',
          esito: 'dipende',
          etichettaEsito: 'Your gross',
        },
        {
          nome: 'Withheld',
          significato: 'Social security contributions paid by you, IRPEF (Italian personal income tax), additional, union, advances, transfers.',
          esito: 'non-evitabile',
          etichettaEsito: 'Mandatory or required',
        },
        {
          nome: 'TFR',
          significato:
            'The amount that the company sets aside for you each month. It is not net: it is an amount that accrues and is due to you at the end of the relationship.',
          esito: 'non-evitabile',
          etichettaEsito: 'Out of the net',
        },
      ],
    },
    tabella: {
      titolo: 'Example: from €2,000 gross to an indicative net',
      colonne: ['Item', 'Amount', 'Note'],
      righe: [
        ['Gross of the month', '2.000,00 €', 'Gross salary'],
        ['Contributions at your expense', 'withheld', 'Percentage of your contract'],
        ['IRPEF (Italian personal income tax)', 'withheld', 'Calculated on the taxable amount'],
        ['Additional', 'withheld', 'Region and municipality'],
        ['Net', 'gross minus withholdings', 'The number at the bottom of the payslip'],
      ],
      nota: 'The amounts of withholdings depend on the contract, region and municipality: this is why there are no figures here.',
    },
    errori: [
      {
        titolo: 'Compare the net to the gross of the contract',
        testo: 'Between the two there are contributions and taxes. The net is always lower, and it is not a mistake.',
      },
      {
        titolo: 'Ignore paid days',
        testo: 'A month with unpaid absences or part-time work has a different net. Look at the days, not just the amount.',
      },
      {
        titolo: 'Forget the TFR (end-of-service severance pay)',
        testo: 'The TFR (end-of-service severance pay) does not appear in the net. If you don\'t see it on your payslip, ask where it is set aside.',
      },
    ],
    controllo: [
      'Find the net amount at the bottom of the payslip.',
      'Check period, paid days and qualification.',
      'Check that the basic salary is that of the contract.',
      'See if there are any deductions that you don\'t recognise: ask them at the personnel office.',
    ],
    link: [
      {
        href: '/en/busta-paga/voci-della-busta-paga/',
        testo: 'The items of the pay slip',
        perche: 'To give a name to each line of the payslip.',
      },
      {
        href: '/en/busta-paga/stipendio-giusto-checklist/',
        testo: 'Is the salary fair? The checklist',
        perche: 'To do a complete check in five steps.',
      },
      {
        href: '/en/busta-paga/certificazione-unica/',
        testo: 'CU (single tax certificate)',
        perche: 'To compare the payslip with the employer\'s annual summary.',
      },
      {
        href: '/en/busta-paga/estratto-conto-contributivo-inps/',
        testo: 'Contribution account statement INPS (Italian social security institute)',
        perche: 'To verify that the contributions paid are recorded.',
      },
    ],
    fonti: [
      {
        nome: 'INPS (Italian social security institute) — The pension slip and the items of the pay slip',
        url: 'https://www.inps.it',
        consultato,
      },
      fonteDetrazioni,
    ],
  },
  {
    slug: 'voci-della-busta-paga',
    sezione: 'busta-paga',
    titolo: 'Payslip items, one by one',
    descrizione: 'Every item on an Italian payslip explained in plain words: gross pay, INPS contributions, IRPEF, local surtaxes, deductions and TFR (severance pay).',
    sommario:
      'Each line of the payslip has its own name. Once you know them, the numbers finally stop being a mystery.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It is used to understand which items make up the gross and which are withholdings.',
      'It also serves to recognize items that shouldn\'t be there.',
    ],
    passi: [
      {
        titolo: 'Separate earnings and withholdings',
        testo:
          'Earnings increase the gross, withholdings reduce it. On the payslip they are in two separate blocks, often with separate totals.',
      },
      {
        titolo: 'Find the items that depend on the contract',
        testo:
          'Basic pay, seniority increases, superminimum and allowances follow the collective contract and the individual agreement. Compare them to your employment letter.',
      },
      {
        titolo: 'Recognize items tax and social security payments',
        testo:
          'Contributions, IRPEF (Italian personal income tax) and additional payments are not choices made by the company: they are calculated by law on the taxable amount. If they change a lot from one month to the next, there is usually an adjustment.',
      },
    ],
    voci: {
      titolo: 'The most common items',
      elenco: [
        { nome: 'Basic pay', significato: 'The minimum wage of your level, set by the collective agreement.', esito: 'non-evitabile' },
        { nome: 'Seniority increases', significato: 'Periodic increases linked to years of service, if the contract provides for them.', esito: 'non-evitabile' },
        { nome: 'Superminimum', significato: 'An agreed upon portion of remuneration in addition to the contract.', esito: 'dipende' },
        { nome: 'Extraordinary', significato: 'Hours worked overtime, paid with the contract increase.', esito: 'dipende' },
        { nome: 'Indemnity', significato: 'Amounts linked to shifts, tasks, trips or particular conditions.', esito: 'dipende' },
        { nome: 'Holidays and leaves', significato: 'When you use them, the payslip shows them as used. The compensation is already in the salary.', esito: 'non-evitabile' },
        { nome: 'Thirteenth', significato: 'An additional month\'s payment, usually in December. It has separate taxation from the month.', esito: 'non-evitabile' },
        { nome: 'Social security contributions', significato: 'The portion you pay for your pension. It is withheld from the gross before taxes.', esito: 'non-evitabile' },
        { nome: 'IRPEF (Italian personal income tax)', significato: 'Income tax, withheld by the company as a withholding tax.', esito: 'non-evitabile' },
        { nome: 'Additional', significato: 'Regional and municipal, withheld in installments during the year or in balance.', esito: 'non-evitabile' },
        { nome: 'Union withholdings', significato: 'The fee you have chosen to pay to the union. It can be revoked.', esito: 'evitabile' },
        { nome: 'Advances and assignments', significato: 'Amounts already received or loan installments that the company holds on your behalf.', esito: 'dipende' },
      ],
    },
    errori: [
      {
        titolo: 'Read only the total',
        testo: 'One more or less item can only be seen line by line. The total hides small errors.',
      },
      {
        titolo: 'Confusing gross and taxable',
        testo: 'The taxable amount is the gross amount minus contributions. The IRPEF (Italian personal income tax) is calculated on that, not on the gross.',
      },
      {
        titolo: 'Thinking that the TFR (end-of-service severance pay) is a withholding',
        testo: 'The TFR (end-of-service severance pay) is not a withholding tax: it is a provision in your favor. It does not reduce the net of the month.',
      },
    ],
    tabella: {
      titolo: 'How to go from gross to net',
      colonne: ['Ride', 'What happens', 'Where you see it'],
      righe: [
        ['Gross', 'Sum of earnings', 'Total earnings'],
        ['Fewer contributions', 'Fee at your expense', 'Withheld'],
        ['Equal taxable amount', 'Basis for IRPEF (Italian personal income tax)', 'Taxable line'],
        ['Minus IRPEF (Italian personal income tax) and additional', 'Taxes of the month', 'Withheld'],
        ['Net equal', 'Amount paid', 'Clean at the bottom'],
      ],
    },
    controllo: [
      'Find the base pay and compare it to the contract.',
      'Check that overtime corresponds to the hours worked.',
      'Check that withholdings have a recognizable name.',
      'If an item doesn\'t come back to you, ask for it before signing the payslip.',
    ],
    link: [
      {
        href: '/en/busta-paga/come-leggerla/',
        testo: 'How to read your pay slip',
        perche: 'To understand the structure of the payslip.',
      },
      {
        href: '/en/busta-paga/tfr/',
        testo: 'The TFR (end-of-service severance pay)',
        perche: 'To know how much you mature each month and where it ends up.',
      },
    ],
    fonti: [
      {
        nome: 'INPS (Italian social security institute) — Contributions and payslip',
        url: 'https://www.inps.it',
        consultato,
      },
    ],
  },
  {
    slug: 'conguaglio-irpef',
    sezione: 'busta-paga',
    titolo: 'IRPEF adjustment on your payslip',
    descrizione: 'Why does net pay change in December? The IRPEF (Italian income tax) adjustment, how to read credit and debit, and what to check. With examples in euros and.',
    sommario:
      'During the year your employer withholds an estimate of the tax. At the end of the year it does the real sum. The difference is the year-end adjustment.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand why in December or March the net changes without the salary changing.',
      'It also serves to distinguish a tax adjustment from a calculation error.',
    ],
    passi: [
      {
        titolo: 'You understand the mechanism',
        testo:
          'Every month the company withholds the IRPEF (Italian personal income tax) based on the month\'s salary. At the end of the year, add up all your income and recalculate the true tax for the year.',
      },
      {
        titolo: 'Read the difference',
        testo:
          'If you paid more than you should have during the year, the difference is returned to your credit net. If you paid less, it is withheld. It appears on the payslip as an adjustment.',
      },
      {
        titolo: 'Check the CU (single tax certificate)',
        testo:
          'The CU reports income, contributions, withholdings and deductions for the year. It is the document to be compared with the adjustment: if the numbers do not match, ask for the correction.',
      },
    ],
    tabella: {
      titolo: 'The most common causes of an adjustment',
      colonne: ['Cause', 'Net effect'],
      righe: [
        ['More income in the same year', 'Balance, debit or credit'],
        ['Deductions not applied', 'Credit'],
        ['Additional deductions applied', 'Debt'],
        ['Regional and municipal surcharges', 'Withholdings or refunds'],
        ['Change of rate or contract', 'Difference to be recovered'],
      ],
    },
    errori: [
      {
        titolo: 'Think about a lower salary',
        testo: 'The adjustment is a one-off payment. The following month the net returns to normal.',
      },
      {
        titolo: 'Do not store CUs',
        testo: 'Without CU (single tax certificate) you cannot check the balance or do the 730 with the right data.',
      },
      {
        titolo: 'Ignore high debt',
        testo: 'A debt adjustment can be paid in installments in the declaration. Ask before everything is held back.',
      },
    ],
    controllo: [
      'Look for the “adjustment” item on the December or March payslip.',
      'Compare income and withholdings with CU (single tax certificate).',
      'Check that the deductions applied are those you are entitled to.',
      'If the amount does not add up, ask the personnel office or CAF (tax assistance centre) for the details.',
    ],
    link: [
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'The deductions',
        perche: 'To understand one of the most common causes of the adjustment.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return)',
        perche: 'To see where your payslip data ends up.',
      },
      {
        href: '/en/busta-paga/certificazione-unica/',
        testo: 'CU (single tax certificate)',
        perche: 'To find income and withholdings to compare with the adjustment.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Form 730 (Italian annual tax return)/2026, instructions',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
    ],
  },
  {
    slug: 'detrazioni',
    sezione: 'busta-paga',
    titolo: 'Tax deductions: what they are worth',
    descrizione: 'How tax deductions work in Italy: how they reduce IRPEF (personal income tax), which documents you need and common mistakes. With examples in euros and.',
    sommario:
      'A deduction is not a discount on your pay. It is a reduction in tax, and it only counts if you have tax to pay.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand why the net does not decrease proportionately when the gross increases.',
      'It also serves to distinguish a deduction from a deduction, which are different things.',
    ],
    passi: [
      {
        titolo: 'Distinguish deduction and deduction',
        testo:
          'The deduction reduces the income on which the tax is calculated. The deduction reduces the tax already calculated. The first lowers the base, the second the bill.',
      },
      {
        titolo: 'Apply the employee deduction',
        testo:
          'For income from employment, the basic deduction is €1,955 if the income does not exceed €15,000. Above that threshold it decreases according to formulas established by law, until it reaches zero at €50,000.',
      },
      {
        titolo: 'Check the tax limit',
        testo:
          'Deductions cannot exceed the tax due and do not generate refunds beyond that limit. If the tax is zero, the deduction does not produce an extra payment.',
      },
    ],
    tabella: {
      titolo: 'Deduction for employee work, 2026',
      colonne: ['Total income', 'Annual deduction'],
      righe: [
        ['Up to €15,000', '1.955 €'],
        ['From €15,000 to €28,000', '1,910 + 1,190 × (28,000 − income) / 13,000'],
        ['From €28,000 to €50,000', '1,910 × (50,000 − income) / 22,000'],
        ['Over €50,000', 'No deductions'],
      ],
      nota: 'Amounts to be circular Agenzia delle Entrate (Italian tax agency) n. 4 of 2025, in force from 2025 and confirmed for 2026. The other deductions (family, expenses) are added with their own rules.',
    },
    errori: [
      {
        titolo: 'Add deductions and deductions',
        testo: 'They do not add up in the same way: one takes away income, the other takes away tax. The net result is different.',
      },
      {
        titolo: 'Expect a refund beyond the tax',
        testo: 'The deduction stops at the tax due. The rest does not become a credit.',
      },
      {
        titolo: 'Do not communicate the data to the employer',
        testo: 'For some deductions you need documents and choices. Without it, the company only applies the basic part.',
      },
    ],
    controllo: [
      'Find the “deductions” or “employee deduction” item on the payslip.',
      'Compare your annual income with the ranges in the table.',
      'Check the CU (single tax certificate) for recognized amounts.',
      'If you have deductible expenses, consider the 730 to recover the unapplied portion.',
    ],
    link: [
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How is IRPEF (Italian personal income tax) calculated',
        perche: 'To see where the deduction fits into the calculation.',
      },
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'The adjustment IRPEF (Italian personal income tax)',
        perche: 'To understand what happens when deductions change the account.',
      },
    ],
    fonti: [fonteDetrazioni],
  },
  {
    slug: 'tfr',
    sezione: 'busta-paga',
    titolo: 'TFR: how much severance pay grows',
    descrizione: 'How TFR (end-of-service severance pay) grows every year, how it is calculated and how to read it on your payslip, with a concrete example. With examples in.',
    sommario:
      'Every month you accrue a portion that you don\'t see in the net. It is the TFR (end-of-service severance pay), and at the end of the relationship it is worth an extra salary.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you know how much money you accumulate while you work, even if you don\'t see it on your pay slip.',
      'It also helps to understand the choice between leaving it in the company and paying it into a pension fund.',
    ],
    passi: [
      {
        titolo: 'Calculate the annual fee',
        testo:
          'Every year, a portion of the gross salary equal to approximately 6.91% is set aside: it is one thirteenth of the annual salary divided by 13.5. The exact amount can be found on the payslip.',
      },
      {
        titolo: 'Follow the reassessment',
        testo:
          'The TFR (end-of-service severance pay) set aside is revalued every year with a fixed amount of 1.5% plus 75% of the increase in consumer prices. The revaluation is subject to a separate tax.',
      },
      {
        titolo: 'Choose where to allocate it',
        testo:
          'You can leave it with the company or pay it into a pension fund. The choice is usually made within six months of hiring and can be changed in appropriate cases. It\'s worth reading the conditions before signing.',
      },
    ],
    tabella: {
      titolo: 'How TFR (end-of-service severance pay) is formed',
      colonne: ['Element', 'Rule', 'Note'],
      righe: [
        ['Annual provision', 'Approximately 6.91% of gross salary', 'One thirteenth divided by 13.5'],
        ['Revaluation', '1.5% fixed plus 75% of inflation', 'Provided by the civil code'],
        ['Revaluation tax', 'Applied on the revalued part', 'You pay at the end or in advance'],
        ['Advance', 'Possible in foreseen cases', 'A formal request is needed'],
      ],
    },
    errori: [
      {
        titolo: 'Look for the TFR (end-of-service severance pay) in the net',
        testo: 'The TFR (end-of-service severance pay) is not an item of the monthly net. It is a separate provision.',
      },
      {
        titolo: 'Don\'t check your fund statement',
        testo: 'If you have chosen a pension fund, the TFR (end-of-service severance pay) goes there. Check at least once a year that the payments have arrived.',
      },
      {
        titolo: 'Forget the TFR (end-of-service severance pay) when you change jobs',
        testo: 'At the end of the relationship the accrued TFR (end-of-service severance pay) must be liquidated or transferred. Ask for the tally before you sign the closing.',
      },
    ],
    controllo: [
      'Look for the TFR (end-of-service severance pay) item on the payslip: there is a quota every month.',
      'Check the destination: company or pension fund.',
      'If you have a fund, check the payments in the reserved area.',
      'At the end of the report ask for a written calculation of the TFR (end-of-service severance pay).',
    ],
    link: [
      {
        href: '/en/busta-paga/voci-della-busta-paga/',
        testo: 'The items of the pay slip',
        perche: 'To find the TFR (end-of-service severance pay) line in the payslip.',
      },
      {
        href: '/en/busta-paga/stipendio-giusto-checklist/',
        testo: 'Is the salary fair? The checklist',
        perche: 'To check the complete payslip, TFR (end-of-service severance pay) included.',
      },
      {
        href: '/en/busta-paga/fondo-pensione/',
        testo: 'Pension fund: contributions and taxes',
        perche: 'To understand how the TFR (end-of-service severance pay) paid to the fund works.',
      },
    ],
    fonti: [
      {
        nome: 'INPS (Italian social security institute) — TFR (end-of-service severance pay)',
        url: 'https://www.inps.it',
        consultato,
      },
    ],
  },
  {
    slug: 'stipendio-giusto-checklist',
    sezione: 'busta-paga',
    titolo: 'Is your salary right? The checklist',
    descrizione: 'Check your payslip in one minute: gross pay, contributions, IRPEF (income tax), local surtaxes, deductions and TFR (severance pay), point by point.',
    sommario:
      'You don\'t need an accountant to notice an error. An order is needed: five checks, always the same.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It is used to verify the net month by month without redoing the calculations from scratch.',
      'It also serves to collect the right evidence when something doesn\'t add up.',
    ],
    passi: [
      {
        titolo: 'Take the three documents',
        testo:
          'You need the contract (or the letter of employment), the payslip for the month and the payslip for the previous month. With these three sheets you do almost all the checks.',
      },
      {
        titolo: 'Compare the fixed items',
        testo:
          'Base pay, level and qualification must not change without reason. If they change, there must be a written document: a raise, a change of job, a new contract.',
      },
      {
        titolo: 'Check the items variables',
        testo:
          'Overtime, travel, allowances and absences change every month. Compare the hours and days with what you actually worked, not with memory.',
      },
    ],
    elenco: {
      titolo: 'The five questions to ask yourself',
      punti: [
        'Does this month\'s gross match my contract, plus items variables?',
        'Are paid days every working day of the month?',
        'Do overtime and benefits match what I did?',
        'Do the withholdings have a name I recognize and a plausible amount?',
        'Is there an adjustment or a one-off item I wasn\'t expecting?',
      ],
    },
    tabella: {
      titolo: 'Where to look for each check-up',
      colonne: ['Check', 'Where you see it', 'What to do if he doesn\'t come back'],
      righe: [
        ['Gross', 'Total earnings', 'Ask the staff for details'],
        ['Days', 'Pay slip header', 'Report absences or part-time'],
        ['Variables', 'Skill rows', 'Compare with shifts'],
        ['Withheld', 'Withholding block', 'Ask for an explanation of the item'],
        ['Adjustments', 'Adjustment lines', 'Ask for a written recalculation'],
      ],
    },
    errori: [
      {
        titolo: 'Check only at the end of the year',
        testo: 'A mistake repeated for twelve months is more difficult to correct. The monthly check costs five minutes.',
      },
      {
        titolo: 'Ask in writing',
        testo: 'Written requests leave a trace. Use your email or staff area and keep the response.',
      },
      {
        titolo: 'Blame it on the net',
        testo: 'The net changes for many reasons. The check must be done on the items, not on the total.',
      },
    ],
    controllo: [
      'Get the contract, payslip for the month and previous payslip.',
      'Check base pay, level and days.',
      'Compare the items variables with the actual hours.',
      'Read each withholding and ask for any you don\'t recognize.',
      'Keep everything: payslips, CU and responses from the personnel office.',
    ],
    link: [
      {
        href: '/en/busta-paga/come-leggerla/',
        testo: 'How to read your pay slip',
        perche: 'For the structure of the payslip, before the checks.',
      },
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'The adjustment IRPEF (Italian personal income tax)',
        perche: 'To understand the items one-offs in December and March.',
      },
    ],
    fonti: [
      {
        nome: 'INPS (Italian social security institute) — Payslip and contributions',
        url: 'https://www.inps.it',
        consultato,
      },
    ],
  },
];
