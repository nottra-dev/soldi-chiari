import type { PaginaChiave } from '../tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2C: Record<string, PaginaChiave> = {
  'risparmiare-sulla-spesa': {
    inBreve: {
      lead:
        'To compare two sizes of the same product, look at the price per kilo or per litre. The pack price alone does not tell you which costs less.',
      punti: [
        'On the shelf look for the unit price: usually written in €/kg or €/litre.',
        'If it is missing, divide the pack price by the kilos or litres.',
        'A percentage discount is not enough: always compare the unit price.',
      ],
    },
    aChiServe: [
      'People comparing two different sizes who do not want to be fooled by a discount.',
      'People who want to know why the shelf price and the pack price are not enough.',
    ],
    aChiNo: [
      'People who always buy one size and never compare it with others.',
      'People looking for the absolute lowest price: quality and how much you really use also count.',
    ],
    esempio: {
      titolo: 'Comparing by the kilo',
      righe: [
        '500 g pack at €1.20: 1.20 ÷ 0.50 = €2.40/kg.',
        '1 kg pack at €2.10: €2.10/kg.',
        '500 g pack on offer at €0.99: €1.98/kg.',
      ],
      totale: 'The 1 kg pack costs less per kilo than the 500 g pack at full price.',
      nota: 'Teaching example. If the unit price is missing, divide the price by the amount in kilos or litres.',
    },
    dati: {
      titolo: 'Pack price and price per kilo',
      colonne: ['Pack', 'Price', 'Price per kilo'],
      righe: [
        ['500 g', '€1.20', '€2.40/kg'],
        ['1 kg', '€2.10', '€2.10/kg'],
        ['500 g on offer', '€0.99', '€1.98/kg'],
      ],
      nota: 'Teaching example. In November 2026 ISTAT reported consumer prices up 5.4% over a year; the shopping basket up 2.2%.',
      fonte: {
        nome: 'ISTAT (Italian statistics institute) — Consumer prices, November 2026 (press release of 16 December 2026)',
        url: 'https://www.istat.it/comunicato-stampa/prezzi-al-consumo-novembre-2026/',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'Why is the price per kilo more useful than the pack price?',
        risposta:
          'Because it compares the same amount of product. A bigger pack can cost less per kilo even if the total price is higher.',
      },
      {
        domanda: 'How do I work out the price per kilo?',
        risposta:
          'Divide the pack price by the amount in kilograms. A 500 g pack costs €1.20: 1.20 divided by 0.50 gives €2.40/kg.',
      },
      {
        domanda: 'Is a flyer discount always a good deal?',
        risposta:
          'No. A discount can be worked out on an inflated price. Compare the unit price with a similar product and with the price of the days before.',
      },
      {
        domanda: 'Is the big pack always better?',
        risposta:
          'No. It is better only if you use all the product before it expires and if you have space. Saving per kilo is no use if you throw half the pack away.',
      },
      {
        domanda: 'What should I do if the till price is different?',
        risposta:
          'Keep the receipt and ask for the difference back straight away. Also check that discounts are worked out on the right price.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your question about shopping and it points you to the right guide or sum.',
    },
  },

  'bonus-sociale': {
    inBreve: {
      lead:
        'The social bonus is a discount on your bill for low-income households. You do not apply with a form: you need a valid ISEE and a supply in the name of a household member.',
      punti: [
        'From 1 January 2026 the ISEE threshold is €9,796 with up to three dependent children, €20,000 with four or more.',
        'The contract must be in the name of a household member and the supply must be active and for home use.',
        'The discount starts with the DSU filed with INPS: on the bill it usually arrives after a few months.',
      ],
    },
    aChiServe: [
      'Households with an ISEE below the threshold who get electricity, gas or water bills.',
      'People with a low ISEE who do not see the discount on their bill and want to know why.',
    ],
    aChiNo: [
      'People whose bill is in the landlord’s name: the bonus does not arrive.',
      'People looking for the bonus for physical hardship: that needs a separate application.',
    ],
    esempio: {
      titolo: 'Electricity bonus 2026: how much it is worth',
      righe: [
        'Household of 1 or 2 people: €146.00 a year, €12.00 a month.',
        'Household of 3 or 4 people: €186.15 a year, €15.30 a month.',
        'More than 4 people: €204.40 a year, €16.80 a month.',
      ],
      totale: 'The discount is the same each month and adds to gas and water, if due.',
      nota: 'ARERA values in force from the first quarter of 2026 to 31 December 2026.',
    },
    dati: {
      titolo: 'Electricity social bonus 2026, yearly amounts',
      colonne: ['Household members', 'Yearly bonus', 'Monthly bonus'],
      righe: [
        ['1 or 2 members', '€146.00', '€12.00'],
        ['3 or 4 members', '€186.15', '€15.30'],
        ['More than 4 members', '€204.40', '€16.80'],
      ],
      nota: '2026 ISEE thresholds: €9,796 with up to three dependent children, €20,000 with four or more. ARERA values valid to 31 December 2026.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Social bonus for economic hardship: who qualifies',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I get the social bonus?',
        risposta:
          'There is no separate application for economic hardship. File the DSU with INPS to get your ISEE. If the supply is in the name of a household member and is active and for home use, the discount starts automatically.',
      },
      {
        domanda: 'What is the ISEE threshold for the 2026 social bonus?',
        risposta:
          'From 1 January 2026: €9,796 for households with up to three dependent children and €20,000 for families with at least four. ARERA updates the value every three years.',
      },
      {
        domanda: 'How much is the 2026 electricity social bonus?',
        risposta:
          '€146.00 a year for 1 or 2 members, €186.15 for 3 or 4 members, €204.40 for more than 4. It is the same each month, up to 31 December 2026.',
      },
      {
        domanda: 'Why does the bonus not arrive even with a low ISEE?',
        risposta:
          'Check who the bill is in the name of and how the supply is used. If the contract is in the name of someone outside the household, or the supply is not for home use or not active, the bonus is not due.',
      },
      {
        domanda: 'Is the social bonus the same for electricity, gas and water?',
        risposta:
          'No. Amounts differ by sector. The electricity discount adds to gas and water, if due. Updated amounts are on the ARERA page.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/isee/',
      nome: 'ISEE calculator',
      perche: 'Get an ISEE estimate to see if you can fall under the threshold.',
    },
  },

  'costi-conto-corrente': {
    inBreve: {
      lead:
        'A current account costs money in fees, stamp duty and commissions. The sum of these items is its real price.',
      punti: [
        'The account fee is the fixed amount the bank charges each month or year.',
        'Stamp duty is €34.20 a year, if the average balance exceeds €5,000.',
        'To compare two accounts, add up the items you really use over twelve months.',
      ],
    },
    aChiServe: [
      'People who want to work out the real yearly cost of their account, not just the fee.',
      'People who want to know which document lists all the charges.',
    ],
    aChiNo: [
      'People who look only at the fee: a zero-fee account can cost more than one with a fee.',
      'People who do not use the account: with no transactions, the real cost is mostly stamp duty.',
    ],
    esempio: {
      titolo: 'Example: two accounts, same use',
      righe: [
        'Account A: fee €0, withdrawals and transfers included.',
        'Account B: fee €72 a year, 24 withdrawals at €1 and 12 transfers at €1.50.',
        'Total without stamp duty: Account A €0, Account B €114.',
      ],
      totale: 'Difference over a year: €114.',
      nota: 'Teaching example with hypothetical costs. Real terms are in your bank’s summary sheet.',
    },
    dati: {
      titolo: 'The cost items',
      colonne: ['Item', 'How it works', 'Who sets it'],
      righe: [
        ['Account fee', 'Fixed monthly or yearly amount', 'The bank'],
        ['Stamp duty', '€34.20 a year if the average balance exceeds €5,000', 'The State'],
        ['Withdrawals', 'Cost per withdrawal, if any', 'The bank'],
        ['Transfers', 'Cost per transfer, if any', 'The bank'],
        ['Card', 'Yearly fee or cost per use', 'The bank'],
      ],
      nota: 'For the comparison use the summary sheet and three months of bank statements.',
      fonte: {
        nome: 'Bank of Italy — The current account in plain words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How much does a current account cost a year?',
        risposta:
          'It depends on fees, stamp duty and commissions. Take the items you really use and add them up over twelve months. The fee alone does not show the real cost.',
      },
      {
        domanda: 'How much is stamp duty on a current account?',
        risposta:
          'It is €34.20 a year for individuals, if the average balance exceeds €5,000. Below that threshold you do not pay it.',
      },
      {
        domanda: 'Where do I find all the cost items?',
        risposta:
          'In the summary sheet your bank must give you. It lists fees, stamp duty, withdrawals, transfers, card and other services, with the items that depend on your use.',
      },
      {
        domanda: 'Is a zero-fee account always better?',
        risposta:
          'Not always. If you pay for every withdrawal or transfer, the account can cost more than one with a fee but included transactions. Count the transactions you really make.',
      },
      {
        domanda: 'How do I compare two accounts?',
        risposta:
          'Take three months of statements, count withdrawals, transfers and card payments, and apply both accounts’ terms. Then compare the yearly total, stamp duty included.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/spese-mensili/',
      nome: 'Monthly spending calculator',
      perche: 'Add your fixed costs and see how much they weigh each month.',
    },
  },

  'abbonamenti-dimenticati': {
    inBreve: {
      lead:
        'Subscriptions renew by themselves. A ten-minute check of your bank statements can save you hundreds of euros a year.',
      punti: [
        'Open the last three months of statements and look for payments that repeat with the same amount.',
        'For each subscription check the renewal date and how much notice you must give to cancel.',
        'Cancel through the channel your provider sets and ask for written confirmation.',
      ],
    },
    aChiServe: [
      'People who do not remember all their active subscriptions and see odd charges on the account.',
      'People who want to cancel before the automatic renewal and keep proof.',
    ],
    aChiNo: [
      'People who have not checked their statements yet: without a list you cannot cancel anything.',
      'People looking for an automatic refund: cancellation applies from the next renewal, unless you cancel within 14 days.',
    ],
    esempio: {
      titolo: 'Example: three subscriptions at €10 a month',
      righe: [
        'Three subscriptions at €10 a month: €30 a month.',
        'In a year: €30 × 12 = €360.',
        'If you cancel the one you do not use, you save €120 a year.',
      ],
      totale: 'A ten-minute check can be worth €120.',
      nota: 'Teaching example with hypothetical amounts. Count the subscriptions you really have.',
    },
    dati: {
      titolo: 'What to check before cancelling',
      colonne: ['What', 'Where to find it', 'Why it matters'],
      righe: [
        ['Recurring charges', 'Last three months of statements', 'They bring out forgotten subscriptions'],
        ['Renewal date', 'Contract or online account', 'After renewal you pay for another period'],
        ['Notice required', 'Contract or terms', 'Before the deadline cancellation is easier'],
        ['Cancellation channel', 'Contract or online account', 'The wrong channel does not count as cancellation'],
        ['Written confirmation', 'Email or online account', 'It is proof if the charge comes back'],
      ],
      nota: 'If the contract was signed online or outside a shop, you usually have 14 days to cancel.',
      fonte: {
        nome: 'MIMIT (Italian ministry for enterprises) — Right of withdrawal, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I find forgotten subscriptions?',
        risposta:
          'Open the last three months of bank statements and note every payment that repeats with the same amount. That is a subscription. For each one find the renewal date and the notice required.',
      },
      {
        domanda: 'How much notice do I need to cancel a subscription?',
        risposta:
          'It depends on the contract. The renewal date and the notice are in the contract or your online account. Check them before cancelling.',
      },
      {
        domanda: 'Do I have 14 days to cancel after signing online?',
        risposta:
          'If the contract was signed online or outside a shop, you usually have 14 days to cancel. The deadline and steps are in the contract.',
      },
      {
        domanda: 'How do I cancel a subscription?',
        risposta:
          'Use the channel your provider sets, for example the online account, an email or recorded post, and ask for written confirmation. Keep proof of sending.',
      },
      {
        domanda: 'What if the charge still arrives after cancellation?',
        risposta:
          'Check next month’s statement. If the charge still arrives, write to the provider with proof of cancellation and ask for a refund.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/risparmio-annuale/',
      nome: 'Yearly savings calculator',
      perche: 'Add the subscriptions you cancel and see how much you save in a year.',
    },
  },

  'conti-e-carte-senza-costi': {
    inBreve: {
      lead:
        'An account with no fee is not always free. A free card can cost a lot if you use it often.',
      punti: [
        'The basic account is free, and stamp-duty exempt, with an ISEE under €11,600.',
        'For pensioners with yearly gross income up to €18,000 the fee is free, but you still pay €34.20 stamp duty.',
        'Switching accounts is free and takes 12 working days.',
      ],
    },
    aChiServe: [
      'People who want to know when the basic account is really free.',
      'People who must choose between a debit card, a charge card and a revolving card.',
    ],
    aChiNo: [
      'People who already have a payment account in Italy: the free basic account requires having no other accounts.',
      'People looking for a revolving card to pay in instalments: interest can weigh a lot.',
    ],
    esempio: {
      titolo: 'Example: standard account and basic account',
      righe: [
        'Standard account: €6 a month, that is €72 a year.',
        'Average balance above €5,000: stamp duty of €34.20 a year.',
        'Total: €106.20 a year. With the same use, the free basic account costs €0.',
      ],
      totale: 'Saving: €106.20 a year.',
      nota: 'Teaching example. The rules for the free basic account are an ISEE under €11,600 and no other payment account in Italy.',
    },
    dati: {
      titolo: 'Account and card: when they are worth it',
      colonne: ['Item', 'When it is free or worth it', 'What to check'],
      righe: [
        ['Free basic account', 'ISEE under €11,600: no fee and no stamp duty', 'Included transactions and ISEE certificate'],
        ['Basic account for pensioners', 'Yearly gross pension up to €18,000: no fee', 'Stamp duty of €34.20 a year'],
        ['Standard account', 'Fee and stamp duty depend on the terms', 'Yearly total of fee, stamp duty and transactions'],
        ['Revolving card', 'Pay the debt in instalments, but with interest', 'APR, minimum payment and capital part'],
      ],
      nota: 'Sources: Bank of Italy, The basic account; guide The current account in plain words (August 2026).',
      fonte: {
        nome: 'Bank of Italy — Economics for everyone: The basic account',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/il-conto-di-base/index.html',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'Is the basic account always free?',
        risposta:
          'No. It is free, and stamp-duty exempt, with an ISEE under €11,600 and no other payment account in Italy. For pensioners with yearly gross pension up to €18,000 the fee is free, but stamp duty is still due.',
      },
      {
        domanda: 'What is the basic account?',
        risposta:
          'It is a basic account that banks must offer to everyone. It includes essential services, such as salary or pension credit, transfers and a debit card.',
      },
      {
        domanda: 'What is the difference between debit, charge and revolving cards?',
        risposta:
          'A debit card takes money from the account. A charge card repays the full amount at month end. A revolving card spreads the debt over time and usually has higher rates.',
      },
      {
        domanda: 'How much does changing account cost?',
        risposta:
          'The switch is free and the new bank moves salary, pensions and direct debits within 12 working days. Transfer fees are prohibited.',
      },
      {
        domanda: 'When do I pay stamp duty on the account?',
        risposta:
          'The €34.20 yearly stamp duty applies if the average balance exceeds €5,000. The basic account with an ISEE under €11,600 is exempt.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/conto-deposito/',
      nome: 'Deposit account calculator',
      perche: 'Compare what a deposit earns and what your account costs.',
    },
  },
  'ricorso-multa': {
    inBreve: {
      lead:
        'Against a fine you have two routes: an appeal to the Prefect, which is free, or to the Justice of the Peace, which costs €43. You cannot do both.',
      punti: [
        'Prefect: 60 days from notification and no fee to pay.',
        'Justice of the Peace: 30 days (60 if you live abroad) and a €43 court fee up to €1,100 in value.',
        'If you already paid the reduced fine, you can no longer appeal.',
      ],
    },
    aChiServe: [
      'People who received a notice less than 60 days ago and want to know where to appeal.',
      'People who want to challenge the fine for free, or know the cost of a judge.',
    ],
    aChiNo: [
      'People who already paid the reduced fine: payment closes the appeal route.',
      'People who already chose one route: the second becomes inadmissible.',
    ],
    esempio: {
      titolo: 'A €100 fine with a ground for appeal',
      righe: [
        'Fine: €100.',
        'Appeal to the Prefect: no court fee.',
        'Opposition to the Justice of the Peace: €43 court fee (up to €1,100 in value).',
      ],
      totale: 'Choose one route only: Prefect or Justice of the Peace.',
      nota: 'The Justice of the Peace fee changes with the value: €43 up to €1,100, €98 from €1,100 to €5,200, €237 above. The Prefect costs nothing.',
    },
    dati: {
      titolo: 'The two routes compared',
      colonne: ['Item', 'Prefect', 'Justice of the Peace'],
      righe: [
        ['Deadline', '60 days', '30 days (60 if abroad)'],
        ['Cost', 'None', 'Court fee from €43'],
        ['Who decides', 'The Prefect', 'A judge'],
        ['If the time passes', 'Appeal accepted', 'The judge decides anyway'],
        ['Suspension', 'Does not suspend extra sanctions', 'Only if requested and reasoned'],
      ],
      nota: 'Art. 203, 204 and 204-bis of the Highway Code; art. 7 Legislative Decree 150/2011; art. 13 Decree 115/2002 for the court fee.',
      fonte: {
        nome: 'Highway Code, art. 203 (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-203',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How long do I have to appeal a fine?',
        risposta:
          '60 days from notification for the Prefect, 30 days for the Justice of the Peace. People living abroad have 60 days for the Justice of the Peace.',
      },
      {
        domanda: 'How much does it cost to appeal to the Prefect?',
        risposta:
          'Nothing: the appeal to the Prefect has no court fee. You send it to the body that issued the fine, by recorded post or PEC (certified email, which has legal value), within 60 days of notification.',
      },
      {
        domanda: 'How much does the appeal to the Justice of the Peace cost?',
        risposta:
          'A €43 court fee (the charge to open the case) for disputes up to €1,100 in value. It is €98 from €1,100 to €5,200 and €237 above. If you challenge several notices, the values add up.',
      },
      {
        domanda: 'Can I appeal to the Prefect and the Justice of the Peace together?',
        risposta:
          'No. The two routes are alternatives: if you choose one, the other becomes inadmissible.',
      },
      {
        domanda: 'What happens if the Prefect does not reply?',
        risposta:
          'The issuing body sends the papers within 60 days and the Prefect decides within 120 days. If the deadlines add up and pass with no order, the appeal is accepted (art. 204, paragraph 1-bis).',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your case and it points you to guides and tools to open, with no made-up figures.',
    },
  },

  'verbale-oltre-90-giorni': {
    inBreve: {
      lead:
        'A fine must arrive within 90 days. If it arrives later, you can ask for it to be cancelled.',
      punti: [
        'Article 201, paragraph 1, Highway Code: notification within 90 days of the offence.',
        'For jointly liable people the deadline is 100 days, if the offence was reported to the driver at once.',
        'For people living abroad the deadline is 360 days.',
      ],
    },
    aChiServe: [
      'People who received a notice and want to know if it arrived late.',
      'People who kept the envelope or delivery receipt with the notification date.',
    ],
    aChiNo: [
      'People who were stopped and handed the notice at the time of the offence.',
      'People living abroad: the deadline is 360 days, so 90 days is not enough to challenge.',
    ],
    esempio: {
      titolo: 'Offence on 1 March, notice delivered on 10 June',
      righe: [
        'Date of the offence: 1 March.',
        'Date of notification: 10 June.',
        'Days passed: more than 90.',
      ],
      totale: 'Keep envelope and notice and ask for cancellation for lateness.',
      nota: 'If the deadline has passed there is no fixed sum to recover: it is the fine you do not pay.',
    },
    dati: {
      titolo: 'The three notification deadlines',
      colonne: ['Situation', 'Deadline', 'Where it is written'],
      righe: [
        ['Offender, when the offence is not reported at once', '90 days', 'Art. 201, paragraph 1'],
        ['Jointly liable person, if the offence was reported to the driver at once', '100 days', 'Art. 201, paragraph 1'],
        ['People living abroad', '360 days', 'Art. 201, paragraph 1'],
        ['Notice handed over at the time of the offence', 'The 90-day deadline does not apply in the same way', 'Art. 201, paragraph 1'],
      ],
      nota: 'Article 201, paragraph 5: the duty to pay ends if notification was not made within the set deadline.',
      fonte: {
        nome: 'Highway Code, art. 201 — notification of the notice (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-201',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'What happens if the notice arrives after 90 days?',
        risposta:
          'The duty to pay ends (art. 201, paragraph 5, Highway Code). The amount is no longer due, but you must raise the deadline in an appeal.',
      },
      {
        domanda: 'How many days do the police have to send a fine?',
        risposta:
          '90 days from the offence. If the offence was reported to the driver at once, the notice must go to jointly liable people within 100 days. For people living abroad the deadline is 360 days.',
      },
      {
        domanda: 'Does it apply if I was handed the notice in person?',
        risposta:
          'No. If the offence was reported at once, the notice is already delivered and the 90-day deadline does not apply in the same way.',
      },
      {
        domanda: 'How do I count the 90 days?',
        risposta:
          'From the day of the offence, which is on the notice. The notification date is on the delivery record or the recorded-post receipt: keep the envelope.',
      },
      {
        domanda: 'Do I have to pay the fine if the notice arrived late?',
        risposta:
          'No: if the deadline has passed, the whole amount is not due. Do not pay the reduced fine and prepare an appeal to the Prefect within 60 days of notification, citing article 201, paragraph 5.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your case and it points you to guides and tools to open, with no made-up figures.',
    },
  },

  'rateizzare-multa': {
    inBreve: {
      lead:
        'Paying a fine in instalments is not a negotiation. The law sets income thresholds and a minimum amount for each instalment.',
      punti: [
        'You need taxable income up to €10,628.16, plus €1,032.91 for each person living with you.',
        'The fine must be over €200: below that sum, instalments do not apply.',
        'Asking for instalments means giving up the appeal to the Prefect and the Justice of the Peace.',
      ],
    },
    aChiServe: [
      'People with a fine over €200 and a low income, with ISEE and last tax return at hand.',
      'People who cannot pay all at once and prefer monthly instalments.',
    ],
    aChiNo: [
      'People with a fine under €200: instalments under art. 202-bis do not apply.',
      'People thinking of appealing: the instalment request removes the right to appeal.',
    ],
    esempio: {
      titolo: 'A €300 fine',
      righe: [
        'Fine: €300 (above the €200 required by the rule).',
        'Taxable income: up to €10,628.16, plus €1,032.91 for each person living with you.',
        'Minimum instalment: €100.',
      ],
      totale: 'With the minimum instalment, €300 is paid in 3 instalments.',
      nota: 'Instalments carry 4.5% yearly interest. The authority replies within 90 days; with no reply the request is refused.',
    },
    dati: {
      titolo: 'Rules for paying in instalments',
      colonne: ['Rule', 'Value', 'Note'],
      righe: [
        ['Maximum taxable income', '€10,628.16', 'Plus €1,032.91 for each person living with you'],
        ['Minimum fine', 'Over €200', 'Below the threshold it does not apply'],
        ['Minimum instalment', '€100', 'The office tells you the maximum number of instalments'],
        ['Interest', '4.5% a year', 'On the amounts paid in instalments'],
        ['Reply from the authority', '90 days', 'With no reply the request is refused'],
      ],
      nota: 'Art. 202-bis of the Highway Code. The income values are set by law: check the source before you apply.',
      fonte: {
        nome: 'Highway Code, art. 202-bis — payment in instalments (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-202-bis',
        verificato: 'December 11, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I pay a fine in instalments?',
        risposta:
          'Apply to the authority that issued the notice, attaching ISEE and last tax return. Your taxable income must be within the legal threshold and the fine must be over €200.',
      },
      {
        domanda: 'What is the income threshold for paying a fine in instalments?',
        risposta:
          'Taxable income up to €10,628.16, plus €1,032.91 for each person living with you. The fine must be over €200.',
      },
      {
        domanda: 'Can I pay a fine under €200 in instalments?',
        risposta:
          'No. The instalment plan under art. 202-bis of the Highway Code applies to fines over €200.',
      },
      {
        domanda: 'If I ask for instalments, can I still appeal?',
        risposta:
          'No. The instalment request removes the right to appeal to the Prefect and the Justice of the Peace. Choose one route only.',
      },
      {
        domanda: 'How much interest do I pay on instalments?',
        risposta:
          'Instalments carry 4.5% yearly interest. The authority replies within 90 days; with no reply the request is refused.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your case and it points you to guides and tools to open, with no made-up figures.',
    },
  },

  'autovelox-omologazione': {
    inBreve: {
      lead:
        'For the Court of Cassation, it is not enough for a speed camera to be approved: it must also be type-approved. Many fines have been cancelled for this reason.',
      punti: [
        'Article 45, paragraph 6, Highway Code: devices must be approved and type-approved.',
        'Court of Cassation, order of 18 April 2024, n. 10505: approval alone is not enough.',
        'The Ministry of Infrastructure decree of 8 June 2026 sets rules for type approval, calibration and checks.',
      ],
    },
    aChiServe: [
      'People who received a speed camera fine and want to check the notice.',
      'People deciding whether to appeal and looking for a technical ground.',
    ],
    aChiNo: [
      'People without the notice: without the document there is nothing to check.',
      'People who think every speed camera is unlawful: you need a concrete ground, assessed in the appeal.',
    ],
    esempio: {
      titolo: 'Check what the notice says',
      righe: [
        'You get a fine from a speed camera.',
        'Look in the notice for the word “approved” and the word “type-approved”.',
        'If it only says “approved”, you can raise the point in an appeal.',
      ],
      totale: 'The ground must be assessed with the papers: a guess is not enough.',
      nota: 'Teaching example. Rules and court decisions can change: check the sources.',
    },
    dati: {
      titolo: 'Approval and type approval',
      colonne: ['Aspect', 'What the rule says', 'Source'],
      righe: [
        ['Approval', 'The device is approved for use', 'Art. 45, paragraph 6, Highway Code'],
        ['Type approval', 'The device is type-approved: approval alone is not enough', 'Court of Cassation, order 18 April 2024, n. 10505'],
        ['New decree', 'Sets rules for type approval, calibration and checks', 'Ministry decree 8 June 2026 (Official Gazette 11 July 2026)'],
        ['Appeal', 'The point is raised with a concrete ground', 'Assess with a professional'],
      ],
      nota: 'Court decisions apply to the single case. Always check the notice and the official source.',
      fonte: {
        nome: 'Highway Code, art. 45, paragraph 6 — approval and type approval of devices (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-45',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'Speed camera approved but not type-approved: is the fine valid?',
        risposta:
          'For the Court of Cassation (order of 18 April 2024, n. 10505) approval is not enough: the device must also be type-approved. The ground is raised in the appeal and assessed on the case.',
      },
      {
        domanda: 'What does article 45 of the Highway Code say?',
        risposta:
          'Paragraph 6 says speed detection devices must be approved and type-approved. The conditions of use and calibration must be met.',
      },
      {
        domanda: 'How do I check whether the speed camera is type-approved?',
        risposta:
          'Check the notice: look for the word “type-approved” as well as “approved”. You can ask the body that issued the fine for the documents on the device.',
      },
      {
        domanda: 'What changes with the 2026 decree?',
        risposta:
          'The Ministry of Infrastructure decree of 8 June 2026, published in the Official Gazette on 11 July 2026, sets rules for type approval, calibration and checks of speed cameras. Check the official text for details.',
      },
      {
        domanda: 'Do I have to pay the fine if I appeal?',
        risposta:
          'It depends on the route you choose. The appeal to the Prefect is free; the appeal to the Justice of the Peace has a court fee. If you pay the reduced fine, you can no longer appeal.',
      },
    ],
    strumento: {
      href: '/en/trucchi/ricorso-multa/',
      nome: 'Appealing a fine: the two routes',
      perche: 'To choose between Prefect and Justice of the Peace and know deadlines and costs.',
    },
  },

  'comprare-casa-portogallo': {
    inBreve: {
      lead:
        'From 25 May 2026 non-residents pay a flat 7.5% IMT (property transfer tax) in Portugal. Yearly IMI is 0.3-0.45% of the cadastral value.',
      punti: [
        'On a €300,000 home: IMT €22,500 plus 0.8% stamp duty, that is €2,400.',
        'Yearly IMI is 0.3-0.45% of the cadastral value (VPT): on €300,000 that is €900-€1,350 a year.',
        'Mortgages for foreigners need a NIF (Portuguese tax number) and a local account.',
      ],
    },
    aChiServe: [
      'Italians buying a home in Portugal who want to work out the taxes.',
      'People who want to understand IMT, IMI and mortgage rules before making an offer.',
    ],
    aChiNo: [
      'People buying as tax residents in Portugal: the IMT rates are different.',
      'People looking for tax advice on their own case: this is general information.',
    ],
    esempio: {
      titolo: 'A €300,000 home: taxes for a non-resident',
      righe: [
        'Flat 7.5% IMT: €300,000 × 7.5% = €22,500.',
        '0.8% stamp duty: €2,400.',
        'Total purchase taxes: €24,900.',
      ],
      totale: 'Plus yearly IMI: €900-€1,350 on a VPT of €300,000.',
      nota: 'Teaching example. Residents pay less: about €10,542 of IMT on €300,000.',
    },
    dati: {
      titolo: 'Taxes on a home in Portugal',
      colonne: ['Item', 'Rate or rule', 'Example on €300,000'],
      righe: [
        ['IMT non-residents (from 25 May 2026)', 'Flat 7.5%', '€22,500'],
        ['Stamp duty', '0.8%', '€2,400'],
        ['Yearly IMI', '0.3-0.45% of VPT', '€900-€1,350 a year'],
        ['Mortgage for foreigners', 'Typical LTV 70-80%, NIF and local account', 'Depends on the bank'],
        ['Exceptions to 7.5%', 'Tax residence within 2 years or rent at ≤€2,300/month for 36 months', 'You can ask for the difference back'],
      ],
      nota: 'Sources: AT Portugal, IMT rates 2026; Decree-Law 97/2026 for non-residents. Values can change: check the official sources.',
      fonte: {
        nome: 'AT Portugal — IMT rates 2026',
        url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Folhetos_informativos/Documents/SFP-Taxas-2026.pdf',
        verificato: 'December 19, 2026',
      },
    },
    faq: [
      {
        domanda: 'How much does an Italian pay when buying a home in Portugal?',
        risposta:
          'From 25 May 2026 non-residents pay a flat 7.5% IMT on the taxable value, plus 0.8% stamp duty. On €300,000 that is €22,500 IMT and €2,400 stamp duty.',
      },
      {
        domanda: 'How much is IMI in Portugal?',
        risposta:
          'IMI is 0.3-0.45% of the cadastral value (VPT). On a VPT of €300,000 that is €900-€1,350 a year. You pay in one or more instalments depending on the amount.',
      },
      {
        domanda: 'Are there exceptions to the 7.5% IMT for non-residents?',
        risposta:
          'Yes, in three cases. If you become a tax resident within 2 years. If you rent the home at no more than €2,300 a month for at least 36 months in the first 5 years. Or if you were already a resident. In these cases you can ask for the difference back.',
      },
      {
        domanda: 'Can an Italian get a mortgage in Portugal?',
        risposta:
          'Yes, Portuguese banks lend to foreigners. Usually the loan covers 70-80% of the value (LTV). You need a NIF (Portuguese tax number) and a local bank account.',
      },
      {
        domanda: 'How is IMI paid?',
        risposta:
          'You pay in one instalment in May if the amount is up to €100. In two instalments in May and November from €100 to €500. In three instalments in May, August and November above €500.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your question about a home abroad and it points you to the guides to open.',
    },
  },
};
