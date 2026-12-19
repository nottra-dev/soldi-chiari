import type { Spiegazione } from '../tipi';

export const spiegazioniTasse: Record<string, Spiegazione> = {
  'come-si-calcola-irpef': {
    dueRighe:
      'The IRPEF (Italian personal income tax) is calculated piecemeal: each income bracket has its own rate, and the lower brackets cost less.',
    paroleSemplici: [
      'Imagine three buckets. In the first you put the first €28,000 of income, in the second up to €50,000, in the third the rest.',
      'On the first bucket you pay 23%. On the second 33%. On the third 43%. You don\'t pay the highest rate on everything.',
      'Example: with €30,000 you pay €6,440 on the first 28,000 and €660 on the additional 2,000. Total €7,100.',
      'Then comes the work deduction: with €30,000 it is worth around €1,736. The tax drops to approximately €5,364.',
      'The tax thus calculated is paid into the paycheck every month. At the end of the year the adjustment corrects the discrepancies.',
    ],
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. It is paid on salary, rent and other income, with tiered rates.',
      },
      {
        termine: 'Echelon',
        spiegazione: 'An income bracket with its tax rate. The high rate applies only to the part above the threshold.',
      },
      {
        termine: 'Rate',
        spiegazione: 'The percentage that applies to a bracket. It is not the average percentage you pay on the total.',
      },
      {
        termine: 'Deduction',
        spiegazione: 'An amount that is deducted from the calculated tax. It reduces your tax, not your income.',
      },
      {
        termine: 'Taxable',
        spiegazione: 'The portion of income on which the tax is calculated, after contributions and other reductions.',
      },
    ],
    passi: [
      {
        titolo: 'Start with taxable income',
        testo:
          'Take the annual income and subtract the contributions paid. The result is the basis on which you calculate the tax.',
      },
      {
        titolo: 'Apply the three brackets',
        testo:
          'Calculate 23% up to €28,000, 33% on the part between €28,000 and €50,000, 43% on the part above.',
      },
      {
        titolo: 'Remove the work deduction',
        testo:
          'The deduction depends on the income bracket. Subtract it from the gross tax and get the net tax.',
      },
      {
        titolo: 'Add the additional ones',
        testo:
          'The Region and Municipality apply their own income tax. It is added to the IRPEF (Italian personal income tax) and appears on the pay slip.',
      },
    ],
    controlli: [
      'You applied the rates only to the income portion of each bracket.',
      'You removed contributions before calculating.',
      'You used your bracket deduction.',
      'You have added local additional charges.',
    ],
    quantoCiVuole: [
      'The calculation takes ten minutes with the calculator.',
      'The annual return takes half an hour to an hour, if you have the documents ready.',
      'A calculation error can be worth from a few tens to a few hundred euros.',
    ],
    quandoNo: [
      'You have income from self-employment: the rules and deductions change.',
      'You have rental income – it adds up and can put you in a higher bracket.',
      'You have multiple employers: each applies deductions and the adjustment settles the bill.',
      'You have income that is exempt or taxed at source: it doesn\'t all come into the same base.',
    ],
    seSbagli: [
      {
        titolo: 'Apply the highest rate to all income',
        testo:
          'You get a huge, wrong tax. Rates apply per piece, not the total.',
      },
      {
        titolo: 'Forget the additional charges',
        testo:
          'The tax you pay is higher than the calculated one. Region and Municipality add their part.',
      },
      {
        titolo: 'Confuse deduction and deduction',
        testo:
          'The deduction reduces the tax, the deduction reduces the income. The two things are not equal.',
      },
    ],
  },

  addizionali: {
    dueRighe:
      'The additional taxes are two local taxes that are added to the income tax: one for the Region, one for the Municipality.',
    paroleSemplici: [
      'The regional surcharge is paid in the region where you have tax residence. Rates change from region to region.',
      'The municipal surcharge is paid in the municipality of residence. Each Municipality decides its own rate, within a legal limit.',
      'Example: with €30,000 of income, in Lombardy the regional surtax is around €360. The municipal one, at 8 per thousand, another €240.',
      'The two items appear on the pay slip together with the income tax. They are usually paid in ten or eleven installments.',
      'If you have changed residence during the year, the bill is divided between the two Municipalities. It often happens that you see different amounts.',
    ],
    glossario: [
      {
        termine: 'Regional surcharge',
        spiegazione: 'The tax that is paid to the Region of residence, calculated on the total income.',
      },
      {
        termine: 'Municipal surcharge',
        spiegazione: 'The tax that is paid to the municipality of residence. The rate is decided by the Municipality.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. The additional charges are calculated on the same income basis.',
      },
      {
        termine: 'Exemption threshold',
        spiegazione: 'The income below which the municipal surtax is not paid. Every municipality can provide it.',
      },
      {
        termine: 'Tax residency',
        spiegazione: 'The place where you are registered as a resident for tax purposes, usually the house where you usually live.',
      },
      {
        termine: 'F24',
        spiegazione:
          'The form with which taxes and contributions are paid. It is used for payments that do not come from the pay slip.',
      },
    ],
    passi: [
      {
        titolo: 'Find your region and your municipality',
        testo:
          'Tax residency on January 1st counts. If you moved during the year, the count is divided.',
      },
      {
        titolo: 'Look for rates',
        testo:
          'You can find the regional rates on the Region\'s website. Municipal ones in the Municipality resolution, usually published online.',
      },
      {
        titolo: 'Calculate the two additions',
        testo:
          'Multiply the rate by your taxable income. Apply the exemption thresholds, if the Municipality provides them.',
      },
      {
        titolo: 'Check your pay slip',
        testo:
          'The additional charges appear as separate deductions. Check that the rate used is the correct one.',
      },
    ],
    controlli: [
      'The residence used is the correct one.',
      'The rates are those of the current year.',
      'Exemption thresholds apply.',
      'The deductions in the envelope have the expected amount.',
    ],
    quantoCiVuole: [
      'The calculation takes ten minutes, with the rates at hand.',
      'Finding the municipal rate requires a search on the Municipality\'s website.',
      'A residence error can be worth a few hundred euros in a year.',
    ],
    quandoNo: [
      'You only have income from a pension or from employed work: the additional payments are still paid, but the calculation is done by the substitute.',
      'You changed residence at the end of the year: the Municipality applies the rules of the period.',
      'The Municipality has approved a new rate: until approval, the one from the previous year applies.',
      'You have exempt income: it does not enter the additional tax base.',
    ],
    seSbagli: [
      {
        titolo: 'You do not update the residence',
        testo:
          'You pay the surcharge of the wrong municipality. Notify the registry office and the employer of the change.',
      },
      {
        titolo: 'Apply the exemption threshold where it does not exist',
        testo:
          'You pay less than you should and the balance presents you with the bill. Check the resolution of your Municipality.',
      },
      {
        titolo: 'Ignore the additional charges in the estimate',
        testo:
          'Hundreds of euros also weigh on the annual income. When comparing two salaries they must always be included.',
      },
    ],
  },

  'chi-deve-dichiarare': {
    dueRighe:
      'You must declare income when taxes have not already been paid at source or when you have multiple sources of income.',
    paroleSemplici: [
      'If you only have a salary or pension, the declaration is usually not necessary. Taxes are already withheld by those who pay you.',
      'It is useful when you have two incomes, rent, self-employment or expenses you want to recover.',
      'Example: you have a salary and rent of €6,000 per year. The rent is not taxed at source, so it must be declared.',
      'It is also useful if you have received the social bonus or other exempt sums and need to check the requirements.',
      'If you do not declare, the Agenzia delle Entrate (Italian tax agency) may notice this and ask for tax, interest and penalties.',
    ],
    glossario: [
      {
        termine: 'Declaration',
        spiegazione: 'The document with which you communicate your income for the year to the Agenzia delle Entrate (Italian tax agency).',
      },
      {
        termine: 'Tax withholding agent',
        spiegazione:
          'Who pays your salary or pension and withholds taxes for you. It is the employer or the pension institution.',
      },
      {
        termine: 'Rental income',
        spiegazione: 'The amount you earn by renting a property. It is taxed on return, not at source.',
      },
      {
        termine: 'Match VAT',
        spiegazione: 'The number that identifies those who work on their own. Those who have it usually have to declare.',
      },
      {
        termine: 'Form 730',
        spiegazione:
          'The simplified form of the declaration, designed for employees and pensioners.',
      },
      {
        termine: 'Sanction',
        spiegazione: 'The extra amount you pay for an error or delay. It grows if the declaration is completely missing.',
      },
    ],
    passi: [
      {
        titolo: 'List your income for the year',
        testo:
          'Write salaries, pensions, rent, odd jobs. If income has not been withheld, it must be declared.',
      },
      {
        titolo: 'Look at the CU (single tax certificate)',
        testo:
          'The CU (single tax certificate) reports salaries and deductions. Compare it with what you actually received.',
      },
      {
        titolo: 'Choose the model',
        testo:
          'The Form 730 (Italian annual tax return) is simpler, but does not cover all cases. If you have match VAT (IVA, value added tax), you need the complete model.',
      },
      {
        titolo: 'Check the expiration',
        testo:
          'The dates change every year. Mark it on your calendar and prepare the documents a month in advance.',
      },
    ],
    controlli: [
      'You listed all the incomes, even the small ones.',
      'The CU (single tax certificate) corresponds to the pay slips.',
      'You\'ve chosen the right model for your situation.',
      'You have kept receipts for deductible expenses.',
    ],
    quantoCiVuole: [
      'A simple statement takes half an hour to an hour.',
      'With a tax assistance center you usually need an appointment, with a wait of a few weeks.',
      'A late declaration costs from €25 upwards, and the amount increases with the delay.',
    ],
    quandoNo: [
      'You only have one salary and no expenses to deduct: you usually don\'t have to declare anything.',
      'You only have income taxed at source, without other items: the declaration may not be useful.',
      'You are dependent on a family member: the declaration is made by the person who supports you.',
      'You have exempt income below the legal thresholds: they do not enter the declaration.',
    ],
    seSbagli: [
      {
        titolo: 'You do not declare a rent',
        testo:
          'The Agenzia delle Entrate (Italian tax agency) can be seen from the registered contract. Tax, interest and penalty arrive.',
      },
      {
        titolo: 'You declare late',
        testo:
          'The fine is reduced if you pay immediately and correct it. Waiting for the letter makes it grow.',
      },
      {
        titolo: 'You forget a deductible expense',
        testo:
          'You don\'t risk penalties, but you lose money. You can correct within the deadlines with a supplementary declaration.',
      },
    ],
  },

  '730-precompilato': {
    dueRighe:
      'The Form 730 (Italian annual tax return) is a declaration already completed by the Agenzia delle Entrate (Italian tax agency). You check it, correct it and send it.',
    paroleSemplici: [
      'The Agenzia delle Entrate (Italian tax agency) prepares the model with the data it receives: salaries, pensions, medical expenses, mortgage interest.',
      'You enter, read and decide whether to accept or modify. You don\'t have to copy the numbers the state already has.',
      'Example: the model reports €700 in medical expenses. If you have more, you add them and the tax goes down.',
      'If you accept without modifications, the controls on the documents are lighter. If you make changes, you must keep your receipts.',
      'Online submission is free. A tax assistance center asks for a fee to help you fill it out.',
    ],
    glossario: [
      {
        termine: 'Form 730',
        spiegazione:
          'The Form 730 (Italian annual tax return) already filled in by Agenzia delle Entrate (Italian tax agency) with the data that the banks and employers have sent you.',
      },
      {
        termine: 'Declaration',
        spiegazione: 'The document with which you communicate your income and expenses to the Agenzia delle Entrate (Italian tax agency).',
      },
      {
        termine: 'Deduction',
        spiegazione: 'The amount that reduces the tax. Medical expenses, for example, are worth 19%.',
      },
      {
        termine: 'Adjustment',
        spiegazione: 'The correction between tax paid and tax due, which arrives in the envelope or in the pension.',
      },
      {
        termine: 'Electronic dispatch',
        spiegazione: 'Sending the declaration done online, with your digital identity.',
      },
      {
        termine: 'Tax assistance center',
        spiegazione:
          'An office that helps fill out the declaration. It is also called CAF (tax assistance centre) and usually asks for a contribution.',
      },
    ],
    passi: [
      {
        titolo: 'Log in with your digital identity',
        testo:
          'Open the Agenzia delle Entrate (Italian tax agency) website and log in with the credentials you use for public services.',
      },
      {
        titolo: 'Read the pre-populated data',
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
          'After sending, download the receipt and declaration. They are needed if you need to correct or demonstrate the sending.',
      },
    ],
    controlli: [
      'The incomes listed correspond to the pay slips.',
      'Medical bills are complete.',
      'The mortgage interest is indicated.',
      'You have the receipt of the shipment.',
    ],
    quantoCiVuole: [
      'Checking and submitting takes anywhere from twenty minutes to an hour.',
      'A tax assistance center usually asks for €30 to €80 for the simple model.',
      'An error corrected within the deadline costs nothing. Afterwards, it may cost you a reduced fine.',
    ],
    quandoNo: [
      'You have game VAT (IVA, value added tax): Form 730 (Italian annual tax return) is not enough, you need the complete declaration.',
      'You have foreign income: often the pre-filled form does not contain them.',
      'You have expenses not communicated by anyone: you have to add them yourself, otherwise they are not valid.',
      'You have changed residence abroad: the rules change.',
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
          'In case of inspection you cannot prove the expense. Keep the documents for five years.',
      },
      {
        titolo: 'You do not submit by the deadline',
        testo:
          'You can submit late with a reduced penalty. Waiting for the letter from the Agency costs more.',
      },
    ],
  },
};
