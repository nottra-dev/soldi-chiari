import type { Spiegazione } from '../tipi';

export const spiegazioniNuoveA: Record<string, Spiegazione> = {
  'disdetta-recesso-luce-gas': {
    dueRighe:
      'To change supplier you do not need a cancellation: the new seller communicates it on your behalf. To stop supplying, however, you must write to the seller.',
    paroleSemplici: [
      'Withdrawal is the right to dissolve the contract. Electricity and gas are free and have no penalties. The only exception concerns electricity with a fixed price and fixed duration, if the contract provides for a separate written and signed charge.',
      'Pay attention to two different words. The change supplier causes the same supply to pass to another seller. Termination closes the contract and stops supply.',
      'For the change supplier the new seller receives a mandate and communicates the withdrawal to the old one. For termination, however, you write to the seller. The expected notice cannot exceed one month.',
      'Example: a 24-month fixed price electricity contract includes a charge of €30 for early termination. If the charge is written in the contract, indicated in the summary sheet and signed separately, it is paid. If even one of the three requirements is missing, you do not pay.',
    ],
    glossario: [
      { termine: 'Withdrawal', spiegazione: 'The right to dissolve the contract before its natural expiry.' },
      {
        termine: 'Change supplier',
        spiegazione: 'The transfer of the same supply to another seller, without interruption of service.',
      },
      {
        termine: 'Termination of supply',
        spiegazione: 'The termination of the contract and the interruption of the electricity or gas supply.',
      },
      {
        termine: 'Forewarning',
        spiegazione: 'The time between communication and closing or handover. Termination cannot exceed one month.',
      },
      {
        termine: 'Summary sheet',
        spiegazione: 'The document with the main conditions of the offer. It must also indicate the withdrawal charges.',
      },
      {
        termine: 'POD and PDR',
        spiegazione:
          'The codes identifying the supply of electricity (POD, electricity supply point code) and gas (PDR, gas supply point code). They are used to precisely indicate the withdrawal point.',
      },
    ],
    passi: [
      {
        titolo: 'Choose between change supplier and termination',
        testo:
          'If you just want to change supplier, sign the new contract and ask the new seller to withdraw from the old one. If you want to close the supply, write to the seller.',
      },
      {
        titolo: 'Read the contract and the summary sheet',
        testo:
          'Look for the item on withdrawal charges. For electricity with a fixed price and fixed duration, the charge is permitted only if written in the contract. It must be indicated in the summary sheet and approved with a separate signature. Without these requirements you cannot pay.',
      },
      {
        titolo: 'Communicate your withdrawal in writing',
        testo:
          'To cease supply, send a written communication to the seller, usually by registered or certified mail. Indicate your details, the POD (electricity supply point code) or PDR (gas supply point code), the supply address and the meter reading. Keep the shipping receipt.',
      },
      {
        titolo: 'For the exchange, use the mandate to the new seller',
        testo:
          'The new seller asks you to sign the mandate for withdrawal from the old contract. It has the same requirements as the new contract, including the written form. Ask for confirmation of the changeover date and the cost of the last bill.',
      },
      {
        titolo: 'Check your latest bill',
        testo:
          'After closing, check your last bill. Check that there are no undue penalties and that consumption is consistent with the reading communicated. If you find errors, ask for details in writing.',
      },
    ],
    controlli: [
      'You know if you want to change supplier or stop supplying.',
      'You have read the box on withdrawal charges in the summary sheet.',
      'For termination, the communication is written and contains POD (electricity supply point code) or PDR (gas supply point code) and meter reading.',
      'You have kept the shipping receipt and the latest bill.',
    ],
    quantoCiVuole: [
      'The change supplier usually takes a few weeks. The changeover date depends on the seller\'s reading and rules.',
      'The termination notice is prepared in a few minutes. The notice required by the contract cannot exceed one month.',
      'Withdrawal has no penalties. The only possible cost is the cost of electricity at a fixed price, if foreseen and signed separately.',
    ],
    quandoNo: [
      'If the supply is registered to a company or a condominium, the rules may be different. Get assistance before signing.',
      'If the contract includes a withdrawal charge without a separate signature, it is not necessarily valid. Don\'t pay it without asking for an inspection.',
      'If the seller doesn\'t respond, don\'t stop paying any bills you owe. Ask for help and retain all communications.',
    ],
    seSbagli: [
      {
        titolo: 'You sent the cancellation to the old supplier',
        testo:
          'If you are changing supplier, the new seller will communicate the withdrawal. Contact the new seller and make it clear that the transition must go forward. Keep the communication sent.',
      },
      {
        titolo: 'You closed the supply by mistake',
        testo:
          'Contact the seller immediately and ask if you can cancel the termination. If the supply is already closed, activating a new contract may require time and costs.',
      },
      {
        titolo: 'They charged you an unnecessary cancellation fee',
        testo:
          'Ask for the written detail and verify the separate signature. If the charge does not meet the legal requirements, contest the charge and contact a consumer association.',
      },
    ],
    tabella: {
      titolo: 'Change supplier and termination: who does what',
      colonne: ['Situation', 'Who communicates the withdrawal', 'What happens'],
      righe: [
        ['Do you want another supplier', 'The new seller, on your mandate', 'The supply passes without interruption'],
        ['You want to close the supply', 'You, with written communication', 'The contract ends and the supply stops'],
        ['Do you want to rethink after signing remotely', 'You, within the withdrawal period', 'The contract is dissolved, usually within 14 days'],
      ],
      nota: 'Sources: Regulatory Authority for Energy, Networks and the Environment, Atlas for the Consumer; Ministry of Business and Made in Italy, Right of withdrawal, frequently asked questions.',
    },
    faq: [
      {
        domanda: 'Can I change supplier without penalties?',
        risposta:
          'Yes. Withdrawal to change supplier is free and has no penalties. The only exception is electricity at a fixed price and fixed duration, with a written charge, indicated in the summary sheet and signed separately.',
      },
      {
        domanda: 'What happens if I send the cancellation to the old supplier while I change manager?',
        risposta:
          'The return for the exchange is sent by the new seller on your behalf. If you also send a cancellation, it can cause confusion. Ask the new supplier for confirmation and keep the documentation.',
      },
      {
        domanda: 'How much notice is needed to close the supply?',
        risposta:
          'The law requires notice of no more than one month. The exact term is in the contract. The communication is effective from the date the seller receives it.',
      },
      {
        domanda: 'Can the seller withdraw from the contract?',
        risposta:
          'Yes, in all cases provided for by law, except for customers of the enhanced protection service. You must communicate this in writing with at least six months\' notice of receipt.',
      },
      {
        domanda: 'Do I have to pay anything for the withdrawal?',
        risposta:
          'No. Withdrawal does not include penalties or closing costs. To terminate, you may have to pay the last bill for consumption already made and any services used.',
      },
    ],
    professionista: [
      'If the supply is registered to a company, a condominium or a person other than you.',
      'If the contract includes a cancellation charge that you do not understand or that is not separately signed.',
      'If the old and new supplier do not confirm the changeover date or a dispute arises.',
    ],
  },

  'truffe-e-costi-nascosti': {
    dueRighe:
      'A scam can hide in a phone call or a bill. Don\'t give consent over the phone, always ask for a written offer and check the items that you don\'t recognise.',
    paroleSemplici: [
      'Scammers don\'t always ask for money right away. Sometimes they want a registered “yes”, a code or card details. With that consent they activate a contract or charge for services.',
      'The Postal Police reports false telephone offers. An operator can introduce themselves as your supplier and record your response. Then the contract arrives in the mail or appears on the bill.',
      'Even a bill can hide unwanted costs. Look for optional services, such as assistance or home protection, that you have not activated. The law bans unsolicited commercial calls for electricity and gas from June 2026.',
      'Example: on your bill you find an item of €4.90 per month for assistance you didn\'t ask for. Ask for details and deactivation immediately. If the contract has not been requested, you can withdraw within 14 days and report the case.',
    ],
    glossario: [
      {
        termine: 'Fraud',
        spiegazione: 'A scam that convinces the victim to make a harmful choice, such as signing a contract or paying.',
      },
      {
        termine: 'Phishing',
        spiegazione: 'A fake message or site that imitates a company to obtain data, codes, or payments.',
      },
      {
        termine: 'Spoofing',
        spiegazione: 'The technique of showing a fake number or address to appear to be a well-known company.',
      },
      {
        termine: 'Telemarketing',
        spiegazione: 'Selling or promoting products and services by telephone.',
      },
      {
        termine: 'AGCOM',
        spiegazione: 'The Communications Regulatory Authority, which supervises telephony and communications.',
      },
      {
        termine: 'Withdrawal',
        spiegazione: 'The right to dissolve a contract within a period of time, usually 14 or 30 days.',
      },
    ],
    passi: [
      {
        titolo: 'Don\'t give consent over the phone',
        testo:
          'Don\'t answer "yes" to questions you don\'t understand. Do not provide personal details, codes or bank details over the phone. End the call and call back the company\'s official number.',
      },
      {
        titolo: 'Ask for the offer in writing',
        testo:
          'Have conditions, price, duration and additional costs sent to you in writing. Compare the document with a real bill. If the operator does not want to leave a trace, it is an alarm signal.',
      },
      {
        titolo: 'Check the interlocutor',
        testo:
          'Contact the company on official channels and ask if that person works for them. Check the site and be wary of names similar to well-known ones. The Postal Police recommends always checking before giving consent.',
      },
      {
        titolo: 'Check your bill and contract',
        testo:
          'Read the items one by one. Look for optional services, activations and renewals that you didn\'t ask for. Compare the amount with that of previous months.',
      },
      {
        titolo: 'Withdraw, report and keep the evidence',
        testo:
          'For unsolicited activation, request withdrawal within 14 days. Report the case to the Postal Police and AGCOM or to a consumer association. Store offers, registrations, bills and emails.',
      },
    ],
    controlli: [
      'You have not given consents, codes or bank details over the phone.',
      'You asked for the written offer and verified the identity of the interlocutor.',
      'You checked your bills and contract looking for items unsolicited.',
      'For an unsolicited activation, you have requested withdrawal within 14 days.',
      'You have kept evidence, receipts and reports.',
    ],
    quantoCiVuole: [
      'A suspicious phone call ends in a few seconds. There is no need to give explanations or leave your details.',
      'Checking a bill takes a few minutes. Compare the suspected item with the terms of the contract.',
      'The withdrawal request for an unsolicited activation must be made within 14 days. Reporting may take longer.',
    ],
    quandoNo: [
      'Not all high bills are scams. An increase may depend on consumption, adjustments or market prices.',
      'Cancellation does not cancel a debt you have already paid or owe for a used service. It serves to close the contract.',
      'If you have already given a code or paid by card, the telephone operator cannot cancel the payment. Speak to the bank immediately.',
    ],
    seSbagli: [
      {
        titolo: 'You said “yes” on the phone',
        testo:
          'Write down the date, number and name of the operator. Ask the company for a copy of the registration and contract request. If you have not signed anything, contest the activation.',
      },
      {
        titolo: 'You have paid or given your card details',
        testo:
          'Contact your bank immediately and ask for your card to be blocked. Report the operation and keep the report. If they convinced you to make a transfer, ask the bank to activate the recall.',
      },
      {
        titolo: 'The supplier ignores your request',
        testo:
          'Send a written complaint by registered or certified mail. If it does not respond within the deadlines, contact AGCOM or a consumer association. Keep everything.',
      },
    ],
    tabella: {
      titolo: 'Warning signs and what to do',
      colonne: ['Signal', 'Because it\'s suspicious', 'What to do'],
      righe: [
        ['They ask you for a “yes” on the phone', 'The response can be recorded as consent', 'End the call and call back the official number'],
        ['Offer too advantageous and urgent', 'The rush serves to avoid confrontations', 'Ask for the written text and compare prices'],
        ['They ask you for a code or card details', 'They are used for payments or access', 'Do not give them and contact the bank if you have given them'],
        ['A service that was never requested appears on the bill', 'This may be an unsolicited activation', 'Ask for details, withdrawal and report the case'],
      ],
      nota: 'Sources: Ministry of Business and Made in Italy, 9 tips to defend yourself from scams (17 June 2025). Postal Police, Beware of false telephone offers (30 October 2025). Law 10 April 2026, n. 49.',
    },
    faq: [
      {
        domanda: 'If I say “yes” on the phone, have I signed a contract?',
        risposta:
          'The Postal Police warns that a recorded "yes" can be used as consent. Don\'t answer questions you don\'t understand. If activation was not requested, contest it immediately.',
      },
      {
        domanda: 'How do I recognize a bill with unsolicited costs?',
        risposta:
          'Compare the items with those of the previous month. Search for optional services, activations and renewals that you did not choose. Ask supplier for the written detail of item.',
      },
      {
        domanda: 'Can I cancel a contract that I didn\'t sign?',
        risposta:
          'For an unsolicited activation you can request withdrawal within 14 days. Report the case to AGCOM or a consumer association. Keep the application and documents.',
      },
      {
        domanda: 'Since when is telemarketing for electricity and gas banned?',
        risposta:
          'The law of 10 April 2026, number 49, prohibits unsolicited commercial calls after 60 days from entry into force. In practice, the ban applies from June 2026. Contracts concluded in violation are void.',
      },
      {
        domanda: 'What do I do if I have already paid?',
        risposta:
          'Contact the bank immediately and ask for the card to be blocked or for the bank transfer to be recalled. Submit a report to the Postal Police. Keep all documents and receipts.',
      },
    ],
    professionista: [
      'If you have already given consent, a code or paid by card or bank transfer.',
      'If the disputed amount is high or the supplier does not respond to the complaint.',
      'If the contract concerns a loan or an insurance service.',
    ],
  },

  'spese-detraibili-730': {
    dueRighe:
      'Deductible expenses reduce the IRPEF (Italian personal income tax) and are almost always worth 19%. Each item has a deductible or a ceiling: only the admitted part is calculated.',
    paroleSemplici: [
      'Deducting does not mean receiving a refund. The deduction reduces the tax you owe to the state. If the tax is already low, the deduction may not be used in full.',
      'Healthcare costs are deducted at 19% on the part that exceeds €129.11. If you spend €1,000, the calculation base is €870.89 and the deduction is €165.47.',
      'Example: you have €1,129.11 of healthcare costs, i.e. €1,000 over the deductible. You also have €3,000 in interest on your first home loan and €210 in sports for a 10-year-old child. The deduction is €190 + €570 + €39.90 = €799.90.',
      'Not all deductions are the same. Some expenses have an annual limit, others a deductible. Above €75,000 of total income there is an overall ceiling for some items. Above €120,000 the deduction is reduced proportionately.',
    ],
    glossario: [
      {
        termine: 'Deduction',
        spiegazione: 'A sum that reduces the tax already calculated. It is not a refund and you do not receive it in cash.',
      },
      {
        termine: 'Deduction',
        spiegazione: 'An amount that reduces the income on which the tax is calculated. It is different from the deduction.',
      },
      { termine: 'IRPEF', spiegazione: 'Personal income tax, which is paid in staggered rates.' },
      {
        termine: 'Deductible',
        spiegazione: 'The part of the expense that is not deducted. For healthcare costs they are €129.11 per year.',
      },
      {
        termine: 'CU',
        spiegazione: 'The document of the withholding agent with income, withholdings and deductible expenses already communicated.',
      },
      {
        termine: 'Rate',
        spiegazione: 'The percentage used to calculate the tax or deduction. For many expenses it is 19%.',
      },
    ],
    passi: [
      {
        titolo: 'Collect the year\'s documents',
        testo:
          'Get the CU (single tax certificate), receipts, invoices and proof of payments. Check that the expenses are made out to you or a dependent family member. Check that payments are traceable when required.',
      },
      {
        titolo: 'Check existing expenses',
        testo:
          'Open the Form 730 (Italian annual tax return) and look for the items already loaded. Compare amounts and codes with your documents. Write down any missing expenses.',
      },
      {
        titolo: 'Apply deductibles and caps',
        testo:
          'For healthcare expenses, first remove €129.11. For the first home loan calculate 19% interest on no more than €4,000. For any other item check the annual limit.',
      },
      {
        titolo: 'Add missing expenses',
        testo:
          'Enter the absent expenses with the correct code. If you are unsure of the code, ask the tax assistance center. Don\'t make up amounts or categories.',
      },
      {
        titolo: 'Check the cap for high incomes',
        testo:
          'If your total income exceeds €75,000, some deductions have an overall cap. The ceiling depends on income and dependent children. Above €120,000 the deduction is reduced proportionately.',
      },
    ],
    controlli: [
      'You have the CU (single tax certificate) and the Form 730 (Italian annual tax return).',
      'For each expense you have found the deductible and annual limit.',
      'You have verified that the expense is made out to you or a dependent family member.',
      'You have kept receipts, invoices and proof of payment.',
    ],
    quantoCiVuole: [
      'With the documents already sorted, the check takes about half an hour. The more complex items, such as the mortgage, require a few more minutes.',
      'The 19% deduction is calculated on the eligible part. With €1,000 of healthcare costs above the deductible, the deduction is €190.',
      'If your income exceeds €75,000, the calculation of the overall ceiling requires more attention. Have the result checked.',
    ],
    quandoNo: [
      'If you do not have enough tax, the deduction may not be used in full. The excess portion does not become a refund.',
      'If the expense is made out to a non-dependent family member, it is not deducted.',
      'If the expense concerns a previous year, it does not enter this year\'s 730. The cash principle applies.',
    ],
    seSbagli: [
      {
        titolo: 'You forgot an expense',
        testo:
          'You can correct the 730 before the deadline or with a supplementary declaration. Keep the documents and verify the correct code.',
      },
      {
        titolo: 'You have entered an ineligible expense',
        testo:
          'Correct the declaration and return the undue tax. If the check comes later, penalties and interest may apply.',
      },
      {
        titolo: 'You lost a receipt',
        testo:
          'Look for a copy at supplier or the bank. If you can\'t find it, don\'t deduct that expense. Better to give up a deduction than risk an audit.',
      },
    ],
    tabella: {
      titolo: 'Limits and main amounts in 730/2026',
      colonne: ['item', 'Basis of calculation', 'Deduction or limit'],
      righe: [
        ['Healthcare costs', 'Amount over €129.11', '19%'],
        ['First home mortgage interest', 'Maximum €4,000', '19%, i.e. up to €760'],
        ['School education', 'Maximum €1,000 per student', '19%, i.e. up to €190'],
        ['Sports for children aged 5-18', 'Maximum €210 per child', '19%, i.e. up to €39.90'],
        ['Public transport', 'Maximum €250', '19%, i.e. up to €47.50'],
      ],
      nota: 'Amounts from the Form 730 instructions (Italian annual tax return) for 2026, updated to 28 May 2026. Also from the Agenzia delle Entrate (Italian tax agency) sheets, updated to 24 June 2026.',
    },
    faq: [
      {
        domanda: 'What is the difference between deduction and deduction?',
        risposta:
          'The deduction reduces the tax already calculated. The deduction reduces the income on which the tax is calculated. For this reason the deduction is more convenient for those with a higher rate.',
      },
      {
        domanda: 'Are all health expenses deducted?',
        risposta:
          'No. 19% is deducted only on the part that exceeds €129.11 per year. The deductible applies once, on the total healthcare costs.',
      },
      {
        domanda: 'What changes above €75,000 of income?',
        risposta:
          'Above €75,000 of total income some deductions have an overall ceiling. The ceiling depends on income and dependent children. Above €120,000 the deduction is reduced proportionately.',
      },
      {
        domanda: 'Do I have to keep the receipt?',
        risposta:
          'Yes. Keep receipts, invoices and proof of payment. The documents are needed if the Agenzia delle Entrate (Italian tax agency) checks the declaration.',
      },
      {
        domanda: 'Can I deduct children\'s expenses?',
        risposta:
          'Yes, if the children are dependent and the expenses respect the limits. The children\'s healthcare costs are added to those of the family and the deductible applies to the total.',
      },
    ],
    professionista: [
      'If you have income above €75,000 or more income from different sources.',
      'If you own real estate or financial assets abroad.',
      'If the Form 730 (Italian annual tax return) contains items that you do not recognize or import other than your documents.',
    ],
  },

  'conti-e-carte-senza-costi': {
    dueRighe:
      'A basic account is free with ISEE (means-tested income indicator) under €11,600 and without bollo (tax stamp or car tax). In the other accounts compare the fee and bollo, and choose the card based on the balance.',
    paroleSemplici: [
      'The basic account is an essential account that banks must offer to everyone. It includes basic operations, such as salary or pension credit, bank transfers and debit card.',
      'If the ISEE (means-tested income indicator) is less than €11,600, the basic account is free and you do not pay the bollo (tax stamp or car tax). For pensioners with a gross annual pension of up to €18,000 the fee is free, but the bollo of €34.20 is paid.',
      'Example: an ordinary account costs €6 per month and you have an average balance above €5,000. The annual fee is €72 and the bollo (tax stamp or car tax) is €34.20. The total is €106.20 per year. With the same use, a free basic account costs €0.',
      'The debit card withdraws from the account. The balance credit card reimburses the entire amount at the end of the month. The revolving card pays off the debt in installments and usually has higher rates.',
    ],
    glossario: [
      {
        termine: 'Basic account',
        spiegazione: 'An essential current account, with minimal transactions and reduced or free fees.',
      },
      {
        termine: 'ISEE',
        spiegazione: 'The indicator of equivalent economic situation, which measures family income and assets.',
      },
      {
        termine: 'Set of bollo',
        spiegazione: 'A tax on the current account. You pay €34.20 per year if the average stock exceeds €5,000.',
      },
      {
        termine: 'Portability',
        spiegazione: 'The transfer of payment services from one account to another, requested from the new bank.',
      },
      {
        termine: 'Revolving card',
        spiegazione: 'A credit card that allows you to pay the amount spent in installments, with interest.',
      },
      {
        termine: 'TAEG',
        spiegazione: 'The annual percentage rate of charge, which includes interest and credit costs.',
      },
    ],
    passi: [
      {
        titolo: 'Check if you are eligible for the free basic account',
        testo:
          'If the ISEE (means-tested income indicator) is less than €11,600, ask for the free basic account without bollo (tax stamp or car tax). If you are retired with a gross annual pension of up to €18,000, the fee is free but the bollo is paid. Bring the certification required by the bank.',
      },
      {
        titolo: 'Compare the cost over twelve months',
        testo:
          'Take your account\'s annual fee and add the bollo (tax stamp or car tax), if due. Add up fees and extra trades that you actually use. Compare the total with a basic account or a light account.',
      },
      {
        titolo: 'Choose the card based on your balance',
        testo:
          'If you always pay at the end of the month, a balance card may be fine. If you can\'t pay everything, avoid revolving. Read the APR (annual percentage rate) and the principal amount of each instalment.',
      },
      {
        titolo: 'Ask the new bank for portability',
        testo:
          'Portability is free. The new bank transfers salary, pensions and debits within 12 working days. If you are late, you may be owed automatic compensation.',
      },
      {
        titolo: 'Ask for the old account to be closed',
        testo:
          'Portability doesn\'t close the old account by itself. Specifically ask for closure. Keep your confirmation and check that no charges remain.',
      },
    ],
    controlli: [
      'Have you checked if the ISEE (means-tested income indicator) is under €11,600 or if the pension is under €18,000 gross.',
      'You added rent, bollo (tax stamp or car tax) and operations over a year.',
      'You have read the APR and the conditions of the card.',
      'For the account change, you requested portability and closure of the old account.',
    ],
    quantoCiVuole: [
      'The basic account opens in a few days, if the bank has the documents. Ask which certifications are needed for free admission.',
      'Changing accounts requires a maximum of 12 working days to transfer services. Closing your old account depends on your request.',
      'A check of the annual cost takes just a few minutes. All you need is the summary document and the bank statement.',
    ],
    quandoNo: [
      'The basic account has no overdraft or checkbook. If you need a credit line, consider another account.',
      'If you use a lot of trades outside the package, the basic account may cost more than an ordinary account. Compare the annual total.',
      'The free ticket for low ISEE (means-tested income indicator) is not valid if the ISEE is invalid or has expired. Check that it is valid.',
    ],
    seSbagli: [
      {
        titolo: 'You paid the basic account fee without being entitled to it',
        testo:
          'Ask the bank for a refund and bring certification ISEE (means-tested income indicator) or proof of pension. Keep the written request and the response.',
      },
      {
        titolo: 'You accepted a revolving card without reading the APR',
        testo:
          'Ask for the repayment plan and APR. If you can, pay off the debt or increase the payment. Compare the cost with an ordinary loan.',
      },
      {
        titolo: 'You asked for portability and a charge didn\'t go through',
        testo:
          'Contact the new bank immediately and ask why. In the meantime, pay your bill or charge using another method. Keep the portability request.',
      },
    ],
    tabella: {
      titolo: 'Account and card: when they are convenient',
      colonne: ['Instrument', 'When it\'s free or convenient', 'What to check'],
      righe: [
        ['Free basic account', 'ISEE (means-tested income indicator) less than €11,600: no fee and nothing bollo (tax stamp or car tax)', 'Operations included and certification ISEE (means-tested income indicator)'],
        ['Basic retirement account', 'Gross annual pension up to €18,000: free of charge', 'bollo (tax stamp or car tax) of €34.20 per year'],
        ['Ordinary account', 'Canon and bollo (tax stamp or car tax) depend on the conditions', 'Annual total of rent, bollo (tax stamp or car tax) and operations'],
        ['Revolving card', 'Pay the debt in installments, but with interest', 'APR, minimum installment and principal amount'],
      ],
      nota: 'Sources: Bank of Italy, The economy for all, The basic account; guide The current account in simple words (August 2026); guide Consumer credit in simple words.',
    },
    faq: [
      {
        domanda: 'Is the basic account always free?',
        risposta:
          'No. It is free, and without bollo (tax stamp or car tax), with ISEE (means-tested income indicator) less than €11,600. In other cases you pay the fee set by the bank, which may be lower than that of an ordinary account.',
      },
      {
        domanda: 'If the pension exceeds €18,000 how does it work?',
        risposta:
          'The basic account can be opened, but you pay the fee set by the bank. The bollo (tax stamp or car tax) of €34.20 is paid, except in the case of the ISEE (means-tested income indicator) below €11,600.',
      },
      {
        domanda: 'Is the debit card payable?',
        risposta:
          'The basic account includes a debit card and basic transactions. Some operations beyond the package may have a cost. Check the summary document.',
      },
      {
        domanda: 'How long does it take to switch accounts?',
        risposta:
          'The new bank must complete the porting within 12 working days. Closing the old account is not automatic: you must specifically request it.',
      },
      {
        domanda: 'Can I close the account whenever I want?',
        risposta:
          'Yes. The account can be closed at any time without closing costs. You may have to pay the fee for the period it is open and the services used.',
      },
    ],
    professionista: [
      'If the account is jointly held or there are delegations and recurring charges.',
      'If the bank refuses portability or asks for closing costs.',
      'If you are thinking about a revolving card to pay in installments for an expense that you cannot pay immediately.',
    ],
  },

  'risparmiare-sulla-spesa': {
    dueRighe:
      'To compare two formats of the same product look at the price per kilo or per litre. The price of the package, alone, does not say which costs less.',
    paroleSemplici: [
      'In shops the unit price is the price of a unit of measurement, such as a kilo or a litre. For products sold by weight or volume it must be displayed together with the sales price.',
      'Example: a 500 g pack costs €1.20. The price per kilo is 1.20 divided by 0.50, i.e. €2.40/kg. A 1 kg format at €2.10 costs €2.10/kg: per kilo it costs less.',
      'According to ISTAT (the National Institute of Statistics), in November 2026 consumer prices rose by 5.4% in one year. The shopping cart rose 2.2%. Comparing the unit price helps defend against increases.',
      'The price per kilo also helps with discounts. A 30% discount on an already inflated price can hide a higher price of a similar product without a discount.',
    ],
    glossario: [
      {
        termine: 'Unit price',
        spiegazione: 'The price of a unit of measurement of the product, such as a kilo, a liter, or a meter.',
      },
      {
        termine: 'Price per kilo',
        spiegazione: 'The unit price for products sold by weight. It is obtained by dividing the price by kilograms.',
      },
      {
        termine: 'Supermarket brand',
        spiegazione: 'The store-brand product, often produced in a factory that also works for other brands.',
      },
      {
        termine: 'Receipt',
        spiegazione: 'The sales document with prices, discounts and quantities. It is used to check and request refunds.',
      },
      {
        termine: 'Flyer',
        spiegazione: 'The leaflet with the offers of the period. Prices must be compared with unit prices.',
      },
      {
        termine: 'ISTAT',
        spiegazione: 'The National Institute of Statistics, which measures, among other things, the trend in consumer prices.',
      },
    ],
    passi: [
      {
        titolo: 'Look for the unit price',
        testo:
          'Look at the shelf sign and the packaging. Search for the price per kilo, liter or piece. If there is, compare that instead of the package price.',
      },
      {
        titolo: 'Calculate it when it is missing',
        testo:
          'Divide the package price by the quantity in kilograms or liters. For 500 g, the quantity is 0.50 kg. For 750 ml, the quantity is 0.75 litres.',
      },
      {
        titolo: 'Compare similar formats and products',
        testo:
          'Compare the same type of product and the same quality. A large format may cost less per kilo, but only if you consume it all.',
      },
      {
        titolo: 'Check deadlines and stocks',
        testo:
          'Look at the expiration date and the amount you actually use. The large format is convenient if it doesn\'t end up in the trash. For long-life products you can stock up calmly.',
      },
      {
        titolo: 'Check the price at the checkout',
        testo:
          'Read the receipt and compare the price paid with the one displayed. Check that the discount has been applied. If there is a difference, ask for it immediately at the point of sale.',
      },
    ],
    controlli: [
      'You found the price per kilo or per liter on the shelf or on the package.',
      'You compared two sizes using the same unit price.',
      'You have checked the expiry date and the quantity you consume.',
      'You have read the receipt and verified the price applied.',
    ],
    quantoCiVuole: [
      'The comparison takes a few seconds on the shelf. For two formats, one division is enough.',
      'If you buy 20 kg of a product in a year, going from €2.40/kg to €2.10/kg reduces your spending by €6.',
      'The biggest savings come from the supplies you actually consume. Don\'t buy just for the large size.',
    ],
    quandoNo: [
      'The unit price is not enough if the product is different. Compare the same quality and same use.',
      'If the large format expires before you use it, the savings are lost.',
      'Some services, catering, auctions and art objects are excluded from the unit price obligation. For bulk products, only the price per unit of measurement is displayed.',
    ],
    seSbagli: [
      {
        titolo: 'You paid more than the advertised price',
        testo:
          'Immediately ask the store to apply the price of the shelf or sign. Keep the receipt and photo of the price. If they don\'t resolve, ask for a refund of the difference.',
      },
      {
        titolo: 'The discount was not applied',
        testo:
          'Show your receipt and flyer or sign. Ask for a refund of the difference. Keep proof of the displayed discount.',
      },
      {
        titolo: 'You bought too much and threw it away',
        testo:
          'Next time, take the format you consume before the expiry date. The savings per kilo are not worth it if half the product ends up in the garbage.',
      },
    ],
    tabella: {
      titolo: 'Comparison per kilo: an example',
      colonne: ['Packaging', 'Price', 'Price per kilo'],
      righe: [
        ['500 g', '1,20 €', '€2.40/kg'],
        ['1kg', '2,10 €', '€2.10/kg'],
        ['500 g on offer', '0,99 €', '€1.98/kg'],
      ],
      nota: 'Calculation example. On the shelf, look for the unit price already displayed; if missing, divide the price by the quantity in kilograms or litres.',
    },
    faq: [
      {
        domanda: 'Why is the price per kilo more useful than the price of the package?',
        risposta:
          'Because it compares the same quantity of product. A larger package may cost less per pound even if the total price is higher.',
      },
      {
        domanda: 'Is the discount in the flyer always convenient?',
        risposta:
          'No. A discount may be calculated on an already inflated price. Compare the unit price with that of a similar product and with the price of the days before.',
      },
      {
        domanda: 'What do I do if the price at the checkout is different?',
        risposta:
          'Ask immediately for the displayed price to be applied. Keep your receipt and a photo of the sign. If the store doesn\'t resolve, ask for a refund of the difference.',
      },
      {
        domanda: 'Is the large format always worth it?',
        risposta:
          'No. It is better if the price per kilo is lower and if you consume all the product within the expiry date. If you throw it away, the savings are lost.',
      },
      {
        domanda: 'Is the unit price mandatory?',
        risposta:
          'Yes, for products offered to consumers the price per unit of measurement must be indicated together with the sales price. It is not needed when it coincides with the selling price. There are some exclusions, such as services and auctions.',
      },
    ],
    professionista: [
      'If a price difference or discount involves a significant amount and the store does not respond.',
      'If the product is defective or the label does not indicate the unit price.',
      'If you have a very tight budget and struggle to make ends meet.',
    ],
  },
};
