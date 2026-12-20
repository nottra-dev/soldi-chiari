import type { Trucco } from '../tipi';

const consultato = 'December 11, 2026';

export const trucchiTasse: Trucco[] = [
  {
    slug: 'spese-detraibili-dimenticate',
    gruppo: 'tasse',
    titolo: 'Deductions people often forget',
    descrizione: 'Deductible expenses that many people forget in their tax return: glasses, tickets, school fees, medical tests and more. No large expenses. Guida',
    sommario:
      'No large expenses are needed: subscriptions, receipts and talking receipts are enough. Here are the items that are left out of the declaration due to distraction.',
    verificato: 'December 11, 2026',
    cosa: [
      'Many 19% deductions do not come pre-filled: public transport pass, children\'s gym, vet, insurance.',
      'The limits of the rate matter more: above the ceiling the expense does not deduct anything, and below the deductible not even.',
      'From 2025, deductible expenses have an overall ceiling for incomes above €75,000, and are further reduced above €120,000.',
    ],
    regola:
      'The deduction is 19% on the expense, within a limit set for each item (art. 15 TUIR). For healthcare expenses the deductible is €129.11.',
    funziona: [
      'Health expenses deduct 19% on the part that exceeds €129.11, without a general ceiling. The limit of €6,197.48 only concerns the expenses of the family member with an exempt pathology.',
      'Interest on the first home loan: €4,000 of interest, i.e. €760 deduction. Education: €1,000 per pupil from 2025, previously €800. Funeral expenses: €1,550. Veterinarian: €550 with deductible of €129.11.',
      'Sports for children between 5 and 18 years old: €210. Public transport season tickets: €250, i.e. €47.50 deduction. Life or accident insurance: €530. Renovations: 50% on €96,000 for the main home, 36% in other cases.',
      'Above €75,000 of income there is an overall ceiling on expenses: from €7,000 to €14,000 up to €100,000, from €4,000 to €8,000 above. Health expenses and mortgages stipulated until 2024 are excluded (art. 16-ter TUIR).',
      'Above €120,000 the deduction is reduced in proportion to the income and is eliminated at €240,000 (art. 15, paragraph 3-bis, TUIR). Healthcare costs remain outside this reduction.',
    ],
    passi: [
      'Collect receipts: talking receipts for medications and visits, gym invoices and memberships.',
      'Mark each expense with the right item and the ceiling: healthcare, mortgage, education, sports, transportation, insurance.',
      'Check the pre-compiled form: health expenses arrive, many others don\'t.',
      'Add the missing items to the E box, with the correct code.',
      'If the total health expenses exceed €15,493.71, you can split the deduction into four installments.',
      'If you are unsure about the item, ask a CAF (tax assistance centre): a wrong code blocks the deduction.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'A family that adds public transport, children\'s sports and a vet recovers €167.37 per year. With the mortgage you get to €927.37.',
        'These are arithmetic examples on the ceilings: the true deduction depends on the IRPEF (Italian personal income tax) you owe.',
      ],
      tabella: {
        titolo: 'The items that remain outside the precompiled',
        colonne: ['Expense', '2026 limit', 'Maximum deduction'],
        numeriDopoLaPrima: true,
        righe: [
          ['Healthcare costs', '19% over €129.11, without general ceiling', '19% of the expense'],
          ['First home mortgage interest', '4.000 €', '760 €'],
          ['Education, per pupil', '1.000 €', '190 €'],
          ['Funeral expenses', '1.550 €', '294,50 €'],
          ['Veterinarian', '€550, deductible €129.11', '79,97 €'],
          ['Sports for children aged 5-18', '210 €', '39,90 €'],
          ['Public transport passes', '250 €', '47,50 €'],
          ['Life or accident insurance', '530 €', '100,70 €'],
        ],
        nota:
          'Limits for the 2026 declaration, 2025 income. Agenzia delle Entrate (Italian tax agency), instructions 730/2026 and guides on benefits.',
      },
    },
    limiti: [
      'Deductions reduce the tax, they are not refunds: if the IRPEF (Italian personal income tax) is zero, you recover nothing.',
      'For many items a traceable payment is needed: a cash receipt is not enough.',
      'Above €75,000 of income, the overall ceiling cuts expenses that exceed the ceiling.',
      'Above €120,000 the deduction is reduced proportionately and is eliminated at €240,000.',
      'The limits change with the budget law: check the instructions for the year before filling in.',
    ],
    link: [
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'Payroll deductions',
        perche: 'To understand which deductions the employer already applies.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return)',
        perche: 'To check and integrate the data that arrives already compiled.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — instructions 730/2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — guide to healthcare costs 2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Spese_sanitarie.pdf/13188590-40b3-8e92-c766-bbc1f24e1ba7',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — reorganization of deductions',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/it/riordino-detrazioni3',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — interest expense for mortgages, 2026 guidance',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
        consultato,
      },
    ],
  },
  {
    slug: 'conguaglio-irpef-busta-paga',
    gruppo: 'tasse',
    titolo: 'Read the IRPEF adjustment on your payslip',
    descrizione: 'How to read the IRPEF (income tax) adjustment on your payslip, why credits and debits appear in December and what to check. The adjustment. Guida',
    sommario:
      'The adjustment is not an error: it is the employer who closes the tax year. If the number does not add up, it is corrected with the declaration.',
    verificato: 'December 11, 2026',
    cosa: [
      'In December the employer redefines the IRPEF (Italian personal income tax) account for the entire year and debits or reimburses the difference (art. 23, Presidential Decree 600/1973).',
      'The balance takes into account deductions and withholdings month by month: those who have worked only part of the year usually have a refund.',
      'A debt in the envelope is not a fine: it is a tax that has not been withheld during the year.',
    ],
    regola:
      'The withholding agent balances the withholdings for the year with the tax due by 28 February of the following year, or upon termination of the relationship (art. 23, Presidential Decree 600/1973).',
    funziona: [
      'On the pay slip the adjustment appears as “adjustment IRPEF (Italian personal income tax)", with a plus (credit) or minus (debit) sign. With 730 the refund or withholding comes from the first useful salary after delivery, usually from July.',
      'In the 730 settlement statement, the credit is in line 161 and the debit in line 163. Without a substitute, the reimbursement comes from the Agency and the debt is paid with F24 (tax payment form).',
      'Amounts up to €12 cannot be paid or refunded in the envelope.',
      'If the December salary is not enough to cover the debt, the remainder is retained in the following months with interest of 0.50%.',
      'If the employer does not apply the deductions, the end-of-year or end-of-employment adjustment recovers them (art. 23, paragraph 3). If this does not happen, they are included in table E of the declaration.',
    ],
    passi: [
      'Take the December envelope and look for the item “adjustment IRPEF (Italian personal income tax)” or “balance withholding”.',
      'Look at the sign: positive is a refund, negative is a debt. Search for the item among the earnings and deductions.',
      'Compare with the total wages for the year and with the deductions you are entitled to: employment, family members, other deductions.',
      'If the debt seems wrong to you, ask the payroll office for the details of the calculation.',
      'If a deduction is missing, present the 730 or the Income form: the benefit returns as a credit or lower debt.',
      'If the employer has not paid withholdings, keep your pay stubs and ask a CAF (tax assistance centre) or union for assistance.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'The amount depends on your income and deductions: it can be a reimbursement of a few tens of euros or a debt of a few hundred.',
        'A debt adjustment does not mean that you paid too much: it means that less tax was withheld during the year than was due.',
      ],
      daCosa: [
        'By the number of months worked: Those who start mid-year usually get a refund.',
        'From deductions not communicated to the employer.',
        'From other incomes, which raise the effective rate.',
        'From the balance of regional and municipal surcharges.',
      ],
    },
    limiti: [
      'The adjustment does not correct the employer\'s errors: those can be seen in the declaration.',
      'If you change jobs during the year, the new employer does not know your previous income: the balance may be due.',
      'If the relationship has ended, the severance payment closes the accounts: afterwards, the errors are corrected only with the declaration.',
      'The declaration has precise terms: beyond that, there remains the supplementary declaration, with its rules.',
      'It is not consultancy: the calculation of your case must be made on your data.',
    ],
    link: [
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'The adjustment IRPEF (Italian personal income tax), complete guide',
        perche: 'To understand how the adjustment works.',
      },
      {
        href: '/en/trucchi/spese-detraibili-dimenticate/',
        testo: 'Forgotten deductible expenses',
        perche: 'To recover the deductions that the employer did not receive.',
      },
    ],
    fonti: [
      {
        nome: 'Presidential Decree 600/1973 - substitute\'s compensation, art. 23',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1973-09-29;600~art23',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — instructions 730/2026, refunds and withholdings',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — 730 settlement statement',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/it/prospetto-di-liquidazione',
        consultato,
      },
    ],
  },
];
