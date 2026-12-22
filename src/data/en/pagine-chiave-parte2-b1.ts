import type { PaginaChiave } from '../tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2B1: Record<string, PaginaChiave> = {
  'spese-detraibili-730': {
    inBreve: {
      lead:
        'Deductible expenses lower your IRPEF (Italian personal income tax) and are almost always worth 19%. Each item has a threshold or a ceiling: only the eligible part counts.',
      punti: [
        'A deduction is not a refund: it lowers the tax you owe the state.',
        'For healthcare costs you deduct 19% only on the part above €129.11.',
        'Above €75,000 of total income some deductions have an overall ceiling; above €120,000 the deduction is reduced proportionately.',
      ],
    },
    aChiServe: [
      'People filing Form 730 who want to check the expenses already in the pre-filled return.',
      'People with receipts, invoices and payment records for healthcare, mortgage, school, sport or public transport.',
    ],
    aChiNo: [
      'People without enough IRPEF to use the deduction: the excess does not become a refund.',
      'People who want to deduct expenses paid for a non-dependent relative or paid in another year.',
    ],
    esempio: {
      titolo: 'An example with numbers',
      righe: [
        'Healthcare costs: €1,129.11, that is €1,000 above the €129.11 threshold. Deduction: €190.',
        'First-home mortgage interest: €3,000. Deduction: €570.',
        'Sport for a 10-year-old child: €210. Deduction: €39.90.',
      ],
      totale: 'Total deduction: €799.90.',
      nota: 'The 19% applies only to the eligible part. If your tax is lower, you may not use the whole deduction.',
    },
    dati: {
      titolo: 'Main limits and amounts in Form 730/2026',
      colonne: ['Item', 'Base for the sum', 'Deduction or limit'],
      righe: [
        ['Healthcare costs', 'Amount above €129.11', '19%'],
        ['First-home mortgage interest', 'Up to €4,000', '19%, that is up to €760'],
        ['School costs', 'Up to €1,000 per student', '19%, that is up to €190'],
        ['Sport for children aged 5-18', 'Up to €210 per child', '19%, that is up to €39.90'],
        ['Public transport', 'Up to €250', '19%, that is up to €47.50'],
      ],
      nota: 'Amounts from the Form 730/2026 instructions (updated 28 May 2026) and Agenzia delle Entrate pages updated 24 June 2026.',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Form 730/2026, instructions',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'What is the difference between a deduction and an allowance?',
        risposta:
          'A deduction lowers the tax already worked out. An allowance lowers the income the tax is worked out on. That is why an allowance is worth more to people on a higher tax rate.',
      },
      {
        domanda: 'Are all healthcare costs deductible?',
        risposta:
          'No. You deduct 19% only on the part above €129.11 a year. The threshold applies once, to the total healthcare costs.',
      },
      {
        domanda: 'What changes above €75,000 of income?',
        risposta:
          'Above €75,000 of total income some deductions have an overall ceiling. The ceiling depends on income and dependent children. Above €120,000 the deduction is reduced proportionately.',
      },
      {
        domanda: 'Do I need to keep the receipt?',
        risposta:
          'Yes. Keep receipts, invoices and proof of payment. You need the papers if Agenzia delle Entrate checks your return.',
      },
      {
        domanda: 'Can I deduct my children’s expenses?',
        risposta:
          'Yes, if the children are dependants and the costs meet the limits. Children’s healthcare costs add to the family total and the threshold applies to the total.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'See the year’s mortgage interest to work out the 19% deduction.',
    },
  },

  'agevolazioni-prima-casa': {
    inBreve: {
      lead:
        'With first-home rules the registration tax falls from 9% to 2% of the cadastral value. Buying from a company with VAT means 4%.',
      punti: [
        'You need residence in the town (or a move within 18 months) and no other home bought with the same benefits.',
        'Allowed categories run from A/2 to A/7, plus A/11, F/2 and F/3; A/1, A/8 and A/9 are excluded.',
        'Under-36 benefits do not appear active for 2026 deeds on the updated tax agency pages.',
      ],
    },
    aChiServe: [
      'People buying a home as their main home who have no other property bought with the benefits.',
      'People buying from a private seller or a company who want to know the taxes in advance.',
    ],
    aChiNo: [
      'People buying an A/1, A/8 or A/9 home: as a rule they do not get the benefits.',
      'People who do not move in within 18 months or do not sell their old home within the set time.',
    ],
    esempio: {
      titolo: 'An example with numbers',
      righe: [
        'Home from a private seller, cadastral value €100,000: 2% registration tax, that is €2,000.',
        'Mortgage tax €50 and land registry tax €50.',
        'From a company with VAT, on a price of €100,000: 4% VAT (€4,000) plus three fixed taxes of €200 each.',
      ],
      totale: 'Total from a private seller: €2,100. Total from a company with VAT: €4,600.',
      nota: 'Notary and mortgage costs are extra. With standard taxes, a €150,000 home would pay €13,500 registration tax against €3,000 with the benefit: €10,500 saved.',
    },
    dati: {
      titolo: 'First home: rules and numbers',
      colonne: ['Item', 'Rule', 'Detail'],
      righe: [
        ['Registration tax from a private seller', '2% of cadastral value', '€2,000 on €100,000 cadastral value'],
        ['Fixed taxes from a private seller', 'Mortgage tax €50, land registry tax €50', 'Total €2,100 on €100,000'],
        ['Buying from a company with VAT', '4% VAT on the price', '€4,000 VAT on €100,000'],
        ['Fixed taxes from a company with VAT', 'Registration, mortgage and land registry: €200 each', 'Total €4,600 on €100,000'],
        ['Under 36', 'Not active for 2026 deeds on the updated agency pages', 'Check with the notary'],
      ],
      nota: 'Examples without notary and mortgage costs. Sources: Agenzia delle Entrate pages on the first-home benefit updated 29 May 2026 and the guide L’acquisto della casa: le imposte e le agevolazioni fiscali (October 2025).',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — First-home purchase benefit: What it is',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/infogen-agevolazioni-acquisto-prima-casa-cittadini',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'Do under-36 buyers still get the benefits in 2026?',
        risposta:
          'According to the updated agency pages, under-36 tax benefits do not appear active for 2026 deeds. Before buying, ask the notary and check any new rules.',
      },
      {
        domanda: 'How much registration tax do I pay when buying from a private seller?',
        risposta:
          'You pay 2% of the cadastral value. Add €50 of mortgage tax and €50 of land registry tax. Notary costs are extra.',
      },
      {
        domanda: 'Must I move in straight away?',
        risposta:
          'No, if the home is in a town other than the one where you live. You must move in within 18 months of buying. The home is fine if it is in the town where you work.',
      },
      {
        domanda: 'What if I buy a second home in the same town?',
        risposta:
          'If the old home was not bought with the benefits, you must sell it before buying in the same town. If you bought it with the benefits, you have 2 years from the new purchase to sell.',
      },
      {
        domanda: 'Do garages and cellars get the same benefit?',
        risposta:
          'Yes, for C/2, C/6 and C/7, one per category, the same reduced taxes apply. Other outbuildings follow the standard taxes.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'See the payment and interest on your first-home mortgage.',
    },
  },

  'addizionali': {
    inBreve: {
      lead:
        'Local surtaxes are two local taxes added to IRPEF (personal income tax): one for the region and one for the municipality.',
      punti: [
        'The regional surtax is paid in the region of tax residence; the municipal one in your town.',
        'Each region and each town sets its own rate, within the limits of the law.',
        'Usually both are withheld from your payslip in ten or eleven monthly payments.',
      ],
    },
    aChiServe: [
      'Employees and pensioners: surtaxes appear on the payslip or pension payment.',
      'People who changed town during the year and want to know why the deduction changed.',
    ],
    aChiNo: [
      'People who think one employer means no surtaxes: they are still due, but the employer works them out.',
      'People with exempt income: it does not enter the surtax base.',
    ],
    esempio: {
      titolo: 'An example with numbers',
      righe: [
        'Taxable income: €25,000.',
        'Regional surtax at 1.23%: €307.50.',
        'Municipal surtax at 0.8%: €200.',
      ],
      totale: 'Total: about €508 a year.',
      nota: 'On €30,000 of income, in Lombardy the regional surtax is about €360; the municipal one at 8 per thousand adds another €240.',
    },
    dati: {
      titolo: 'The two surtaxes compared',
      colonne: ['Aspect', 'Regional surtax', 'Municipal surtax'],
      righe: [
        ['Who sets it', 'The region', 'The municipality'],
        ['Base for the sum', 'Taxable income', 'Taxable income'],
        ['How you pay it', 'Withheld from your payslip', 'Withheld or in the tax return'],
        ['Where to check', 'Regional website', 'Town council resolution'],
      ],
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — How to pay IRPEF, regional and municipal surtaxes',
        url: 'https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef15',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How are regional and municipal surtaxes worked out?',
        risposta:
          'You multiply the rate by your taxable income. The region sets the regional rate and the town sets the municipal one. If the town has an exemption threshold, that applies.',
      },
      {
        domanda: 'Who pays regional and municipal surtaxes?',
        risposta:
          'Anyone with taxable income. If you only have a pension or employment income, the surtaxes are still due, but your employer or pension body works them out.',
      },
      {
        domanda: 'How much are the surtaxes on €25,000 of income?',
        risposta:
          'In the example: regional surtax at 1.23%, that is €307.50, and municipal surtax at 0.8%, that is €200. About €508 a year in all.',
      },
      {
        domanda: 'Where do I find the municipal surtax rate?',
        risposta:
          'In your town’s resolution, usually published online. If the town has passed a new rate, the previous year’s rate applies until the new one is approved.',
      },
      {
        domanda: 'What happens if I change town during the year?',
        risposta:
          'The tax is split between the two towns. The date of the move counts for tax residence: it is common to see different amounts on your payslip.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/stipendio-netto/',
      nome: 'Net salary calculator',
      perche: 'See contributions, taxes and surtaxes item by item.',
    },
  },

  'isee': {
    inBreve: {
      lead:
        'ISEE (means-tested income indicator) is a number that shows how much your household weighs for benefits. It adds income and assets, then divides by the equivalence scale.',
      punti: [
        'More people in the household: ISEE goes down, because the same money is split among more people.',
        'Assets count for 20%; the home you live in does not count below €52,500.',
        'The income that counts is from two years earlier; the estimate does not replace the DSU.',
      ],
    },
    aChiServe: [
      'People applying for the single allowance, nursery bonus, school meals, fees or energy benefits.',
      'People who want to see how ISEE changes with income, assets and household size.',
    ],
    aChiNo: [
      'People who need the official certificate: only the DSU processed by INPS gives a valid ISEE.',
      'People with self-employment income, family members in care homes or children in foster care: the estimate can be far off.',
    ],
    esempio: {
      titolo: 'A full example',
      righe: [
        'Work income: €28,000. Bank accounts: €8,000.',
        'Three people, renting at €7,200 a year. Net income: €28,000 − €3,000 − €7,000 = €18,000.',
        'Net assets: €8,000 − €10,000, so €0. ISE: €18,000. Scale: 2.04.',
      ],
      totale: 'Estimated ISEE: €8,823.53.',
      nota: 'It is an estimate based on Prime Ministerial Decree 159/2013. Only INPS gives the official value when it processes the DSU.',
    },
    dati: {
      titolo: 'The rules of the sum',
      colonne: ['Item', 'Rule', 'Example or threshold'],
      righe: [
        ['Work income', 'Take off 20%, up to €3,000', 'Maximum allowance €3,000'],
        ['Pension', 'Take off 20%, up to €1,000', 'Alternative to the work allowance'],
        ['Rent', 'Take off up to €7,000, plus €500 for each child after the second', 'Example: €7,200 declared, €7,000 taken off'],
        ['Savings and investments', 'Allowance €6,000, plus €2,000 for each member after the first up to €10,000', 'Another €1,000 for each child after the second'],
        ['Owned home', 'Does not count below €52,500, plus €2,500 for each child after the second', 'Above the threshold two thirds of the excess count'],
      ],
      nota: 'Equivalence scale: 1 for one person, 1.57 for two, 2.04 for three, 2.46 for four, 2.85 for five. It rises by 0.35 for each person after the fifth.',
      fonte: {
        nome: 'Prime Ministerial Decree 5 December 2013, n. 159 — ISEE rules (art. 4 and art. 5)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.del.consiglio.dei.ministri:2013-12-05;159',
        verificato: 'December 11, 2026',
      },
    },
    faq: [
      {
        domanda: 'Is the number I see my real ISEE?',
        risposta:
          'No, it is an estimate. The official ISEE comes only from the DSU processed by INPS, which checks the data with Agenzia delle Entrate and INPS and applies all the rules for your case. For simple households the typical gap is a few hundred euros. It can be much larger with self-employment income, people in care homes or children in foster care.',
      },
      {
        domanda: 'Why does ISEE go down with more people in the household?',
        risposta:
          'Because the sum is divided by the equivalence scale. It is 1 for one person, 1.57 for two, 2.04 for three, 2.46 for four and 2.85 for five. It rises by 0.35 for each person after the fifth. The same income divided by a larger number gives a lower value.',
      },
      {
        domanda: 'How much does the bank account count?',
        risposta:
          'Little, but it counts. Assets count for 20% in the sum and the first €6,000 is exempt, with €2,000 more for each member after the first up to €10,000. One hundred euros more on the account raises the sum by €20, which divided by the scale is about ten euros of ISEE: with three people, about €10.',
      },
      {
        domanda: 'Does an owned home enter the sum?',
        risposta:
          'Yes, but with a high threshold. If you live in it, the value for IMU tax purposes does not count below €52,500. The threshold rises by €2,500 for each child after the second. Above the threshold only two thirds of the excess count. The mortgage left is taken off first. Watch out: from 1 January 2026 there is a separate ISEE for five benefits, with a home threshold of €91,500, or €120,000 in capitals of metropolitan cities. This calculator estimates the standard ISEE.',
      },
      {
        domanda: 'Which income do I enter?',
        risposta:
          'The income from two years before the DSU date, before tax: salaries and similar, pensions, self-employment, rent, maintenance and other exempt income. Here you put it in three groups: employment, pension, other income.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/isee/',
      nome: 'ISEE calculator',
      perche: 'Enter income, assets and household size and see an estimate.',
    },
  },

  'rata-mutuo': {
    inBreve: {
      lead:
        'The mortgage payment depends on three numbers: how much you borrow, for how many years and at what rate. The term changes the cost more than you think.',
      punti: [
        'Each month you pay capital and interest: at the start interest weighs a lot, at the end almost nothing.',
        'Fees, insurance, taxes and notary are extra: to compare two offers look at the APR (TAEG).',
        'First-home mortgage interest is 19% deductible, on up to €4,000 a year.',
      ],
    },
    aChiServe: [
      'People thinking about a mortgage who want to see how much the payment weighs and what the interest costs.',
      'People comparing different terms and rates or working out the net payment with the 19% deduction.',
    ],
    aChiNo: [
      'People looking for a bank offer: this is a simulation, not a quote.',
      'People with a variable rate: the calculator keeps the rate fixed for all the years.',
    ],
    esempio: {
      titolo: 'An example with numbers',
      righe: [
        'Mortgage of €150,000 over 30 years at 3%.',
        'Monthly rate 0.25%, 360 payments. Payment: €632.41.',
        'Total interest: €77,666. Total cost: €227,666.',
      ],
      totale: 'Monthly payment: €632.41.',
      nota: 'On €1,900 net a month, €632 is about a third of your pay. Fees, insurance, taxes and notary are extra.',
    },
    dati: {
      titolo: 'The mortgage in numbers',
      colonne: ['Item', 'How it is worked out', 'Result'],
      righe: [
        ['Loan amount', 'The sum you ask the bank for', '€150,000'],
        ['Term and rate', '30 years at 3% a year', '360 payments, monthly rate 0.25%'],
        ['Monthly payment', 'Fixed-installment amortisation', '€632.41'],
        ['Total interest', 'Payment × number of payments − amount', '€77,666'],
        ['Total mortgage cost', 'Amount + total interest', '€227,666'],
      ],
      nota: 'Investigation fees, appraisal, insurance, replacement tax and notary are not in the sum.',
      fonte: {
        nome: 'Bank of Italy — The mortgage loan in plain words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        verificato: 'December 11, 2026',
      },
    },
    faq: [
      {
        domanda: 'What kind of amortisation does the calculator use?',
        risposta:
          'It uses fixed-installment amortisation: the payment stays the same, the interest share falls each month and the capital share rises. It is the most common method for fixed-rate mortgages in Italy.',
      },
      {
        domanda: 'Is the variable-rate simulation reliable?',
        risposta:
          'No, it is a simulation. With a variable rate the calculator uses the same rate for all the years, as if it never moved. A real mortgage changes with the reference index: use the calculator to see what happens if the rate rises or falls by one or two points.',
      },
      {
        domanda: 'Does the payment include all mortgage costs?',
        risposta:
          'No. Investigation fees, appraisal, insurance, replacement tax and notary costs are extra. That is why the real cost of credit, the APR (TAEG), is higher than the sum of the payments.',
      },
      {
        domanda: 'What is the net payment with the deduction?',
        risposta:
          'It is the payment minus the first-year tax saving. First-home mortgage interest is 19% deductible, on up to €4,000 of interest a year: here the benefit is divided by 12 and taken off the payment. It applies only if you qualify and have enough IRPEF.',
      },
      {
        domanda: 'How much of my pay can the payment take?',
        risposta:
          'No law sets a percentage. Banks assess whether you can carry the debt: a payment within a third of your net pay is a common rule of thumb, not a legal limit. Above that, there is less room for unexpected costs.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'Simulate the payment, total interest and share of your pay.',
    },
  },
};
