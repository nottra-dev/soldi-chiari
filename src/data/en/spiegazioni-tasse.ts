import type { Spiegazione } from '../tipi';

export const spiegazioniTasse: Record<string, Spiegazione> = {
  'come-si-calcola-irpef': {
    dueRighe:
      'IRPEF (Italian personal income tax) is calculated piece by piece: each income bracket has its own rate, and the lower brackets cost less.',
    paroleSemplici: [
      'Imagine three buckets. In the first you put the first €28,000 of income, in the second up to €50,000, in the third the rest.',
      'On the first bucket you pay 23%. On the second 33%. On the third 43%. You do not pay the top rate on everything.',
      'Example: with €30,000 you pay €6,440 on the first 28,000 and €660 on the extra 2,000. Total €7,100.',
      'Then comes the work deduction: with €30,000 it is worth around €1,736. The tax drops to about €5,364.',
      'The tax calculated this way is paid through your payslip every month. At the end of the year the adjustment corrects any difference.',
    ],
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. It is paid on salary, rent and other income, with tiered rates.',
      },
      {
        termine: 'Bracket',
        spiegazione: 'An income bracket with its tax rate. The high rate applies only to the part above the threshold.',
      },
      {
        termine: 'Rate',
        spiegazione: 'The percentage that applies to a bracket. It is not the average percentage you pay on the total.',
      },
      {
        termine: 'Deduction',
        spiegazione: 'An amount taken off the calculated tax. It reduces your tax, not your income.',
      },
      {
        termine: 'Taxable income',
        spiegazione: 'The portion of income on which the tax is calculated, after contributions and other reductions.',
      },
    ],
    passi: [
      {
        titolo: 'Start with taxable income',
        testo:
          'Take the annual income and subtract the contributions paid. The result is the base on which you calculate the tax.',
      },
      {
        titolo: 'Apply the three brackets',
        testo:
          'Calculate 23% up to €28,000, 33% on the part between €28,000 and €50,000, 43% on the part above.',
      },
      {
        titolo: 'Remove the work deduction',
        testo:
          'The deduction depends on the income bracket. Subtract it from the gross tax and you get the net tax.',
      },
      {
        titolo: 'Add the surcharges',
        testo:
          'The Region and Municipality apply their own income tax. It is added to IRPEF (Italian personal income tax) and appears on the payslip.',
      },
    ],
    controlli: [
      'You applied the rates only to the income portion of each bracket.',
      'You removed contributions before calculating.',
      'You used your bracket deduction.',
      'You added the local surcharges.',
    ],
    quantoCiVuole: [
      'The calculation takes ten minutes with the calculator.',
      'The annual return takes half an hour to an hour, if you have the documents ready.',
      'A calculation error can be worth from a few tens to a few hundred euros.',
    ],
    quandoNo: [
      'You have income from self-employment: the rules and deductions change.',
      'You have rental income: it adds up and can put you in a higher bracket.',
      'You have more than one employer: each applies deductions and the adjustment settles the bill.',
      'You have income that is exempt or taxed at source: it does not all enter the same base.',
    ],
    seSbagli: [
      {
        titolo: 'Apply the top rate to all income',
        testo:
          'You get a huge, wrong tax. Rates apply per piece, not to the total.',
      },
      {
        titolo: 'Forget the surcharges',
        testo:
          'The tax you pay is higher than the calculated one. Region and Municipality add their part.',
      },
      {
        titolo: 'Confuse deduction with deduction from income',
        testo:
          'A deduction lowers the tax; a deduction from income lowers the taxable income. The two are not the same.',
      },
    ],
  },

  addizionali: {
    dueRighe:
      'The surcharges are two local taxes added to income tax: one for the Region, one for the Municipality.',
    paroleSemplici: [
      'The regional surcharge is paid in the region where you have tax residence. Rates change from region to region.',
      'The municipal surcharge is paid in the municipality of residence. Each Municipality sets its own rate, within a legal limit.',
      'Example: with €30,000 of income, in Lombardy the regional surcharge is around €360. The municipal one, at 8 per thousand, another €240.',
      'The two items appear on the payslip together with income tax. They are usually paid in ten or eleven instalments.',
      'If you changed residence during the year, the bill is split between the two Municipalities. It often happens that you see different amounts.',
    ],
    glossario: [
      {
        termine: 'Regional surcharge',
        spiegazione: 'The tax paid to the Region of residence, calculated on total income.',
      },
      {
        termine: 'Municipal surcharge',
        spiegazione: 'The tax paid to the municipality of residence. The rate is set by the Municipality.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. The surcharges are calculated on the same income base.',
      },
      {
        termine: 'Exemption threshold',
        spiegazione: 'The income below which the municipal surcharge is not paid. Every municipality can provide one.',
      },
      {
        termine: 'Tax residence',
        spiegazione: 'The place where you are registered as a resident for tax purposes, usually the home where you normally live.',
      },
      {
        termine: 'F24',
        spiegazione:
          'The form used to pay taxes and contributions. It is used for payments that do not come from the payslip.',
      },
    ],
    passi: [
      {
        titolo: 'Find your region and your municipality',
        testo:
          'Tax residence on 1 January counts. If you moved during the year, the count is split.',
      },
      {
        titolo: 'Look for the rates',
        testo:
          'You can find the regional rates on the Region\'s website. The municipal ones in the Municipality resolution, usually published online.',
      },
      {
        titolo: 'Calculate the two surcharges',
        testo:
          'Multiply the rate by your taxable income. Apply the exemption thresholds, if the Municipality provides them.',
      },
      {
        titolo: 'Check your payslip',
        testo:
          'The surcharges appear as separate deductions. Check that the rate used is the correct one.',
      },
    ],
    controlli: [
      'The residence used is the correct one.',
      'The rates are those of the current year.',
      'Exemption thresholds apply.',
      'The deductions on the payslip have the expected amount.',
    ],
    quantoCiVuole: [
      'The calculation takes ten minutes, with the rates at hand.',
      'Finding the municipal rate requires a search on the Municipality\'s website.',
      'A residence error can be worth a few hundred euros in a year.',
    ],
    quandoNo: [
      'You only have income from a pension or from employed work: the surcharges are still paid, but the calculation is done by the withholding agent.',
      'You changed residence at the end of the year: the Municipality applies the rules for the period.',
      'The Municipality has approved a new rate: until approval, the previous year\'s rate applies.',
      'You have exempt income: it does not enter the surcharge base.',
    ],
    seSbagli: [
      {
        titolo: 'You do not update your residence',
        testo:
          'You pay the surcharge of the wrong municipality. Notify the registry office and your employer of the change.',
      },
      {
        titolo: 'Apply the exemption threshold where it does not exist',
        testo:
          'You pay less than you should and the settlement presents you with the bill. Check your Municipality\'s resolution.',
      },
      {
        titolo: 'Ignore the surcharges in your estimate',
        testo:
          'Hundreds of euros also weigh on annual income. When comparing two salaries they must always be included.',
      },
    ],
  },

  'chi-deve-dichiarare': {
    dueRighe:
      'You must declare income when taxes have not already been paid at source or when you have more than one source of income.',
    paroleSemplici: [
      'If you only have a salary or pension, the return is usually not necessary. Taxes are already withheld by whoever pays you.',
      'It is useful when you have two incomes, rent, self-employment or expenses you want to recover.',
      'Example: you have a salary and rent of €6,000 per year. The rent is not taxed at source, so it must be declared.',
      'It is also useful if you received the social bonus or other exempt sums and need to check the requirements.',
      'If you do not declare, the Agenzia delle Entrate (Italian tax agency) may notice and ask for tax, interest and penalties.',
    ],
    glossario: [
      {
        termine: 'Tax return',
        spiegazione: 'The document with which you tell the Agenzia delle Entrate (Italian tax agency) your income for the year.',
      },
      {
        termine: 'Tax withholding agent',
        spiegazione:
          'Whoever pays your salary or pension and withholds taxes for you. It is the employer or the pension institution.',
      },
      {
        termine: 'Rental income',
        spiegazione: 'The amount you earn by renting a property. It is taxed on the return, not at source.',
      },
      {
        termine: 'VAT number',
        spiegazione: 'The number that identifies those who work on their own. Those who have one usually have to file a return.',
      },
      {
        termine: 'Form 730',
        spiegazione:
          'The simplified form of the return, designed for employees and pensioners.',
      },
      {
        termine: 'Penalty',
        spiegazione: 'The extra amount you pay for an error or delay. It grows if the return is completely missing.',
      },
    ],
    passi: [
      {
        titolo: 'List your income for the year',
        testo:
          'Write down salaries, pensions, rent, odd jobs. If income has not been withheld, it must be declared.',
      },
      {
        titolo: 'Look at the CU (single tax certificate)',
        testo:
          'The CU (single tax certificate) reports salaries and deductions. Compare it with what you actually received.',
      },
      {
        titolo: 'Choose the form',
        testo:
          'The Form 730 (Italian annual tax return) is simpler, but does not cover all cases. If you have a VAT number, you need the full form.',
      },
      {
        titolo: 'Check the deadline',
        testo:
          'The dates change every year. Mark it on your calendar and prepare the documents a month in advance.',
      },
    ],
    controlli: [
      'You listed all incomes, even the small ones.',
      'The CU (single tax certificate) matches the payslips.',
      'You chose the right form for your situation.',
      'You kept receipts for deductible expenses.',
    ],
    quantoCiVuole: [
      'A simple return takes half an hour to an hour.',
      'With a tax assistance centre you usually need an appointment, with a wait of a few weeks.',
      'A late return costs from €25 upwards, and the amount rises with the delay.',
    ],
    quandoNo: [
      'You only have one salary and no expenses to deduct: you usually do not have to file anything.',
      'You only have income taxed at source, with no other items: the return may not be useful.',
      'You are dependent on a family member: the return is filed by the person who supports you.',
      'You have exempt income below the legal thresholds: it does not enter the return.',
    ],
    seSbagli: [
      {
        titolo: 'You do not declare a rent',
        testo:
          'The Agenzia delle Entrate (Italian tax agency) can see it from the registered contract. Tax, interest and penalty arrive.',
      },
      {
        titolo: 'You file late',
        testo:
          'The fine is reduced if you pay immediately and correct it. Waiting for the letter from the Agency makes it grow.',
      },
      {
        titolo: 'You forget a deductible expense',
        testo:
          'You do not risk penalties, but you lose money. You can correct within the deadlines with a supplementary return.',
      },
    ],
  },

  '730-precompilato': {
    dueRighe:
      'Updated for 2027. The Form 730 (Italian annual tax return) is a return already completed by the Agenzia delle Entrate (Italian tax agency). You check it, correct it and send it.',
    paroleSemplici: [
      'As of December 22, 2026 the Agenzia delle Entrate (Italian tax agency) has not yet published the pre-filled calendar for 2027. Drafts of the 730/2027 form are online, but they can change.',
      'The Agenzia delle Entrate (Italian tax agency) prepares the form with the data it receives: salaries, pensions, medical expenses, mortgage interest.',
      'You go in, read it and decide whether to accept or change it. You do not have to copy the numbers the state already has.',
      'Example: the form reports €700 in medical expenses. If you have more, you add them and the tax goes down.',
      'If you accept without changes, the checks on the documents are lighter. If you make changes, you must keep your receipts.',
      'Online filing is free. A tax assistance centre asks for a fee to help you fill it out.',
    ],
    glossario: [
      {
        termine: 'Form 730',
        spiegazione:
          'The Form 730 (Italian annual tax return) already filled in by the Agenzia delle Entrate (Italian tax agency) with the data that banks and employers have sent.',
      },
      {
        termine: 'Tax return',
        spiegazione: 'The document with which you tell the Agenzia delle Entrate (Italian tax agency) your income and expenses.',
      },
      {
        termine: 'Deduction',
        spiegazione: 'The amount that reduces the tax. Medical expenses, for example, are worth 19%.',
      },
      {
        termine: 'Adjustment',
        spiegazione: 'The correction between tax paid and tax due, which arrives in your payslip or pension.',
      },
      {
        termine: 'Online filing',
        spiegazione: 'Sending the return done online, with your digital identity.',
      },
      {
        termine: 'Tax assistance centre',
        spiegazione:
          'An office that helps fill out the return. It is also called CAF (tax assistance centre) and usually asks for a contribution.',
      },
    ],
    passi: [
      {
        titolo: 'Check the 2027 calendar',
        testo:
          'As of December 22, 2026 the pre-filled calendar for 2027 is not published yet. September 30 was the 2026 deadline: do not use those dates for 2027.',
      },
      {
        titolo: 'Log in with your digital identity',
        testo:
          'Open the Agenzia delle Entrate (Italian tax agency) website and log in with the credentials you use for public services.',
      },
      {
        titolo: 'Read the pre-filled data',
        testo:
          'Check income, expenses and deductions. Each item has a source: the bank, the employer, the pharmacist.',
      },
      {
        titolo: 'Edit only if you have the documents',
        testo:
          'If you add an expense, keep the receipt. The changes make audits more likely, not impossible.',
      },
      {
        titolo: 'Send and keep the receipt',
        testo:
          'After sending, download the receipt and the return. They are needed if you must correct or prove the filing.',
      },
    ],
    controlli: [
      'The incomes listed match the payslips.',
      'Medical bills are complete.',
      'Mortgage interest is shown.',
      'You checked the official 2027 calendar.',
      'You have the filing receipt.',
    ],
    quantoCiVuole: [
      'Checking and filing takes from twenty minutes to an hour.',
      'A tax assistance centre usually asks for €30 to €80 for the simple form.',
      'An error corrected within the deadline costs nothing. Afterwards, it may cost a reduced fine.',
    ],
    quandoNo: [
      'You have a VAT number: Form 730 (Italian annual tax return) is not enough, you need the full return.',
      'You have foreign income: the pre-filled form often does not contain it.',
      'You have expenses not communicated by anyone: you must add them yourself, otherwise they are not valid.',
      'You have moved your residence abroad: the rules change.',
    ],
    seSbagli: [
      {
        titolo: 'You accept without checking',
        testo:
          'The data may be incomplete or old. A twenty minute check avoids corrections later.',
      },
      {
        titolo: 'Add expenses without receipts',
        testo:
          'In case of an inspection you cannot prove the expense. Keep the documents for five years.',
      },
      {
        titolo: 'You do not file by the deadline',
        testo:
          'Check the official 2027 dates first. If you file late you may pay a reduced penalty. Waiting for the letter from the Agency costs more.',
      },
    ],
  },
};
