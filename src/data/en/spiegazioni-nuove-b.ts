import type { Spiegazione } from '../tipi';

export const spiegazioniNuoveB: Record<string, Spiegazione> = {
  'fondo-pensione': {
    dueRighe:
      'Superannuation is a retirement savings that you can deduct from your income. In 2026 the annual limit of deductible contributions is €5,300.',
    paroleSemplici: [
      'The pension fund is a form of supplementary pension provision. You make contributions while working and invest them in a fund. In retirement you receive an annuity or, in some cases, a lump sum.',
      'Contributions paid to the fund are deducted from income up to €5,300 per year from 2026. Employer contributions are also included in the ceiling. The portion of TFR (end-of-service severance pay) paid to the fund remains outside.',
      'Example: you have a taxable income of €25,000 and you pay €3,000 into the fund. The taxable income drops to €22,000. With the IRPEF (Italian personal income tax) rate of 23%, the tax saving is €690.',
      'The fund\'s returns are taxed at 20%. For government bonds and similar the rate is 12.5%. Pension benefits are taxed at 15%, reduced up to 9% with years of participation.',
    ],
    glossario: [
      {
        termine: 'Pension fund',
        spiegazione:
          'A form of supplementary pension that invests contributions to build an additional pension.',
      },
      {
        termine: 'TFR',
        spiegazione:
          'The TFR (end-of-service severance pay), i.e. the portion of salary that accrues each year when the employment relationship ends.',
      },
      {
        termine: 'Deductibility',
        spiegazione:
          'The possibility of removing contributions from the income on which the tax is calculated, within an annual limit.',
      },
      {
        termine: 'Compartment',
        spiegazione: 'The investment group chosen within the fund. It can be riskier or more conservative.',
      },
      { termine: 'IRPEF', spiegazione: 'Personal income tax.' },
      {
        termine: 'Annuity',
        spiegazione: 'A periodic sum paid by the fund after retirement, in lieu of principal.',
      },
    ],
    passi: [
      {
        titolo: 'Check the ceiling of €5,300',
        testo:
          'From 2026 you can deduct contributions of up to €5,300 per year. Your payments and those of your employer are included in the limit. The share of TFR (end-of-service severance pay) does not consume the roof.',
      },
      {
        titolo: 'Ask if the employer contributes',
        testo:
          'If the contract includes a company contribution, your share can activate that of the employer. Ask the personnel office for the amount and conditions. Get the fund regulations.',
      },
      {
        titolo: 'Choose the sector and look at the costs',
        testo:
          'The riskier sector can make more, but can lose more. Management costs reduce the final capital. Compare the fund with your horizon until retirement.',
      },
      {
        titolo: 'Check pay slip and CU (single tax certificate)',
        testo:
          'Check that the contributions have been paid and that the TFR (end-of-service severance pay) is allocated as you have chosen. Deductible contributions appear in CU (single tax certificate) and 730.',
      },
      {
        titolo: 'Read your fund statement every year',
        testo:
          'Check deposits, returns and costs. If a payment is missing or the TFR (end-of-service severance pay) has not arrived, ask the fund and the personnel office for explanations.',
      },
    ],
    controlli: [
      'Know the ceiling of €5,300 and your annual contribution rate.',
      'Have you checked whether the contract provides for an employer contribution.',
      'Have you checked the contributions paid on CU (single tax certificate)?',
      'You have read the costs and segment in the fund\'s annual document.',
    ],
    quantoCiVuole: [
      'The choice of fund requires a comparison between costs, sector and employer contribution. Take a few days, don\'t sign in a hurry.',
      'With a taxable income of €25,000 and €3,000 in payments, the income drops to €22,000. The saving IRPEF (Italian personal income tax) is €690 at 23%, without counting surcharges and other deductions.',
      'The tax savings come with the declaration. The capital grows over time and can be seen in the fund\'s annual statement.',
    ],
    quandoNo: [
      'The pension fund is a long-term investment. If you need the money in a few years, consider other solutions.',
      'The rules on annuities and benefits may change. Read the fund contract and conditions.',
      'If the employer does not make an additional contribution, the benefit depends only on the deduction and costs. Do the math.',
    ],
    seSbagli: [
      {
        titolo: 'You have paid more than the ceiling of €5,300',
        testo:
          'The part above the roof is not deducted in that year. Ask the fund if you can recover it within the limits and under the established conditions.',
      },
      {
        titolo: 'You have chosen a sector that is too risky',
        testo:
          'You can change sub-funds according to the fund rules. Check the costs and windows for the transfer. Choose based on the years left until retirement.',
      },
      {
        titolo: 'The TFR (end-of-service severance pay) did not reach the bottom',
        testo:
          'Check your pay slip and ask the personnel office. Report the problem to the fund and keep the documents.',
      },
    ],
    tabella: {
      titolo: 'Pension fund: main rules in 2026',
      colonne: ['item', 'Rule in 2026'],
      righe: [
        ['Deductible contributions', 'Up to €5,300 per year, including those of the employer'],
        ['TFR (end-of-service severance pay) paid to the fund', 'It does not enter the €5,300 ceiling and is taxed on performance'],
        ['Returns', '20%, or 12.5%  for government bonds and similar'],
        ['Pension benefit', '15%, reduced by 0.30% for each year beyond the 15th, up to 9%'],
      ],
      nota: 'Limit of €5,300 introduced by law 30 December 2025, n. 199, article 1, paragraph 201, from 2026. Other rules: Ministry of Labour, Supplementary pension portal, frequently asked questions and page How it works and how much it costs.',
    },
    faq: [
      {
        domanda: 'Can I deduct up to €5,300 in 2026?',
        risposta:
          'Yes. The annual limit of deductible contributions is €5,300 from the 2026 tax period. It includes your payments and those of your employer.',
      },
      {
        domanda: 'What happens if I deposit more than €5,300?',
        risposta:
          'The part above the roof is not deducted in that year. You can check with the fund if there is a ceiling to be recovered in subsequent years.',
      },
      {
        domanda: 'Is the TFR (end-of-service severance pay) paid to the fund deductible?',
        risposta:
          'No. The TFR (end-of-service severance pay) does not enter the ceiling of €5,300 and does not reduce your income. It is taxed when you receive the benefit.',
      },
      {
        domanda: 'How are returns taxed?',
        risposta:
          'The fund\'s returns are taxed at 20% each year. For government bonds and similar the rate is 12.5%.',
      },
      {
        domanda: 'How much do I pay in taxes when I retire?',
        risposta:
          'Pension fund benefits are taxed at 15%. The rate decreases by 0.30% for each year of participation beyond the fifteenth, up to 9%.',
      },
      {
        domanda: 'Is it worth paying to get the employer\'s contribution?',
        risposta:
          'If the contract provides for it, your share can activate that of the employer. Check the amount, conditions and costs in the fund regulations.',
      },
    ],
    professionista: [
      'If your income is high and you want to understand how much the €5,300 ceiling is really worth it.',
      'If you have changed jobs or employers and don\'t know where the TFR (end-of-service severance pay) ends.',
      'If the fund is not responsible for costs or missing payments.',
    ],
  },

  'errori-nei-contratti': {
    dueRighe:
      'Before signing, look at the total price, duration and clauses that change the rules. Onerous clauses must have a separate signature.',
    paroleSemplici: [
      'A contract between professional and consumer cannot unbalance rights excessively. Clauses that do this are called vexatious. Some are void even if you signed them.',
      'The black list includes clauses that exclude liability for death or personal injury. It also includes those that exclude consumer actions for non-compliance. They are always null.',
      'Example: you buy a sofa in installments for €1,200 in 12 installments of €110. The total paid is €1,320, so the extra cost is €120. The APR (annual percentage rate) summarises this cost as a percentage.',
      'The TAN is the nominal rate and does not include all expenses. The APR includes interest, expenses and financing charges. To compare two offers always look at the APR.',
    ],
    glossario: [
      {
        termine: 'Unfair clause',
        spiegazione: 'A clause that creates a strong imbalance of rights and obligations to the detriment of the consumer.',
      },
      {
        termine: 'Nullity',
        spiegazione: 'The rule that renders a clause ineffective. It can only affect the clause, not the entire contract.',
      },
      {
        termine: 'Separate signature',
        spiegazione: 'A signature made only to approve an onerous clause, other than signing the contract.',
      },
      {
        termine: 'TAEG',
        spiegazione: 'The annual percentage rate of charge, which includes all credit costs.',
      },
      {
        termine: 'TAN',
        spiegazione: 'The nominal annual rate, which indicates only the interest rate and not all charges.',
      },
      {
        termine: 'AGCM',
        spiegazione:
          'The Competition and Market Authority, which also protects consumers from unfair clauses.',
      },
    ],
    passi: [
      {
        titolo: 'Calculate the total cost',
        testo:
          'Sum of fee, activation, insurance, expenses and interest. If it is a loan, compare the APR. The TAN alone is not enough.',
      },
      {
        titolo: 'Read duration, renewal and withdrawal',
        testo:
          'Research how long you are tied for and how it renews. Check whether the professional can change the contract or withdraw on its own. These clauses are allegedly oppressive.',
      },
      {
        titolo: 'Look for the separate signature',
        testo:
          'Onerous clauses, such as those that limit liability or allow the professional to withdraw, must be approved in writing with a specific signature. A single signature at the bottom of the contract is not enough.',
      },
      {
        titolo: 'Check your right of withdrawal',
        testo:
          'In distance contracts or contracts concluded outside of shops you normally have 14 days to withdraw. The deadline increases to 30 days for unsolicited visits to your home or organized excursions. Check how the withdrawal is communicated.',
      },
      {
        titolo: 'Request the modification of a void clause',
        testo:
          'The nullity of an oppressive clause is partial: it affects the clause, not the entire contract. You can ask the professional to remove it. If he refuses, contact a consumer association or the AGCM.',
      },
    ],
    controlli: [
      'You have read the total price, duration, renewal and penalties.',
      'You searched for unilateral modifications, limits of liability and jurisdiction.',
      'You have verified that onerous clauses have a separate signature.',
      'You have marked the deadline for any withdrawal and keep a copy of the contract.',
    ],
    quantoCiVuole: [
      'Reading the important clauses takes about ten minutes. If you don\'t understand a clause, stop and ask for a copy.',
      'The right of withdrawal normally lasts 14 days. For unsolicited visits to your home or organized excursions it increases to 30 days.',
      'A loan of €1,200 in 12 installments of €110 costs €120 more. The APR shows how much this cost weighs each year.',
    ],
    quandoNo: [
      'The blacklist clauses are void, but the nullity does not cancel the benefits already received. The rest of the contract may remain valid.',
      'The 14 or 30 day withdrawal period does not apply to all contracts. Some services and some distance contracts have different rules.',
      'You cannot remove a clause from the contract on your own. You need to ask a professional or contact a consumer protection organisation.',
    ],
    seSbagli: [
      {
        titolo: 'You signed without a separate signature',
        testo:
          'If the onerous clause has not been separately approved, it may not take effect. Get help from a consumer association to contest it.',
      },
      {
        titolo: 'You have missed the withdrawal deadline',
        testo:
          'Rethinking is no longer possible, unless the contract provides for a withdrawal. However, check if there are any void clauses or non-transparent costs.',
      },
      {
        titolo: 'They applied a disproportionate penalty to you',
        testo:
          'Ask for the written detail and challenge the clause if it creates an imbalance. Keep the contract and payment documentation.',
      },
    ],
    tabella: {
      titolo: 'Frequent errors and clauses to check',
      colonne: ['What to look for', 'Because it matters', 'What to do'],
      righe: [
        ['Unilateral modification of the contract', 'The trader may change the conditions without your consent', 'Ask to delete it or not sign'],
        ['Withdrawal only for professionals', 'You remain bound and he can free himself', 'Check the separate signature and dispute the clause'],
        ['Jurisdiction far from home', 'Defending yourself becomes more expensive', 'Ask for the court of your domicile'],
        ['Costs and penalties unclear', 'The total price may increase after signing', 'Ask for the total written cost and compare the APR'],
      ],
      nota: 'Sources: Ministry of Business and Made in Italy, Unfair clauses in contracts between professionals and consumers, frequently asked questions updated to 13 November 2023. Ministry of Business and Made in Italy, Right of withdrawal, frequently asked questions updated to 11 December 2026. Bank of Italy, Consumer credit in simple words.',
    },
    faq: [
      {
        domanda: 'Does an unfair clause nullify the entire contract?',
        risposta:
          'No. The nullity is partial: it affects the clause, not the entire contract. The rest of the contract may remain valid.',
      },
      {
        domanda: 'What happens if I sign without a separate signature?',
        risposta:
          'Onerous clauses without specific written approval have no effect. The professional cannot use them against you.',
      },
      {
        domanda: 'How many days do I have to withdraw?',
        risposta:
          'Normally 14 days from signature or delivery of the goods. The deadline is 30 days for contracts concluded after an unsolicited visit to your home or during an organized excursion.',
      },
      {
        domanda: 'What is the APR?',
        risposta:
          'It is the total cost of the loan as a percentage, including interest and expenses. It is used to compare two credit offers.',
      },
      {
        domanda: 'Can I report an incorrect clause?',
        risposta:
          'Yes. You can contact a consumer association or report the case to the AGCM. Keep the contract and the advertising of the offer.',
      },
    ],
    professionista: [
      'If the contract contains clauses that you do not understand about costs, cancellation or liability.',
      'If the professional refuses to give you a copy of the contract or to eliminate a void clause.',
      'If the dispute has already arisen and the amount is significant.',
    ],
  },

  'agevolazioni-prima-casa': {
    dueRighe:
      'With the first home requirements, the registration tax drops to 2% of the cadastral value. To purchase from a company with VAT (IVA, value added tax) you pay 4% of VAT.',
    paroleSemplici: [
      'The first house is the house where you live or where you will move it. Tax benefits reduce purchase taxes. They are not a loan and do not cover the price of the house.',
      'From a private individual you pay the registration tax on the cadastral value. The preferential rate is 2% instead of 9%. Mortgage and land registry taxes are fixed.',
      'Example: you buy a house with a cadastral value of €100,000 from a private individual. The registration tax is 2%, i.e. €2,000. Add €50 mortgage and €50 land registry. The total is €2,100, without notary fees.',
      'From a company with VAT (IVA, value added tax) you pay 4% of VAT on the price and three fixed taxes of €200. Example: on a price of €100,000 the VAT is €4,000 and the total is €4,600.',
      'The benefits under 36 are not active for the 2026 documents in the updated pages of the Agency. Before counting on a discount, check with the notary and check for any new regulations.',
    ],
    glossario: [
      {
        termine: 'Cadastral value',
        spiegazione:
          'The value of the property calculated with the cadastral income and multipliers. It is used for registration tax.',
      },
      {
        termine: 'Registry tax',
        spiegazione: 'The main tax on the purchase when the seller does not apply the VAT (IVA, value added tax).',
      },
      {
        termine: 'IVA',
        spiegazione: 'Value added tax. You pay on the purchase from a company that sells with VAT (IVA, value added tax).',
      },
      {
        termine: 'Relevance',
        spiegazione:
          'A property linked to the house, such as a garage or a cellar. You can have the same benefits if you fall into the permitted categories.',
      },
      {
        termine: 'Cadastral category',
        spiegazione:
          'The code that classifies the property, for example A/2 or C/6. Determine what benefits you are entitled to.',
      },
      {
        termine: 'Under 36',
        spiegazione:
          'Tax benefits for those under 36 years of age. The Agency pages do not give them active for the 2026 documents.',
      },
    ],
    passi: [
      {
        titolo: 'Check the requirements',
        testo:
          'The house must be in the municipality where you live or where you will move it within 18 months. The municipality you work in is also fine. You do not have to own another home purchased with the same benefits.',
      },
      {
        titolo: 'Check category and relevance',
        testo:
          'The admitted categories range from A/2 to A/7, plus A/11, F/2 and F/3. The permitted appliances are C/2, C/6 and C/7, one per category. Dwellings A/1, A/8 and A/9 are excluded.',
      },
      {
        titolo: 'Choose the right calculation',
        testo:
          'From a private individual calculate 2% of the cadastral value and add €100 of fixed taxes. From a company with VAT (IVA, value added tax) calculate 4% on the price and add €600 in fixed taxes. Ask the seller if the transaction is with VAT or exempt.',
      },
      {
        titolo: 'Check the previous house',
        testo:
          'If you own another house in the same municipality bought without benefits, you must sell it before the new purchase. If you bought it with benefits, you have 2 years from the new purchase to sell it.',
      },
      {
        titolo: 'Ask the notary for confirmation before the deed',
        testo:
          'Bring surveys, plans and cadastral data to the notary. Ask for the tax calculation and list of documents. Also check if the under 36 bonus is still foreseen by any law.',
      },
    ],
    controlli: [
      'You have verified residence or place of work and the 18 months for the transfer.',
      'You have checked the cadastral category and the appurtenances.',
      'Have you checked whether you own another house purchased with the same benefits.',
      'You asked the notary for the tax calculation and the list of documents.',
    ],
    quantoCiVuole: [
      'Taxes are calculated in a few minutes, if you know the cadastral value and price. The notary verifies the data before the deed.',
      'From a private individual, on a cadastral value of €100,000, the total subsidized amount is €2,100. From a company with VAT (IVA, value added tax), on €100,000 of price, it is €4,600.',
      'If you buy from a company with VAT (IVA, value added tax), immediately ask the seller if the transaction is with VAT or exempt. The calculation changes.',
    ],
    quandoNo: [
      'If you do not reside in the municipality or move within 18 months, the benefits may lapse.',
      'If you buy a house in category A/1, A/8 or A/9, you generally do not have the benefits.',
      'If you don\'t sell your previous home within the deadline, the Agency can recover the taxes with interest and penalties.',
    ],
    seSbagli: [
      {
        titolo: 'You bought without the requirements',
        testo:
          'The Agency can ask for the difference between ordinary and reduced tax. Keep the documents and ask a consultant if you can regularize with a repentance.',
      },
      {
        titolo: 'You forgot to transfer your residence',
        testo:
          'If the house is in another municipality, transfer residence within 18 months. If the deadline has passed, speak to the notary or a consultant.',
      },
      {
        titolo: 'A relevance is not allowed',
        testo:
          'Check the cadastral category. If the property is not listed, it does not have the benefits and ordinary taxes apply.',
      },
    ],
    tabella: {
      titolo: 'First home taxes: two cases',
      colonne: ['Type of seller', 'Main taxes', 'Example on €100,000'],
      righe: [
        [
          'Private individual or exempt company VAT (IVA, value added tax)',
          'Registry 2% of the cadastral value, mortgage €50, cadastral €50',
          'Land registry value €100,000: €2,100',
        ],
        [
          'Company with VAT (IVA, value added tax)',
          'VAT (IVA, value added tax) 4% on the price, register €200, mortgage €200, land registry €200',
          'Price €100,000: €4,600',
        ],
      ],
      nota: 'Examples without notary and mortgage costs. Sources: Agenzia delle Entrate (Italian tax agency), pages on first home relief updated to 29 May 2026 and guide Buying a house: taxes and tax breaks (October 2025).',
    },
    faq: [
      {
        domanda: 'Do those under 36 still have benefits in 2026?',
        risposta:
          'According to the updated Agency pages, the tax breaks under 36 are not active for the 2026 documents. Before buying, ask the notary and check for any new rules.',
      },
      {
        domanda: 'How much do I pay in registration tax if I buy from a private individual?',
        risposta:
          'You pay 2% of the cadastral value. Add €50 mortgage tax and €50 land registry tax. Notary fees are excluded.',
      },
      {
        domanda: 'Is residency mandatory immediately?',
        risposta:
          'No, if the house is in a municipality different from the one in which you reside. You must transfer residence within 18 months of purchase. The house is fine even if it is located in the municipality where you work.',
      },
      {
        domanda: 'What happens if I buy a second home in the same municipality?',
        risposta:
          'If the old house was not bought with subsidies, you must sell it before buying in the same municipality. If you bought it with benefits, you have 2 years from the new purchase to sell it.',
      },
      {
        domanda: 'Do the appliances have the same discount?',
        risposta:
          'Yes, for C/2, C/6 and C/7, one per category, the same preferential taxes apply. Non-admitted appurtenances follow ordinary taxes.',
      },
    ],
    professionista: [
      'If you buy from a company, at an auction or with a particular mortgage.',
      'If you have already used the benefits on another house or you need to sell the old one.',
      'If the house is not in the right category or the preliminary contract contains particular conditions.',
    ],
  },

  'certificazione-unica': {
    dueRighe:
      'The CU (single tax certificate) summarizes what the employer paid and withheld. It is used to check the pay slip and to fill out the 730.',
    paroleSemplici: [
      'The CU (single tax certificate) (CU) is the document that the withholding agent sends to the worker. It summarizes income, contributions, withholdings and deductions. The substitute is usually the employer or the institution that pays the pension.',
      'The CU 2026 concerns the income of 2025. The substitute must deliver it by 16 March 2026. The same deadline applies for electronic submission to Agenzia delle Entrate (Italian tax agency).',
      'Example: the CU indicates €25,000 of income, €2,300 of contributions and €3,500 of withholdings IRPEF (Italian personal income tax). Compare these amounts with the sum of the payslips. The same document reports the deductible expenses communicated to the Agency.',
      'The synthetic CU contains only the data with the hyphen, those needed for the declaration. The ordinary letter contains all the points and is the one sent to the Agency.',
    ],
    glossario: [
      {
        termine: 'CU (CU)',
        spiegazione:
          'The document summarizing income, contributions, withholdings and deductible expenses communicated to Agenzia delle Entrate (Italian tax agency).',
      },
      {
        termine: 'Tax withholding agent',
        spiegazione:
          'Who pays income from work or pension and withholds taxes. For example the employer.',
      },
      { termine: 'IRPEF', spiegazione: 'Personal income tax.' },
      {
        termine: 'Withholding tax',
        spiegazione: 'The sum that the substitute retains and pays to the Agency as an advance on the tax.',
      },
      {
        termine: 'Adjustment',
        spiegazione:
          'The final calculation between taxes due and withholdings paid during the year. It can give a refund or an amount to pay.',
      },
      {
        termine: 'Deductible charges',
        spiegazione: 'Expenses that give the right to a deduction. In the CU they are indicated with a code and an amount.',
      },
    ],
    passi: [
      {
        titolo: 'Find the CU of the right year',
        testo:
          'The CU (single tax certificate) 2026 refers to the income of 2025. Look for it among the documents of the employer or the pension institution. Also download it from the Agenzia delle Entrate (Italian tax agency) website if it is available.',
      },
      {
        titolo: 'Read income, contributions and withholdings',
        testo:
          'In the employee section you will find income, contributions and withholdings IRPEF (Italian personal income tax). In the part of the deductible charges you will find the expenses communicated to the Agency, with a code and an amount.',
      },
      {
        titolo: 'Compare the CU with the pay slip',
        testo:
          'Add up your income and pay slip withholdings for the year. Compare the total with the CU. If the numbers don\'t add up, ask the personnel office for details.',
      },
      {
        titolo: 'Check the Form 730 (Italian annual tax return)',
        testo:
          'Open the Form 730 (Italian annual tax return) and verify that the CU data is present. If you have multiple Unique Certifications, check that they are all there. Also check the replacement indicated for the refund.',
      },
      {
        titolo: 'Ask for correction if there is a mistake',
        testo:
          'If you find an incorrect income or withholding, ask the withholding agent to correct it in writing. Keep the request and the new CU (single tax certificate). If the 730 has already been sent, ask how to correct it.',
      },
    ],
    controlli: [
      'You have the CU 2026 relating to your 2025 income.',
      'You have found income, contributions and withholdings IRPEF (Italian personal income tax).',
      'You compared the numbers with the sum of the payslips or pay slip.',
      'You have verified the deductible expenses and the designated substitute for reimbursement.',
    ],
    quantoCiVuole: [
      'Reading takes a few minutes. With multiple employers, prepare all the Unique Certifications and compare them one by one.',
      'If the CU is missing, ask the tax withholding agent for a copy. Keep it with your pay slips and 730.',
      'In the 2026 CU, 2025 income is the focus of scrutiny. An amount other than payslips must be clarified before sending the 730.',
    ],
    quandoNo: [
      'The CU is not the pay slip. It summarizes the year and does not contain all the items of the month.',
      'If you have worked with multiple employers, each CU only covers the portion of income paid by that substitute.',
      'The CU does not replace the 730. Whoever is obliged to declare must present the form even if he has the CU (single tax certificate).',
    ],
    seSbagli: [
      {
        titolo: 'The CU did not arrive',
        testo:
          'Ask the tax withholding agent for a copy. If he doesn\'t respond, contact a tax assistance center or Agenzia delle Entrate (Italian tax agency).',
      },
      {
        titolo: 'An amount doesn\'t add up',
        testo:
          'Ask the personnel office for details. Compare the sum of the payslips with the CU and ask for the correction in writing.',
      },
      {
        titolo: 'You got the 730 wrong',
        testo:
          'Correct the statement with the correct model. Keep the CU and expense documents.',
      },
    ],
    tabella: {
      titolo: 'CU (single tax certificate): what to look for',
      colonne: ['Section or type', 'What it contains', 'Where to look'],
      righe: [
        ['Dependent work', 'Income, contributions and withholdings IRPEF (Italian personal income tax)', 'Points 1, 6 and 21'],
        ['Deductible charges', 'Expense codes and amounts', 'Points 341 to 352'],
        ['Synthetic CU', 'Only the points with the hyphen, useful for the declaration', 'Copy for the taxpayer'],
        ['Ordinary CU', 'All points, sent to the Agency', 'Archive of Agenzia delle Entrate (Italian tax agency)'],
      ],
      nota: 'Sources: Agenzia delle Entrate (Italian tax agency), CU (single tax certificate) 2026, template and instructions (updated February 24, 2026).',
    },
    faq: [
      {
        domanda: 'Who sends the CU (single tax certificate)?',
        risposta:
          'It is sent by the withholding agent, for example the employer or the pension institution. The 2026 release deadline was March 16.',
      },
      {
        domanda: 'What should I do if I have two Single Certifications?',
        risposta:
          'Check that the Form 730 (Italian annual tax return) contains both. If you have multiple employers, the balance IRPEF (Italian personal income tax) may change and may result in an amount to be paid or received.',
      },
      {
        domanda: 'What are hyphenated dots?',
        risposta:
          'In the summary CU some points are dashed because they are not needed for the declaration. The Agency receives the full CU (single tax certificate) standard.',
      },
      {
        domanda: 'How do I correct a wrong CU?',
        risposta:
          'Ask the withholding agent for the correction in writing. If the 730 has already been sent, check with your assistant how to correct the declaration.',
      },
      {
        domanda: 'Is the CU needed for the 730?',
        risposta:
          'Yes. CU data ends in Form 730 (Italian annual tax return). Check them before accepting or submitting the template.',
      },
    ],
    professionista: [
      'If you have multiple employers or different types of income.',
      'If the CU (single tax certificate) does not arrive or is not corrected.',
      'If you do not understand the adjustment or need to correct a declaration already sent.',
    ],
  },

  'estratto-conto-contributivo-inps': {
    dueRighe:
      'The contribution statement INPS (Italian social security institute) lists the contributions credited for each period of work. Check it before retirement and report missing periods or errors immediately.',
    paroleSemplici: [
      'The contribution statement is the summary of the position at INPS (Italian social security institute). For each period indicate the type of contributions, the days, weeks or months, the salary and the employer.',
      'The online extract is used for control and has no legal certification value. Those who are close to retirement can ask for the certified account statement, which certifies the position with legal value.',
      'Example: you worked part-time from January to June. Check that all six months are there, that the employer is right and that the contributions are consistent with the salary. If June is missing, ask for correction.',
      'The contribution report is submitted online. The INPS (Italian social security institute) consults the position, receives the documents and communicates the outcome. Follow the status of the case.',
    ],
    glossario: [
      {
        termine: 'INPS',
        spiegazione:
          'The National Institute of Social Security, which manages workers\' pensions and contributions.',
      },
      {
        termine: 'Contribution account statement',
        spiegazione: 'The summary of the contributions credited in your name for the different periods of work.',
      },
      {
        termine: 'Contributions',
        spiegazione: 'The sums paid while working to finance a future pension.',
      },
      {
        termine: 'Certification account statement',
        spiegazione: 'A document from INPS (Italian social security institute) certifying the contributory position with legal value.',
      },
      {
        termine: 'Contributory reporting',
        spiegazione: 'The request with which you dispute an error or a missing period in your statement.',
      },
      {
        termine: 'Salary',
        spiegazione: 'The amount paid by the employer, used as the basis for calculating contributions.',
      },
    ],
    passi: [
      {
        titolo: 'Access your contribution statement',
        testo:
          'You can consult it online on the INPS (Italian social security institute) website with your digital credentials. Alternatively, ask for help from a patronage or an intermediary of the Institute. You can also call the contact center.',
      },
      {
        titolo: 'Read period, type of contributions and employer',
        testo:
          'For each line, check the period, the type of contribution, the days or weeks or months credited. Also check the salary and name of the employer.',
      },
      {
        titolo: 'Compare with payslips and CU (single tax certificate)',
        testo:
          'Compare the periods with the contracts and payslips. The income of the CU (single tax certificate) helps to understand whether the salary is plausible. Note the differences.',
      },
      {
        titolo: 'Report missing periods or errors',
        testo:
          'Use the contribution reporting service to send the request to INPS (Italian social security institute). Attach contracts, pay stubs and CU (single tax certificate). Follow the status of the case.',
      },
      {
        titolo: 'Ask for the certifying account statement if needed',
        testo:
          'If you are close to retirement or need official proof, ask for the certifying account statement at INPS (Italian social security institute). The online extract alone has no legal certification value.',
      },
    ],
    controlli: [
      'You have access to the online contribution statement.',
      'You checked the period, type of contributions, salary and employer.',
      'You compared the data with payslips and CU (single tax certificate).',
      'You have kept the application, attachments and receipt of the report.',
    ],
    quantoCiVuole: [
      'The online check takes about ten minutes. Compare period, type of contributions, salary and employer.',
      'If a period is missing, prepare contracts, pay stubs and CU (single tax certificate). The report is sent online.',
      'The ordinary deadline for the provision is 30 days. For some cases the law provides different deadlines.',
    ],
    quandoNo: [
      'The online account statement has no certification value. If you need official proof, ask for the certifying account statement.',
      'A period without contributions is not always a mistake. It can be a period without work or covered by notional contributions.',
      'Contributions paid to a pension fund do not appear on the account statement INPS (Italian social security institute). Check the fund extract.',
    ],
    seSbagli: [
      {
        titolo: 'Missing a month of work',
        testo:
          'Check your pay slips and contract. If the employer has not paid, submit the contribution report with the documents.',
      },
      {
        titolo: 'The amount of contributions does not add up',
        testo:
          'Ask INPS (Italian social security institute) for the details of the calculation. Compare the taxable salary with the CU (single tax certificate).',
      },
      {
        titolo: 'You can\'t find an old period',
        testo:
          'Search for contracts, pay slips and old Unique Certifications. Submit the report along with the documents you have.',
      },
    ],
    tabella: {
      titolo: 'What to check on your bank statement',
      colonne: ['Given', 'What to check', 'If he doesn\'t come back'],
      righe: [
        ['Period', 'Credited months, days or weeks', 'Ask for rectification with the documents'],
        ['Type of contributions', 'Employed, self-employed, figurative or paid employment', 'Ask INPS (Italian social security institute) for details'],
        ['Salary', 'Amount consistent with pay slips and CU', 'Compare with CU (single tax certificate)'],
        ['Employer', 'Correct name and period of employment', 'Report missing or incorrect period'],
      ],
      nota: 'Sources: INPS (Italian social security institute) contribution account statement (updated to 4 June 2025). Also the page Request the correction of your contribution account statement (updated 2 November 2026) and the Certification Account Statement.',
    },
    faq: [
      {
        domanda: 'How do I access my INPS (Italian social security institute) account statement?',
        risposta:
          'You can log in online on the INPS (Italian social security institute) website with your digital credentials. Alternatively, ask for help from a patronage or an intermediary of the Institute.',
      },
      {
        domanda: 'Does the online bank statement have legal value?',
        risposta:
          'No, it is used for control and has no certification value. The certifying account statement is requested from INPS (Italian social security institute) and certifies the position with legal value.',
      },
      {
        domanda: 'What do I do if I miss a month of work?',
        risposta:
          'Submit a contribution report with the documents proving the employment relationship. The INPS (Italian social security institute) checks and can correct the position.',
      },
      {
        domanda: 'How long does it take to rectify?',
        risposta:
          'The ordinary deadline for the provision is 30 days. For some cases the law provides for different terms, indicated in the service sheet.',
      },
      {
        domanda: 'Do I also need to check the notional contributions?',
        risposta:
          'Yes. The account statement also includes notional, voluntary and redemption contributions. Check that the periods are indicated and consistent with your work history.',
      },
      {
        domanda: 'How often should the bank statement be checked?',
        risposta:
          'At least every few years, not just on the eve of retirement. Old documents are more difficult to recover.',
      },
    ],
    professionista: [
      'If you find missing periods or contributions different from those you have paid.',
      'If the employer does not respond or is bankrupt.',
      'If you are close to retirement and need to certify the position.',
    ],
  },
};
