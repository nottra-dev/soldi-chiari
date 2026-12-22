import type { PaginaChiave } from '../tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2B2: Record<string, PaginaChiave> = {
  'rinegoziare-mutuo': {
    inBreve: {
      lead:
        'Renegotiating your mortgage means changing the terms with your own bank. It costs little, but the bank has to agree.',
      punti: [
        'Bank and customer can agree to change the terms without costs, with a private agreement even if not authenticated.',
        'It is an option for the bank, not an obligation: you may not get a yes.',
        'It is not a new mortgage: no notary, the mortgage stays and no replacement tax is paid.',
      ],
    },
    aChiServe: [
      'People with a mortgage who think they can pay less interest.',
      'People who already have another bank’s offer to use as leverage.',
    ],
    aChiNo: [
      'People looking for certainty: the bank can refuse.',
      'People who need to stop paying instalments: renegotiation does not suspend them.',
    ],
    esempio: {
      titolo: 'From 4% to 3%: what to ask for',
      righe: [
        'You still owe €120,000 over 20 years at 4%.',
        'Ask your bank to move the rate to 3%.',
        'If it agrees, you pay less interest without going to a notary.',
      ],
      totale: 'If it refuses, you can talk to another bank about a switch (surroga).',
      nota: 'Example to explain the rule. Savings depend on the rate, the debt left and the years remaining.',
    },
    dati: {
      titolo: 'Renegotiation and switch: the differences',
      colonne: ['Item', 'Renegotiation', 'Mortgage switch (surroga)'],
      righe: [
        ['Who decides', 'Your bank: it is an agreement, it can say no', 'The new bank checks income and property'],
        ['Notary and taxes', 'No notary, no replacement tax', 'Zero costs by law; taxes not due'],
        ['Mortgage', 'Stays as it is', 'The change of creditor is noted'],
        ['Cost for you', 'Zero only if the bank agrees without costs', 'Zero by law'],
        ['Interest deduction', 'Remains, on the part left', 'Remains, on the part left'],
      ],
      nota: 'Renegotiation is a possible agreement with your bank. A switch changes the bank and follows its own rules.',
      fonte: {
        nome: 'Bank of Italy — Consolidated Banking Act, art. 120-quater, paragraph 5',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I renegotiate my mortgage with my own bank?',
        risposta:
          'Book an appointment, send a written request and bring a quote from another bank. The change can be agreed without costs with a private agreement even if not authenticated (art. 120-quater, paragraph 5, Consolidated Banking Act).',
      },
      {
        domanda: 'How much does it cost to renegotiate a mortgage?',
        risposta:
          'If the bank agrees to the change without costs, it costs you nothing: no notary, no taxes, no investigation fee. Still ask for the full statement in writing before signing.',
      },
      {
        domanda: 'Can the bank refuse to renegotiate the mortgage?',
        risposta:
          'Yes. The law allows an agreement, it does not give the customer a right to one. If the bank says no, ask for the reason in writing and consider a switch to another bank.',
      },
      {
        domanda: 'Renegotiate or switch the mortgage: what is the difference?',
        risposta:
          'With renegotiation you stay with your bank and change the terms. With a switch you change bank: the law sets zero costs for you and the mortgage stays with a note.',
      },
      {
        domanda: 'Does renegotiating the mortgage affect the interest tax deduction?',
        risposta:
          'No. The deduction remains, but it is based on the part of the mortgage left. You do not lose it just because the terms changed.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'Try a different rate and see the payment and total interest before you ask for the appointment.',
    },
  },

  'estinzione-anticipata': {
    inBreve: {
      lead:
        'On home loans there is no penalty for paying off early. The clause is void by law.',
      punti: [
        'Article 120-ter of the Consolidated Banking Act: a clause that sets a penalty for repaying a home loan early is void.',
        'The rule covers mortgages for the home or business of an individual; mortgages in a company’s name follow the contract.',
        'Two documents still need to be requested: the receipt and the cancellation of the mortgage, which the bank must do at no cost to you.',
      ],
    },
    aChiServe: [
      'People who want to pay off the mortgage early, in full or in part.',
      'People with an inheritance or extra savings who want to know what closing costs.',
    ],
    aChiNo: [
      'People whose mortgage is in a company’s name: there the contract decides.',
      'People who think the mortgage disappears while an instalment or a fee is still unpaid.',
    ],
    esempio: {
      titolo: 'An inheritance to close the mortgage',
      righe: [
        'You have a first-home mortgage and want to close it with an inheritance.',
        'The bank cannot charge you a penalty.',
        'Ask for the payoff statement and the document that cancels the mortgage.',
      ],
      totale: 'Penalty due: zero.',
      nota: 'The penalty clause may still be written in the contract, but on home loans it does not apply.',
    },
    dati: {
      titolo: 'Early repayment penalty',
      colonne: ['Type of mortgage', 'Penalty', 'Rule'],
      righe: [
        ['First home signed from 2/2/2007', 'None: the clause is void', 'Art. 120-ter, Consolidated Banking Act'],
        ['Home or professional activity from 3/4/2007', 'None: the clause is void', 'Art. 120-ter, Consolidated Banking Act'],
        ['First home before 2/2/2007', '0.50% of the debt left on variable rate', 'ABI agreement of 2 May 2007'],
        ['Fixed-rate mortgage before 2007', '1.90% or 1.50% depending on the stage of the plan', 'ABI agreement of 2 May 2007'],
        ['Last two years of the repayment plan', 'Zero', 'ABI agreement of 2 May 2007'],
      ],
      nota: 'The percentages apply to the debt left. For home loans signed from 2 February 2007 the penalty is not due.',
      fonte: {
        nome: 'Bank of Italy — Consolidated Banking Act, art. 120-ter (early repayment)',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'When is there no penalty for repaying a mortgage early?',
        risposta:
          'The clause that sets a penalty is void on mortgages for the home or business of an individual. It applies to mortgages signed from 2 February 2007 (first home) or 3 April 2007 (other cases).',
      },
      {
        domanda: 'Early repayment penalty for mortgages before 2007: how much is it?',
        risposta:
          'The ABI agreement of 2 May 2007 applies. On variable-rate loans the penalty is 0.50% of the debt left. On fixed-rate loans it is 1.90% or 1.50% depending on the stage of the plan, down to zero in the last two years.',
      },
      {
        domanda: 'How is the payoff statement calculated?',
        risposta:
          'The bank calculates it: it includes instalments, interest and fees, with a value date. It is the exact amount to close the mortgage on that day. If you pay days later, ask for an updated one.',
      },
      {
        domanda: 'How long does the bank have to cancel the mortgage after repayment?',
        risposta:
          'The bank issues the receipt and notifies the conservator within 30 days, at no cost to the debtor. If it does not, the conservator cancels the mortgage automatically the following day, free of charge.',
      },
      {
        domanda: 'Is cancelling the mortgage free?',
        risposta:
          'Yes. Article 40-bis of the Consolidated Banking Act says the bank must send the notice at no cost to the debtor. If the bank does not, the automatic cancellation has no cost.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'See the debt left and the interest remaining before you ask for the payoff statement.',
    },
  },

  'sospendere-rate-mutuo': {
    inBreve: {
      lead:
        'If you lose your job or work fewer hours, you can ask to pause your instalments with the Gasparrini Fund.',
      punti: [
        'From 1 January 2024 you need an ISEE (the indicator of income and assets) no more than €30,000.',
        'The mortgage must not exceed €250,000 and you must not have used more than 18 months of suspension already.',
        'It is not a non-repayable grant: paused instalments are recovered later, with a longer plan.',
        'The application goes to the bank that holds your mortgage, not to the Fund. The decision usually arrives within 15 days.',
      ],
    },
    aChiServe: [
      'People who lost their job or had their hours reduced.',
      'People with a first-home mortgage and an ISEE under €30,000.',
    ],
    aChiNo: [
      'People with a mortgage over €250,000 or an ISEE over €30,000.',
      'People looking for free money: the Fund pauses the instalments, it does not cancel them.',
    ],
    esempio: {
      titolo: 'A €600 monthly payment',
      righe: [
        'You lose your job and your payment is €600 a month.',
        'Ask the Gasparrini Fund to suspend it: you pay nothing for the agreed period.',
        'Interest and the length of the loan move forward.',
      ],
      totale: 'During the suspension the Fund reimburses half of the interest accrued.',
      nota: 'It does not pay part of the instalment: it pauses the whole instalment and lengthens the plan.',
    },
    dati: {
      titolo: 'How long the suspension lasts',
      colonne: ['Length of the event', 'Months you can pause', 'How it works'],
      righe: [
        ['From 30 to 150 working days', '6 months', 'The event must be after the mortgage was signed and within 3 years before the application'],
        ['From 151 to 302 working days', '12 months', 'The application goes to the bank'],
        ['Over 303 working days', '18 months', 'The bank sends the documents to Consap within 10 days'],
        ['Maximum already used', '18 months', 'A suspension obtained directly from the bank also counts'],
      ],
      nota: 'Requirements and durations updated to 1 January 2024. The Fund is managed by Consap for the Ministry of Economy.',
      fonte: {
        nome: 'Consap — Mortgage suspension fund for the purchase of the first home',
        url: 'https://www.consap.it/fondo-di-sospensione-mutui-per-l-acquisto-della-prima-casa',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I pause my mortgage payments?',
        risposta:
          'Download the form from the Consap page, fill it in and give it to the bank that holds your mortgage, with proof of the event. The bank sends the application to Consap.',
      },
      {
        domanda: 'Who can apply to the Gasparrini Fund?',
        risposta:
          'People with a non-luxury first-home mortgage, an ISEE no higher than €30,000, a mortgage up to €250,000, who suffered a serious event such as job loss, suspension or reduced hours.',
      },
      {
        domanda: 'How long does the mortgage suspension last?',
        risposta:
          'From 6 to 18 months depending on how long the event lasted: 6 months for events of 30-150 working days, 12 months for 151-302, 18 months over 303. The overall cap is 18 months.',
      },
      {
        domanda: 'Does the Gasparrini Fund pay the instalments for me?',
        risposta:
          'No. It pauses the instalment, lengthens the repayment plan and reimburses 50% of the interest accrued on the debt left during the suspension.',
      },
      {
        domanda: 'What ISEE do I need to pause my mortgage?',
        risposta:
          'From 1 January 2024 the ISEE must not exceed €30,000. You also need a mortgage up to €250,000 and no more than 18 months of suspension already used.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'See how much the payment weighs and how the plan changes when the suspension ends.',
    },
  },

  'surroga-gratuita': {
    inBreve: {
      lead:
        'Moving your mortgage to another bank is free by law. You do not need a reason and there are no penalties.',
      punti: [
        'Article 120-quater of the Consolidated Banking Act: the switch is completed within 30 working days.',
        'If the original bank delays, it must pay 1% of the loan for each month or part of a month of delay.',
        'The new bank can say no: a switch is not a right to get a mortgage.',
      ],
    },
    aChiServe: [
      'People with a mortgage who found another bank with a lower rate.',
      'People who want to change bank without a notary and without costs.',
    ],
    aChiNo: [
      'People who think asking is enough: the new bank must approve.',
      'People who want to replace the mortgage with a new one: there the notary and taxes come back.',
    ],
    esempio: {
      titolo: 'From €150,000 at 4% to another bank at 3%',
      righe: [
        'You have a €150,000 mortgage at 4%.',
        'You find a bank at 3% and ask for a switch (surroga).',
        'The loan moves to the new bank with no switch costs.',
        'Always compare the payment and the APR (the total cost of the credit).',
      ],
      totale: 'Switch costs: zero by law.',
      nota: 'Savings depend on the difference in rate, the debt left and the years remaining.',
    },
    dati: {
      titolo: 'What you do not pay with a switch',
      colonne: ['Item', 'What happens', 'Rule'],
      righe: [
        ['Investigation fees', 'None for you: they are prohibited', 'Art. 120-quater, paragraph 4'],
        ['Appraisal and notary', 'They cannot be charged to the customer: in practice the incoming bank pays them', 'Art. 120-quater, paragraph 4'],
        ['Replacement tax and stamp duty', 'They are not paid', 'Art. 8, paragraph 4-bis, Law Decree 7/2007'],
        ['Mortgage', 'It is not cancelled: the change of creditor is noted', 'Art. 120-quater'],
        ['Delay by the original bank', 'It pays 1% of the loan for each month or part of a month', 'Art. 120-quater'],
      ],
      nota: 'The switch does not force you to change any insurance policies, but read the terms.',
      fonte: {
        nome: 'Bank of Italy — Consolidated Banking Act, art. 120-quater (mortgage switch)',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How much does switching a mortgage cost?',
        risposta:
          'Zero by law. The bank cannot charge fees, commissions or penalties, even indirectly. Appraisal and notary cannot be charged to the customer.',
      },
      {
        domanda: 'Is switching a mortgage free by law?',
        risposta:
          'Yes, for individuals and micro-businesses. The law forbids making the switch costly and you do not need to give a reason.',
      },
      {
        domanda: 'How long does the bank have to complete the switch?',
        risposta:
          'The switch is completed within 30 working days. If the original bank delays, it must pay 1% of the loan for each month or part of a month of delay. You must ask for it: it does not arrive by itself.',
      },
      {
        domanda: 'Can the bank refuse a mortgage switch?',
        risposta:
          'Yes. A switch is not a right to get a mortgage: the new bank checks income and property and can refuse.',
      },
      {
        domanda: 'Who pays the notary and appraisal in a switch?',
        risposta:
          'The law forbids charging them to the customer: in practice the incoming bank pays. The mortgage is not cancelled: the change of creditor is noted.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/rata-mutuo/',
      nome: 'Mortgage payment and cost calculator',
      perche: 'Compare the payment at the old rate and the new rate before you sign the request.',
    },
  },

  'canone-conto-corrente': {
    inBreve: {
      lead:
        'The only charge set by law is stamp duty. The account fee and the other items are the bank’s prices.',
      punti: [
        'Stamp duty of €34.20 a year for individuals, not due if the average yearly balance does not exceed €5,000.',
        'The free basic account has strict rules: no other payment account in Italy and ISEE below the threshold.',
        'Free account switch in 12 working days. Closing the account has no penalty and no closing fee.',
      ],
    },
    aChiServe: [
      'People who want to know which account charges are really compulsory.',
      'People with an ISEE up to €11,600 who can ask for the free basic account.',
    ],
    aChiNo: [
      'People who think the account fee is set by law: the bank sets it.',
      'People who want to close an account with active direct debits: first move salary and bills.',
    ],
    esempio: {
      titolo: 'An account fee of €6 a month',
      righe: [
        'Fee €6 a month: €72 a year.',
        'If another account costs €3 a month, you save €36 a year.',
        'Compare transfers, cash withdrawals and card too.',
      ],
      totale: '€36 a year saved.',
      nota: 'The basic account is free, and stamp duty exempt, with an ISEE up to €11,600.',
    },
    dati: {
      titolo: 'What is compulsory and what is not',
      colonne: ['Item', 'Compulsory by law', 'Who sets it'],
      righe: [
        ['Stamp duty €34.20', 'Yes, above €5,000 average balance', 'The State'],
        ['Account fee', 'No', 'The bank'],
        ['Withdrawal and transfer fees', 'No', 'The bank'],
        ['Closing fees', 'No: closing is free', 'The law forbids them'],
        ['Account switch fees', 'No: they are prohibited', 'The law forbids them'],
      ],
      nota: 'Average yearly cost in 2024 reported by Bank of Italy: €101.1 for traditional accounts, €30.6 for online accounts, €71.6 for post office accounts.',
      fonte: {
        nome: 'Bank of Italy — The current account in plain words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How much is the stamp duty on a current account?',
        risposta:
          'It is €34.20 a year for individuals. With quarterly statements it is €8.55 a quarter. You pay it only if the average yearly balance exceeds €5,000.',
      },
      {
        domanda: 'When do I not pay stamp duty on my current account?',
        risposta:
          'When the average yearly balance does not exceed €5,000. The basic account is exempt from stamp duty with an ISEE up to €11,600.',
      },
      {
        domanda: 'What is the free basic account?',
        risposta:
          'It is an account that is free by law and exempt from stamp duty for people with an ISEE up to €11,600 and no other payment account in Italy. It is also free for pensioners with yearly gross income up to €18,000, but there stamp duty is still due.',
      },
      {
        domanda: 'How much does it cost to close a current account?',
        risposta:
          'Nothing: closing has no penalty and no closing fee. The bank can however ask for a refund of extra services you requested.',
      },
      {
        domanda: 'How long does the bank have to switch my account?',
        risposta:
          'The switch takes 12 working days and is free. Transfer fees are prohibited. If the bank is late, it pays €40 plus a daily increase.',
      },
    ],
    strumento: {
      href: '/en/risparmio/costi-conto-corrente/',
      nome: 'What a current account costs',
      perche: 'Read the information sheet item by item and compare fee, withdrawals and transfers.',
    },
  },
};
