import type { Trucco } from '../tipi';

const consultato = 'December 11, 2026';

export const trucchiSpesa: Trucco[] = [
  {
    slug: 'prezzo-scaffale-e-cassa',
    gruppo: 'spesa',
    titolo: 'Shelf price different at the till',
    descrizione: 'If the price on the shelf or on the label is different from the price at the till, you pay the lower one. What the law says and how to ask. Guida',
    sommario:
      'The price tag is not a promise written in law: it is an offer. Before paying you can ask for the displayed price. Afterwards, the difference is asked for back.',
    verificato: 'December 11, 2026',
    cosa: [
      'The law obliges the shop to display the price clearly on each product (art. 14, Legislative Decree 114/1998). It does not force you to sell at that price.',
      'The price displayed is an offer to the public (art. 1336 c.c.): if the shop accepts, the contract is born at that price. The additional price is not due.',
      'If you have already paid, you can request a refund of the difference. If the shop refuses, you can report the case to the AGCM or the Municipality: neither of them will give you your money back.',
    ],
    regola:
      'The retail price must be displayed clearly and legibly on each goods displayed (art. 14, Legislative Decree 114/1998). Anyone who does not do so risks a fine of €516.46 to €3,098.74 (art. 22, paragraph 3).',
    funziona: [
      'The obligation applies to shop windows, meters and self-service goods. The price can be on the tag, on the label or directly on the product.',
      'The rule does not write "the price displayed is what you pay". The consequence is deduced from the civil code: the display with the price is an offer, and the offer to the public is valid as a proposal (art. 1336 c.c.).',
      'An obvious error, such as a price ten times lower than normal, can make the offer invalid: the store can refuse the sale. However, it cannot silently charge you a different price.',
      'The sanction for the missing or illegible price is administrative and is applied by the Mayor. The AGCM intervenes when the wrong price becomes an unfair commercial practice.',
    ],
    passi: [
      'Photograph the shelf with the tag, the product next to it and the date visible.',
      'At the checkout, before paying, ask for the displayed price and show the photo. Ask the name of the decision maker.',
      'If you pay anyway, keep the receipt: it is used to ask for the difference.',
      'Write to the point of sale, by PEC or registered letter, requesting a cash refund of the difference. Attach photo and receipt.',
      'If they don\'t respond, report the case to the AGCM from the online form and to the local police of the municipality: the price sanction is up to the Mayor.',
      'Evaluate the time: for a few euros the practical route is the complaint, not the judge.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'There is no standard refund: the difference between the displayed price and the price paid is worth it, and it is often small.',
        'The true value is the time you don\'t waste: checking at the checkout avoids negotiations later.',
      ],
      daCosa: [
        'From the difference between the two prices.',
        'From how clear the card is: an ambiguous card is more difficult to contest.',
        'From the store\'s willingness to correct the error immediately.',
        'Whether you have already paid or not.',
      ],
    },
    limiti: [
      'There is no rule that says "you have the right to pay the price displayed": the sentence is a reading of the art. 1336 c.c., not an article of law.',
      'The store may refuse to sell. He cannot force you to pay a price you did not accept.',
      'The obvious error, with a clearly wrong price, can make the offer ineffective.',
      'AGCM and the Municipality fine the shop, but they don\'t reimburse you: the money is needed by the shop or the judge.',
      'Differences of a few cents are rarely worth a lawsuit: the judge\'s cost is higher.',
    ],
    link: [
      {
        href: '/en/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'The "before" price inflated',
        perche: 'To check if the price tag discount is true.',
      },
      {
        href: '/en/trucchi/scadenza-o-preferibilmente-entro/',
        testo: 'Deadline and “best before”',
        perche: 'To read the other mandatory information on the packaging.',
      },
    ],
    fonti: [
      {
        nome: 'Legislative Decree 114/1998 - price advertising, art. 14',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-03-31;114!vig=',
        consultato,
      },
      {
        nome: 'Legislative Decree 114/1998 - sanctions, art. 22',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=098G0143&art.dataPubblicazioneGazzetta=1998-04-24&art.flagTipoArticolo=0&art.idArticolo=22&art.idGruppo=7&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'Civil Code - offer to the public, art. 1336',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art1336',
        consultato,
      },
      {
        nome: 'MIMIT — unfair trade practices, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/pratiche-commerciali-scorrette-risposte-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'AGCM — online reporting',
        url: 'https://www.agcm.it/segnala-online/index',
        consultato,
      },
    ],
  },
  {
    slug: 'scadenza-o-preferibilmente-entro',
    gruppo: 'spesa',
    titolo: 'Use-by date or “best before”: the difference',
    descrizione: 'A date written as “preferably by” or “to be consumed by” does not have the same meaning. What changes for food and for refunds. “Use by” speaks of safety.',
    sommario:
      '“Use by” speaks of safety. “Best before” speaks of quality. The difference decides whether you can still eat it.',
    verificato: 'December 11, 2026',
    cosa: [
      '“Best before” is the expiry date: it concerns very perishable foods. After that date the food is considered at risk by law (art. 24, EU Reg. 1169/2011).',
      '“Best before” is the minimum shelf life: it concerns quality, not safety. After that date the food may still be good, but it is not guaranteed.',
      'Selling food beyond its expiry date is prohibited and fined from €5,000 to €40,000. Selling beyond the minimum shelf life is not prohibited by that rule.',
    ],
    regola:
      'For highly perishable foods, the minimum shelf life is replaced by the expiry date; after the expiry date the food is considered at risk (art. 24, EU Reg. 1169/2011).',
    funziona: [
      'The label must contain one of the two wordings (art. 9, EU Reg. 1169/2011). The formula is fixed in Annex X: "best before..." or "best before...".',
      'The date follows the format: day and month if the product lasts less than 3 months, month and year up to 18 months, only the year beyond that. The manufacturer chooses the date based on quality and preservation tests.',
      'After the expiry date the food is "at risk" pursuant to art. 14 of EC Reg. 178/2002: it cannot be sold or used as an ingredient. After the minimum term it remains edible if stored well, but the evaluation is yours.',
      'The Italian law sanctions anyone who sells or displays food after its expiry date (art. 12, paragraph 3, Legislative Decree 231/2017). There is no specific penalty for the minimum retention period.',
    ],
    passi: [
      'Read which of the two words is on the package: they are not interchangeable.',
      'If it says "use by", respect the date. After that, throw it away, even if it looks good.',
      'If it says "best before", check the appearance, smell and consistency: that date speaks of quality.',
      'Respect the storage conditions written next to the date: inside or outside the fridge everything changes.',
      'After opening, follow any manufacturer indications on consumption within a few days.',
      'At the supermarket, check the date before buying: you can buy a product close to its expiry date, but an expired one you can\'t.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'There is no guaranteed saving: there is food that you throw away and that the minimum shelf life allows you to evaluate.',
        'No rule establishes how many days a food lasts after the minimum shelf life: it depends on the product and how you store it.',
      ],
      tabella: {
        titolo: 'The two wordings, compared',
        colonne: ['Label', 'What is it about', 'After the date'],
        righe: [
          ['“To be consumed by…”', 'Safety: very perishable foods', 'Risky food: it should not be consumed or sold'],
          [
            '“To be consumed preferably by…”',
            'Quality: food stable at room temperature',
            'It can be consumed if stored well, evaluating its appearance and smell',
          ],
        ],
        nota:
          'EU Reg. 1169/2011, articles. 9 and 24 and Annex X; EC Reg. 178/2002, art. 14; Legislative Decree 231/2017, art. 12.',
      },
    },
    limiti: [
      'No authority indicates a number of days of tolerance after the minimum term: it depends on the product and the conservation.',
      'Not all foods have a date: fresh uncut fruit and vegetables, wine, vinegar, salt and sugar are excluded.',
      'If the product has a strange smell or color, the date does not protect you: throw it away.',
      'The expiry date must be respected even if the food appears intact: the microbiological risk is not visible.',
      'The expiry date says nothing about opening: after opening, the manufacturer\'s instructions apply.',
    ],
    link: [
      {
        href: '/en/trucchi/prezzo-scaffale-e-cassa/',
        testo: 'Shelf price and checkout price',
        perche: 'For the other information that the shop must display.',
      },
      {
        href: '/en/trucchi/marca-supermercato-stabilimento/',
        testo: 'Supermarket brand and establishment',
        perche: 'To understand who produced what you buy.',
      },
    ],
    fonti: [
      {
        nome: 'EU Reg. 1169/2011 — information on foods, consolidated text',
        url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML?uri=CELEX%3A02011R1169-20250401',
        consultato,
      },
      {
        nome: 'EC Reg. 178/2002 — food safety, art. 14',
        url: 'https://eur-lex.europa.eu/eli/reg/2002/178/2026-01-01/ita',
        consultato,
      },
      {
        nome: 'Legislative Decree 231/2017 - sanctions, art. 12',
        url: 'https://www.gazzettaufficiale.it/eli/id/2018/2/8/18G00023/sg',
        consultato,
      },
      {
        nome: 'EFSA — Safe2Eat, the dates on the label',
        url: 'https://www.efsa.europa.eu/it/safe2eat/food-date-labelling',
        consultato,
      },
    ],
  },
  {
    slug: 'sconto-volantino-prezzo-gonfiato',
    gruppo: 'spesa',
    titolo: 'The inflated “before” price in flyers',
    descrizione: 'The crossed-out price on a flyer is not always the real price. How to check the previous price and what the rules say. A discount is. Guida pratica',
    sommario:
      'A discount is measured on the lowest price of the 30 days before, not on the latest list price. The rule exists, and it can be checked.',
    verificato: 'December 11, 2026',
    cosa: [
      'The "before" price is not the list price: it is the lowest price applied to all customers in the previous 30 days (art. 17-bis, Consumer Code).',
      'The rule applies from 1 July 2023 for every reduction announcement: flyers, in-store hangtags, on the website and in the app.',
      'There are specific exceptions: perishable foods, products on the market for less than 30 days, progressive discounts. Outside of these, an inflated "before" is an incorrect practice.',
    ],
    regola:
      'In each reduction announcement, the previous price is the lowest price applied by the professional to all consumers in the 30 days before the discount (art. 17-bis, paragraph 2, Consumer Code).',
    funziona: [
      'The rule implements a European directive and applies to promotional campaigns from 1 July 2023. It concerns goods, not services.',
      'The percentage must be calculated on that price. If the minimum of the 30 days was €100, 50% is calculated on €100, even if the last price was higher: the frequently asked questions of the Ministry of Business clarify this.',
      'Exceptions: perishable agricultural and food products, goods on the market for less than 30 days (with the period indicated), progressive reductions in the same campaign, sales below cost. Discount coupons, offers reserved for loyalty card holders and 3x2 are not reduction announcements according to the Ministry\'s frequently asked questions.',
      'The sanctions: from €516.46 to €3,098.74 for violation of the art. 17-bis (art. 22, paragraph 3, Legislative Decree 114/1998). The AGCM can add from 5,000 to 10,000,000 € for incorrect practice: in 2025 it fined Tannico for 150,000 €.',
    ],
    passi: [
      'Look at the price tag: look for the crossed out price and the percentage. If the previous price is missing, the ad is incomplete.',
      'Compare the crossed out price with the flyers from the weeks before: keep the flyers or photograph the price tags.',
      'If the “before” is higher than what you have seen in the 30 days, you have a strong indication of an inflated price.',
      'Check if the product is perishable or new: the 30 day rule does not apply there.',
      'Photograph the tag, shelf and date. If you buy, keep the receipt.',
      'Report to the AGCM from the online form: reporting is free and does not give you a refund.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'The value is the difference between the announced discount and the real one, calculated on the minimum of 30 days.',
        'There is no typical amount: it depends on the price of the product and how much the "before" is inflated.',
      ],
      daCosa: [
        'How long does the "before" price exceed the real 30-day low.',
        'From the price of the product.',
        'From whether you bought or not.',
        'From the duration of the promotion.',
      ],
    },
    limiti: [
      'The 30-day rule doesn\'t say that the discount is convenient: it just says that the "before" is true.',
      'It does not apply to services, discount vouchers and offers reserved for loyalty card holders.',
      'On perishable products the previous price may be higher: the rule excludes them.',
      'The administrative penalty is low; the real risk for the shop is the intervention of the AGCM.',
      'You are not automatically entitled to a greater discount: you can report, not demand the historical minimum price.',
    ],
    link: [
      {
        href: '/en/trucchi/prezzo-scaffale-e-cassa/',
        testo: 'Shelf price and checkout price',
        perche: 'For when the price tag is not the one beaten.',
      },
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Change supplier',
        perche: 'For the same rule applied to electricity and gas offers.',
      },
    ],
    fonti: [
      {
        nome: 'Consumer Code - price reduction announcements, art. 17-bis',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato,
      },
      {
        nome: 'MIMIT — price reduction announcements, frequently asked questions',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'Legislative Decree 114/1998 - sanctions, art. 22',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=098G0143&art.dataPubblicazioneGazzetta=1998-04-24&art.flagTipoArticolo=0&art.idArticolo=22&art.idGruppo=7&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'AGCM - provision PS12820, Tannic (2025)',
        url: 'https://www.agcm.it/media/comunicati-stampa/2025/11/PS12820',
        consultato,
      },
    ],
  },
  {
    slug: 'marca-supermercato-stabilimento',
    gruppo: 'spesa',
    titolo: 'Store brand and well-known brand',
    descrizione: 'Store brands are often made in the same factories as famous brands. How to check the factory code and choose without paying the name. Guida pratica',
    sommario:
      'Two products can leave the same factory and remain different. The code on the label says where it was processed, not who made the recipe.',
    verificato: 'December 11, 2026',
    cosa: [
      'The bollo (tax stamp or car tax) oval with “IT” and a number identifies the establishment that handled the food of animal origin. It does not identify the brand.',
      'The company name on the label is that of the operator who markets the product: often the distributor, not the manufacturer.',
      'The same factory can produce for multiple brands with different recipes. “Same factory” does not mean “same product”.',
    ],
    regola:
      'The identification mark shows the country and the approval number of the establishment and applies to products of animal origin: it certifies the hygiene of the place, not the recipe (EC Reg. 853/2004, Annex II).',
    funziona: [
      'The bollo (tax stamp or car tax) is an oval with the country (IT), the recognition number and a Union abbreviation: CE, UE, EC, EU and other permitted forms. It appears on meat, cured meats, fish, milk and cheese, eggs and other products of animal origin processed in recognized establishments.',
      'The number is that of the last establishment that handled the product: if a cured meat is sliced  and packaged elsewhere, the bollo (tax stamp or car tax) belongs to the person who sliced  it.',
      'In Italy the label must also indicate the location of the production or packaging plant (Legislative Decree 145/2017). It may be missing if it coincides with the operator\'s address or if the bollo (tax stamp or car tax) is already there.',
      'The Ministry of Health publishes in open data the list of recognized establishments, with company name, address and number. However, there is no connection with the brands: the register says who the factory is for, not who it produces.',
      'For vegetable products there is no bollo (tax stamp or car tax) nor an establishment number on the label: there is registration with the ASL, which does not generate a code to print.',
    ],
    passi: [
      'Look for the oval on the back or side of the package – it\'s small, often next to the ingredients or batch.',
      'Read country and number: for example IT and four digits. That is the recognition number.',
      'Search for the number in the Ministry of Health database and read the company name and address of the establishment.',
      'Read the operator\'s address on the label: it is the person responsible for the information, often the supermarket brand.',
      'Compare the two labels: ingredients, percentages and nutritional values. The recipe is there, not in bollo (tax stamp or car tax).',
      'If the product is plant-based, don\'t look for the bollo (tax stamp or car tax): it isn\'t there.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'The saving is the price difference between the two packages, but it does not mean that the product is the same.',
        'The supermarket brand costs less because it doesn\'t pay for brand advertising, not because the product is necessarily identical.',
      ],
      daCosa: [
        'From the recipe: ingredients and percentages may change.',
        'By the type of product: on milk and pasta the differences are minor, on cured meats they can be large.',
        'From the price of the two packs on the same shelf.',
        'From your tastes: the only proof is tasting.',
      ],
    },
    limiti: [
      'The same establishment number does not prove that two products are the same: the recipes can be different.',
      'The bollo (tax stamp or car tax) is not present on composite products, such as a pizza with ham: it applies to the upstream ingredients, not on the final packaging.',
      'The public registry doesn\'t link brands to factories: you can\'t search for a product and find the factory.',
      'The absence of bollo (tax stamp or car tax) on a plant food is not an irregularity.',
      'The number in bollo (tax stamp or car tax) can change over time: it indicates the latest factory, not the historical manufacturer.',
    ],
    link: [
      {
        href: '/en/trucchi/scadenza-o-preferibilmente-entro/',
        testo: 'Deadline and “best before”',
        perche: 'To read the other important date on the package.',
      },
      {
        href: '/en/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'The "before" price inflated',
        perche: 'To understand if the low price is really a discount.',
      },
    ],
    fonti: [
      {
        nome: 'EC Reg. 853/2004 — hygiene of foods of animal origin, Annex II',
        url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML?uri=CELEX%3A02004R0853-20260127',
        consultato,
      },
      {
        nome: 'EU Reg. 1169/2011 - food business operator, art. 9',
        url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/2025-04-01/ita',
        consultato,
      },
      {
        nome: 'Legislative Decree 145/2017 - location of the production plant',
        url: 'https://www.gazzettaufficiale.it/eli/id/2017/10/07/17G00158/sg',
        consultato,
      },
      {
        nome: 'Ministry of Health - approved establishments, open data',
        url: 'https://www.dati.salute.gov.it/it/dataset/stabilimenti-italiani-gli-alimenti-di-origine-animale',
        consultato,
      },
    ],
  },
];
