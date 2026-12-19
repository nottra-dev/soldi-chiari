import type { Spiegazione } from '../tipi';

export const spiegazioniBustaPaga: Record<string, Spiegazione> = {
  'come-leggerla': {
    dueRighe:
      'The pay slip is a statement of accounts: you start from the gross, subtract contributions and taxes, and arrive at the net amount you receive.',
    paroleSemplici: [
      'The larger number at the top is the gross for the month. It\'s not what you pick up.',
      'Below you will find the deductions: pension contributions and income tax. That\'s about a quarter of the gross.',
      'Example: with €2,000 gross, the contributions are approximately €184. Then comes the tax, which depends on the annual income.',
      'Ultimately there is the net amount: the amount that arrives in the bank. With €2,000 gross it is usually between €1,480 and €1,550.',
      'If the number doesn\'t add up, compare the envelope with the contract and with the payslip from the previous month. Differences always have an item.',
    ],
    glossario: [
      {
        termine: 'Gross',
        spiegazione: 'The total before withholdings. Includes basic pay, allowances and overtime.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. You pay in installments: the more you earn, the higher the rate on the additional part.',
      },
      {
        termine: 'INPS',
        spiegazione:
          'The institution that manages the pension. The item in the envelope is the contribution you pay each month.',
      },
      {
        termine: 'TFR',
        spiegazione:
          'The TFR (end-of-service severance pay). It is a sum that accumulates every year and you receive it when you leave your job.',
      },
      {
        termine: 'Adjustment',
        spiegazione: 'The end-of-year fix: If you paid too much, you get money back; if you paid little, they keep them.',
      },
      {
        termine: 'Payslip',
        spiegazione: 'Another name for the pay slip. It is the document that the employer must give you every month.',
      },
    ],
    passi: [
      {
        titolo: 'Find the gross for the month',
        testo:
          'Search for the total earnings item. Sum of basic pay, allowances and overtime. That number is the basis of everything else.',
      },
      {
        titolo: 'Read the withholdings',
        testo:
          'Check the contributions, usually around 9.19% of the gross. Then look for income tax and additional taxes, which are regional and municipal.',
      },
      {
        titolo: 'Check the net',
        testo:
          'Subtract withholdings from the gross. The result must match the net item below. If it doesn\'t match, there\'s an item you haven\'t read.',
      },
      {
        titolo: 'Compare with the month before',
        testo:
          'Two identical envelopes must have almost equal numbers. If they change, look for the new item: overtime, adjustment, withholding.',
      },
    ],
    controlli: [
      'The gross corresponds to the hours worked in the month.',
      'Contributions are approximately 9.19% of the gross.',
      'The net at the bottom is the difference between gross and withholdings.',
      'There are no items you don\'t know.',
    ],
    quantoCiVuole: [
      'Reading a pay stub takes about ten minutes the first time.',
      'The monthly check takes two minutes, if you compare with the month before.',
      'Asking the payroll office for clarification is free and has no consequences.',
    ],
    quandoNo: [
      'In the month there are overtimes, bonuses or trips: the gross is not the basic one.',
      'There is an adjustment: the net amount can change by up to one hundred euros in a month.',
      'You have changed contract or time: the items change and the comparison with the previous month is not valid.',
      'You are on sick leave or on leave: the amount is calculated by the institution, not just the employer.',
    ],
    seSbagli: [
      {
        titolo: 'You just look at the net',
        testo:
          'You don\'t see if an allowance is missing or if a deduction is double. Always start from the gross and follow the items.',
      },
      {
        titolo: 'You don\'t control the month of December',
        testo:
          'The adjustment arrives in December. It is the month in which the errors of the year are corrected, more or less.',
      },
      {
        titolo: 'Throw away old envelopes',
        testo:
          'They are used for checks and for tax returns. Keep them for at least five years.',
      },
    ],
  },

  'voci-della-busta-paga': {
    dueRighe:
      'Each payslip line has a specific name. If you know the six main items, you understand the whole paper.',
    paroleSemplici: [
      'At the top are the items that give you money: basic pay, allowances, overtime, bonuses.',
      'In between there are the withholdings: contributions, income tax, additional.',
      'Example: basic pay €1,800 plus €200 overtime equals €2,000 gross. Then approximately €184 of contributions are deducted.',
      'Some items are not money you get right away. The TFR (end-of-service severance pay), for example, accumulates and arrives at the end of the relationship.',
      'The extra items usually have a reason: unused holidays, travel, reimbursement of expenses. If the reason is missing, ask.',
    ],
    glossario: [
      {
        termine: 'Basic pay',
        spiegazione: 'The minimum required by the collective agreement for your level. Does not include compensation and overtime.',
      },
      {
        termine: 'CCNL',
        spiegazione:
          'The national collective labor agreement. Sets minimum pay, hours and holidays for an industry.',
      },
      {
        termine: 'TFR',
        spiegazione:
          'The TFR (end-of-service severance pay): the sum that accumulates every year and arrives when you leave your job.',
      },
      {
        termine: 'INPS',
        spiegazione: 'The institution that manages contributions and pensions. The contributions you pay each month appear in the envelope.',
      },
      {
        termine: 'Additional',
        spiegazione: 'A local tax that is added to income tax. One is regional, the other municipal.',
      },
      {
        termine: 'Withheld',
        spiegazione: 'A sum that the employer deducts from the gross and pays to the State or social security institution.',
      },
    ],
    passi: [
      {
        titolo: 'Divide the paper in two',
        testo:
          'Above are the earnings, i.e. the money you are entitled to. Below are the deductions. The net is the difference.',
      },
      {
        titolo: 'Check the base pay',
        testo:
          'Compare the figure with the level of your collective agreement. If it is lower, ask why in writing.',
      },
      {
        titolo: 'Search for variable items',
        testo:
          'Overtime, shifts and trips change every month. Check the hours and rate, not just the total.',
      },
      {
        titolo: 'Read the withholdings one by one',
        testo:
          'Contributions, tax and additionals must have an amount consistent with the gross. A strange deduction must be requested immediately.',
      },
      {
        titolo: 'Keep your payslip',
        testo:
          'It is used for the declaration, for the mortgage and for checks. Keep it in a place you find again.',
      },
    ],
    controlli: [
      'The base pay corresponds to your level.',
      'Overtime is paid with the right increase.',
      'Withholdings are proportionate to the gross.',
      'New items have a written reason for payment.',
    ],
    quantoCiVuole: [
      'Understanding the main items takes ten minutes.',
      'Checking each month takes two minutes.',
      'Asking for a correction is free. The employer must respond, usually within a few days.',
    ],
    quandoNo: [
      'The contract has recently changed: items can have new names.',
      'You have multiple working relationships: the adjustment adds them up and the sheet becomes more complicated.',
      'The employer uses an external consultant: the answers pass through him and take more time.',
      'There are benefits in kind: they appear as items details, not as money.',
    ],
    seSbagli: [
      {
        titolo: 'Don\'t ask for the reason',
        testo:
          'An unexplained hold can remain for months. Ask in writing what it covers and by what rule.',
      },
      {
        titolo: 'Confuse gross and net in the contract',
        testo:
          'The contract usually talks about gross. The net amount changes with taxes and is never guaranteed by the written figure.',
      },
      {
        titolo: 'You don\'t control the thirteenth',
        testo:
          'The thirteenth has lower deductions and a separate count. An error here can only be seen if you check it.',
      },
    ],
  },

  'conguaglio-irpef': {
    dueRighe:
      'The balance is the final bill for the year: if you paid too much you get money back, if you paid too little they take it away from you.',
    paroleSemplici: [
      'Each month your employer withholds an estimated tax from your income. At the end of the year he makes an accurate calculation.',
      'The monthly estimate does not know all your deductions. For this reason the result can be a refund or a debt.',
      'Example: you paid €100 too much during the year. In December you will find €100 more in net.',
      'If, however, you paid €80 less, the employer retains it in December or in the following months.',
      'The adjustment is not an error: it is the normal correction required by law.',
    ],
    glossario: [
      {
        termine: 'Adjustment',
        spiegazione: 'The final calculation that aligns tax paid and tax due for the entire year.',
      },
      {
        termine: 'CU',
        spiegazione:
          'The CU (single tax certificate): the document that summarizes salaries, contributions and withholdings for the year.',
      },
      {
        termine: 'Deduction',
        spiegazione: 'A sum that reduces the tax payable. It depends on the type of income and expenses.',
      },
      {
        termine: 'IRPEF',
        spiegazione: 'The income tax of natural persons, calculated in installments on the annual income.',
      },
      {
        termine: 'Additional',
        spiegazione: 'The local tax that is added to the income tax. One regional and one municipal.',
      },
      {
        termine: 'Total income',
        spiegazione: 'The sum of all income for the year, before deductions and taxes.',
      },
    ],
    passi: [
      {
        titolo: 'Look at the December net',
        testo:
          'It is the month in which the adjustment appears. Read the IRPEF (Italian personal income tax) balance item and its sign: more or less.',
      },
      {
        titolo: 'Check the CU',
        testo:
          'The CU (single tax certificate) lists income, contributions and deductions. Compare it with the last envelopes of the year.',
      },
      {
        titolo: 'Look for the cause',
        testo:
          'Debt usually comes from multiple incomes or missing deductions. A refund from unused deductions during the year.',
      },
      {
        titolo: 'Ask for installments if it weighs',
        testo:
          'If the debt exceeds a certain amount, you can ask to spread it over subsequent months. The question must be asked immediately.',
      },
    ],
    controlli: [
      'The adjustment item has a clear sign.',
      'The CU reports the correct incomes.',
      'The months of work correspond.',
      'There are no double counting of deductions.',
    ],
    quantoCiVuole: [
      'The check takes about fifteen minutes with the CU in hand.',
      'A refund usually arrives in either the December or January envelope.',
      'Asking for installment payments is free. The answer is up to the employer, who usually accepts.',
    ],
    quandoNo: [
      'You changed jobs during the year: two employers each applied the full deductions.',
      'You have other income, such as rent or self-employment: the employer does not know them.',
      'You asked for deductions that you were not entitled to: the adjustment recovers them.',
      'The relationship has ceased: the balance arrives with the last envelope, not in December.',
    ],
    seSbagli: [
      {
        titolo: 'Don\'t read the balance',
        testo:
          'An undisputed debt is retained anyway. Check the item and ask for the detail if it doesn\'t return.',
      },
      {
        titolo: 'Forget about a second income',
        testo:
          'The employer doesn\'t know this and the deductions add up. The result is a debt at the end of the year.',
      },
      {
        titolo: 'Make the statement without looking at the CU',
        testo:
          'You risk declaring amounts other than those certified. Always start from the CU and compare.',
      },
    ],
  },

  detrazioni: {
    dueRighe:
      'Deductions are tax discounts: they don\'t increase your salary, they reduce the taxes you pay.',
    paroleSemplici: [
      'The deduction is not added net: it is subtracted from the tax. If the tax is €5,000 and the deduction €1,955, you pay €3,045.',
      'The deduction for employment depends on income. Up to €15,000 it is worth €1,955, then it drops.',
      'Example: with €30,000 of income the deduction is approximately €1,736. With €50,000 it drops to almost zero.',
      'Then there are deductions for expenses: health, mortgage, education. They are worth 19% of the expense, within specific limits.',
      'If the deduction exceeds the tax, the extra portion usually does not become a refund. It becomes credit only in specific cases.',
    ],
    glossario: [
      {
        termine: 'Deduction',
        spiegazione: 'A sum that is subtracted from the tax due, not from income.',
      },
      {
        termine: 'Gross tax',
        spiegazione: 'The IRPEF (Italian personal income tax) calculated on the brackets, before removing the deductions.',
      },
      {
        termine: 'Net tax',
        spiegazione: 'What remains after deductions: this is the amount you actually pay.',
      },
      {
        termine: 'Echelon',
        spiegazione: 'An income bracket with its tax rate. The high rate applies only to the part above the threshold.',
      },
      {
        termine: 'Total income',
        spiegazione: 'The sum of all incomes for the year. It is used to understand which deductions you are entitled to.',
      },
      {
        termine: 'IRPEF',
        spiegazione: 'Personal income tax. It is the tax that the deductions reduce.',
      },
    ],
    passi: [
      {
        titolo: 'Calculate the gross tax',
        testo:
          'Apply the income brackets: 23% up to €28,000, 33% up to €50,000, 43% above. The result is the gross tax.',
      },
      {
        titolo: 'Find your work deduction',
        testo:
          'Look at the income range and apply the formula. The pay slip is applied automatically every month.',
      },
      {
        titolo: 'Add deductible expenses',
        testo:
          'Health, mortgage, education and other expenses are worth 19%, within limits. Receipts and documents are needed.',
      },
      {
        titolo: 'Check the result',
        testo:
          'If the deduction exceeds the tax, the net tax is zero. Check that the envelope does not retain anything extra.',
      },
    ],
    controlli: [
      'You used total income, not monthly gross.',
      'The work deduction corresponds to your range.',
      'Deductible expenses have documents.',
      'The net tax is not negative.',
    ],
    quantoCiVuole: [
      'The calculation takes ten minutes with the calculator.',
      'Collecting expense receipts requires a binder, no more than an hour a year.',
      'A €1,955 deduction is worth up to €1,955 less in tax, not salary.',
    ],
    quandoNo: [
      'You have income from self-employment or business: the rules change.',
      'Income exceeds €50,000: the work deduction drops to almost zero.',
      'The expenses were paid in cash: many are not deductible.',
      'The expense belongs to a dependent family member: the document in their name is required.',
    ],
    seSbagli: [
      {
        titolo: 'Confuse deduction and deduction',
        testo:
          'The deduction takes away from the tax, the deduction from the income. One euro of deduction is worth much less than one euro of deduction.',
      },
      {
        titolo: 'Don\'t keep receipts',
        testo:
          'Without the document the expense is not worth it. Keep receipts and invoices for at least five years.',
      },
      {
        titolo: 'Ask for deductions you are not entitled to',
        testo:
          'The adjustment recovers them and a fine may be imposed. Check the requirements before entering them.',
      },
    ],
  },

  tfr: {
    dueRighe:
      'The TFR (end-of-service severance pay) is a sum that you set aside every month and that you receive when you leave your job. It\'s not a pension.',
    paroleSemplici: [
      'Every year the employer sets aside approximately 6.91% of your gross salary. The figure grows over time.',
      'The TFR (end-of-service severance pay) is revalued every year with a fixed rate of 1.5% plus three quarters of inflation.',
      'Example: with €25,000 of annual gross, the provision is approximately €1,728. After ten years, with the revaluation, it exceeds €18,000.',
      'You can leave it with the company or pay it into a pension fund. If you leave it in the company, it is not invested in the stock market.',
      'When you leave, you receive it in an envelope or in installments. You pay taxes to us at a lower rate than the normal rate.',
    ],
    glossario: [
      {
        termine: 'TFR',
        spiegazione:
          'The TFR (end-of-service severance pay). It is the sum set aside each year and paid at the end of the employment relationship.',
      },
      {
        termine: 'Provision',
        spiegazione: 'The portion of your salary that the employer sets aside for TFR (end-of-service severance pay), instead of paying it to you immediately.',
      },
      {
        termine: 'Revaluation',
        spiegazione: 'The annual increase in TFR (end-of-service severance pay) has already been set aside, so as not to make it lose value with inflation.',
      },
      {
        termine: 'Inflation',
        spiegazione: 'The average increase in prices. If prices rise, fixed money is worth less.',
      },
      {
        termine: 'Separate taxation',
        spiegazione:
          'A way of taxing TFR (end-of-service severance pay) separately, with an average rate. Avoid letting him climb into the highest bracket.',
      },
      {
        termine: 'INPS',
        spiegazione: 'The institution that manages contributions and pensions. It is the institution that then pays the monthly allowance.',
      },
    ],
    passi: [
      {
        titolo: 'Find the item in the envelope',
        testo:
          'Look for TFR (end-of-service severance pay) or provision in the payslip. Some employers show it every month, others only at the end of the year.',
      },
      {
        titolo: 'Check the percentage',
        testo:
          'The provision is approximately 6.91% of the gross annual salary. If the number is very different, ask for the calculation.',
      },
      {
        titolo: 'Decide where to leave it',
        testo:
          'The company remains liquid but does not appreciate much. In a pension fund it can yield more, but it depends on the markets.',
      },
      {
        titolo: 'Check the revaluation',
        testo:
          'Every year TFR (end-of-service severance pay) grows by 1.5% plus three quarters of inflation. The employer must indicate the updated value.',
      },
    ],
    controlli: [
      'The item TFR (end-of-service severance pay) appears in the envelope or in the CU (single tax certificate).',
      'The provision is close to 6.91% of the gross.',
      'The revaluation for the year is indicated.',
      'You know where you chose to leave the TFR (end-of-service severance pay).',
    ],
    quantoCiVuole: [
      'The check takes five minutes with the CU (single tax certificate) in hand.',
      'The choice between company and fund requires an hour of reading, not a minute.',
      'The TFR (end-of-service severance pay) usually arrives within a few months of the end of the relationship. The law provides precise times.',
    ],
    quandoNo: [
      'You have a collaboration contract without subordination: the TFR (end-of-service severance pay) is not there.',
      'The employer is in crisis: the TFR (end-of-service severance pay) can be guaranteed by a public fund, but the times are taking longer.',
      'You are a domestic worker: the rules and percentage may be different.',
      'You have already paid the TFR (end-of-service severance pay) to a fund: it no longer grows in the envelope.',
    ],
    seSbagli: [
      {
        titolo: 'You think the TFR (end-of-service severance pay) is a pension',
        testo:
          'It\'s a one-time sum, not a monthly check. The pension is built with contributions, which are another item.',
      },
      {
        titolo: 'You do not control the revaluation',
        testo:
          'A miscalculation accumulates for years. Compare the value with that of the previous year.',
      },
      {
        titolo: 'Ask for an advance without reading the rules',
        testo:
          'The advance can only be requested in specific cases, for example medical or housing expenses. It is not a free withdrawal.',
      },
    ],
  },

  'stipendio-giusto-checklist': {
    dueRighe:
      'To figure out if the salary is right, look at five things: contract, hours, items, withholdings and net.',
    paroleSemplici: [
      'Start from the contract: it says the level, the basic pay and the monthly payments. Without that sheet you have no yardstick.',
      'Then count the hours. An envelope with fewer hours than expected explains a lower net, without errors.',
      'Example: if there are 8 hours of overtime at €12 an hour, the net amount drops by around €90 gross.',
      'Check withholdings: if a new item appears without explanation, ask before becoming alarmed.',
      'At the end compare the net with that of the previous month. Small differences are normal, large ones are not.',
    ],
    glossario: [
      {
        termine: 'Level',
        spiegazione: 'The position envisaged by the collective agreement. Sets the minimum wage and benefits.',
      },
      {
        termine: 'CCNL',
        spiegazione: 'The national collective labor agreement: the agreement that applies to an entire sector.',
      },
      {
        termine: 'RAL',
        spiegazione:
          'The gross annual salary, i.e. the gross salary for twelve months, without any additional monthly payments.',
      },
      {
        termine: 'CU',
        spiegazione: 'The CU (single tax certificate), the annual summary of salaries and deductions.',
      },
      {
        termine: 'INPS',
        spiegazione: 'The institution that manages contributions and pensions. Your contributions appear in the envelope.',
      },
      {
        termine: 'Adjustment',
        spiegazione: 'The year-end correction between tax paid and tax due.',
      },
    ],
    passi: [
      {
        titolo: 'Open the contract',
        testo:
          'Search for level, base pay, monthly salary and hours. These are the four numbers you need for each check.',
      },
      {
        titolo: 'Count the hours',
        testo:
          'Sum ordinary hours, overtime and absences. Compare the total with the month\'s calendar.',
      },
      {
        titolo: 'Read the items one by one',
        testo:
          'Each amount must have a clear name. If an item doesn\'t make sense, report the exact line.',
      },
      {
        titolo: 'Check the withholdings',
        testo:
          'Contributions and tax must be proportionate gross. A double withholding is immediately visible.',
      },
      {
        titolo: 'Compare with the month before',
        testo:
          'If there is no news, the net must remain almost the same. A big difference merits a question.',
      },
    ],
    controlli: [
      'The level in the envelope is that of the contract.',
      'The hours paid correspond to the hours worked.',
      'Withholdings are proportionate to the gross.',
      'The net is consistent with the month before.',
    ],
    quantoCiVuole: [
      'The complete checklist takes ten minutes.',
      'A request for clarification to the payroll office is free and is usually resolved within a few days.',
      'A corrected error is usually worth from a few dozen to a few hundred euros.',
    ],
    quandoNo: [
      'You have changed contract or timetable: the comparison with the previous month is not valid.',
      'There is a balance: the net also changes a lot.',
      'You are on sick leave or on leave: the institute also calculates the amounts.',
      'The employer has a company agreement different from the national contract: the items may change.',
    ],
    seSbagli: [
      {
        titolo: 'Signals in writing',
        testo:
          'Without a written request it is difficult to reconstruct the story. Send an email with the line and the amount.',
      },
      {
        titolo: 'You wait months',
        testo:
          'Errors accumulate and checks become more difficult. Ask now, without waiting for December.',
      },
      {
        titolo: 'You accept vague explanations',
        testo:
          'Ask for the calculation and the standard applied. You will need a written response if the matter continues.',
      },
    ],
  },
};
