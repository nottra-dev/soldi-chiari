import type { Articolo } from '../tipi';

export const guideExtra: Articolo[] = [
  {
    slug: 'volantini-e-marca-supermercato',
    sezione: 'risparmio',
    titolo: 'Supermarket flyers and brands',
    descrizione: 'How to read supermarket flyers and choose between a store brand and a well-known brand: unit price, weight and what really saves money.',
    sommario:
      'The flyer doesn\'t always tell the truth about the discount. The supermarket brand is not always worse. Here\'s how to compare prices easily.',
    minuti: 3,
    aggiornato: 'December 16, 2026',
    aCosaServe: [
      'It is useful for those who shop every week and want to spend less without wasting time.',
      'It helps to understand if a discount in the flyer is real and if the supermarket brand is worth it.',
    ],
    passi: [
      {
        titolo: 'Look at the price per kilo or per litre',
        testo:
          'Don\'t look at the big price tag on the package. Look at the price per kg or per litre, written in small letters on the shelf. It is the only number that allows you to compare two products.',
      },
      {
        titolo: 'Check the discount on the flyer',
        testo:
          'A discount is measured on the lowest price of the 30 days before. If the price was already low, the large percentage may be fake.',
      },
      {
        titolo: 'Try the supermarket brand',
        testo:
          'Read the ingredients and look at the price per kilo. The supermarket brand may have the same factory as a well-known brand, but a different recipe.',
      },
      {
        titolo: 'Compare the receipt with the tag',
        testo:
          'At the checkout check the price paid. If it is different from the one shown, ask for verification immediately.',
      },
    ],
    errori: [
      {
        titolo: 'Compare only the big price',
        testo:
          'Two packs with the same price may have different weights. Always look at the price per kilo or per litre.',
      },
      {
        titolo: 'You only buy because it says "offer"',
        testo:
          'The word “offer” doesn\'t say how much you save. Check the first price and the price per unit of measurement.',
      },
    ],
    controllo: [
      'Have you compared the price per kilo or per litre.',
      'You checked the price of the flyer with that of the 30 days before.',
      'You compared the ingredients of the supermarket brand with those of the well-known brand.',
      'You checked your receipt at the checkout.',
    ],
    link: [
      {
        href: '/en/risparmio/risparmiare-sulla-spesa/',
        testo: 'Save on spending with the unit price',
        perche: 'To do the math on each package without making mistakes.',
      },
      {
        href: '/en/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'The “before” price inflated in the flyers',
        perche: 'To recognize a discount that is not a discount.',
      },
      {
        href: '/en/trucchi/marca-supermercato-stabilimento/',
        testo: 'Supermarket brand and well-known brand',
        perche: 'To understand what the code on the label really says.',
      },
    ],
    fonti: [
      {
        nome: 'Regulations - Consumer Code, article 14 (sales price and price per unit of measurement)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art14',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'Regulations - Consumer Code, article 17-bis (price reduction announcements)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'MIMIT — Price drop announcements, FAQs',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'EU Reg. 1169/2011 — food information, article 9',
        url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/2025-04-01/ita',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'Legislative Decree 145/2017 - location of the production plant',
        url: 'https://www.gazzettaufficiale.it/eli/id/2017/10/07/17G00158/sg',
        consultato: 'December 11, 2026',
      },
    ],
  },
  {
    slug: 'abbonamenti-dimenticati',
    sezione: 'risparmio',
    titolo: 'Forgotten subscriptions: find and cancel',
    descrizione: 'How to find forgotten subscriptions on your bank account or card, check recurring payments and cancel them without paying penalties.',
    sommario:
      'Streaming, gym, cloud, magazines: subscriptions renew themselves. A ten-minute check-up can save you hundreds of dollars a year.',
    minuti: 3,
    aggiornato: 'December 16, 2026',
    aCosaServe: [
      'It is useful for those who can\'t remember all their active subscriptions and see strange charges on their account.',
      'It is used to cancel before automatic renewal and to keep proof of cancellation.',
    ],
    passi: [
      {
        titolo: 'List recurring charges',
        testo:
          'Open your bank statement for the last three months. Mark each repeating payment with the same amount: it\'s a subscription.',
      },
      {
        titolo: 'See renewal date and notice',
        testo:
          'For each subscription, find when it renews and how much notice is needed to cancel. The date is written in the contract or in the customer area.',
      },
      {
        titolo: 'Cancel before the deadline',
        testo:
          'Use the channel indicated by the supplier and ask for written confirmation. If the contract was signed online or outside the store, you usually have 14 days to cancel.',
      },
      {
        titolo: 'Check the next month',
        testo:
          'Look at your next statement. If the charge still arrives, write to supplier with proof of cancellation.',
      },
    ],
    errori: [
      {
        titolo: 'Forget the cancellation',
        testo:
          'Many contracts renew themselves. If you don\'t cancel within the notice period, you pay for another period.',
      },
      {
        titolo: 'Cancel at item',
        testo:
          'If you do not have written confirmation, it is difficult to prove the cancellation. Send an email or message from the customer area.',
      },
    ],
    controllo: [
      'You listed recurring charges within the last three months.',
      'For each subscription you have found the renewal date and notice.',
      'You have kept the written confirmation of cancellation.',
      'You checked your bank statement for the next month.',
    ],
    link: [
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Errors in contracts: clauses and hidden costs',
        perche: 'To read total price and duration before signing.',
      },
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read the bank statement without making mistakes',
        perche: 'Find recurring charges quickly.',
      },
      {
        href: '/en/risparmio/truffe-e-costi-nascosti/',
        testo: 'Scams and hidden costs',
        perche: 'To recognize unsolicited activations.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Right of withdrawal, frequently asked questions (last modified 11 December 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'MIMIT — Unfair clauses in contracts between professionals and consumers, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'Regulations - Civil Code, article 1341 (general conditions and onerous clauses)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.civile:1942-03-16;262~art1341',
        consultato: 'December 16, 2026',
      },
    ],
  },
  {
    slug: 'trasporti-abbonamenti-e-spese',
    sezione: 'risparmio',
    titolo: 'Public transport passes and costs',
    descrizione: 'How to choose a public transport pass, compare the cost of a yearly ticket and claim the tax deduction for season tickets.',
    sommario:
      'The annual subscription usually costs less than twelve months. And from 730 you can recover 19% of the ticket, up to €47.50 per year.',
    minuti: 3,
    aggiornato: 'December 16, 2026',
    aCosaServe: [
      'It is useful for those who use the bus, train or subway every day and want to understand which season ticket is best.',
      'It is useful for those who want to recover part of the expense with their tax return.',
    ],
    passi: [
      {
        titolo: 'Count the days you travel',
        testo:
          'Mark how many days a week you use the means. If you travel five days a week, multiply by four: that\'s about 20 days a month.',
      },
      {
        titolo: 'Compare monthly and yearly',
        testo:
          'Make the monthly price for 12 and compare it with the annual subscription. If the annual one costs less, and you know that you will use the vehicles all year round, it is worth it.',
      },
      {
        titolo: 'Keep your receipt or invoice',
        testo:
          'For the deduction you need a traceable payment document. Keep your invoice or subscription receipt.',
      },
      {
        titolo: 'Add the expense to 730',
        testo:
          'The deduction is 19% on spending, up to €250. In the declaration add the item if it is not already present.',
      },
    ],
    errori: [
      {
        titolo: 'You buy the annual without using it',
        testo:
          'If you only use the means for a few months, the annual one can cost more than two months. Start from the real days.',
      },
      {
        titolo: 'You pay in cash without a receipt',
        testo:
          'Without a traceable payment and a document you cannot deduct the expense.',
      },
    ],
    controllo: [
      'You counted the actual days of travel.',
      'Have you compared the annual cost of monthly and yearly.',
      'You have kept the invoice or receipt for your subscription.',
      'You entered the expense in 730 if it wasn\'t there.',
    ],
    link: [
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return), without surprises',
        perche: 'To add the expenses that do not arrive in the pre-compiled form.',
      },
      {
        href: '/en/trucchi/spese-detraibili-dimenticate/',
        testo: 'Deductible expenses that almost everyone forgets about',
        perche: 'To also see the other expenses from 19%.',
      },
      {
        href: '/en/risparmio/risparmiare-sulla-spesa/',
        testo: 'Save on spending with the unit price',
        perche: 'To apply the same method to every fixed expense.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — instructions 730/2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — reorganization of deductions',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/riordino-detrazioni3',
        consultato: 'December 11, 2026',
      },
    ],
  },
  {
    slug: 'casa-spese-da-controllare',
    sezione: 'risparmio',
    titolo: 'Home costs to check',
    descrizione: 'Rent, bills and home costs to check every year: what to ask the landlord, what you can deduct and which documents to keep.',
    sommario:
      'Rent is not the only expense of the house. Bills, condominium and internet can add a lot to your monthly bill. Check everything before signing.',
    minuti: 3,
    aggiornato: 'December 16, 2026',
    aCosaServe: [
      'It is useful for those who are looking for a house to rent and want to understand how much it really costs each month.',
      'It is useful for those who have just moved and want to check bills and contracts.',
    ],
    passi: [
      {
        titolo: 'Add up all your monthly expenses',
        testo:
          'Take the rent and add bills, condominium fees, internet and TARI (waste tax) (the waste tax). Divide the TARI by 12 if you pay it in multiple installments. That is the true monthly cost.',
      },
      {
        titolo: 'Check who pays each bill',
        testo:
          'Check if electricity and gas are registered in your name or in the owner\'s name. If the contract is in someone else\'s name, ask how the costs are split.',
      },
      {
        titolo: 'Find POD (electricity supply point code) and PDR (gas supply point code)',
        testo:
          'On your bill, look for the code POD (electricity supply point code) for electricity and PDR (gas supply point code) for gas. They are used to change supplier or close the contract.',
      },
      {
        titolo: 'Read the terms before signing',
        testo:
          'Check duration, notice, security deposit and expenses to be paid by whom. The clauses that carry the most weight must be understood before signing.',
      },
    ],
    errori: [
      {
        titolo: 'Just look at the rent',
        testo:
          'A €700 rent with €200 bills and condo costs €900 per month. Add all the items before deciding.',
      },
      {
        titolo: 'You do not check who holds the bills',
        testo:
          'If the bill is in the owner\'s name, you cannot change supplier yourself. Make it clear straight away who pays and who signs.',
      },
    ],
    controllo: [
      'You added rent, bills, condominium, internet and TARI (waste tax).',
      'Do you know who the electricity and gas owner is.',
      'You found POD (electricity supply point code) and PDR (gas supply point code) on the bills.',
      'You read the duration, notice and deposit before signing.',
    ],
    link: [
      {
        href: '/en/calcolatori/bolletta/',
        testo: 'The bill calculator',
        perche: 'To understand how much the energy you consume weighs.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus for electricity, gas and water',
        perche: 'To find out if you are entitled to a discount on your bill.',
      },
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Errors in contracts: clauses and hidden costs',
        perche: 'To read the clauses before signing.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Unfair clauses in contracts between professionals and consumers, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer: the contract and services',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'ARERA (Italian energy regulator) — Social bonus for economic hardship: requirements',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        consultato: 'December 16, 2026',
      },
    ],
  },
];
