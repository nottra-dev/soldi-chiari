import type { Articolo } from '../tipi';

const consultato = 'December 16, 2026';

export const guideNuove: Articolo[] = [
  {
    slug: 'disdetta-recesso-luce-gas',
    sezione: 'bollette',
    titolo: 'Cancel electricity and gas contracts',
    descrizione: 'How to cancel an electricity or gas contract: notice, withdrawal without penalty, final bill and switching to a new supplier. Changing. Guida',
    sommario:
      'Changing supplier and closing the supply are two different things. Withdrawal is free, but written communication is required to cease supply.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It helps to understand if to change supplier you have to send a cancellation or if the new supplier will take care of it.',
      'It also serves to close the supply without penalties and without surprises on the last bill.',
    ],
    passi: [
      {
        titolo: 'Decide whether to change supplier or cease supply',
        testo:
          'If you just want another supplier, you sign the new contract and give the new seller the mandate to withdraw from the old one. If you want to interrupt the supply, write to the seller.',
      },
      {
        titolo: 'Check the contract for any cancellation charges',
        testo:
          'For electricity, a fixed-price, fixed-term contract may include a charge for early termination. It must be written in the contract, indicated in the summary sheet and signed separately.',
      },
      {
        titolo: 'Send the written communication and keep it',
        testo:
          'To stop the supply, send a written communication with the supply data and the meter reading. For the change supplier, ask the new seller to confirm the changeover date.',
      },
    ],
    errori: [
      {
        titolo: 'Send the cancellation to the old supplier when you change provider',
        testo:
          'With the change supplier, the withdrawal is sent by the new seller on your behalf. Sending two communications can be confusing.',
      },
      {
        titolo: 'Thinking that the supply will shut off on its own',
        testo:
          'Without a new supplier and without written communication, the contract continues. To stop the supply you must write.',
      },
      {
        titolo: 'Do not check the separate signature',
        testo:
          'The early withdrawal charge applies only if it is specifically approved and signed. A single signature at the bottom of the contract is not enough.',
      },
    ],
    controllo: [
      'You have understood whether you want to change supplier or stop supplying.',
      'You have read the "Methods and charges for withdrawal" box in the summary sheet.',
      'For termination, the communication is written and contains POD (electricity supply point code) or PDR (gas supply point code) and meter reading.',
      'Keep the sending confirmation and the last closing bill.',
    ],
    link: [
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier of electricity and gas',
        perche: 'To understand how the transition works, day by day.',
      },
      {
        href: '/en/bollette/bolletta-troppo-alta/',
        testo: 'Bill too high: what to check',
        perche: 'To check the last bill before closing the contract.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much does a kWh really cost?',
        perche: 'To compare the old price with a new offer.',
      },
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the POD (electricity supply point code) and the reading to indicate in the communication.',
      },
      {
        href: '/en/risparmio/truffe-e-costi-nascosti/',
        testo: 'Scams and hidden costs',
        perche: 'To recognize a contract that you did not ask for.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer: What is withdrawal?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/cosa-e-il-recesso',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Does withdrawal have a cost?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/il-recesso-ha-un-costo',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — How does the withdrawal happen to change seller?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/come-avviene-il-recesso-per-cambiare-venditore',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — How is the withdrawal communicated to cease supply?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/come-si-comunica-il-recesso-per-cessare-la-fornitura',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Can the seller exercise the right of withdrawal?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/il-venditore-puo-esercitare-il-diritto-di-recesso',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, Gas section: withdrawal',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/il-contratto/recesso',
        consultato,
      },
      {
        nome: 'MIMIT — Right of withdrawal. Frequently asked questions (updated December 11, 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato,
      },
    ],
  },
  {
    slug: 'truffe-e-costi-nascosti',
    sezione: 'risparmio',
    titolo: 'Scams and hidden costs in bills',
    descrizione: 'How to recognise phone scams, fake offers and hidden costs on electricity and gas bills, and how to complain or report them. A scam. Guida pratica',
    sommario:
      'A scam doesn\'t always ask for money: sometimes it just asks for a “yes” on the phone. The rest is a contract you didn\'t sign and a higher bill.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It helps you recognize suspicious phone offers before saying yes or sharing data.',
      'It also serves to react when you discover or an item that you don\'t recognize on your bill.',
    ],
    passi: [
      {
        titolo: 'Don\'t give consent over the phone',
        testo:
          'The Postal Police reports scammers who record a simple "yes" to use it as consent to a contract. Do not provide personal details, codes or bank details over the phone.',
      },
      {
        titolo: 'Ask for the offer in writing and verify the interlocutor',
        testo:
          'Have written conditions sent to you and compare price, duration and additional costs. Then contact the company directly on the official channels to verify that the operator exists.',
      },
      {
        titolo: 'Check bills and contracts',
        testo:
          'Scroll through the items of your bill and look for optional services that you did not ask for. If you find a new contract or a foreign item, immediately ask for details in writing and deactivation.',
      },
      {
        titolo: 'Report and ask for withdrawal',
        testo:
          'For unsolicited activation, the Postal Police recommends exercising the withdrawal within 14 days and reporting it to AGCOM or consumer associations. Keep everything.',
      },
    ],
    errori: [
      {
        titolo: 'Say “yes” to end the call',
        testo:
          'A very short recording can be used as proof of consent. End the call without answering questions.',
      },
      {
        titolo: 'Give codes or documents over the phone',
        testo:
          'No serious supplier needs a code received via text or a copy of the document during a surprise phone call.',
      },
      {
        titolo: 'Accept an offer without written text',
        testo:
          'Price, duration, withdrawal and additional costs must be written. Without the document you can\'t compare anything.',
      },
      {
        titolo: 'Think about a bill error',
        testo:
          'A new item or never requested contract may be an unrequested activation. Ask for the details immediately and don\'t pay without understanding.',
      },
    ],
    controllo: [
      'You did not give any details, codes or bank details on the phone.',
      'You asked for the offer in writing and verified the identity of the interlocutor.',
      'Have you checked the optional items and services you don\'t recognize on your bill.',
      'For an unsolicited activation, you have retained evidence, withdrawal request and notification.',
    ],
    link: [
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Errors in contracts',
        perche: 'To read clauses, signatures and additional costs before signing.',
      },
      {
        href: '/en/bollette/disdetta-recesso-luce-gas/',
        testo: 'Cancel electricity and gas: withdrawal and closure',
        perche: 'To understand how withdrawal and termination are communicated.',
      },
      {
        href: '/en/bollette/bolletta-troppo-alta/',
        testo: 'Bill too high: what to check',
        perche: 'To find the cause of an increase in your bill.',
      },
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier of electricity and gas',
        perche: 'To know the correct procedure and the data to provide.',
      },
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read your account statement',
        perche: 'To check recurring charges and charges.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — 9 tips to protect yourself from scams (last modified 17 June 2025)',
        url: 'https://www.mimit.gov.it/it/mercato-e-consumatori/tutela-del-consumatore/truffe',
        consultato,
      },
      {
        nome: 'Postal Police - Beware of false telephone offers (30 October 2025)',
        url: 'https://www.commissariatodips.it/notizie/articolo/attenzione-alle-false-offerte-telefoniche/index.html',
        consultato,
      },
      {
        nome: 'Official Journal - Law 10 April 2026, n. 49, conversion of the decree-law of 20 February 2026, n. 21 (released April 18, 2026)',
        url: 'https://www.gazzettaufficiale.it/eli/id/2026/04/18/26G00066/sg',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer: the contract and services',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto',
        consultato,
      },
    ],
  },
  {
    slug: 'spese-detraibili-730',
    sezione: 'tasse',
    titolo: 'Deductible expenses in Form 730',
    descrizione: 'Which expenses you can deduct in Form 730 (Italian tax return), the main limits and how to keep receipts and payment records. A deductible. Guida',
    sommario:
      'A deductible expense is not refunded: it reduces the tax. For many items 19% is deducted and there is a ceiling to be respected.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It is useful to know which expenses reduce the IRPEF (Italian personal income tax) and up to what amount.',
      'It is also used to check the Form 730 (Italian annual tax return)/2026 before accepting or sending it.',
    ],
    passi: [
      {
        titolo: 'Distinguish deduction and deduction',
        testo:
          'The deduction reduces the tax already calculated. The deduction reduces the income on which the tax is calculated. Most expenses below are deducted at 19%.',
      },
      {
        titolo: 'Apply the deductible and limit of item',
        testo:
          'For healthcare costs we start from the part that exceeds €129.11. For the first home loan, 19% interest is calculated on a maximum of €4,000. For sport the ceiling is €210 per child aged between 5 and 18.',
      },
      {
        titolo: 'Check the expenses in the pre-compiled form',
        testo:
          'Open the Form 730 (Italian annual tax return) and compare the items with receipts, invoices and CU (single tax certificate). Expenses not present must be added with the correct code and documents retained.',
      },
    ],
    errori: [
      {
        titolo: 'Add expenses without limit',
        testo:
          'Each item has its own roof. Sport does not add to health expenses and the mortgage has a maximum interest of €4,000.',
      },
      {
        titolo: 'Forget about your healthcare deductible',
        testo:
          'The 19% deduction applies only to the portion that exceeds €129.11. It is not calculated on the entire expense.',
      },
      {
        titolo: 'Don\'t check your overall income',
        testo:
          'Above €75,000 of total income some deductions have an overall ceiling. Above €120,000 the deduction is further reduced.',
      },
      {
        titolo: 'Keep only the receipt',
        testo:
          'Some expenses require documents with the family member\'s tax code (codice fiscale) and traceable payments. Keep your invoice, receipt and proof of payment.',
      },
    ],
    controllo: [
      'You took the CU (single tax certificate) and the Form 730 (Italian annual tax return).',
      'For each expense you have found the limit and deductible.',
      'You have verified that the expense is made out to you or a dependent family member.',
      'You have kept receipts, invoices and proof of payment until the statement can be verified.',
    ],
    link: [
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return), without surprises',
        perche: 'To understand what to check before accepting the model.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'Deductions: how much they are really worth',
        perche: 'To distinguish deductions and deductions with an example.',
      },
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage installment and cost',
        perche: 'To see the interest for the year on which to calculate 19%.',
      },
      {
        href: '/en/trucchi/spese-detraibili-dimenticate/',
        testo: 'Deductible expenses that almost everyone forgets about',
        perche: 'To avoid leaving out the items that the precompiled does not see.',
      },
      {
        href: '/en/busta-paga/certificazione-unica/',
        testo: 'CU (single tax certificate): how to read and use it',
        perche: 'To find income, withholdings and charges already communicated.',
      },
      {
        href: '/en/tasse/agevolazioni-prima-casa/',
        testo: 'First home benefits: requirements and costs',
        perche: 'For reduced taxes at the time of purchase.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Form 730 (Italian annual tax return)/2026, instructions (updated 28 May 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Interest expense for mortgages, all the benefits of the 2026 declaration (updated to 24 June 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Insurance premiums, all benefits of the 2026 declaration (updated to 24 June 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Premi_di_assicurazione.pdf/2479e407-3f4e-8c51-c7b9-1a3701d60d7f',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Education expenses, all benefits of the 2026 declaration (updated to 24 June 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Spese_istruzione.pdf/651954f7-f35e-762d-fe51-a747467bbdb5',
        consultato,
      },
    ],
  },
  {
    slug: 'conti-e-carte-senza-costi',
    sezione: 'risparmio',
    titolo: 'Free bank accounts and cards',
    descrizione: 'When a bank account or card really has no costs: fixed fees, stamp duty (bollo), withdrawals, and what to check before you open one. Guida pratica',
    sommario:
      'A no-fee account isn\'t always free, and a free card can be expensive. The difference is in the conditions and how you use it.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It helps to understand when the basic account is free and when you only pay the bollo (tax stamp or car tax).',
      'It also serves to distinguish a debit card, a balance credit card and a revolving card.',
    ],
    passi: [
      {
        titolo: 'Check if you are eligible for the free basic account',
        testo:
          'The basic account is free, and without tax of bollo (tax stamp or car tax), if the ISEE (means-tested income indicator) is less than €11,600. It is free for pensioners with a gross annual pension of up to €18,000, but in this case the bollo of €34.20 is paid.',
      },
      {
        titolo: 'Sum of rent and bollo (tax stamp or car tax) over twelve months',
        testo:
          'If you have an ordinary account, take the annual fee and add the bollo (tax stamp or car tax) of €34.20 when the average balance exceeds €5,000. Then compare the same total with a basic account or a light account.',
      },
      {
        titolo: 'Choose the card based on your balance',
        testo:
          'The debit card withdraws from the account. The balance credit card reimburses the entire amount at the end of the month, without interest if you pay on time. The revolving card pays off the debt in installments and can have higher rates.',
      },
      {
        titolo: 'If you change accounts, ask for portability',
        testo:
          'The bank transfers payment services within 12 working days, free of charge. Closing your old account is not automatic: ask for it specifically. The bank can close the account without closing costs.',
      },
    ],
    errori: [
      {
        titolo: 'Just look at the canon',
        testo:
          'A zero-fee account can cost a lot if you pay for transfers, withdrawals or extra transactions. Compare the total for the year.',
      },
      {
        titolo: 'Forget the bollo (tax stamp or car tax)',
        testo:
          'The bollo (tax stamp or car tax) of €34.20 is paid if the average stock exceeds €5,000. In the free basic account for low ISEE (means-tested income indicator) you do not pay.',
      },
      {
        titolo: 'Use the revolving card like a normal card',
        testo:
          'With the minimum instalment, the debt remains for a long time and the interest increases. Look at the APR (annual percentage rate) and the principal amount of each installment.',
      },
      {
        titolo: 'Close the account without moving charges',
        testo:
          'Salary, bills and subscriptions can hang. Use portability and check that the charges have passed.',
      },
    ],
    controllo: [
      'Have you checked if the ISEE (means-tested income indicator) is under €11,600 or if the pension is under €18,000 gross.',
      'You added rent, bollo (tax stamp or car tax) and operations over a year.',
      'You have read the APR and the credit card conditions.',
      'For the account change, you requested portability and closure of the old account.',
    ],
    link: [
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'How much does a checking account cost',
        perche: 'To find all the cost items in the summary document.',
      },
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read the bank statement without making mistakes',
        perche: 'To control fees, commissions and charges.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus for electricity, gas and water',
        perche: 'To understand how the ISEE (means-tested income indicator) and the access threshold work.',
      },
      {
        href: '/en/trucchi/canone-conto-corrente/',
        testo: 'Account fee: what is mandatory and what is not',
        perche: 'To distinguish bank costs and taxes.',
      },
      {
        href: '/en/risparmio/errori-nei-contratti/',
        testo: 'Errors in contracts',
        perche: 'To read conditions, separate signature and additional costs.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy - The economy for all: The basic account',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/il-conto-di-base/index.html',
        consultato,
      },
      {
        nome: 'Bank of Italy - The economy for all: The basic account, who it is aimed at and when it can be free (24 September 2026)',
        url: 'https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/il-conto-di-base-a-chi-rivolto-e-quando-pu-essere-gratuito',
        consultato,
      },
      {
        nome: 'Bank of Italy - The current account in simple words (August 2026)',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        consultato,
      },
      {
        nome: 'Bank of Italy - Consumer credit in simple words',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-credito-consumatori/Le-guide-della-Banca-d-Italia_Il-credito-ai-consumatori-in-parole-semplici.pdF',
        consultato,
      },
      {
        nome: 'Bank of Italy - The economy for all: Credit card',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/carta-di-credito/index.html',
        consultato,
      },
      {
        nome: 'Bank of Italy - The economy for all: Revolving credit',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/prestiti/credito-revolving/index.html',
        consultato,
      },
    ],
  },
  {
    slug: 'risparmiare-sulla-spesa',
    sezione: 'risparmio',
    titolo: 'Save on groceries with unit prices',
    descrizione: 'How to compare the unit price per kilo or litre, read expiry dates and cut your grocery bill without buying less food. Two packs with the. Guida',
    sommario:
      'Two packs with the same product do not have the same price. The number that compares them is the price per kilo or per litre.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It is used to compare two products of different formats without being fooled by the discount.',
      'It also helps to understand why the shelf price and package price are not enough.',
    ],
    passi: [
      {
        titolo: 'Look for the price per kilo or per litre',
        testo:
          'The sign and packaging show the price per unit of measurement: usually €/kg for weight, €/litre for liquids. Compare that number, not the package price.',
      },
      {
        titolo: 'Calculate the unit price when missing',
        testo:
          'Divide the price of the package by the quantity in kg or litres. A 500 g pack costs €1.20: 0.50 kg, so 1.20 divided by 0.50 is €2.40/kg.',
      },
      {
        titolo: 'Look at the date and stock',
        testo:
          'A large format is only worthwhile if you consume it before the expiry date and if you have space. The savings per kilo are useless if you throw away half the product.',
      },
      {
        titolo: 'Check the receipt and the displayed price',
        testo:
          'At the checkout the price may be different from that on the shelf. Keep the receipt and ask for a refund of the difference immediately. Also check that the discounts are calculated on the right price.',
      },
    ],
    errori: [
      {
        titolo: 'Compare the price of the package',
        testo:
          'A 1kg format at €2.10 seems more expensive than a 500g format at €1.20. It costs €2.10 per kilo versus €2.40: the large format is better.',
      },
      {
        titolo: 'Just look at the discount percentage',
        testo:
          'A 30% discount on an inflated price may not be a deal. Compare the unit price with that of a similar product.',
      },
      {
        titolo: 'Buy large stocks without consuming them',
        testo:
          'The most expensive expense is the one you throw away. Only get the large size if you use it by the expiration date.',
      },
      {
        titolo: 'Don\'t check the receipt',
        testo:
          'Discounts, promotions and unit price may be incorrect at checkout. A thirty second check avoids overpaying.',
      },
    ],
    controllo: [
      'You found the price per kilo or per liter on the shelf or on the package.',
      'You compared two sizes with the same unit price.',
      'You have checked the expiry date and the amount you actually consume.',
      'You have read the receipt and verified the price applied.',
    ],
    link: [
      {
        href: '/en/trucchi/prezzo-scaffale-e-cassa/',
        testo: 'Shelf price different from checkout',
        perche: 'To know what to do when the price doesn\'t match.',
      },
      {
        href: '/en/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'The “before” price inflated in the flyers',
        perche: 'To check if the discount is real.',
      },
      {
        href: '/en/trucchi/marca-supermercato-stabilimento/',
        testo: 'Supermarket brand and well-known brand',
        perche: 'To understand who produces the supermarket brand product.',
      },
      {
        href: '/en/risparmio/leggere-estratto-conto/',
        testo: 'Read the bank statement without making mistakes',
        perche: 'To see where the money goes each month.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus for electricity, gas and water',
        perche: 'To check if you are entitled to a discount on your bill.',
      },
      {
        href: '/en/calcolatori/stipendio-netto/',
        testo: 'Net salary from RAL (gross annual salary)',
        perche: 'To find out how much net income comes in each month.',
      },
    ],
    fonti: [
      {
        nome: 'ISTAT - Consumer prices, November 2026 (press release of 16 December 2026)',
        url: 'https://www.istat.it/comunicato-stampa/prezzi-al-consumo-novembre-2026/',
        consultato,
      },
      {
        nome: 'Italian Parliament - Legislative Decree 25 February 2000, n. 84, indication of the prices offered to consumers',
        url: 'https://www.parlamento.it/parlam/leggi/deleghe/00084dl.htm',
        consultato,
      },
      {
        nome: 'Regulations - Consumer Code, article 14 (obligation to indicate the selling price and the price per unit of measurement)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art14',
        consultato,
      },
    ],
  },
  {
    slug: 'fondo-pensione',
    sezione: 'busta-paga',
    titolo: 'Pension fund: contributions and tax',
    descrizione: 'How a supplementary pension fund works in Italy: how much you pay in, employer contributions, tax deduction and the 2026 rules. A pension. Guida',
    sommario:
      'A pension fund is a retirement savings that can be deducted from your income. In 2026 the annual cap has risen to €5,300.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It helps you understand how much you can pay and how much you save in taxes.',
      'It is also useful to know how returns, TFR (end-of-service severance pay) and final performance are taxed.',
    ],
    passi: [
      {
        titolo: 'Check the cap on deductible contributions',
        testo:
          'From 2026 you can deduct contributions paid to the pension fund up to €5,300 per year. Employer contributions are also included in the limit. The amount of TFR (end-of-service severance pay) paid remains outside.',
      },
      {
        titolo: 'Choose how much to pay also with the employer',
        testo:
          'If your contract includes a company contribution, paying your share can also activate the employer\'s. Ask the personnel office for the amount and conditions.',
      },
      {
        titolo: 'Check your pay slip and CU (single tax certificate)',
        testo:
          'Deductible contributions appear on the CU (single tax certificate) and 730. Check that the fund has received payments and that the TFR (end-of-service severance pay) is allocated as you chose.',
      },
      {
        titolo: 'Look at the cost and the sector',
        testo:
          'The fund invests in a sector chosen by you, more or less risky. Management costs reduce the final capital: compare them with the Synthetic Cost Index.',
      },
    ],
    errori: [
      {
        titolo: 'Think that the TFR (end-of-service severance pay) enters the ceiling of €5,300',
        testo:
          'The TFR (end-of-service severance pay) paid to the fund is not deducted and does not consume the €5,300 ceiling. It is taxed when you receive the benefit.',
      },
      {
        titolo: 'Forget about employer contributions',
        testo:
          'The ceiling of €5,300 also includes contributions paid by the employer. If the employer pays a lot, your available deductible portion is reduced.',
      },
      {
        titolo: 'Choose based on past performance only',
        testo:
          'Past performance does not guarantee future performance. Look at costs, risk of the sector and horizon until retirement.',
      },
      {
        titolo: 'Don\'t check your fund statement',
        testo:
          'Missing payments or TFR (end-of-service severance pay) not credited can be discovered by checking the position statement at least once a year.',
      },
    ],
    controllo: [
      'Know the ceiling of €5,300 and your annual contribution rate.',
      'Have you checked whether the contract provides for an employer contribution.',
      'Have you checked the contributions paid on CU (single tax certificate)?',
      'You have read the costs and the fund segment in the annual document.',
    ],
    link: [
      {
        href: '/en/busta-paga/tfr/',
        testo: 'The TFR (end-of-service severance pay): how much it matures and where it ends',
        perche: 'To understand the portion of TFR (end-of-service severance pay) that you can allocate to the fund.',
      },
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How to calculate the IRPEF (Italian personal income tax) in stages',
        perche: 'To understand how much the deduction is worth on your tax.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'Deductions: how much they are really worth',
        perche: 'To distinguish deductions and deductions.',
      },
      {
        href: '/en/calcolatori/stipendio-netto/',
        testo: 'Net salary from RAL (gross annual salary)',
        perche: 'To see how much net arrives each month.',
      },
      {
        href: '/en/busta-paga/certificazione-unica/',
        testo: 'CU (single tax certificate): how to read and use it',
        perche: 'To find the contributions paid in the employer\'s document.',
      },
    ],
    fonti: [
      {
        nome: 'Official Journal - Law 30 December 2025, n. 199, article 1, paragraph 201 (deductibility limit of €5,300 from 2026)',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=25G00212&art.dataPubblicazioneGazzetta=2025-12-30&art.flagTipoArticolo=0&art.idArticolo=1&art.idGruppo=1&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=3&art.versione=1',
        consultato,
      },
      {
        nome: 'Ministry of Labor - Supplementary pension portal: FAQ (contributions, TFR (end-of-service severance pay), taxation, new benefits)',
        url: 'https://lavoro.gov.it/previdenza-complementare/glossario-e-faq/faq',
        consultato,
      },
      {
        nome: 'Ministry of Labor - Supplementary pension portal: How does it work and how much does it cost?',
        url: 'https://lavoro.gov.it/previdenza-complementare/educazione-previdenziale/come-funziona-e-quanto-costa',
        consultato,
      },
    ],
  },
  {
    slug: 'errori-nei-contratti',
    sezione: 'risparmio',
    titolo: 'Errors in contracts and hidden costs',
    descrizione: 'What to check in electricity, gas and phone contracts before signing: hidden costs, unclear clauses, withdrawal and how to complain. Guida pratica',
    sommario:
      'A contract is signed in two minutes and endured for years. Before you sign, look for three things: total price, duration, and clauses that change the rules.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It is used to recognize unbalanced clauses and costs that do not appear in the advertised price.',
      'It is also useful to know when you can withdraw and what to do if the contract contains a void clause.',
    ],
    passi: [
      {
        titolo: 'Add the true price',
        testo:
          'Take the license fee, activation fee, preliminary costs, insurance and interest. If the contract is a loan, look at the APR (annual percentage rate), which includes all costs. The TAN indicates only the nominal rate.',
      },
      {
        titolo: 'Look for clauses that shift the risk to you',
        testo:
          'Clauses that allow the professional to modify the contract or withdraw on its own, or that limit its liability, are presumed oppressive. Those on the blacklist are void even if signed.',
      },
      {
        titolo: 'Check the separate signature',
        testo:
          'Onerous clauses, such as those that limit liability or allow withdrawal, must be approved in writing with an appropriate signature. A single signature at the bottom of the contract is not enough.',
      },
      {
        titolo: 'Check the withdrawal and times',
        testo:
          'For distance contracts or contracts concluded outside of shops you normally have 14 days to withdraw. The deadline increases to 30 days for unsolicited visits to your home or organized excursions.',
      },
      {
        titolo: 'If the clause is void, ask for correction',
        testo:
          'The nullity of an oppressive clause is partial: it affects the clause, not the entire contract. You can ask the professional to remove it or contact a consumer association.',
      },
    ],
    errori: [
      {
        titolo: 'Sign without reading the fine print',
        testo:
          'The clauses on renewal, penalties and unilateral changes are those that cost the most. Read them before signing, not after.',
      },
      {
        titolo: 'Believing that the advertised price is the total',
        testo:
          'Fee, activation, insurance and interest are added. For a loan the number to compare is the APR.',
      },
      {
        titolo: 'Thinking that the signature ultimately applies to everything',
        testo:
          'Specific written approval is required for onerous clauses. Without that signature, the clause may not be enforceable.',
      },
      {
        titolo: 'Waiting too long to back out',
        testo:
          'The right of withdrawal has strict deadlines, usually 14 or 30 days. If they expire, the other protections remain, but the simple withdrawal is no longer there.',
      },
    ],
    controllo: [
      'You have read the total price, duration, renewal and penalties.',
      'You searched for unilateral modifications, limits of liability and jurisdiction.',
      'You have verified that onerous clauses have a separate signature.',
      'You have marked the deadline for any withdrawal and keep a copy of the contract.',
    ],
    link: [
      {
        href: '/en/risparmio/truffe-e-costi-nascosti/',
        testo: 'Scams and hidden costs',
        perche: 'To recognize telephone offers and unsolicited activations.',
      },
      {
        href: '/en/bollette/disdetta-recesso-luce-gas/',
        testo: 'Cancel electricity and gas: withdrawal and closure',
        perche: 'To apply the withdrawal rules to electricity and gas.',
      },
      {
        href: '/en/risparmio/costi-conto-corrente/',
        testo: 'How much does a checking account cost',
        perche: 'To read the account summary document.',
      },
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier of electricity and gas',
        perche: 'To find out how the transition to a new contract works.',
      },
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage installment and cost',
        perche: 'To compare installment and interest on a loan.',
      },
      {
        href: '/en/trucchi/canone-conto-corrente/',
        testo: 'Account fee: what is mandatory and what is not',
        perche: 'To distinguish bank costs from taxes.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Unfair clauses in contracts between professionals and consumers. Frequently asked questions (last modified November 13, 2023)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'MIMIT — Right of withdrawal. Frequently asked questions (last modified 11 December 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'Regulations - Civil Code, article 1341 (general contract conditions and specific approval of onerous clauses)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.civile:1942-03-16;262~art1341',
        consultato,
      },
      {
        nome: 'Bank of Italy - Consumer credit in simple words (TAN, APR and revolving card)',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-credito-consumatori/Le-guide-della-Banca-d-Italia_Il-credito-ai-consumatori-in-parole-semplici.pdF',
        consultato,
      },
    ],
  },
  {
    slug: 'agevolazioni-prima-casa',
    sezione: 'tasse',
    titolo: 'First-home tax benefits in 2026',
    descrizione: 'First-home tax benefits: who is entitled, the registration tax and deduction for mortgage interest, with the main requirements and limits. Guida',
    sommario:
      'With the first home requirements, the registration tax drops from 9% to 2%. But you need residence in the right municipality and you don\'t have to have other houses with the same benefits.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It is used to calculate the taxes on the purchase and to understand if you qualify.',
      'It also serves to distinguish the ordinary benefits from the under 36 bonus, which is not active for the 2026 documents.',
    ],
    passi: [
      {
        titolo: 'Check the requirements on the house and the municipality',
        testo:
          'The house must be in the municipality where you live or where you will move it within 18 months of purchase. The municipality you work in is also fine. You do not have to own another house in the same municipality, nor another house bought with the same benefits.',
      },
      {
        titolo: 'Check the cadastral category and appurtenances',
        testo:
          'Categories from A/2 to A/7, A/11, F/2 and F/3 are admitted. The permitted appliances are C/2, C/6 and C/7, one per category. Dwellings A/1, A/8 and A/9 are excluded.',
      },
      {
        titolo: 'Calculate preferential taxes',
        testo:
          'If you buy from a private individual, you pay 2% registration tax on the cadastral value, plus €50 mortgage and €50 land registry. If you buy from a company with VAT (IVA, value added tax), you pay 4% of VAT and €200 for each of the three fixed taxes.',
      },
      {
        titolo: 'Remember the sale of the previous house',
        testo:
          'If you own another house purchased with the same benefits, you must sell it within 2 years of the new purchase. For a house purchased without concessions in the same municipality, however, you must first sell it.',
      },
      {
        titolo: 'Check the under 36 bonus before counting on it',
        testo:
          'The tax breaks under 36 were valid for deeds until 31 December 2023, or until 31 December 2024 if the preliminary agreement was registered by 2023. According to the updated Agency pages, they are not active for 2026 deeds: check for any new rules.',
      },
    ],
    errori: [
      {
        titolo: 'Calculate the tax on the price instead of the cadastral value',
        testo:
          'Among private individuals, the registration tax is calculated on the cadastral value of the property. The sales price is used for other checks and for the mortgage.',
      },
      {
        titolo: 'Forget about fixed taxes',
        testo:
          'In addition to 2% or 4% you pay €50 or €200 for each fixed tax. Don\'t forget them in total.',
      },
      {
        titolo: 'Do not transfer residence within 18 months',
        testo:
          'If the house is in another municipality, you must transfer residence within 18 months. If you don\'t do so, you lose the benefits and the Agency can recover the taxes.',
      },
      {
        titolo: 'Count on the under 36 bonus without checking',
        testo:
          'The updated official pages indicate that bonus closed in the 2026 documents. Do not include it in the calculation without a new rule or confirmation from the Agency.',
      },
    ],
    controllo: [
      'You have verified residence or place of work and the 18 months for the transfer.',
      'You have checked the cadastral category and the appurtenances.',
      'Have you read if you own another house purchased with the same benefits.',
      'You asked the notary for the tax calculation and the list of documents.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage installment and cost',
        perche: 'To see the installment and interest on your first home loan.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return), without surprises',
        perche: 'To understand how to use mortgage interest on your return.',
      },
      {
        href: '/en/busta-paga/detrazioni/',
        testo: 'Deductions: how much they are really worth',
        perche: 'To understand how the deduction reduces the tax.',
      },
      {
        href: '/en/trucchi/interessi-mutuo-detrazione/',
        testo: '19% of the mortgage interest',
        perche: 'For the limits of the interest deduction.',
      },
      {
        href: '/en/tasse/spese-detraibili-730/',
        testo: 'Deductible expenses in 730: limits and amounts',
        perche: 'To see the €4,000 ceiling on mortgage interest.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — First home purchase relief: What is it (updated May 29, 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/infogen-agevolazioni-acquisto-prima-casa-cittadini',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Buying a first home: Who is interested (updated May 29, 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/acquisto-prima-casa-a-chi-interessa-cittadini',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — First home purchase: Properties eligible for the subsidy',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/acquisto-prima-casa-immobili-ammessi-cittadini',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — First home benefits under 36',
        url: 'https://www.agenziaentrate.gov.it/portale/le-agevolazioni-prima-casa-under-36',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Purchasing with “first home” benefits',
        url: 'https://www.agenziaentrate.gov.it/portale/l-acquisto-con-i-benefici-prima-casa',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Buying a house: taxes and tax breaks (October 2025)',
        url: 'https://www.agenziaentrate.gov.it/portale/l-acquisto-della-casa-le-imposte-e-le-agevolazioni-fiscali',
        consultato,
      },
    ],
  },
  {
    slug: 'certificazione-unica',
    sezione: 'busta-paga',
    titolo: 'How to read your CU tax certificate',
    descrizione: 'How to read the CU (single tax certificate): income, deductions, withheld tax and why it matters when you file your tax return. The CU. Guida',
    sommario:
      'The CU (single tax certificate) is the summary of what the employer has paid and withheld. It is used to check the pay slip and to fill out the 730.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It is used to understand if the income and withholdings written in the CU coincide with the pay slip.',
      'It is also used to fill in the 730 and check the balance IRPEF (Italian personal income tax).',
    ],
    passi: [
      {
        titolo: 'Find the CU of the right year',
        testo:
          'The CU (single tax certificate) 2026 refers to the income of 2025. You receive it from the withholding agent, for example the employer or the pension institution. The delivery deadline was March 16, 2026.',
      },
      {
        titolo: 'Read income, contributions and withholdings',
        testo:
          'In the employee section you will find income, contributions and withholdings IRPEF (Italian personal income tax). In the part of the deductible expenses you will find the expenses that the substitute has communicated to the Agency.',
      },
      {
        titolo: 'Compare the CU with the pay slip',
        testo:
          'Check that your income and withholdings correspond to the sum of your pay slips. If the numbers don\'t add up, ask the personnel office for the details before submitting the 730.',
      },
      {
        titolo: 'Use CU for Form 730 (Italian annual tax return)',
        testo:
          'The CU data feeds the Form 730 (Italian annual tax return). If you have multiple Unique Certifications, check that they are all present and that the substitute indicated for the refund is the right one.',
      },
      {
        titolo: 'Ask for correction if there is a mistake',
        testo:
          'If you find an incorrect income or withholding, ask the withholding agent to correct it in writing. Keep the request and the new CU (single tax certificate).',
      },
    ],
    errori: [
      {
        titolo: 'Confusing synthetic and ordinary UC',
        testo:
          'The synthetic CU contains only the data needed for the declaration. The ordinary letter contains all the points and is the one sent to the Agency.',
      },
      {
        titolo: 'Use the CU from the previous year',
        testo:
          'The CU 2026 concerns the income of 2025. For 730/2026 you need the one, not the one received the year before.',
      },
      {
        titolo: 'Don\'t check your deductible expenses',
        testo:
          'The CU reports the expenses that the substitute communicated. If something is missing, you can add it in the 730 only with correct documents and codes.',
      },
      {
        titolo: 'Forget income from multiple employers',
        testo:
          'With multiple contracts in the year you can have multiple Single Certifications. Each employer has taxed only its share: the balance can change.',
      },
    ],
    controllo: [
      'You have the CU 2026 relating to your 2025 income.',
      'You have found income, contributions and withholdings IRPEF (Italian personal income tax).',
      'You compared the numbers with the sum of the payslips or pay slip.',
      'You have verified the deductible expenses and the designated substitute for reimbursement.',
    ],
    link: [
      {
        href: '/en/busta-paga/come-leggerla/',
        testo: 'How to read your pay slip',
        perche: 'To compare the payslip with the CU.',
      },
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'Equalization IRPEF (Italian personal income tax): why the net changes',
        perche: 'To understand why the CU changes the year-end account.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return), without surprises',
        perche: 'To see where the CU data ends up.',
      },
      {
        href: '/en/tasse/chi-deve-dichiarare/',
        testo: 'Who must file the tax return',
        perche: 'To understand when the CU obliges or exempts from the declaration.',
      },
      {
        href: '/en/tasse/spese-detraibili-730/',
        testo: 'Deductible expenses in 730: limits and amounts',
        perche: 'To check the expenses already present in the CU.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — CU (single tax certificate) 2026: model and instructions (updated February 24, 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/certificazione-unica-2026/modello-e-istruzioni',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — CU (single tax certificate) 2026, compilation instructions (updated as of February 24, 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/9602395/CU_istr_2026_agg+24+02.pdf/4184818b-05a3-acce-5956-70811c7d2233',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — CU (single tax certificate) 2026: What is it',
        url: 'https://www.agenziaentrate.gov.it/portale/certificazione-unica-2026/che-cos-',
        consultato,
      },
    ],
  },
  {
    slug: 'estratto-conto-contributivo-inps',
    sezione: 'busta-paga',
    titolo: 'Check your INPS contribution record',
    descrizione: 'How to open the INPS contribution statement, what it shows, how to report missing periods or errors and why it matters in Italy before you retire.',
    sommario:
      'The contribution account statement lists the accredited contributions. Checking it before retirement is to correct missing periods or errors.',
    minuti: 3,
    verificato: 'December 16, 2026',
    aCosaServe: [
      'It is used to verify that each period of work is registered with the right employer and contributions.',
      'It also serves to request rectification before an error reduces your future pension.',
    ],
    passi: [
      {
        titolo: 'Access your contribution statement',
        testo:
          'You can consult it online on the INPS (Italian social security institute) website with your digital credentials. Alternatively, you can ask for help from the Institute\'s patronage organizations and intermediaries or from the contact center.',
      },
      {
        titolo: 'Read period, type of contributions and employer',
        testo:
          'For each row, check the reference period, the type of contributions, the days, weeks or months credited, the salary and the employer.',
      },
      {
        titolo: 'Compare with payslips and CU (single tax certificate)',
        testo:
          'Compare the periods with the contracts and payslips. Contributions from employees are those of the employer; the income on the CU (single tax certificate) helps you understand if the amount is plausible.',
      },
      {
        titolo: 'Report missing periods or errors',
        testo:
          'If you find a missing period or an anomaly, use the contribution reporting service: consult the position, send the request to INPS (Italian social security institute) and follow the processing status.',
      },
      {
        titolo: 'Remember the value of the bank statement',
        testo:
          'The online account statement is used for control purposes. Those who are close to retirement can ask for the certified account statement, which certifies the position with legal value.',
      },
    ],
    errori: [
      {
        titolo: 'Do not check older periods',
        testo:
          'A missing period from ten years ago is difficult to prove. Check your bank statement every few years, not close to retirement.',
      },
      {
        titolo: 'Exchanging income for contributions',
        testo:
          'Salary is the basis of calculation; contributions are the sums set aside. Check that both are present and consistent.',
      },
      {
        titolo: 'Make a report without documents',
        testo:
          'The request must be accompanied by contracts, pay slips and CU (single tax certificate). Without documents, the INPS (Italian social security institute) cannot verify the period.',
      },
      {
        titolo: 'Wait without following the process',
        testo:
          'After reporting, check the status of the case. The ordinary deadline for the provision is 30 days, unless different terms provided by law.',
      },
    ],
    controllo: [
      'You have access to the online contribution statement.',
      'You checked the period, type of contributions, salary and employer.',
      'You compared the data with payslips and CU (single tax certificate).',
      'You have kept the application, attachments and receipt of the report.',
    ],
    link: [
      {
        href: '/en/busta-paga/come-leggerla/',
        testo: 'How to read your pay slip',
        perche: 'To find the contributions and the period in the payslips.',
      },
      {
        href: '/en/busta-paga/stipendio-giusto-checklist/',
        testo: 'Is the salary fair? The checklist',
        perche: 'To check the items of the payslip before comparing them with the INPS (Italian social security institute).',
      },
      {
        href: '/en/busta-paga/tfr/',
        testo: 'The TFR (end-of-service severance pay): how much it matures and where it ends',
        perche: 'To understand another item that matures during work.',
      },
      {
        href: '/en/busta-paga/conguaglio-irpef/',
        testo: 'Equalization IRPEF (Italian personal income tax): why the net changes',
        perche: 'To compare withholdings with CU (single tax certificate).',
      },
      {
        href: '/en/busta-paga/fondo-pensione/',
        testo: 'Pension fund: contributions and taxes in 2026',
        perche: 'To understand contributions and TFR (end-of-service severance pay) paid to the fund.',
      },
    ],
    fonti: [
      {
        nome: 'INPS (Italian social security institute) — Consultation of contribution/social security account statement (last update 4 June 2025)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.consultazione-estratto-conto-contributivo-previdenziale-50119.consultazione-estratto-conto-contributivo-previdenziale.html',
        consultato,
      },
      {
        nome: 'INPS (Italian social security institute) — Request the correction of your contribution account statement (contribution reporting) (last update 2 November 2026)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.richiedere-la-rettifica-del-proprio-estratto-conto-contributivo-segnalazione-contributiva--50582.richiedere-la-rettifica-del-proprio-estratto-conto-contributivo-segnalazione-contributiva-.html',
        consultato,
      },
      {
        nome: 'INPS (Italian social security institute) — Certification Account Statement (ECOCERT)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.55775.estratto-conto-certificativo-ecocert-ed-ecomar-.html',
        consultato,
      },
    ],
  },
];
