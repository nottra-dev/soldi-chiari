import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

export const trucchiSconti: Trucco[] = [
  {
    slug: 'sconti-bolletta-veri-o-finti',
    gruppo: 'sconti',
    titolo: 'Bill discounts: real or fake?',
    descrizione: 'Discounts on electricity and gas bills can be real or come with a new contract. How to tell them apart before you accept. A real discount. Guida',
    sommario:
      'A real discount is measured on the annual expense, not on the percentage writ large. Three documents prove this in five minutes.',
    verificato: 'December 10, 2026',
    cosa: [
      'The large percentage on the advert does not say how much you will pay: what counts is the price of the energy supply, the fixed fee and the duration of the offer.',
      'For energy offers there are two mandatory documents: the summary sheet and the comparability sheet. They are the only comparable numbers.',
      'A discount calculated on a price that has never been applied, or a countdown that is always the same, are incorrect practices according to the Consumer Code.',
    ],
    regola:
      'The "previous" price of a reduction announcement is the lowest price applied to the generality of consumers in the 30 days before the discount (art. 17-bis Consumer Code).',
    funziona: [
      'Article 17-bis of the Consumer Code, in force from 1 July 2023, establishes the 30-day rule and applies to every price reduction announcement.',
      'For energy, the Code of Commercial Conduct of ARERA (Italian energy regulator) (resolution 366/2018/R/com) requires the summary sheet before signature, with the estimate of the annual expenditure and the economic conditions. The comparability sheet compares the offer with the regulated conditions.',
      'From 1 July 2025, resolution ARERA (Italian energy regulator) 156/2025/R/com obliges sellers to publish on their website, for each domestic offer, the offer code, economic conditions and summary sheet.',
    ],
    passi: [
      'Open the offer summary sheet and look for the estimated annual expenditure for your consumption, not for a typical consumption.',
      'Look at the annual fixed fee: a discount on the price per kWh with a high fixed fee can cost more.',
      'Check the duration: price locked for 12 months or 24? After that, what price applies?',
      'Look for the comparability sheet and compare the expense with that of the regulated conditions.',
      'If the ad shows a crossed out price, check that the current price is indeed below the minimum of the last 30 days.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'There is no standard discount: the value depends on your annual consumption and how long the offer lasts. The "30% discount" on a non-binding price is worth zero.',
        'The correct comparison is between two annual expenses estimated on the same kWh. Everything else is advertising.',
      ],
      daCosa: [
        'From the kWh you actually consume in a year.',
        'From the fixed annual fee, which weighs more on low consumption.',
        'From the duration of the locked price and the price that applies afterwards.',
        'From additional services activated together with the offer.',
      ],
    },
    limiti: [
      'The 30-day rule applies to price reduction announcements: it does not make an offer worth it.',
      'An offer that is convenient today may not be so in six months, if the price is indexed.',
      'The summary form is mandatory before signing, but the estimate is based on a typical customer: it must be based on your consumption.',
      'Offers reserved for those arriving from another supplier may have different conditions: read the contract, not the flyer.',
    ],
    link: [
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier',
        perche: 'For the switch, once the offer has been chosen.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare offers on the real cost.',
      },
    ],
    fonti: [
      {
        nome: 'Consumer Code, art. 17-bis — price reduction announcements',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Code of commercial conduct, summary and comparability sheet',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-e-la-scheda-di-confrontabilita',
        consultato,
      },
      {
        nome: 'AGCM — unfair commercial practices, deceitful offers',
        url: 'https://www.agcm.it/competenze/tutela-del-consumatore/pratiche-commerciali-scorrette',
        consultato,
      },
    ],
  },
  {
    slug: 'canone-conto-corrente',
    gruppo: 'sconti',
    titolo: 'Bank account fees: what is allowed',
    descrizione: 'What your bank can charge on a current account, which fees are mandatory, how much stamp duty (bollo) costs and what you can ask for free. Guida',
    sommario:
      'Only one item is imposed by law: the bollo (tax stamp or car tax). Everything else is a bank price, and can be negotiated or changed.',
    verificato: 'December 10, 2026',
    cosa: [
      'The only mandatory item is the tax of bollo (tax stamp or car tax): €34.20 per year for natural persons, and only if the average balance exceeds €5,000.',
      'Fees, withdrawals, bank transfers and sending of the account statement are free prices of the bank. They deal with the information sheet, not with the advertisement.',
      'Account portability is free and closes in 12 working days; the withdrawal is without penalty and without closing costs.',
    ],
    regola:
      'Tax of bollo (tax stamp or car tax): €34.20 per year for natural persons, not due if the average annual balance does not exceed €5,000 (art. 13, paragraph 2-bis, Presidential Decree 642/1972).',
    funziona: [
      'The tax is related to the reporting period: with quarterly statements it is €8.55 per quarter. It affects periodic communications, not the account itself.',
      'The basic account is free, and exempt from bollo (tax stamp or car tax), with ISEE (means-tested income indicator) up to €11,600; it is also free for pensioners with a gross annual income of up to €18,000, but in that case the bollo remains due.',
      'Portability is regulated by article 126-quinquiesdecies, paragraph 3, TUB: transfer within 12 working days. Transfer costs are prohibited (art. 126-sexiesdecies, paragraph 2) and the delay costs the bank €40 plus a daily surcharge.',
    ],
    passi: [
      'Take your account information sheet and mark the fee, withdrawals, transfers, sending of account statements, card.',
      'Check the average stock: if it does not exceed €5,000, the bollo (tax stamp or car tax) of €34.20 is not due.',
      'If you have a ISEE (means-tested income indicator) under €11,600, ask for the basic account: it is free by law.',
      'Request in writing the removal of items that you do not use: paper sending of the account statement, additional services, duplicate cards.',
      'If the bank doesn\'t move, change account with portability: 12 working days, zero fees, balance and debits transferred.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The bollo (tax stamp or car tax) is worth €34.20 per year for natural persons, €8.55 per quarter with quarterly statements: you only pay above €5,000 of average stock.',
        'The average annual expenditure recorded by the Bank of Italy in 2024 is €101.1 for traditional accounts, €30.6 for online ones, €71.6 for postal accounts. The basic account is free with ISEE (means-tested income indicator) up to €11,600.',
      ],
      tabella: {
        titolo: 'What is mandatory and what is not',
        colonne: ['item', 'Mandatory by law', 'Who decides'],
        righe: [
          ['Tax of bollo (tax stamp or car tax) €34.20', 'Yes, above €5,000 of average stock', 'The State'],
          ['Account maintenance fee', 'No', 'The bank'],
          ['Withdrawal and transfer fees', 'No', 'The bank'],
          ['Closing costs', 'No, the withdrawal is free of charge', 'The law prohibits it'],
          ['Portability charges', 'No, they are prohibited', 'The law prohibits it'],
        ],
        nota:
          'bollo (tax stamp or car tax): Presidential Decree 642/1972 and Ministerial Decree 24 May 2012. Withdrawal and portability: articles. 120-bis and 126-quinquiesdecies TUB. Spending averages: Bank of Italy, 2024 survey.',
      },
    },
    limiti: [
      'The free basic account has precise requirements: no other payment account in Italy and ISEE (means-tested income indicator) below the threshold.',
      'The closure is free of charge, but the bank can request reimbursement for additional services activated upon request at the time of withdrawal.',
      'With a negative balance the account cannot be closed: first it must be brought back to even.',
      'Portability transfers balance and debits, it does not close the old account: the closure must be requested separately.',
    ],
    link: [
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'Current account costs',
        perche: 'To read the information sheet item for item.',
      },
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read your account statement',
        perche: 'To find the items you can remove.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy - The current account in simple words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        consultato,
      },
      {
        nome: 'Bank of Italy - current account portability',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/la-portabilita-del-conto-per-i-consumatori/index.html',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — tax of bollo (tax stamp or car tax) on the current account',
        url: 'https://agenziaentrate.gov.it/portale/documents/20143/299337/Circolare+48+imposta+bollo_cir48e+del+21+12+12.pdf/82024aae-3b12-b5e2-6800-9fc7a939dd8b',
        consultato,
      },
    ],
  },
];
