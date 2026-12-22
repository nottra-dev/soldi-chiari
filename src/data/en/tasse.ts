import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

const fonteAliquote = {
  nome: 'Agenzia delle Entrate (Italian tax agency) — Irpef rates and calculation (updated to 13 January 2026)',
  url: 'https://www.agenziaentrate.gov.it/portale/aliquote-e-calcolo-dell-irpef9',
  consultato,
};

export const tasse: Articolo[] = [
  {
    slug: 'come-si-calcola-irpef',
    sezione: 'tasse',
    titolo: 'How IRPEF is calculated: the brackets',
    descrizione: 'How IRPEF (Italian personal income tax) is calculated in brackets: 23%, 33% and 43%, deductions and the average rate, with an example. Guida',
    sommario:
      'IRPEF (Italian personal income tax) is not calculated with a single rate. Your income is split into pieces and each piece has its own rate.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see why a raise in gross pay does not raise net pay by the same amount.',
      'It also helps you check the IRPEF (Italian personal income tax) withheld on your payslip or shown on your 730.',
    ],
    passi: [
      {
        titolo: 'Split your income into brackets',
        testo:
          'Take your taxable income, that is gross pay minus contributions and deductible expenses. The first €28,000 is taxed at 23%, the part between €28,000 and €50,000 at 33%, and the part over €50,000 at 43%.',
      },
      {
        titolo: 'Add the tax for each bracket',
        testo:
          'The result is the gross tax. With €30,000 of taxable income: 28,000 × 23% = €6,440, plus 2,000 × 33% = €660. The gross tax is €7,100.',
      },
      {
        titolo: 'Subtract the deduction',
        testo:
          'Deductions are taken off the gross tax. For an employee the basic deduction is worth €1,955 up to €15,000 of income and then decreases. The difference is the net IRPEF (Italian personal income tax).',
      },
    ],
    widget: 'irpef',
    tabella: {
      titolo: 'IRPEF (Italian personal income tax) brackets in force from 1 January 2026',
      colonne: ['Income bracket', 'Rate', 'Tax at the bracket limit'],
      righe: [
        ['Up to €28,000', '23%', '€6,440'],
        ['From €28,000 to €50,000', '33%', '€13,700 at €50,000'],
        ['Over €50,000', '43%', '€13,700 plus 43% on the excess'],
      ],
      nota: 'The second rate fell from 35% to 33% with the 2026 budget law (law no. 199/2025). Source: Agenzia delle Entrate (Italian tax agency), Irpef rates and calculation page, updated on 13 January 2026.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Apply the top rate to all income',
        testo:
          'The rate of the top bracket applies only to the part above the threshold. With €30,000 the average rate is around 23%, not 33%.',
      },
      {
        titolo: 'Calculate IRPEF (Italian personal income tax) on gross pay',
        testo: 'The base is taxable income, which is lower than gross pay because it takes contributions into account.',
      },
      {
        titolo: 'Forget the local surcharges',
        testo: 'Region and municipality add their own rates. They are not part of IRPEF (Italian personal income tax) and they differ across Italy.',
      },
    ],
    controllo: [
      'Take the taxable amount from your CU (single tax certificate).',
      'Calculate the tax bracket by bracket with the table above.',
      'Subtract the deduction shown on the CU.',
      'Compare the result with the IRPEF (Italian personal income tax) withheld: if there is a big difference, ask for the detail.',
    ],
    link: [
      {
        href: '/en/tasse/addizionali/',
        testo: 'Regional and municipal surcharges',
        perche: 'To understand the other half of income tax.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'The deductions',
        perche: 'To find out how much is taken off the gross tax.',
      },
    ],
    fonti: [fonteAliquote],
  },
  {
    slug: 'addizionali',
    sezione: 'tasse',
    titolo: 'Regional and municipal surcharges',
    descrizione: 'What regional and municipal surcharges are, how they add to IRPEF (income tax), how the exemption thresholds work and where to check them. Guida',
    sommario:
      'IRPEF (Italian personal income tax) is not the only income tax. Region and municipality each add a share, with different rules.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It explains the deductions that appear on the payslip as "regional surcharge" and "municipal surcharge".',
      'It also helps you see why two colleagues with the same salary have different net pay.',
    ],
    passi: [
      {
        titolo: 'Find out who sets the rate',
        testo:
          'The regional surcharge is set by each Region. The municipal surcharge is set by each municipality, within the limits set by law. There is no single national rate.',
      },
      {
        titolo: 'Find the calculation base',
        testo:
          'They are calculated on taxable income, like IRPEF (Italian personal income tax), but with their own thresholds and brackets. So the amount is not a simple percentage of salary.',
      },
      {
        titolo: 'Follow the payment',
        testo:
          'The employer withholds them during the year and settles them at the end of the year. Those without a withholding agent pay them with the tax return, or with the F24 (tax payment form) form.',
      },
    ],
    tabella: {
      titolo: 'The two surcharges compared',
      colonne: ['Item', 'Regional surcharge', 'Municipal surcharge'],
      righe: [
        ['Who decides', 'The Region', 'The Municipality'],
        ['Calculation base', 'Taxable income', 'Taxable income'],
        ['How it is paid', 'Withheld from payslip', 'Withholding or tax return'],
        ['Where to check', 'Region website', 'Municipality resolution'],
      ],
    },
    errori: [
      {
        titolo: 'Look for a national rate',
        testo: 'There is none. The same person who moves to another municipality may have different net pay.',
      },
      {
        titolo: 'Confuse them with IRPEF (Italian personal income tax)',
        testo: 'They are separate taxes, with their own thresholds. They do not add to the IRPEF (Italian personal income tax) rate in a simple way.',
      },
      {
        titolo: 'Do not check your municipality of residence',
        testo: 'The municipal surcharge depends on the municipality where you live on 1 January, not the one where you work.',
      },
    ],
    controllo: [
      'Take a payslip and look for the two items.',
      'Check your Region\'s rate on the official website.',
      'Check your Municipality\'s resolution for the current year.',
      'Compare the total withheld with your CU taxable income.',
    ],
    link: [
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How IRPEF (Italian personal income tax) is calculated',
        perche: 'To see the tax that the surcharges are added to.',
      },
      {
        href: '/en/tasse/chi-deve-dichiarare/',
        testo: 'Who must file a tax return',
        perche: 'To find out when the surcharges are paid with the tax return.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — How to pay Irpef, regional and municipal surcharges',
        url: 'https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef15',
        consultato,
      },
    ],
  },
  {
    slug: 'chi-deve-dichiarare',
    sezione: 'tasse',
    titolo: 'Who must file an Italian tax return',
    descrizione: 'Who must file an Italian tax return, when no tax is due, and which income types, withholdings and deadlines you should check. Only one. Guida',
    sommario:
      'Only one employer and no other income: you often do not have to file. Other times the duty is there, even if the employer has already withheld the taxes.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you tell whether you are exempt or whether you must file the 730 or the Income form.',
      'It also helps you see why, with only one salary, it can still be worth filing.',
    ],
    passi: [
      {
        titolo: 'Look at how much income you have',
        testo:
          'If you have only one income from employment or pension and the employer has applied all deductions, you are often exempt. Two incomes or one extra income changes the rule.',
      },
      {
        titolo: 'Check the cases that oblige you',
        testo:
          'For example, those with income from self-employment not subject to withholding, those with foreign income, those who must repay amounts, or those with several single certifications that were not adjusted, have obligations.',
      },
      {
        titolo: 'Choose the right form',
        testo:
          'The 730 is simpler and can also be filed through a CAF (tax assistance centre) or an intermediary. The Income form is used for cases the 730 does not cover, such as certain VAT (IVA, value added tax) items or particular foreign income.',
      },
    ],
    tabella: {
      titolo: 'The most frequent situations',
      colonne: ['Situation', 'What to do', 'Why'],
      righe: [
        ['One salary, deductions applied', 'Often exempt', 'Taxes are already settled'],
        ['Two employers in the year', 'File', 'Each employer taxed only its share'],
        ['Rental income not taxed at source', 'File', 'Withholding tax is missing'],
        ['Self-employment with withholding', 'Check', 'The Income form may be useful'],
        ['Expenses to deduct', 'Optional but useful', 'Recovery of tax not withheld'],
      ],
    },
    errori: [
      {
        titolo: 'Thinking the employer did everything',
        testo: 'The employer only knows the income you told them about. The rest stays out of the equation.',
      },
      {
        titolo: 'Skipping the return for a small amount',
        testo: 'Even a low income can trigger the obligation. The exemption thresholds have precise conditions.',
      },
      {
        titolo: 'Waiting until the last day',
        testo: 'Deadlines change every year. Check the Agenzia delle Entrate (Italian tax agency) page before you plan.',
      },
    ],
    controllo: [
      'List all income for the year, including small amounts.',
      'Check whether you have more than one Unique Certification.',
      'Check the AdE page on who is exempt.',
      'If you have deductible expenses, still consider the 730 even when you are exempt.',
    ],
    link: [
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return)',
        perche: 'To understand how the already completed return works.',
      },
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How IRPEF (Italian personal income tax) is calculated',
        perche: 'To understand what happens to the extra declared income.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — How and when to file a tax return',
        url: 'https://www.agenziaentrate.gov.it/portale/come-e-quando-presentare-la-dichiarazione-dei-redditi15',
        consultato,
      },
    ],
  },
  {
    slug: '730-precompilato',
    sezione: 'tasse',
    titolo: 'The pre-filled Form 730, step by step',
    descrizione: 'Pre-filled Form 730 for 2027: how it works, what it contains, what you can edit and what to prepare while waiting for the official calendar.',
    sommario:
      'Updated for 2027. The Agenzia delle Entrate (Italian tax agency) prepares the return with the data it already has. Your job is to check, not to copy. The 2027 calendar is not published yet.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you understand where the data comes from and which parts you must enter yourself.',
      'It also helps you choose between accepting the form as it is and changing it.',
    ],
    passi: [
      {
        titolo: 'Check the 2027 calendar',
        testo:
          'As of December 22, 2026 the Agenzia delle Entrate (Italian tax agency) has not yet published the 2027 pre-filled calendar. September 30, 2026 was the deadline for 2026: for 2027 check the official page.',
      },
      {
        titolo: 'Open the form and read the data already there',
        testo:
          'The pre-filled form contains income from work, withholdings, deductions and many expenses. They come from the Single Certifications and from communications by banks, pharmacies and other operators.',
      },
      {
        titolo: 'Just add what is missing',
        testo:
          'Check for expenses not covered by automatic data, for example some medical expenses paid without tracking, or rent. If you change the data, the form becomes "modified" and the checks change.',
      },
      {
        titolo: 'Accept, then keep',
        testo:
          'After sending, keep the receipt, the form and the expense documents. You need them if the Agency asks for clarifications in later checks.',
      },
    ],
    tabella: {
      titolo: 'Pre-filled simple and modified',
      colonne: ['Item', 'Accepted without changes', 'Edited by you'],
      righe: [
        ['Data checks', 'Lighter', 'Also checks on the changed data'],
        ['Documents to keep', 'Yes, always', 'Yes, with those for the changes'],
        ['Refund times', 'Usually quicker', 'They may ask for checks'],
      ],
    },
    errori: [
      {
        titolo: 'Accept without reading',
        testo: 'The pre-filled form does not know everything. A missing expense or unreported income stays out.',
      },
      {
        titolo: 'Changing for no reason',
        testo: 'Each change also moves the checks onto data that was already correct.',
      },
      {
        titolo: 'Looking for the deadline here',
        testo: 'Deadlines change every year. As of December 22, 2026 the 2027 calendar is not published yet: check the Agenzia delle Entrate (Italian tax agency) website.',
      },
    ],
    controllo: [
      'Compare your CU (single tax certificate) with the income in the pre-filled form.',
      'Check the expenses you know you made and do not see.',
      'Check the withholding agent shown: decide where the refund goes.',
      'Keep your receipt and documents after sending.',
    ],
    link: [
      {
        href: '/en/tasse/chi-deve-dichiarare/',
        testo: 'Who must file',
        perche: 'To understand whether the return is mandatory in your case.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'The deductions',
        perche: 'To check the part that reduces the tax.',
      },
      {
        href: '/en/tasse/spese-detraibili-730/',
        testo: 'Deductible expenses in 730',
        perche: 'To check limits, deductibles and items to add.',
      },
      {
        href: '/en/tasse/agevolazioni-prima-casa/',
        testo: 'First home benefits',
        perche: 'For reduced taxes when you buy a home.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — The pre-filled tax return (Italian)',
        url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Pre-filled return info, help and calendar (Italian)',
        url: 'https://www.agenziaentrate.gov.it/portale/info-assistenza-e-calendario2',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Form 730 (Italian annual tax return)/2026, instructions',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
    ],
  },
];
