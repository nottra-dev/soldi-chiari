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
    titolo: 'How IRPEF is calculated in brackets',
    descrizione: 'How IRPEF (Italian personal income tax) is calculated in brackets: 23%, 33% and 43%, deductions and the average rate, with an example.',
    sommario:
      'The IRPEF (Italian personal income tax) is not calculated with a single rate. The income is divided into pieces and each piece has its own rate.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps to understand why a gross increase does not lead to an identical net increase.',
      'It is also used to check the IRPEF (Italian personal income tax) withheld in the pay slip or written in the 730.',
    ],
    passi: [
      {
        titolo: 'Divide your income into brackets',
        testo:
          'Take your taxable income, i.e. gross minus contributions and deductible expenses. The first €28,000 is taxed at 23%, the part between €28,000 and €50,000 at 33%, the part over €50,000 at 43%.',
      },
      {
        titolo: 'Add the tax for each bracket',
        testo:
          'The result is the gross tax. With €30,000 of taxable income: 28,000 × 23% = €6,440, plus 2,000 × 33% = €660. The gross tax is €7,100.',
      },
      {
        titolo: 'Remove the deduction',
        testo:
          'Deductions are subtracted from the gross tax. For an employee the basic deduction is worth €1,955 up to €15,000 of income and then decreases. The difference is the net IRPEF (Italian personal income tax).',
      },
    ],
    widget: 'irpef',
    tabella: {
      titolo: 'Staggers IRPEF (Italian personal income tax) in force from 1 January 2026',
      colonne: ['Income bracket', 'Rate', 'Tax on limit'],
      righe: [
        ['Up to €28,000', '23%', '6.440 €'],
        ['From €28,000 to €50,000', '33%', '€13,700 cumulated to €50,000'],
        ['Over €50,000', '43%', '€13,700 plus 43% on the excess'],
      ],
      nota: 'The second rate fell from 35% to 33% with the 2026 budget law (law no. 199/2025). Source: Agenzia delle Entrate (Italian tax agency), Irpef rates and calculation page, updated on 13 January 2026.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Apply the highest rate to all income',
        testo:
          'The rate of the highest bracket applies only to the part that exceeds the threshold. With €30,000 the average rate is around 23%, not 33%.',
      },
      {
        titolo: 'Calculate the IRPEF (Italian personal income tax) on the gross payroll',
        testo: 'The base is the taxable income, which is lower than the gross one because it takes contributions into account.',
      },
      {
        titolo: 'Forget the additional charges',
        testo: 'Region and municipality add their rates. They are not in IRPEF (Italian personal income tax) and they are not the same throughout Italy.',
      },
    ],
    controllo: [
      'Take the taxable amount from CU (single tax certificate).',
      'Calculate the tax by bracket with the table above.',
      'Subtract the deduction indicated in the CU.',
      'Compare the result with the IRPEF (Italian personal income tax) withheld: if there is a large difference, ask for the detail.',
    ],
    link: [
      {
        href: '/en/tasse/addizionali/',
        testo: 'Regional and municipal surtaxes',
        perche: 'To understand the other side of income taxes.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'The deductions',
        perche: 'To find out how much is deducted from the gross tax.',
      },
    ],
    fonti: [fonteAliquote],
  },
  {
    slug: 'addizionali',
    sezione: 'tasse',
    titolo: 'Regional and municipal surtaxes',
    descrizione: 'What regional and municipal surtaxes are, how they add to IRPEF (income tax), how the exemption thresholds work and where to check.',
    sommario:
      'The IRPEF (Italian personal income tax) is not the only income tax. Region and municipality add a quota, with different rules for each.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It serves to explain the deductions that appear on the pay slip with names such as "regional additional" and "municipal additional".',
      'It also helps to understand why two colleagues with the same salary have different net income.',
    ],
    passi: [
      {
        titolo: 'Understand who decides the rate',
        testo:
          'The regional surcharge is set by each Region. The municipal surtax is set by each municipality, within the limits established by law. There is no single national rate.',
      },
      {
        titolo: 'Find the calculation basis',
        testo:
          'They are calculated on the taxable income, like the IRPEF (Italian personal income tax), but with their own thresholds and brackets. For this reason the amount is not a simple percentage of the salary.',
      },
      {
        titolo: 'Follow the payment',
        testo:
          'The employer retains them during the year and balances them at the end of the year. Those who do not have a tax withholding agent pay them with the declaration, or with the F24 (tax payment form) form.',
      },
    ],
    tabella: {
      titolo: 'The two additions compared',
      colonne: ['I wait', 'Regional surcharge', 'Municipal surcharge'],
      righe: [
        ['Who decides', 'The Region', 'The Municipality'],
        ['Basis of calculation', 'Taxable income', 'Taxable income'],
        ['How to pay', 'Withheld from pay slip', 'Withholding or declaration'],
        ['Where to check', 'Region website', 'Municipality resolution'],
      ],
    },
    errori: [
      {
        titolo: 'Look for a national rate',
        testo: 'It doesn\'t exist. The same person who moves to another municipality may have a different net.',
      },
      {
        titolo: 'Confuse them with IRPEF (Italian personal income tax)',
        testo: 'They are additional taxes, with their own thresholds. They do not add to the IRPEF (Italian personal income tax) rate in a simple way.',
      },
      {
        titolo: 'Do not check the municipality of residence',
        testo: "The municipal surcharge depends on the municipality in which you live on January 1st, not on the one in which you work.",
      },
    ],
    controllo: [
      'Take a pay slip and look for the two items.',
      'Check the rate of your Region on the official website.',
      'Check the resolution of your Municipality for the current year.',
      'Compare the total withheld to your CU taxable income.',
    ],
    link: [
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How is IRPEF (Italian personal income tax) calculated',
        perche: 'To see the tax to which additional taxes are added.',
      },
      {
        href: '/en/tasse/chi-deve-dichiarare/',
        testo: 'Who must declare',
        perche: 'To find out when the additional taxes are paid with the declaration.',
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
    descrizione: 'Who must file an Italian tax return, when no tax is due, and which income types, withholdings and deadlines you should check.',
    sommario:
      'Only one employer and no other income: you often don\'t have to declare. Other times the duty is there, even if the employer has already withheld the taxes.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It is used to understand if you fall within a case of exemption or if you have to present the 730 or the Income form.',
      'It is also useful to know why, despite having only one salary, sometimes it is better to declare anyway.',
    ],
    passi: [
      {
        titolo: 'Look at how much income you have',
        testo:
          'If you have only one income from employment or pension and the employer has applied all deductions, you are often exempt. Two incomes or one additional income changes the rule.',
      },
      {
        titolo: 'Check the cases that oblige',
        testo:
          'For example, those who have income from self-employment not subject to withholding, those who have foreign income, those who have to repay amounts or those who have had multiple single certifications that have not been adjusted, have obligations.',
      },
      {
        titolo: 'Choose the right model',
        testo:
          'The 730 is simpler and also comes via CAF (tax assistance centre) or intermediary. The Income model is used for cases that 730 does not cover, such as certain items VAT (IVA, value added tax) or particular foreign incomes.',
      },
    ],
    tabella: {
      titolo: 'The most frequent situations',
      colonne: ['Situation', 'What to do', 'Why'],
      righe: [
        ['One salary, deductions applied', 'Often exonerated', 'Taxes are already adjusted'],
        ['Two employers in the year', 'Declare', 'Each employer taxed only its share'],
        ['Rental income not taxed at source', 'Declare', 'The withholding tax is missing'],
        ['Self-employment with withholding', 'Check', 'The Income model may be useful'],
        ['Expenses to be deducted', 'Optional but useful', 'Recoveries of unwithheld tax'],
      ],
    },
    errori: [
      {
        titolo: 'Thinking that the employer did everything',
        testo: 'The employer only knows the income you have communicated to him. The others remain out of the equation.',
      },
      {
        titolo: 'Skip the declaration for a small amount',
        testo: 'Even a low income can trigger the obligation. The exemption thresholds have precise conditions.',
      },
      {
        titolo: 'Wait until the last day',
        testo: 'Deadlines change every year. Check the Agenzia delle Entrate (Italian tax agency) page before getting organized.',
      },
    ],
    controllo: [
      'List all income for the year, including small ones.',
      'Check if you have multiple Unique Certifications.',
      'Check the AdE page on who is exempt.',
      'If you have deductible expenses, still consider the 730 even when you are exempt.',
    ],
    link: [
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return)',
        perche: 'To understand how the already completed declaration works.',
      },
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How is IRPEF (Italian personal income tax) calculated',
        perche: 'To understand what happens to the additional declared income.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — How and when to submit the tax return',
        url: 'https://www.agenziaentrate.gov.it/portale/come-e-quando-presentare-la-dichiarazione-dei-redditi15',
        consultato,
      },
    ],
  },
  {
    slug: '730-precompilato',
    sezione: 'tasse',
    titolo: 'The pre-filled Form 730, step by step',
    descrizione: 'How the pre-filled Form 730 (Italian tax return) works, how to accept or edit it, the deadlines and what to check before you send it.',
    sommario:
      'The Agenzia delle Entrate (Italian tax agency) prepares the declaration with the data it already has. Your job is to check, not copy.',
    minuti: 3,
    aggiornato: 'December 10, 2026',
    aCosaServe: [
      'It helps you understand where the data comes from and which ones you need to enter.',
      'It also serves to choose between accepting the model as it is and modifying it.',
    ],
    passi: [
      {
        titolo: 'Open the model and read the data already present',
        testo:
          'The pre-compiled form contains income from work, withholdings, deductions and many expenses. They come from the Single Certifications and communications from banks, pharmacies and other operators.',
      },
      {
        titolo: 'Just add what\'s missing',
        testo:
          'Check for expenses not covered by automatic data, for example some medical expenses paid without tracking or rent. If you change the data, the model becomes “modified” and the controls change.',
      },
      {
        titolo: 'Accept, then keep',
        testo:
          'After sending, keep the receipt, form and expense documents. You need them if the Agency asks for clarifications in subsequent checks.',
      },
    ],
    tabella: {
      titolo: 'Precompiled simple and modified',
      colonne: ['I wait', 'Accepted without modification', 'Edited by you'],
      righe: [
        ['Data controls', 'Lighter', 'Also checks on modified data'],
        ['Documents to keep', 'Yes, always', 'Yes, with those of the modifications'],
        ['Refund times', 'Usually quicker', 'They can request verifications'],
      ],
    },
    errori: [
      {
        titolo: 'Accept without reading',
        testo: 'The precompiled does not know everything. A missing expense or unreported income is left out.',
      },
      {
        titolo: 'Changing for no reason',
        testo: 'Each change also moves the controls to data that was already correct.',
      },
      {
        titolo: 'Look for the expiration date here',
        testo: 'Deadlines change every year. Check the official Agenzia delle Entrate (Italian tax agency) calendar.',
      },
    ],
    controllo: [
      'Compare the CU (single tax certificate) with the income in the pre-compiled form.',
      'Check the expenses you know you\'ve made and don\'t see.',
      'Check the indicated withholding agent: decide where the refund arrives.',
      'Keep your receipt and documents after sending.',
    ],
    link: [
      {
        href: '/en/tasse/chi-deve-dichiarare/',
        testo: 'Who must declare',
        perche: 'To understand if the declaration is mandatory in your case.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'The deductions',
        perche: 'To control the part that reduces the tax.',
      },
      {
        href: '/en/tasse/spese-detraibili-730/',
        testo: 'Deductible expenses in 730',
        perche: 'To check limits, deductibles and items to add.',
      },
      {
        href: '/en/tasse/agevolazioni-prima-casa/',
        testo: 'First home benefits',
        perche: 'For reduced taxes when you buy the house.',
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
];
