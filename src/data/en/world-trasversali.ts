import type { Articolo } from '../tipi';

const consultato = 'December 19, 2026';

export const worldTrasversali: Articolo[] = [
  {
    slug: 'comprare-casa-estero-italiano',
    sezione: 'world',
    titolo: 'Buying a house abroad as an Italian: the 7 steps',
    descrizione:
      'The 7 steps to buy a house abroad: from budget to deed, with costs and pitfalls. Practical guide for Italians. With examples in euros and practical steps.',
    sommario:
      'Buying a house abroad takes 7 steps: budget, search, legal check, financing, contract, deed, registration.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand the 7 steps of buying abroad.',
      'It also helps you know what costs and pitfalls to expect.',
    ],
    passi: [
      {
        titolo: 'Step 1: define the budget',
        testo:
          'Calculate price + transfer taxes (2-8%) + notary costs (1-2%) + mortgage (deposit 20-40%) + renovation. On 250,000 €: total budget 300,000-350,000 €.',
      },
      {
        titolo: 'Step 2: choose country and area',
        testo:
          'Consider: taxes, climate, accessibility, language, healthcare, cost of living. Visit the area in low and high season.',
      },
      {
        titolo: 'Step 3: verify legality',
        testo:
          'Hire an independent local lawyer. Check: title, mortgages, urban planning constraints, building permits, cadastral compliance.',
      },
      {
        titolo: 'Step 4: get financing',
        testo:
          'If you need a mortgage, compare local and Italian banks. LTV for foreigners: 50-80%. You need provable income, local tax code, bank account.',
      },
      {
        titolo: 'Step 5: sign the preliminary contract',
        testo:
          'The preliminary contract (or local equivalent) locks the price. Pay a deposit (5-10%). Check withdrawal clauses and penalties.',
      },
      {
        titolo: 'Step 6: deed',
        testo:
          'The deed is the final act. It takes place before a notary (or equivalent). Pay the balance and taxes. Register the deed.',
      },
      {
        titolo: 'Step 7: registration and declaration',
        testo:
          'Register the property. In Italy: declare in the RW form and pay IVIE. Check tax obligations in the purchase country.',
      },
    ],
    errori: [
      {
        titolo: 'Not using a local lawyer',
        testo:
          'The real estate agent is not neutral. An independent local lawyer verifies the title and protects your interests.',
      },
      {
        titolo: 'Underestimating hidden costs',
        testo:
          'Beyond the price: taxes (2-8%), notary (1-2%), agent (3-6%), surveyor, translations, travel. Total: 10-20% more.',
      },
      {
        titolo: 'Not verifying the title',
        testo:
          'In some countries registries are not reliable. Always check: mortgages, constraints, compliance, permits.',
      },
    ],
    controllo: [
      'You have calculated the total budget (price + 10-20% costs).',
      'You have an independent local lawyer.',
      'You know tax obligations in Italy (RW form, IVIE).',
    ],
    link: [
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
      {
        href: '/en/world/costi-nascosti-casa-estero/',
        testo: 'Hidden costs: notary, agent, surveyor',
        perche: 'For cost details.',
      },
      {
        href: '/en/world/errori-costosi-casa-estero/',
        testo: 'The 10 most costly mistakes',
        perche: 'To avoid common mistakes.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - RW form',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/pf2_istruzioni_2026_agg-13-05-2026',
        consultato,
      },
      {
        nome: 'Notariato - Buying and selling',
        url: 'https://www.notariato.it/it/cittadini/compravendita-immobiliare/',
        consultato,
      },
    ],
  },
  {
    slug: 'conto-bonifici-casa-estero',
    sezione: 'world',
    titolo: 'Bank account and transfers for a house abroad',
    descrizione:
      'How to pay for a house abroad: local account, international transfers, currency exchange, costs and timelines. Practical guide. With examples in euros and.',
    sommario:
      'To buy a house abroad you need a local account, international transfers and attention to currency exchange and costs.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand how to pay for a house abroad.',
      'It also helps you know the costs and timelines of international transfers.',
    ],
    passi: [
      {
        titolo: 'Open a local account',
        testo:
          'You need an account in the purchase country to pay taxes, notary and utilities. Some banks open accounts for non-residents with passport and local tax code.',
      },
      {
        titolo: 'Make international transfers',
        testo:
          'SEPA transfer (euro) is free or low cost. For other currencies (GBP, CHF, USD, AED): SWIFT transfer, cost 15-50 €, time 1-3 days.',
      },
      {
        titolo: 'Manage currency exchange',
        testo:
          'If you buy in a currency different from the euro, the exchange rate can vary 5-10% between the preliminary contract and the deed. Consider a multi-currency account or a forward contract.',
      },
      {
        titolo: 'Pay local taxes',
        testo:
          'Transfer taxes are paid before or at the deed. Check payment methods (local transfer, cheque, card). Some countries require payment in local currency.',
      },
      {
        titolo: 'Keep proof',
        testo:
          'Keep all transfers, receipts and contracts. They are needed for the declaration in Italy (RW form) and for any checks.',
      },
    ],
    errori: [
      {
        titolo: 'Not opening a local account',
        testo:
          'Without a local account you cannot pay taxes, utilities or condominium fees. Some banks take months to open an account for non-residents.',
      },
      {
        titolo: 'Ignoring currency exchange',
        testo:
          'On 250,000 £, a 5% change is 12,500 €. Use a forward contract or multi-currency account to lock the rate.',
      },
      {
        titolo: 'Not keeping proof',
        testo:
          'Without proof of payments, the tax office can challenge the value declared in the RW form.',
      },
    ],
    controllo: [
      'You have opened a local account in the purchase country.',
      'You know the costs and timelines of transfers.',
      'You have considered currency exchange risk.',
    ],
    link: [
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form.',
      },
      {
        href: '/en/risparmio/conti-e-carte-senza-costi/',
        testo: 'Accounts and cards without fees',
        perche: 'To choose the right account.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d\'Italia (Bank of Italy) - International transfers',
        url: 'https://www.bancaditalia.it/compiti/sistema-pagamenti/',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - RW form',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/pf2_istruzioni_2026_agg-13-05-2026',
        consultato,
      },
    ],
  },
  {
    slug: 'tasse-casa-estero-italia',
    sezione: 'world',
    titolo: 'Taxes on a house abroad: what to declare in Italy',
    descrizione:
      'RW form, IVIE (1.06%), rental income, tax credits. Guide for Italians with a house abroad and declaration duties. With examples in euros and practical steps.',
    sommario:
      'If you are resident in Italy and have a house abroad, you must declare it in the RW form and pay IVIE (1.06%).',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand the RW form and IVIE (1.06%).',
      'It also helps you know how to declare rental income.',
    ],
    passi: [
      {
        titolo: 'Declare in the RW form',
        testo:
          'The RW form monitors foreign investments. You must declare the house abroad with its value. The obligation is annual, even if nothing changes.',
      },
      {
        titolo: 'Calculate IVIE',
        testo:
          'IVIE is 1.06% of value (purchase cost for non-EU/EEA countries). On 250,000 €: 2,650 €/year. If IVIE is ≤200 €, it is not paid but the RW form must still be filed.',
      },
      {
        titolo: 'Declare rental income',
        testo:
          'If you rent: declare the foreign income. If taxed abroad: declare the foreign taxable income and claim the tax credit. If not taxed (e.g. Dubai): declare gross rent minus 15%.',
      },
      {
        titolo: 'Use tax credits',
        testo:
          'You can deduct property taxes paid abroad from IVIE. For EU/EEA countries also foreign income tax. For non-EU/EEA countries only property tax.',
      },
      {
        titolo: 'Respect deadlines',
        testo:
          '730/2026: 30 September 2026. Income tax return 2026: 31 October 2026. IVIE: 30 June and 30 November 2026.',
      },
    ],
    errori: [
      {
        titolo: 'Not declaring the house',
        testo:
          'Omitting the RW form costs 3-15% of the undeclared value (6-30% for blacklist countries). 258 € if late within 90 days.',
      },
      {
        titolo: 'Confusing IVIE with foreign tax',
        testo:
          'IVIE is Italian. Taxes paid abroad are deducted from IVIE, they do not replace it.',
      },
      {
        titolo: 'Forgetting rental income',
        testo:
          'Even if the house is abroad, rental income must be declared in Italy. If you do not, you risk assessment.',
      },
    ],
    controllo: [
      'You have declared the house in the RW form.',
      'You have calculated IVIE (1.06%).',
      'You know the deadlines (30 Sep, 31 Oct, 30 Jun, 30 Nov).',
    ],
    link: [
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The pre-filled 730',
        perche: 'To understand the declaration.',
      },
      {
        href: '/en/world/mutuo-valuta-straniera/',
        testo: 'Mortgage in foreign currency',
        perche: 'For financing.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Income tax instructions 2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/pf2_istruzioni_2026_agg-13-05-2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - IVIE',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposta-sul-valore-degli-immobili-estero-ivie/base-imponibile-e-aliquota-scheda-ivie',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Deadlines',
        url: 'https://www.agenziaentrate.gov.it/portale/come-e-quando-presentare-la-dichiarazione-dei-redditi',
        consultato,
      },
    ],
  },
  {
    slug: 'mutuo-valuta-straniera',
    sezione: 'world',
    titolo: 'Mortgage in foreign currency: when it pays off',
    descrizione:
      'Mortgage in foreign currency: advantages, exchange risk, when it pays off. Guide for those buying a house abroad. With examples in euros and practical steps.',
    sommario:
      'A mortgage in foreign currency can have lower rates, but exchange risk can cost dearly. Evaluate carefully before signing.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand the advantages and risks of a foreign currency mortgage.',
      'It also helps you know when it pays off and when not.',
    ],
    passi: [
      {
        titolo: 'Understand the advantages',
        testo:
          'Lower rates in some countries (Switzerland, Japan). If the rate is 1% lower on 200,000 € over 20 years, you save ~20,000 € in interest.',
      },
      {
        titolo: 'Understand exchange risk',
        testo:
          'If the Swiss franc appreciates 10% against the euro, the debt increases by 10%. On 200,000 CHF: 20,000 € more. The risk is real and can be devastating.',
      },
      {
        titolo: 'Evaluate your income',
        testo:
          'If you earn in euros, a mortgage in another currency is speculation on the exchange rate. If you earn in the mortgage currency, the risk is lower.',
      },
      {
        titolo: 'Know hedging tools',
        testo:
          'Forward contract, options, multi-currency account. They cost 0.5-2%/year but eliminate exchange risk.',
      },
      {
        titolo: 'Read the clauses',
        testo:
          'Check: fixed or variable rate, spread, early repayment penalties, insurance obligation, revaluation clauses.',
      },
    ],
    errori: [
      {
        titolo: 'Choosing only for the rate',
        testo:
          'A low rate in foreign currency can cost dearly if the exchange moves against you. Consider total risk.',
      },
      {
        titolo: 'Not hedging exchange risk',
        testo:
          'Without hedging, a 10-20% exchange movement can double the debt. Use a forward contract or multi-currency account.',
      },
      {
        titolo: 'Ignoring revaluation clauses',
        testo:
          'Some mortgages have clauses that increase the rate if the exchange exceeds a threshold. Read the whole contract.',
      },
    ],
    controllo: [
      'You have evaluated exchange risk.',
      'You know hedging tools.',
      'You have read all contract clauses.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/conto-bonifici-casa-estero/',
        testo: 'Bank account and transfers to pay for a house abroad',
        perche: 'For payments.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d\'Italia (Bank of Italy) - Mortgages in currency',
        url: 'https://www.bancaditalia.it/',
        consultato,
      },
      {
        nome: 'ECB - Exchange rates',
        url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
        consultato,
      },
    ],
  },
  {
    slug: 'doppia-imposizione-casa-estero',
    sezione: 'world',
    titolo: 'Double taxation: how not to pay twice',
    descrizione:
      'Double taxation on a house abroad: bilateral treaties, tax credits, how to avoid it. Practical guide with examples. With examples in euros and practical steps.',
    sommario:
      'Bilateral treaties avoid double taxation. But you must declare correctly and use tax credits.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand how bilateral treaties avoid double taxation.',
      'It also helps you know how to use tax credits.',
    ],
    passi: [
      {
        titolo: 'Understand the bilateral treaty',
        testo:
          'Italy has treaties with almost all countries. The treaty establishes who taxes what: real estate income (Art. 6), capital gains (Art. 13), tax credit (Art. 24).',
      },
      {
        titolo: 'Declare in both countries',
        testo:
          'Declare the income in both countries. The country of residence (Italy) gives the credit for taxes paid abroad.',
      },
      {
        titolo: 'Use the tax credit',
        testo:
          'The credit is limited to the Italian tax on the same income. If the foreign tax is higher, the difference is not refundable.',
      },
      {
        titolo: 'Check the method',
        testo:
          'Exemption method: foreign income is exempt in Italy. Credit method: income is taxed in Italy but the foreign tax is deducted. The treaty establishes which method.',
      },
      {
        titolo: 'Keep proof',
        testo:
          'Keep foreign declarations, receipts of taxes paid and tax residence certificates. They are needed for the tax credit.',
      },
    ],
    errori: [
      {
        titolo: 'Not declaring in Italy',
        testo:
          'Even if you paid taxes abroad, you must declare in Italy. The credit is only obtained with the declaration.',
      },
      {
        titolo: 'Thinking the credit is unlimited',
        testo:
          'The credit is limited to the Italian tax on the same income. If the foreign tax is higher, the difference is lost.',
      },
      {
        titolo: 'Ignoring the treaty',
        testo:
          'Each treaty is different. Check the specific treaty with the purchase country.',
      },
    ],
    controllo: [
      'You know the bilateral treaty with the purchase country.',
      'You have declared in both countries.',
      'You have used the tax credit correctly.',
    ],
    link: [
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The pre-filled 730',
        perche: 'For the declaration.',
      },
    ],
    fonti: [
      {
        nome: 'MEF (Italian Ministry of Economy) - Bilateral treaties',
        url: 'https://www.finanze.gov.it/it/finanza-internazionale/trattati-contro-le-doppie-imposizioni/',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Tax credit',
        url: 'https://www.agenziaentrate.gov.it/',
        consultato,
      },
    ],
  },
  {
    slug: 'buy-to-let-estero',
    sezione: 'world',
    titolo: 'Buying to let abroad: where it really pays off',
    descrizione:
      'Buy to let abroad: yields, taxes, rules by country. Guide for those buying to rent with real numbers. With real examples. With examples in euros and practical.',
    sommario:
      'Buying to let abroad can give better yields, but taxes and rules vary greatly by country.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand yields and taxes for buy to let.',
      'It also helps you know the rules by country.',
    ],
    passi: [
      {
        titolo: 'Calculate gross yield',
        testo:
          'Gross yield = annual rent ÷ purchase price. Example: 12,000 €/year ÷ 200,000 € = 6%. Net yield is after taxes, maintenance, insurance, management.',
      },
      {
        titolo: 'Know rental income taxes',
        testo:
          'Netherlands: 30% (box 3). Portugal: 25% (non-residents). Spain: 24% (non-resident EU/EEA). France: 20% + 17.2% social contributions. UK: 20-45% (income tax). USA: 30% withholding.',
      },
      {
        titolo: 'Check local rules',
        testo:
          'Some countries limit short-term rentals (Airbnb). Others require licences. Check municipal rules before buying.',
      },
      {
        titolo: 'Calculate management costs',
        testo:
          'Management: 8-12% of rent. Maintenance: 1-2% of value/year. Insurance: 0.1-0.3%. Vacancy: 1-2 months/year. Total: 20-30% of gross rent.',
      },
      {
        titolo: 'Declare in Italy',
        testo:
          'Foreign rental income must be declared in Italy. If taxed abroad, claim the credit. If not taxed, declare gross rent minus 15%.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking only about gross yield',
        testo:
          'Net yield is what counts. After taxes, maintenance, management and vacancy, 6% gross becomes 3-4% net.',
      },
      {
        titolo: 'Ignoring local rules',
        testo:
          'Some countries ban short-term rentals or require licences. Check before buying.',
      },
      {
        titolo: 'Not declaring in Italy',
        testo:
          'Foreign rental income must be declared in Italy, even if taxed abroad. The credit is only obtained with the declaration.',
      },
    ],
    controllo: [
      'You have calculated net yield (not just gross).',
      'You know rental income taxes in the country.',
      'You have checked local rules for rentals.',
    ],
    link: [
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/costi-nascosti-casa-estero/',
        testo: 'Hidden costs: notary, agent, surveyor',
        perche: 'For cost details.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Foreign income',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/pf2_istruzioni_2026_agg-13-05-2026',
        consultato,
      },
      {
        nome: 'MEF (Italian Ministry of Economy) - Bilateral treaties',
        url: 'https://www.finanze.gov.it/it/finanza-internazionale/trattati-contro-le-doppie-imposizioni/',
        consultato,
      },
    ],
  },
  {
    slug: 'costi-nascosti-casa-estero',
    sezione: 'world',
    titolo: 'Hidden costs: notary, agent, surveyor',
    descrizione:
      'The hidden costs of buying a house abroad: notary, agent, surveyor, translations. Practical guide with full list. With examples in euros and practical steps.',
    sommario:
      'Beyond the price and taxes, buying a house abroad has hidden costs: notary, agent, surveyor, translations, travel.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand the hidden costs of buying.',
      'It also helps you know how much extra budget you need.',
    ],
    passi: [
      {
        titolo: 'Notary costs',
        testo:
          'Notary: 1-2% of price. Germany: notary mandatory, 1.5-2%. Spain: notary 0.5-1%. France: frais de notaire include DMTO, 7-8% total.',
      },
      {
        titolo: 'Agent commission',
        testo:
          'The agent takes 3-6% of price. In some countries it is paid by the seller, in others by the buyer. Check before signing.',
      },
      {
        titolo: 'Surveyor and inspections',
        testo:
          'Inspection: 300-800 €. Surveyor: 500-1,500 €. Needed to verify the condition of the property and cadastral compliance.',
      },
      {
        titolo: 'Translations and legalisations',
        testo:
          'Sworn translation: 200-500 € per document. Legalisation (apostille): 50-100 €. Needed for documents in a foreign language.',
      },
      {
        titolo: 'Travel and accommodation',
        testo:
          '2-4 trips to view, sign, deed. Cost: 1,000-3,000 €. Plus accommodation for the deed (3-7 days).',
      },
    ],
    errori: [
      {
        titolo: 'Underestimating notary costs',
        testo:
          'In France frais de notaire are 7-8% of price. On 250,000 €: 17,500-20,000 €. Always check.',
      },
      {
        titolo: 'Not knowing who pays the agent',
        testo:
          'In some countries the agent is paid by the seller, in others by the buyer. Check before signing.',
      },
      {
        titolo: 'Ignoring translations',
        testo:
          'Documents in a foreign language must be translated and legalised. Cost: 200-500 € per document.',
      },
    ],
    controllo: [
      'You have calculated all hidden costs (10-20% more).',
      'You know who pays the agent.',
      'You have budget for translations and travel.',
    ],
    link: [
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/errori-costosi-casa-estero/',
        testo: 'The 10 most costly mistakes',
        perche: 'To avoid common mistakes.',
      },
      {
        href: '/en/world/conto-bonifici-casa-estero/',
        testo: 'Bank account and transfers to pay for a house abroad',
        perche: 'For payments.',
      },
    ],
    fonti: [
      {
        nome: 'Notariato - Buying and selling',
        url: 'https://www.notariato.it/it/cittadini/compravendita-immobiliare/',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - RW form',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/pf2_istruzioni_2026_agg-13-05-2026',
        consultato,
      },
    ],
  },
  {
    slug: 'visti-residenza-casa-estero',
    sezione: 'world',
    titolo: 'Visas and residence: when a house makes resident',
    descrizione:
      'Visas and tax residence: when a house abroad makes you a tax resident. Practical guide with real cases. With real examples. With examples in euros and.',
    sommario:
      'Buying a house abroad does not automatically make you a tax resident. But if you live there, the rules change.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand when a house makes you a tax resident.',
      'It also helps you know the differences by country.',
    ],
    passi: [
      {
        titolo: 'Understand tax residence',
        testo:
          'Tax residence is based on: days of presence (183 in many countries), habitual residence, centre of economic interests, centre of family interests. Bilateral treaties prevail.',
      },
      {
        titolo: 'Know the rules by country',
        testo:
          'UK: Statutory Residence Test (183 days + ties). Spain: 183 days or centre of economic interests. France: foyer or main stay. Germany: habitual residence. Switzerland: habitual stay.',
      },
      {
        titolo: 'Understand the consequences',
        testo:
          'If you become a tax resident abroad: you pay taxes there (not in Italy), IVIE no longer applies, but you lose some Italian rights (healthcare, pension).',
      },
      {
        titolo: 'Check visas',
        testo:
          'Some countries offer investor visas (Golden Visa UAE, investor visa Spain/Portugal). The house alone does not give a visa in many countries.',
      },
      {
        titolo: 'Plan before moving',
        testo:
          'Transferring tax residence requires planning: AIRE registration, communication to the tax office, contract updates.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking the house is enough',
        testo:
          'Buying a house does not make you a tax resident. You must live there (183+ days) or move the centre of interests.',
      },
      {
        titolo: 'Ignoring tax consequences',
        testo:
          'Becoming resident abroad changes everything: taxes, healthcare, pension. Plan with a professional.',
      },
      {
        titolo: 'Not communicating to the tax office',
        testo:
          'If you transfer residence, you must communicate it to the tax office. Otherwise you risk assessment.',
      },
    ],
    controllo: [
      'You know tax residence rules for the country.',
      'You know the house alone is not enough.',
      'You have planned the transfer with a professional.',
    ],
    link: [
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/vendere-casa-estero/',
        testo: 'Selling a house abroad',
        perche: 'For capital gains.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Tax residence',
        url: 'https://www.agenziaentrate.gov.it/',
        consultato,
      },
      {
        nome: 'MEF (Italian Ministry of Economy) - Bilateral treaties',
        url: 'https://www.finanze.gov.it/it/finanza-internazionale/trattati-contro-le-doppie-imposizioni/',
        consultato,
      },
    ],
  },
  {
    slug: 'vendere-casa-estero',
    sezione: 'world',
    titolo: 'Selling a house abroad: capital gains and taxes',
    descrizione:
      'Selling a house abroad: capital gains, taxes, FIRPTA, treaties. Practical guide for Italians selling. With real examples. With examples in euros and practical.',
    sommario:
      'Selling a house abroad involves taxable capital gains. Rules vary by country. In the USA there is FIRPTA (15% withheld).',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand capital gains and taxes on sale.',
      'It also helps you know how FIRPTA works in the USA.',
    ],
    passi: [
      {
        titolo: 'Calculate capital gain',
        testo:
          'Capital gain = sale price - purchase price - improvement costs - sale costs. Example: you sell at 300,000, bought at 200,000, costs 20,000 → capital gain 80,000.',
      },
      {
        titolo: 'Know taxes by country',
        testo:
          'UK: 18-28% (CGT). Spain: 19% (non-resident EU). France: 19% + 17.2% social contributions. Germany: 25% + solidarity surcharge (if <10 years). USA: FIRPTA 15% withheld.',
      },
      {
        titolo: 'Understand FIRPTA (USA)',
        testo:
          'The buyer withholds 15% of the price if the seller is a foreigner. Exceptions: 0% if ≤300,000 $ and buyer residence; 10% if 300,000-1,000,000 $. The withholding is an advance.',
      },
      {
        titolo: 'Declare in Italy',
        testo:
          'Capital gain must be declared in Italy. If taxed abroad, claim the credit. If not taxed (e.g. Dubai), it is taxed in Italy.',
      },
      {
        titolo: 'Keep documents',
        testo:
          'Keep: purchase deed, improvement receipts, sale deed, tax receipts. They are needed to calculate capital gain and credit.',
      },
    ],
    errori: [
      {
        titolo: 'Not calculating improvement costs',
        testo:
          'Renovation and improvement costs reduce capital gain. Keep all invoices.',
      },
      {
        titolo: 'Ignoring FIRPTA',
        testo:
          'In the USA FIRPTA withholds 15% of the price. It is an advance, not the final tax. The seller must file the return.',
      },
      {
        titolo: 'Not declaring in Italy',
        testo:
          'Capital gain must be declared in Italy even if taxed abroad. The credit is only obtained with the declaration.',
      },
    ],
    controllo: [
      'You have calculated capital gain (price - cost - improvements - sale costs).',
      'You know taxes in the sale country.',
      'You have kept all documents.',
    ],
    link: [
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
      {
        href: '/en/world/doppia-imposizione-casa-estero/',
        testo: 'Double taxation: how not to pay twice',
        perche: 'For tax credits.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
    ],
    fonti: [
      {
        nome: 'IRS - FIRPTA',
        url: 'https://www.irs.gov/individuals/international-taxpayers/firpta-withholding',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Capital gains',
        url: 'https://www.agenziaentrate.gov.it/',
        consultato,
      },
      {
        nome: 'MEF (Italian Ministry of Economy) - Bilateral treaties',
        url: 'https://www.finanze.gov.it/it/finanza-internazionale/trattati-contro-le-doppie-imposizioni/',
        consultato,
      },
    ],
  },
  {
    slug: 'successioni-internazionali-casa',
    sezione: 'world',
    titolo: 'International succession: who gets the house',
    descrizione:
      'International succession for a house abroad: applicable law, heirs, taxes. Practical guide for families. With real examples. With examples in euros and.',
    sommario:
      'International succession follows the law of the habitual residence of the deceased (EU Regulation 650/2012). But taxes vary by country.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand the law applicable to succession.',
      'It also helps you know taxes by country.',
    ],
    passi: [
      {
        titolo: 'Understand applicable law',
        testo:
          'EU Regulation 650/2012 establishes that succession follows the law of the country of habitual residence of the deceased. You can choose the law of your nationality with a will.',
      },
      {
        titolo: 'Know taxes by country',
        testo:
          'UK: IHT 40% above 325,000 £. France: 0-60% in direct line. Spain: varies by region (0-34%). Germany: 7-30% in direct line. USA: federal estate tax 40% above 13.61 million $ (2024).',
      },
      {
        titolo: 'Check the will',
        testo:
          'An Italian will may not be recognised abroad. Make a will in the purchase country or an international will (Hague Convention).',
      },
      {
        titolo: 'Understand the procedure',
        testo:
          'Succession procedure varies by country. Some require a grant of probate (e.g. UK). In others you register directly.',
      },
      {
        titolo: 'Keep documents',
        testo:
          'Keep: purchase deed, will, death certificate, heirs\' identity documents. They are needed for the succession procedure.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking Italian law always applies',
        testo:
          'The applicable law is that of the habitual residence of the deceased, not the nationality (unless chosen by will).',
      },
      {
        titolo: 'Not making a will',
        testo:
          'Without a will, succession follows the law of the country of residence, which may not match your wishes.',
      },
      {
        titolo: 'Ignoring taxes',
        testo:
          'Inheritance taxes vary enormously. In France up to 60% for non-relatives. Plan with a professional.',
      },
    ],
    controllo: [
      'You know the law applicable to succession.',
      'You have made a will in the purchase country.',
      'You know inheritance taxes in the country.',
    ],
    link: [
      {
        href: '/en/world/vendere-casa-estero/',
        testo: 'Selling a house abroad',
        perche: 'For capital gains.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/visti-residenza-casa-estero/',
        testo: 'Visas and residence: when a house makes you a tax resident',
        perche: 'For residence.',
      },
    ],
    fonti: [
      {
        nome: 'EU Regulation 650/2012 - Succession',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32012R0650',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Succession',
        url: 'https://www.agenziaentrate.gov.it/',
        consultato,
      },
    ],
  },
  {
    slug: 'monaco-lussemburgo-andorra',
    sezione: 'world',
    titolo: 'Monaco, Luxembourg, Andorra: what really changes',
    descrizione:
      'Monaco, Luxembourg, Andorra: taxes, costs, residence. Real facts and numbers, no fairy tales. Practical guide. With examples in euros and practical steps.',
    sommario:
      'Monaco, Luxembourg and Andorra have special tax regimes. But entry costs are very high. Here are the facts.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand the tax regimes of Monaco, Luxembourg, Andorra.',
      'It also helps you know the real entry costs.',
    ],
    passi: [
      {
        titolo: 'Monaco: zero income tax but very high costs',
        testo:
          'Monaco has no personal income tax for residents (except French). But cost of living is among the highest in the world. Average house price: 50,000+ €/m². Rent: 4,000+ €/month for a one-bedroom.',
      },
      {
        titolo: 'Monaco: residence',
        testo:
          'To become a resident you must prove sufficient resources (bank deposit ~500,000 €) and have accommodation. The residence permit is renewable annually.',
      },
      {
        titolo: 'Luxembourg: moderate taxes, high costs',
        testo:
          'Luxembourg has progressive income tax (max 42%). But cost of living is high. Average house price: 8,000+ €/m². Advantage: stability, security, central location.',
      },
      {
        titolo: 'Andorra: low taxes but isolation',
        testo:
          'Andorra has max income tax 10%. But it is small, isolated, and access to healthcare is limited. Average house price: 3,000-5,000 €/m². Residence permit required.',
      },
      {
        titolo: 'Compare total costs',
        testo:
          'Monaco: 0% income tax but cost of living 3-4x Italy. Luxembourg: 42% income tax but cost of living 2x. Andorra: 10% income tax but isolation. Tax savings must be compared with cost of living.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking zero taxes = savings',
        testo:
          'In Monaco the 0% income tax is offset by cost of living 3-4 times higher. Net savings can be negative.',
      },
      {
        titolo: 'Ignoring entry costs',
        testo:
          'Monaco requires ~500,000 € deposit. Andorra requires a permit. Luxembourg requires local employment.',
      },
      {
        titolo: 'Underestimating isolation',
        testo:
          'Andorra is small and isolated. Monaco is tiny. Luxembourg is more liveable but expensive.',
      },
    ],
    controllo: [
      'You have compared tax savings with cost of living.',
      'You know entry costs (deposit, permit).',
      'You have considered services (healthcare, schools, transport).',
    ],
    link: [
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/visti-residenza-casa-estero/',
        testo: 'Visas and residence: when a house makes you a tax resident',
        perche: 'For residence.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'Gouvernement Princier de Monaco',
        url: 'https://www.gouv.mc/',
        consultato,
      },
      {
        nome: 'Gouvernement du Luxembourg',
        url: 'https://gouvernement.lu/',
        consultato,
      },
      {
        nome: 'Govern d\'Andorra',
        url: 'https://www.govern.ad/',
        consultato,
      },
    ],
  },
  {
    slug: 'errori-costosi-casa-estero',
    sezione: 'world',
    titolo: 'The 10 costliest mistakes buying a house abroad',
    descrizione:
      'The 10 most costly mistakes in buying a house abroad. Practical guide to avoid them with checklist. With real examples. With examples in euros and practical.',
    sommario:
      'Here are the 10 most common and costly mistakes in buying a house abroad. Avoid them and save thousands of euros.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you know the 10 most costly mistakes.',
      'It also helps you know how to avoid them.',
    ],
    passi: [
      {
        titolo: '1. Not using a local lawyer',
        testo:
          'The agent works for the seller. An independent local lawyer verifies the title, constraints and protects your interests. Cost: 1,000-3,000 €. Potential savings: hundreds of thousands.',
      },
      {
        titolo: '2. Underestimating total costs',
        testo:
          'Price + taxes (2-8%) + notary (1-2%) + agent (3-6%) + inspections + travel = 10-20% more. On 250,000 €: 25,000-50,000 € in costs.',
      },
      {
        titolo: '3. Not verifying the title',
        testo:
          'In some countries registries are not reliable. Check: mortgages, constraints, cadastral compliance, building permits.',
      },
      {
        titolo: '4. Ignoring currency exchange',
        testo:
          'On 250,000 £, a 5% change is 12,500 €. Use a forward contract or multi-currency account.',
      },
      {
        titolo: '5. Not declaring in Italy',
        testo:
          'RW form and IVIE are mandatory. Omission costs 3-15% of value (6-30% for blacklist countries).',
      },
      {
        titolo: '6. Buying without viewing',
        testo:
          'Never buy without visiting the area in low and high season. Photos lie.',
      },
      {
        titolo: '7. Ignoring local rules',
        testo:
          'Some countries ban short-term rentals or require licences. Check before buying.',
      },
      {
        titolo: '8. Not calculating net yield',
        testo:
          'Gross yield is illusory. After taxes, maintenance, management and vacancy, 6% becomes 3-4%.',
      },
      {
        titolo: '9. Underestimating maintenance',
        testo:
          'Maintenance: 1-2% of value/year. On 250,000 €: 2,500-5,000 €/year. More in humid or coastal climates.',
      },
      {
        titolo: '10. Not having an exit plan',
        testo:
          'Before buying, think about how to sell. Local market, selling times, capital gains taxes. An exit plan protects you.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking you can do everything alone',
        testo:
          'Buying abroad requires local professionals: lawyer, notary, agent, surveyor. Do not save on this.',
      },
      {
        titolo: 'Rushing',
        testo:
          'Do not buy on the first visit. Visit the area multiple times, in different seasons. Take your time.',
      },
      {
        titolo: 'Ignoring the local market',
        testo:
          'The local real estate market can be very different from your country. Study prices, selling times and trends.',
      },
    ],
    controllo: [
      'You have an independent local lawyer.',
      'You have calculated all costs (10-20% more).',
      'You have an exit plan.',
    ],
    link: [
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/costi-nascosti-casa-estero/',
        testo: 'Hidden costs: notary, agent, surveyor',
        perche: 'For cost details.',
      },
      {
        href: '/en/world/buy-to-let-estero/',
        testo: 'Buying to let abroad',
        perche: 'For yield.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - RW form',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/pf2_istruzioni_2026_agg-13-05-2026',
        consultato,
      },
      {
        nome: 'Notariato - Buying and selling',
        url: 'https://www.notariato.it/it/cittadini/compravendita-immobiliare/',
        consultato,
      },
    ],
  },
];
