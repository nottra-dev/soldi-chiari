import type { Articolo } from '../tipi';

const consultato = 'December 22, 2026';

export const guide2027: Articolo[] = [
  {
    slug: 'isee-2027-dsu',
    sezione: 'tasse',
    titolo: 'ISEE 2027 and DSU: how to file',
    descrizione:
      'ISEE 2027 and DSU: when the 2026 ISEE expires, how to file the 2027 DSU, which income it uses and what you need for the single child allowance.',
    sommario:
      'The 2026 ISEE expires on December 31, 2026. From January 1, 2027 you need a new DSU, which looks at 2025 income. Here is how to do it.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you understand when to renew the DSU and which data to prepare for the ISEE 2027.',
      'It also helps you know by when to file it so you do not lose the single child allowance.',
    ],
    passi: [
      {
        titolo: 'Check when your current ISEE expires',
        testo:
          'The DSU is valid from the day you file it until December 31 of the same year. An ISEE obtained in 2026 is no longer valid from January 1, 2027.',
      },
      {
        titolo: 'Prepare the 2025 data',
        testo:
          'For the ISEE 2027, 2025 income and assets at December 31, 2025 count. Keep your 730 or Redditi form, Single Certification, average balances and account balances ready.',
      },
      {
        titolo: 'File the DSU on the ISEE Single Portal',
        testo:
          'Log in with SPID, CIE or CNS and fill in the pre-filled DSU. Or go to a CAF, your town hall or an INPS office. The pre-filled form needs the consent of the adults in the household.',
      },
    ],
    tabella: {
      titolo: 'ISEE 2026 and ISEE 2027 side by side',
      colonne: ['Item', 'ISEE 2026', 'ISEE 2027'],
      righe: [
        ['Income considered', '2024', '2025'],
        ['Assets at', '31/12/2024', '31/12/2025'],
        ['Certificate valid until', '31/12/2026', '31/12/2027'],
        ['DSU to file', 'The 2026 one', 'A new one from 2027'],
      ],
      nota:
        'As of December 22, 2026 INPS has not yet published the final 2027 instructions. The calculation follows Prime Minister decree 159/2013: check the ISEE Single Portal before you fill in the form.',
    },
    errori: [
      {
        titolo: 'Filing the DSU in December and thinking it covers 2027',
        testo: 'It is valid until December 31 of the year you file it. From January 1 you need a new DSU.',
      },
      {
        titolo: 'Waiting until June for the single child allowance',
        testo:
          'Without a valid ISEE 2027 from March 2027 INPS pays the minimum amount. File by June 30, 2027 to get the arrears from March.',
      },
      {
        titolo: 'Copying the 2026 income',
        testo:
          'The ISEE 2027 looks at 2025 income, that is the second previous year. A different income can change your band.',
      },
    ],
    controllo: [
      'You know when your current ISEE expires.',
      'You have the 2025 income, not the 2026 one.',
      'You asked the adults in the household for consent.',
      'You keep the ISEE certificate and the DSU receipt.',
    ],
    link: [
      {
        href: '/en/calcolatori/isee/',
        testo: 'ISEE calculator',
        perche: 'To estimate the value before filing the DSU.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'Social bonus for electricity, gas and water',
        perche: 'To understand which discounts depend on the ISEE.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'Pre-filled Form 730 for 2027',
        perche: 'To check the 2025 income you already declared.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — ISEE Single Portal, service page (Italian)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-strumenti.Portale-unico-ISEE.html',
        consultato,
      },
      {
        nome: 'INPS — Single universal child allowance (Italian)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html',
        consultato,
      },
      {
        nome: 'INPS — Single child allowance 2026: applications and updated amounts, February 2, 2026 (Italian)',
        url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.assegno-unico-2026-presentazione-domanda-e-aggiornamento-importi.html',
        consultato,
      },
    ],
  },
  {
    slug: 'legge-di-bilancio-2027',
    sezione: 'tasse',
    titolo: '2027 bonuses and incentives: what changes',
    descrizione:
      '2027 bonuses in the budget law: IRPEF at 33% up to €55,000, working mothers bonus, car tax, rent flat tax and home bonuses. Not yet in the Official Gazette.',
    sommario:
      'As of December 22, 2026 the 2027 budget law is not yet published in the Official Gazette. These are the family measures written in the text approved by Parliament.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you know which bonuses and tax cuts are in the 2027 budget law text.',
      'It also helps you see what is already confirmed and what can still change before publication.',
    ],
    passi: [
      {
        titolo: 'Check the status of the law',
        testo:
          'The text was approved by the Council of Ministers on October 28, 2026. As of December 22, 2026 it is in the final vote in Parliament. Until it is in the Official Gazette, the measures can change.',
      },
      {
        titolo: 'Look at the 2027 IRPEF',
        testo:
          'For 2027 only, the second bracket rises to 33% up to €55,000 of income. Before, it stopped at €50,000. For people earning between €50,000 and €55,000, the maximum saving is €500 a year.',
      },
      {
        titolo: 'Check the family and home bonuses',
        testo:
          'The text confirms the €100 a month working mothers bonus and makes it permanent. It also confirms the home bonuses: 50% on the main home and 36% on other properties, with a €96,000 cap.',
      },
    ],
    tabella: {
      titolo: 'Family measures in the 2027 text',
      colonne: ['Measure', 'What the text says', 'Status at 22/12/2026'],
      righe: [
        ['Second IRPEF bracket', '33% up to €55,000, 2027 only', 'Final vote in Parliament'],
        ['Working mothers bonus', '€100 a month, income up to €40,000', 'Confirmed and made permanent'],
        ['Home bonuses', '50% main home, 36% other properties', 'Confirmed for 2027'],
        ['Flat-rate rent tax, agreed rent', '5%, or 1% with a tenant under 36', 'In the text, not in force yet'],
        ['Car tax', 'Exemption for one vehicle up to 80 kW', 'In the text, not in force yet'],
      ],
      nota:
        'Data from the 2027-2029 budget bill and the Ministry of Economy documents. The final text can change: check the Official Gazette and the Ministry before you make calculations.',
    },
    errori: [
      {
        titolo: 'Taking the measures as certain before the Official Gazette',
        testo: 'A law exists only after publication. Until then, they are proposals approved by Parliament.',
      },
      {
        titolo: 'Thinking the 33% IRPEF lasts forever',
        testo: 'The extension to €55,000 is written for 2027 only. From 2028 the general rule applies again.',
      },
      {
        titolo: 'Confusing the car tax with a refund',
        testo:
          'In the text the exemption applies to one vehicle per person, with power up to 80 kW. The final rules will be in the published law.',
      },
    ],
    controllo: [
      'You know the text is not in the Official Gazette yet.',
      'You check your income before calculating IRPEF.',
      'You read the published law before counting on a bonus.',
      'For home bonuses you check the €96,000 cap.',
    ],
    link: [
      {
        href: '/en/tasse/come-si-calcola-irpef/',
        testo: 'How IRPEF is calculated',
        perche: 'To understand the brackets and the 33% rate.',
      },
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'Pre-filled Form 730 for 2027',
        perche: 'To see how the measures enter the tax return.',
      },
      {
        href: '/en/tasse/canone-rai-2027/',
        testo: 'RAI tax 2027',
        perche: 'To know whether the budget changes the TV fee.',
      },
      {
        href: '/en/tasse/agevolazioni-prima-casa/',
        testo: 'First home tax relief',
        perche: 'To understand how the 50% on the main home works.',
      },
    ],
    fonti: [
      {
        nome: 'MEF (Ministry of Economy) — Hearing of Minister Giorgetti on the 2027-2029 Budget Bill, November 12, 2026 (Italian)',
        url: 'https://www.mef.gov.it/ufficio-stampa/articoli/2022-Giancarlo_Giorgetti/Audizione-del-ministro-Giorgetti-sul-Ddl-Bilancio-2027-2029/',
        consultato,
      },
      {
        nome: 'Italian Government — Press release of the Council of Ministers no. 195, October 28, 2026 (Italian)',
        url: 'https://www.governo.it/it/articolo/comunicato-stampa-del-consiglio-dei-ministri-n-195/32973',
        consultato,
      },
      {
        nome: 'Ragioneria Generale dello Stato (State Accounting Office) — Bilancio Aperto, 2027-2029 budget bill (Italian)',
        url: 'https://www.rgs.mef.gov.it/VERSIONE-I/bilancio_aperto/index.html',
        consultato,
      },
    ],
  },
  {
    slug: 'bollette-gennaio-2027',
    sezione: 'bollette',
    titolo: 'Electricity and gas bills in January 2027',
    descrizione:
      'Electricity and gas bills in January 2027: how to read consumption and fixed fee, compare offers and what changes as gradual protection ends on March 31.',
    sommario:
      'In January the first bill of the year arrives, with the first RAI tax instalment. Read consumption and total, then compare offers on the yearly cost.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you read the first electricity and gas bill of 2027.',
      'It also helps you compare two offers without being misled by the big price on the advert.',
    ],
    passi: [
      {
        titolo: 'Read consumption and total',
        testo:
          'Look for the kWh used for electricity or the Smc for gas. Then take the total to pay and divide it by consumption. That is the real cost of each kWh or Smc.',
      },
      {
        titolo: 'Compare offers on the yearly cost',
        testo:
          'Do not look only at the energy price. Add the fixed fee, the consumption price and other charges for your yearly consumption. Use the same consumption for every offer.',
      },
      {
        titolo: 'Remember March 31, 2027',
        testo:
          'People in the gradual protection service leave it on March 31, 2027. Then they move to the free market or, if vulnerable, to the main protection service. It is better to choose earlier.',
      },
    ],
    tabella: {
      titolo: 'What to check in the first 2027 bill',
      colonne: ['Item', 'Where it is', 'What it tells you'],
      righe: [
        ['Consumption', 'kWh for electricity, Smc for gas', 'How much you really used'],
        ['Total to pay', 'At the bottom of the bill', 'Includes all items and taxes'],
        ['Fixed fee', 'In the cost details', 'You pay it even without consuming'],
        ['RAI tax', 'Separate line in the electricity bill', '€9 a month from January to October'],
      ],
      nota:
        'As of December 22, 2026 ARERA has not yet published the first-quarter 2027 electricity price for vulnerable customers. For gas, the latest published value is €0.964319/Smc for November 2026.',
    },
    errori: [
      {
        titolo: 'Comparing only the €/kWh in the offer',
        testo:
          'The total also depends on the fixed fee, transport, system charges and taxes. The big price on the advert is not the bill.',
      },
      {
        titolo: 'Using different consumption for each offer',
        testo: 'To compare two offers you need the same yearly consumption. Take it from a recent bill.',
      },
      {
        titolo: 'Ignoring the end of gradual protection',
        testo:
          'From April 1, 2027 the service changes. If you do not choose, you may end up on your current supplier’s offer.',
      },
    ],
    controllo: [
      'You found the consumption in kWh or Smc.',
      'You divided the total by consumption.',
      'You compared offers on the same yearly consumption.',
      'You know what happens to your contract on March 31, 2027.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find each item one by one.',
      },
      {
        href: '/en/bollette/come-leggere-bolletta-gas/',
        testo: 'How to read your gas bill',
        perche: 'To understand Smc, fixed fees and consumption.',
      },
      {
        href: '/en/calcolatori/confronto-offerte/',
        testo: 'Electricity and gas offer comparison',
        perche: 'To calculate the yearly cost of two offers.',
      },
      {
        href: '/en/bollette/cambiare-fornitore/',
        testo: 'Changing electricity and gas supplier',
        perche: 'To understand how to switch to another offer.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (energy regulator) — End of electricity protection: what to do, October 12, 2026 (Italian)',
        url: 'https://www.arera.it/consumatori/fine-tutela-ele',
        consultato,
      },
      {
        nome: 'ARERA — Gas vulnerability protection service price values (Italian)',
        url: 'https://www.arera.it/consumatori/valori-vulnerabilita-gas',
        consultato,
      },
      {
        nome: 'ARERA — Consumer atlas, the electricity bill (Italian)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'canone-rai-2027',
    sezione: 'tasse',
    titolo: 'RAI tax 2027: how much you pay',
    descrizione:
      'RAI tax 2027: €90 in 10 instalments of €9 on your electricity bill. Over-75 exemption, no-TV declaration by January 31, 2027 and what changes.',
    sommario:
      'In 2027 the TV fee stays at €90 a year, unless a published rule changes it. You pay it on your bill from January to October. Two exemptions cover many cases.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you know how much the RAI tax costs in 2027 and when it appears on your bill.',
      'It also helps you claim the exemption if you have no TV or you are over 75.',
    ],
    passi: [
      {
        titolo: 'Check the amount',
        testo:
          'The standard amount is €90 a year. It is charged to the holder of a domestic residential electricity supply, in 10 instalments of €9 from January to October. Once per household.',
      },
      {
        titolo: 'If you have no TV, file Quadro A',
        testo:
          'You declare that you have no television in any home with an electricity supply in your name. To cover all of 2027, send the declaration by January 31, 2027. You must renew it every year.',
      },
      {
        titolo: 'If you are at least 75 with low income',
        testo:
          'Your income and your spouse’s must not exceed €8,000 a year in total, with no other cohabitant with income except domestic helpers and carers. The TV must be in your residence.',
      },
    ],
    tabella: {
      titolo: 'Who pays the RAI tax in 2027',
      colonne: ['Situation', 'What to do', 'By when'],
      righe: [
        ['You have a TV at home', '€90 a year in 10 instalments of €9', 'January to October on your bill'],
        ['No TV at home', 'No-TV declaration, Quadro A', 'January 31, 2027 for the whole year'],
        ['At least 75 and income up to €8,000', 'Exemption with a dedicated form', 'Once, while you meet the conditions'],
        ['Late no-TV declaration', 'Exemption on the second half only', 'By June 30, 2027'],
      ],
      nota:
        'As of December 22, 2026 no published rule changes the €90 for 2027. A cut to €70 is discussed but is not law: check the Agenzia delle Entrate (Italian tax agency) and canone.rai.it.',
    },
    errori: [
      {
        titolo: 'Thinking the €70 cut is already law',
        testo: 'As of December 22, 2026 no published rule exists. The amount in force is still €90 a year.',
      },
      {
        titolo: 'Skipping the no-TV declaration',
        testo: 'You must renew it every year. If it arrives after January 31, it only covers July to December.',
      },
      {
        titolo: 'Not checking the first January instalment',
        testo:
          'The first €9 instalment arrives on the January electricity bill. If you have no TV, send Quadro A before that date.',
      },
    ],
    controllo: [
      'You check the RAI tax line and the 10 instalments of €9 on your bill.',
      'If you have no TV, you send Quadro A by January 31, 2027.',
      'If you are 75, you check the €8,000 income limit.',
      'You keep the receipt of the declaration.',
    ],
    link: [
      {
        href: '/en/bollette/come-leggere-bolletta-luce/',
        testo: 'How to read your electricity bill',
        perche: 'To find the TV fee line on your bill.',
      },
      {
        href: '/en/bollette/bollette-gennaio-2027/',
        testo: 'Electricity and gas bills in January 2027',
        perche: 'To read the first bill of the year.',
      },
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'Social bonus for electricity, gas and water',
        perche: 'For the other discounts that can appear on your bill.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — TV fee, how to pay (Italian)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/come-si-paga-canone-tv',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — TV fee, citizens over 75 (Italian)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/casi-particolari-di-esonero-tv/cittadini-ultrasettantacinquenni',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — TV fee, substitute declaration (Italian)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/dichiarazione-sostitutiva-canone-tv',
        consultato,
      },
      {
        nome: 'RAI — Standard TV fee, how to pay (Italian)',
        url: 'https://www.canone.rai.it/Ordinari/IlCanoneOrdinari.aspx',
        consultato,
      },
    ],
  },
  {
    slug: 'mutui-tassi-2027',
    sezione: 'risparmio',
    titolo: 'Mortgages in early 2027: rates',
    descrizione:
      'Mortgages in early 2027: ECB at 2.75% from December 23, 2026, average APR 4.16% in October 2026. What happens to fixed and variable payments and how to compare.',
    sommario:
      'The ECB raised rates on December 17, 2026. Variable-rate payments can go up. If you sign now, the APR shows the real cost.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you understand how mortgage rates change at the start of 2027.',
      'It also helps you compare two offers and simulate the payment before you sign.',
    ],
    passi: [
      {
        titolo: 'Start from the ECB rate',
        testo:
          'From December 23, 2026 the deposit facility rate is 2.75% and the main refinancing rate is 2.90%. The ECB raised them by 0.25 points on December 17, 2026.',
      },
      {
        titolo: 'Read your payment: fixed or variable',
        testo:
          'With a fixed rate the payment does not change. With a variable rate the payment follows Euribor plus the bank’s spread. If Euribor rises, the payment rises at the next reset.',
      },
      {
        titolo: 'Compare the APR and simulate a rise',
        testo:
          'The APR includes interest and accessory costs. Ask every bank for it. Then simulate the payment with a rate one point higher to see if you can afford it.',
      },
    ],
    tabella: {
      titolo: 'Official rates in mid-December 2026',
      colonne: ['Indicator', 'Value', 'Date and source'],
      righe: [
        ['ECB deposit facility rate', '2.75%', 'From December 23, 2026, ECB'],
        ['ECB main refinancing rate', '2.90%', 'From December 23, 2026, ECB'],
        ['Average APR, new home loans', '4.16%', 'October 2026, Banca d’Italia'],
        ['Average APR, previous month', '4.05%', 'September 2026, Banca d’Italia'],
      ],
      nota:
        'These are official data, not forecasts. Mortgage rates in January 2027 depend on banks and the next ECB decisions.',
    },
    errori: [
      {
        titolo: 'Looking only at the nominal rate',
        testo: 'The nominal rate is only the interest part. The APR also includes accessory costs and is the one to compare.',
      },
      {
        titolo: 'Thinking the variable rate stays still',
        testo: 'A variable payment is updated. After an ECB rise, the increase comes with time, not always at once.',
      },
      {
        titolo: 'Not checking the spread',
        testo: 'The spread is the part the bank adds to the index. It stays fixed for the whole life of the mortgage.',
      },
    ],
    controllo: [
      'You know whether your mortgage is fixed or variable.',
      'You compare the APR, not only the nominal rate.',
      'You simulated the payment with a higher rate.',
      'You know whether switching bank or renegotiating is worth it.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the payment with different rates.',
      },
      {
        href: '/en/calcolatori/costo-finanziamento/',
        testo: 'Real cost of a loan',
        perche: 'To compare interest and costs beyond the rate.',
      },
      {
        href: '/en/tasse/agevolazioni-prima-casa/',
        testo: 'First home tax relief',
        perche: 'For the reduced taxes when you buy a home.',
      },
    ],
    fonti: [
      {
        nome: 'ECB — Monetary policy decisions, December 17, 2026',
        url: 'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html',
        consultato,
      },
      {
        nome: 'Banca d’Italia (Italian central bank) — Interest rates on new loans to households (Italian)',
        url: 'https://statistiche.bancaditalia.it/argomenti/banche-moneta-e-istituzioni-finanziarie/tassi-di-interesse',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Monetary policy reference rates (Italian)',
        url: 'https://www.bancaditalia.it/compiti/polmon-garanzie',
        consultato,
      },
    ],
  },
  {
    slug: 'iniziare-2027-risparmiando',
    sezione: 'risparmio',
    titolo: 'Start 2027 by saving: a simple plan',
    descrizione:
      'How to start 2027 by saving: a simple plan in 4 steps, an example with €1,600 net a month, a rainy-day fund and tools to keep your spending under control.',
    sommario:
      'Saving does not mean giving up everything. It means deciding in advance how much to set aside and where each euro goes.',
    minuti: 3,
    verificato: 'December 22, 2026',
    aCosaServe: [
      'It helps you build a simple saving plan for the new year.',
      'It also helps you know how much to set aside and where to keep it.',
    ],
    passi: [
      {
        titolo: 'Write down your fixed costs',
        testo:
          'Take 3 months of bank statements. Mark rent or mortgage, bills, groceries, transport and subscriptions. The sum is the minimum you need every month.',
      },
      {
        titolo: 'Set money aside on payday',
        testo:
          'On the day your salary arrives, move a fixed amount to a separate account. Even €50 a month is €600 in a year.',
      },
      {
        titolo: 'Build a rainy-day fund',
        testo:
          'A common target is 3 to 6 months of fixed costs. It covers a flat tyre or a month without work, without using your everyday account.',
      },
      {
        titolo: 'Check after 3 months',
        testo:
          'After three months, look at what worked and what did not. Adjust the amount. Then check bills and your bank account once a year.',
      },
    ],
    tabella: {
      titolo: 'An example plan with €1,600 net a month',
      colonne: ['Item', 'Amount per month', 'What to do with it'],
      righe: [
        ['Fixed costs', '€950', 'Home, bills, groceries and transport'],
        ['Automatic saving', '€150', 'Move it to a separate account'],
        ['Variable spending', '€500', 'Fun, clothes and extras'],
        ['Total', '€1,600', 'Equal to your net salary'],
      ],
      nota: 'This is an example, not a rule. Amounts change with salary, home and family.',
    },
    errori: [
      {
        titolo: 'Waiting until the end of the month to save',
        testo: 'If you save only what is left, often nothing is left. Set aside a fixed amount at once.',
      },
      {
        titolo: 'Keeping all the money in your everyday account',
        testo: 'A separate account makes it harder to spend by chance. It also makes your goal visible.',
      },
      {
        titolo: 'Making a plan that is too ambitious',
        testo: 'If the plan fails for two months, lower it. €50 a month forever is better than €300 once.',
      },
    ],
    controllo: [
      'You know your fixed costs for one month.',
      'You chose a fixed amount to set aside.',
      'You have a separate account for saving.',
      'You set a check after 3 months.',
    ],
    link: [
      {
        href: '/en/calcolatori/spese-mensili/',
        testo: 'Monthly expenses calculator',
        perche: 'To add up your fixed costs for the month.',
      },
      {
        href: '/en/calcolatori/risparmio-annuale/',
        testo: 'Yearly savings calculator',
        perche: 'To see how much a monthly amount adds up to.',
      },
      {
        href: '/en/risparmio/conti-e-carte-senza-costi/',
        testo: 'Free bank accounts and cards',
        perche: 'To choose an account that does not eat your savings.',
      },
      {
        href: '/en/busta-paga/fondo-pensione/',
        testo: 'The pension fund',
        perche: 'For saving that looks further ahead.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — L’economia per tutti, financial planning (Italian)',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/risparmio-e-investimenti/la-pianificazione',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Financial education (Italian)',
        url: 'https://www.bancaditalia.it/compiti/tutela-educazione/educazione-finanziaria',
        consultato,
      },
    ],
  },
];
