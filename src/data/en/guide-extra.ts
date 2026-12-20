import type { Articolo } from '../tipi';

export const guideExtra: Articolo[] = [
  {
    slug: 'volantini-e-marca-supermercato',
    sezione: 'risparmio',
    titolo: 'Supermarket flyers and brands',
    descrizione: 'How to read supermarket flyers and choose between a store brand and a well-known brand: unit price, weight and what really saves money. Guida',
    sommario:
      'A flyer does not always tell the truth about a discount. A store brand is not always worse. Here is how to compare prices with little effort.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'For anyone who shops every week and wants to spend less without wasting time.',
      'It helps you see whether a flyer discount is real and whether a store brand is worth it.',
    ],
    passi: [
      {
        titolo: 'Look at the price per kilo or per litre',
        testo:
          'Ignore the big price on the package. Look at the price per kg or per litre, printed in small type on the shelf label. It is the only number that lets you compare two products.',
      },
      {
        titolo: 'Check the discount in the flyer',
        testo:
          'A discount is measured against the lowest price of the 30 days before. If the price was already low, the big percentage may be fake.',
      },
      {
        titolo: 'Try the store brand',
        testo:
          'Read the ingredients and check the price per kilo. A store brand may come from the same factory as a well-known brand, but with a different recipe.',
      },
      {
        titolo: 'Compare the receipt with the shelf label',
        testo:
          'At the till, check the price you paid. If it differs from the one on the shelf, ask straight away.',
      },
    ],
    errori: [
      {
        titolo: 'Comparing only the big price',
        testo:
          'Two packs at the same price can hold different weights. Always check the price per kilo or per litre.',
      },
      {
        titolo: 'Buying just because it says “offer”',
        testo:
          'The word “offer” does not say how much you save. Check the earlier price and the price per unit.',
      },
    ],
    controllo: [
      'You compared the price per kilo or per litre.',
      'You checked the flyer price against the price of the 30 days before.',
      'You compared the ingredients of the store brand with those of the well-known brand.',
      'You checked your receipt at the till.',
    ],
    link: [
      {
        href: '/en/risparmio/risparmiare-sulla-spesa/',
        testo: 'Save on groceries with the unit price',
        perche: 'To do the sums on each pack without mistakes.',
      },
      {
        href: '/en/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'The inflated “before” price in flyers',
        perche: 'To spot a discount that is not a discount.',
      },
      {
        href: '/en/trucchi/marca-supermercato-stabilimento/',
        testo: 'Store brand and well-known brand',
        perche: 'To understand what the code on the label really says.',
      },
    ],
    fonti: [
      {
        nome: 'Rules — Consumer Code, article 14 (sale price and price per unit)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art14',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'Rules — Consumer Code, article 17-bis (price reduction announcements)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'MIMIT — Price reduction announcements, FAQs',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'EU Reg. 1169/2011 — food information, article 9',
        url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/2025-04-01/ita',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'Legislative Decree 145/2017 — place of the production plant',
        url: 'https://www.gazzettaufficiale.it/eli/id/2017/10/07/17G00158/sg',
        consultato: 'December 11, 2026',
      },
    ],
  },
  {
    slug: 'abbonamenti-dimenticati',
    sezione: 'risparmio',
    titolo: 'Forgotten subscriptions: find and cancel',
    descrizione: 'How to find forgotten subscriptions on your bank account or card, check recurring payments and cancel them without paying penalties. Guida pratica',
    sommario:
      'Streaming, gym, cloud, magazines: subscriptions renew on their own. A ten-minute check can save you hundreds of euros a year.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'For anyone who cannot remember all their active subscriptions and sees odd charges on their account.',
      'It helps you cancel before the automatic renewal and keep proof of the cancellation.',
    ],
    passi: [
      {
        titolo: 'List the repeating charges',
        testo:
          'Open your bank statement for the last three months. Mark every payment that repeats with the same amount: that is a subscription.',
      },
      {
        titolo: 'Find the renewal date and the notice period',
        testo:
          'For each subscription, find when it renews and how much notice you need to cancel. Both are in the contract or in your customer area.',
      },
      {
        titolo: 'Cancel before the deadline',
        testo:
          'Use the channel your supplier asks for and get written confirmation. If you signed online or outside a shop, you usually have 14 days to cancel.',
      },
      {
        titolo: 'Check next month',
        testo:
          'Look at your next statement. If the charge still comes, write to the supplier with proof of the cancellation.',
      },
    ],
    errori: [
      {
        titolo: 'You forget to cancel',
        testo:
          'Many contracts renew on their own. If you do not cancel within the notice period, you pay for another term.',
      },
      {
        titolo: 'You cancel by phone',
        testo:
          'Without written confirmation it is hard to prove you cancelled. Send an email or a message from the customer area.',
      },
    ],
    controllo: [
      'You listed the repeating charges of the last three months.',
      'For each subscription you found the renewal date and the notice period.',
      'You kept the written confirmation of the cancellation.',
      'You checked your bank statement for the next month.',
    ],
    link: [
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Mistakes in contracts: clauses and hidden costs',
        perche: 'To read the total price and the length before you sign.',
      },
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read your bank statement without mistakes',
        perche: 'To find repeating charges quickly.',
      },
      {
        href: '/en/risparmio/truffe-e-costi-nascosti/',
        testo: 'Scams and hidden costs',
        perche: 'To spot activations you never asked for.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Right of withdrawal, frequently asked questions (last updated 11 December 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'MIMIT — Unfair clauses in contracts between businesses and consumers, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'Rules — Civil Code, article 1341 (standard terms and onerous clauses)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.civile:1942-03-16;262~art1341',
        consultato: 'December 16, 2026',
      },
    ],
  },
  {
    slug: 'trasporti-abbonamenti-e-spese',
    sezione: 'risparmio',
    titolo: 'Public transport passes and costs',
    descrizione: 'How to choose a public transport pass, compare the cost of a yearly ticket and claim the tax deduction for season tickets. A yearly pass. Guida',
    sommario:
      'A yearly pass usually costs less than twelve monthly ones. And in your 730 (annual tax return) you can get back 19% of the cost, up to €47.50 a year.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'For anyone who takes the bus, train or metro every day and wants to know which pass is best.',
      'It also helps you get part of the cost back through your tax return.',
    ],
    passi: [
      {
        titolo: 'Count the days you travel',
        testo:
          'Write down how many days a week you use public transport. If you travel five days a week, multiply by four: that is about 20 days a month.',
      },
      {
        titolo: 'Compare monthly and yearly',
        testo:
          'Multiply the monthly price by 12 and compare it with the yearly pass. If the yearly one costs less and you know you will travel all year, it is worth it.',
      },
      {
        titolo: 'Keep the receipt or invoice',
        testo:
          'For the deduction you need proof of a traceable payment. Keep the invoice or the receipt for the pass.',
      },
      {
        titolo: 'Add the cost to your 730',
        testo:
          'The deduction is 19% of the cost, on up to €250. Add the item to the return if it is not already there.',
      },
    ],
    errori: [
      {
        titolo: 'You buy the yearly pass and hardly use it',
        testo:
          'If you only travel for a few months, the yearly pass can cost more than a couple of monthly ones. Start from your real travel days.',
      },
      {
        titolo: 'You pay cash and throw away the receipt',
        testo: 'Without a traceable payment and a document, you cannot claim the deduction.',
      },
    ],
    controllo: [
      'You counted your real travel days.',
      'You compared twelve monthly passes with a yearly one.',
      'You kept the invoice or receipt for your pass.',
      'You entered the cost in your 730 if it was not there.',
    ],
    link: [
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The pre-filled Form 730 (Italian annual tax return), without surprises',
        perche: 'To add the costs that do not arrive in the pre-filled form.',
      },
      {
        href: '/en/trucchi/spese-detraibili-dimenticate/',
        testo: 'Deductible expenses that almost everyone forgets',
        perche: 'To see the other expenses that give 19% back.',
      },
      {
        href: '/en/risparmio/risparmiare-sulla-spesa/',
        testo: 'Save on groceries with the unit price',
        perche: 'To use the same method on every fixed cost.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — 730/2026 instructions',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato: 'December 11, 2026',
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — reorganisation of deductions',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/riordino-detrazioni3',
        consultato: 'December 11, 2026',
      },
    ],
  },
  {
    slug: 'casa-spese-da-controllare',
    sezione: 'risparmio',
    titolo: 'Home costs to check',
    descrizione: 'Rent, bills and home costs to check every year: what to ask the landlord, what you can deduct and which documents to keep. Rent is not the only cost of a home.',
    sommario:
      'Rent is not the only cost of a home. Bills, building fees and internet can add a lot to your monthly total. Check everything before you sign.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'For anyone looking for a home to rent who wants to know what it really costs each month.',
      'For anyone who has just moved and wants to check bills and contracts.',
    ],
    passi: [
      {
        titolo: 'Add up all your monthly costs',
        testo:
          'Take the rent and add bills, building fees, internet and TARI (waste tax). Divide the TARI by 12 if you pay it in several instalments. That is the real monthly cost.',
      },
      {
        titolo: 'Check who pays each bill',
        testo:
          'Check whether electricity and gas are in your name or the owner’s. If the contract is in someone else’s name, ask how the costs are split.',
      },
      {
        titolo: 'Find the POD (electricity supply point code) and the PDR (gas supply point code)',
        testo:
          'On your bills, look for the POD (electricity supply point code) for electricity and the PDR (gas supply point code) for gas. You need them to change supplier or close a contract.',
      },
      {
        titolo: 'Read the terms before you sign',
        testo:
          'Check the length, the notice period, the deposit and who pays which costs. You must understand the clauses that weigh most before you sign.',
      },
    ],
    errori: [
      {
        titolo: 'You look only at the rent',
        testo:
          'A €700 rent with €200 of bills and building fees costs €900 a month. Add every item before you decide.',
      },
      {
        titolo: 'You do not check whose name the bills are in',
        testo:
          'If a bill is in the owner’s name, you cannot change supplier yourself. Make it clear from the start who pays and who signs.',
      },
    ],
    controllo: [
      'You added rent, bills, building fees, internet and TARI (waste tax).',
      'You know whose name the electricity and gas contracts are in.',
      'You found the POD (electricity supply point code) and the PDR (gas supply point code) on the bills.',
      'You read the length, notice period and deposit before signing.',
    ],
    link: [
      {
        href: '/en/calcolatori/bolletta/',
        testo: 'The electricity bill calculator',
        perche: 'To see how much the electricity you use weighs.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus for electricity, gas and water',
        perche: 'To find out whether you qualify for a discount on your bill.',
      },
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Mistakes in contracts: clauses and hidden costs',
        perche: 'To read the clauses before signing.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Unfair clauses in contracts between businesses and consumers, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'ARERA (Italian energy regulator) — Consumer guide: the contract and services',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto',
        consultato: 'December 16, 2026',
      },
      {
        nome: 'ARERA (Italian energy regulator) — Social bonus for financial hardship: requirements',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        consultato: 'December 16, 2026',
      },
    ],
  },
];
