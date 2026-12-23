import { t, r, e0, e2, n0, n1, n2, pct1, SO, DATA_IT, DATA_EN, stipendio, mutuo, isee, bolletta, finanziamento, contoDeposito, irpefReddito, aumento, elettrodomestico, type ScenarioGrezzo } from './scenari-dati-base';

// Spese mensili
type Spese = Record<'casa' | 'bollette' | 'cibo' | 'trasporti' | 'svago' | 'debiti' | 'altro', number>;
export const speseFamiglia: Spese = { casa: 700, bollette: 180, cibo: 600, trasporti: 160, svago: 180, debiti: 0, altro: 80 };
export const speseSingle: Spese = { casa: 450, bollette: 80, cibo: 220, trasporti: 60, svago: 100, debiti: 0, altro: 40 };

function speseScenario(slug: string, s: Spese, kind: 'famiglia' | 'single'): ScenarioGrezzo {
  const voci: [keyof Spese, string, string][] = [
    ['casa', 'Casa (affitto o mutuo)', 'Home (rent or mortgage)'],
    ['bollette', 'Bollette', 'Bills'],
    ['cibo', 'Cibo e spesa', 'Food and groceries'],
    ['trasporti', 'Trasporti', 'Transport'],
    ['svago', 'Svago', 'Leisure'],
    ['debiti', 'Debiti (rate)', 'Debts (payments)'],
    ['altro', 'Altro', 'Other'],
  ];
  const totale = Object.values(s).reduce((a, b) => a + b, 0);
  const bisogni = s.casa + s.bollette + s.cibo + s.trasporti;
  const desideri = s.svago + s.altro;
  const famiglia = kind === 'famiglia';
  const h1 = famiglia
    ? t('Spese mensili di una famiglia di 4 persone: quanto servono', 'Monthly costs of a family of 4: how much is needed')
    : t('Spese mensili di una persona sola: quanto servono', 'Monthly costs of one person living alone: how much is needed');
  return {
    slug,
    calcolatore: 'spese-mensili',
    hrefCalcolatore: t(
      `/calcolatori/spese-mensili/?casa=${s.casa}&bollette=${s.bollette}&cibo=${s.cibo}&trasporti=${s.trasporti}&svago=${s.svago}&debiti=${s.debiti}&altro=${s.altro}`,
      `/en/calcolatori/spese-mensili/?casa=${s.casa}&bollette=${s.bollette}&cibo=${s.cibo}&trasporti=${s.trasporti}&svago=${s.svago}&debiti=${s.debiti}&altro=${s.altro}`,
    ),
    h1,
    title: famiglia
      ? t('Spese mensili famiglia di 4 persone | Soldi Chiari', 'Monthly costs for a family of 4 | Soldi Chiari')
      : t('Spese mensili di una persona sola | Soldi Chiari', 'Monthly costs for one person | Soldi Chiari'),
    description: famiglia
      ? t(
          `Spese mensili di una famiglia di 4 persone: casa, bollette, cibo, trasporti e svago. Totale ${e0(totale).it} al mese, ${e0(totale * 12).it} all’anno.`,
          `Monthly costs of a family of 4: home, bills, food, transport and leisure. Total ${e0(totale).en} a month, ${e0(totale * 12).en} a year.`,
        )
      : t(
          `Spese mensili di una persona sola: casa, bollette, cibo, trasporti e svago. Totale ${e0(totale).it} al mese, ${e0(totale * 12).it} all’anno.`,
          `Monthly costs for one person: home, bills, food, transport and leisure. Total ${e0(totale).en} a month, ${e0(totale * 12).en} a year, with example figures.`,
        ),
    inBreveLead: famiglia
      ? t(
          `Con le voci di esempio, una famiglia di 4 persone spende ${e0(totale).it} al mese, cioè ${e0(totale * 12).it} all’anno.`,
          `With the example items, a family of 4 spends ${e0(totale).en} a month, that is ${e0(totale * 12).en} a year.`,
        )
      : t(
          `Con le voci di esempio, una persona sola spende ${e0(totale).it} al mese, cioè ${e0(totale * 12).it} all’anno.`,
          `With the example items, one person spends ${e0(totale).en} a month, that is ${e0(totale * 12).en} a year.`,
        ),
    inBrevePunti: [
      t(
        `I bisogni (casa, bollette, cibo, trasporti) sono ${e0(bisogni).it}, il ${pct1((bisogni / totale) * 100).it} del totale.`,
        `Needs (home, bills, food, transport) are ${e0(bisogni).en}, ${pct1((bisogni / totale) * 100).en} of the total.`,
      ),
      t(
        `La regola 50/30/20 vorrebbe i bisogni entro il 50%. Questi numeri sono un esempio: cambiali con le tue uscite.`,
        `The 50/30/20 rule wants needs within 50%. These numbers are an example: change them with your own spending.`,
      ),
    ],
    tabellaTitolo: t('Dove vanno i soldi, voce per voce', 'Where the money goes, item by item'),
    colonne: { it: ['Voce', 'Quota del totale', 'Importo'], en: ['Item', 'Share of total', 'Amount'] },
    righe: [
      ...voci.map(([chiave, etichettaIt, etichettaEn]) =>
        r(etichettaIt, etichettaEn, 'Quota sul totale mensile', 'Share of monthly total', e2(s[chiave])),
      ),
      r('Totale mensile', 'Monthly total', 'Somma di tutte le voci', 'Sum of all items', e2(totale)),
      r('Totale annuo', 'Yearly total', 'Totale mensile × 12', 'Monthly total × 12', e2(totale * 12)),
      r('Bisogni (casa, bollette, cibo, trasporti)', 'Needs (home, bills, food, transport)', 'Casa + bollette + cibo + trasporti', 'Home + bills + food + transport', e2(bisogni)),
      r('Desideri (svago, altro)', 'Wants (leisure, other)', 'Svago + altro', 'Leisure + other', e2(desideri)),
    ],
    come: [
      t(
        'Sommiamo le sette voci di esempio: casa, bollette, cibo, trasporti, svago, debiti e altro.',
        'We add the seven example items: home, bills, food, transport, leisure, debts and other.',
      ),
      t(
        `Il totale è ${e0(totale).it} al mese. Moltiplicato per 12 fa ${e0(totale * 12).it} all’anno.`,
        `The total is ${e0(totale).en} a month. Times 12 it makes ${e0(totale * 12).en} a year.`,
      ),
      t(
        'Aggiungiamo il confronto con la regola 50/30/20: 50% per i bisogni, 30% per i desideri e 20% per il risparmio.',
        'We add the comparison with the 50/30/20 rule: 50% for needs, 30% for wants and 20% for saving.',
      ),
      t(
        `Le cifre sono un esempio, non una media ufficiale. Per dati reali consulta l’ISTAT (l’istituto di statistica). Valori al ${DATA_IT}.`,
        `The figures are an example, not an official average. For real data check ISTAT (the statistics institute). Values as of ${DATA_EN}.`,
      ),
    ],
    nota: t(
      'Le spese reali dipendono da città, casa, stile di vita e composizione della famiglia. I dati dell’ISTAT (l’istituto di statistica) danno medie, non il tuo caso.',
      'Real costs depend on city, home, lifestyle and household. ISTAT (the statistics institute) data gives averages, not your own case.',
    ),
    faq: [
      {
        domanda: t('Quanto spende al mese una famiglia di 4 persone?', 'How much does a family of 4 spend a month?'),
        risposta: t(
          `In questo esempio ${e0(totale).it}. Casa, cibo e trasporti pesano di più. Le spese vere cambiano molto da città a città.`,
          `In this example ${e0(totale).en}. Home, food and transport weigh most. Real costs vary a lot by city.`,
        ),
      },
      {
        domanda: t('Cos’è la regola 50/30/20?', 'What is the 50/30/20 rule?'),
        risposta: t(
          'È una guida di bilancio: metà del netto ai bisogni, 30% ai desideri, 20% al risparmio. Non è una legge.',
          'It is a budget guide: half of net pay to needs, 30% to wants, 20% to saving. It is not a law.',
        ),
      },
      {
        domanda: t('Come faccio il budget con le mie spese?', 'How do I budget with my own costs?'),
        risposta: t(
          'Scrivi gli importi reali di ogni categoria nel calcolatore. Poi confronta il totale con il netto che entra ogni mese.',
          'Write the real amounts for each category in the calculator. Then compare the total with the net pay coming in each month.',
        ),
      },
      {
        domanda: t('I debiti vanno contati nelle spese?', 'Do debts count as expenses?'),
        risposta: t(
          'Sì, come rata mensile. Però non sono né bisogni né desideri nella regola 50/30/20: il calcolatore li mostra a parte.',
          'Yes, as a monthly payment. But they are neither needs nor wants in the 50/30/20 rule: the calculator shows them separately.',
        ),
      },
    ],
    link: [
      {
        href: t('/calcolatori/spese-mensili/', '/en/calcolatori/spese-mensili/'),
        testo: t('Calcolatore spese mensili', 'Monthly expenses calculator'),
        perche: t('Inserisci le tue uscite e vedi il totale.', 'Enter your spending and see the total.'),
      },
      {
        href: t('/scenari/risparmio-annuale-mensile/', '/en/scenari/risparmio-annuale-mensile/'),
        testo: t('Quanto risparmiare ogni mese', 'How much to save each month'),
        perche: t('Per capire quanto resta e quanto mettere da parte.', 'To see what is left and how much to save.'),
      },
      {
        href: t('/risparmio/risparmiare-sulla-spesa/', '/en/risparmio/risparmiare-sulla-spesa/'),
        testo: t('Risparmiare sulla spesa', 'Saving on groceries'),
        perche: t('Per ridurre la voce cibo senza tagliare la qualità.', 'To cut the food item without cutting quality.'),
      },
    ],
    fonti: [SO.istat],
  };
}

export const speseFamigliaScenario = speseScenario('spese-mensili-famiglia-4-persone', speseFamiglia, 'famiglia');
export const speseSingleScenario = speseScenario('spese-mensili-single', speseSingle, 'single');

// Risparmio annuale
export const risImporto = 300;
export const risTasso = 2;
export const risCapitale = risImporto * 12;
export const risInteresse = (risCapitale * risTasso) / 100;
export const risTotale = risCapitale + risInteresse;
export const risparmioScenario: ScenarioGrezzo = {
  slug: 'risparmio-annuale-mensile',
  calcolatore: 'risparmio-annuale',
  hrefCalcolatore: t(
    `/calcolatori/risparmio-annuale/?freq=mensile&importo=${risImporto}&tasso=${risTasso}`,
    `/en/calcolatori/risparmio-annuale/?freq=mensile&importo=${risImporto}&tasso=${risTasso}`,
  ),
  h1: t('Risparmio annuale: quanto mettere da parte ogni mese', 'Yearly saving: how much to put aside each month'),
  title: t('Quanto risparmiare ogni mese: 300 € | Soldi Chiari', 'How much to save each month: €300 | Soldi Chiari'),
  description: t(
    'Metti da parte 300 € al mese per un anno: versi 3.600 €. Con un interesse lordo del 2% arrivi a 3.672 €. Formule, esempio e fonti.',
    'Put aside €300 a month for a year: you pay in €3,600. With 2% gross interest you reach €3,672. Formulas, example and sources.',
  ),
  inBreveLead: t(
    'Se metti da parte 300,00 € al mese per 12 mesi, alla fine dell’anno hai 3.600,00 €.',
    'If you put aside €300.00 a month for 12 months, at the end of the year you have €3,600.00.',
  ),
  inBrevePunti: [
    t(
      `Con un interesse lordo del 2% aggiungi 72,00 € e arrivi a ${e2(risTotale).it}.`,
      `With 2% gross interest you add €72.00 and reach ${e2(risTotale).en}.`,
    ),
    t(
      'L’interesse del 2% è di esempio: cambia con il conto o il deposito scelto.',
      'The 2% interest is an example: it changes with the account or deposit you choose.',
    ),
  ],
  tabellaTitolo: t('Dal versamento al totale, passo per passo', 'From set-aside to total, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Importo messo da parte', 'Amount set aside', 'Ogni mese', 'Each month', e2(risImporto)),
    r('Frequenza', 'Frequency', '12 versamenti in un anno', '12 deposits in a year', t('Mensile', 'Monthly')),
    r('Importo versato', 'Amount paid in', 'Importo × 12', 'Amount × 12', e2(risCapitale)),
    r('Interessi lordi', 'Gross interest', 'Capitale × tasso ÷ 100', 'Capital × rate ÷ 100', e2(risInteresse)),
    r('Totale dopo un anno', 'Total after one year', 'Versato più interessi', 'Paid in plus interest', e2(risTotale)),
  ],
  come: [
    t('Il calcolatore moltiplica 300 € per 12 mesi e ottiene 3.600 € versati in un anno.', 'The calculator multiplies €300 by 12 months and gets €3,600 paid in over a year.'),
    t('Poi aggiunge un interesse semplice del 2% su tutto il capitale, senza tasse.', 'Then it adds 2% simple interest on the whole capital, without taxes.'),
    t('L’interesse del 2% è un esempio. Per un tasso vero guarda le condizioni del conto o del deposito.', 'The 2% interest is an example. For a real rate check the account or deposit terms.'),
    t(`Il calcolo non toglie imposte né bollo. Valori verificati al ${DATA_IT}.`, `The calculation does not subtract taxes or stamp duty. Values checked on ${DATA_EN}.`),
  ],
  nota: t(
    'Interesse semplice, senza tassazione: è una stima. Con un conto deposito togli ritenuta del 26% e bollo dello 0,20%.',
    'Simple interest, without tax: it is an estimate. With a deposit account you subtract the 26% tax and the 0.20% stamp duty.',
  ),
  faq: [
    {
      domanda: t('Quanto si mette da parte in un anno con 300 € al mese?', 'How much do you save in a year with €300 a month?'),
      risposta: t('3.600 € versati, più gli interessi. Con il 2% lordo il totale è 3.672 €.', '€3,600 paid in, plus interest. With 2% gross the total is €3,672.'),
    },
    {
      domanda: t('Come si calcola il risparmio annuale?', 'How is yearly saving calculated?'),
      risposta: t('Moltiplica l’importo per 12 se è mensile, o per 52 se è settimanale. Poi aggiungi l’interesse semplice se c’è.', 'Multiply the amount by 12 for monthly, or by 52 for weekly. Then add simple interest if any.'),
    },
    {
      domanda: t('Gli interessi sono tassati?', 'Is interest taxed?'),
      risposta: t('Su un conto deposito sì: ritenuta del 26% sugli interessi e bollo dello 0,20%. Il calcolatore del risparmio non li toglie.', 'On a deposit account yes: 26% tax on interest and 0.20% stamp duty. The saving calculator does not subtract them.'),
    },
    {
      domanda: t('Meglio mettere da parte ogni mese o ogni settimana?', 'Better to save every month or every week?'),
      risposta: t('Decide come ti è comodo. L’importante è farlo con regolarità e avere un fondo per gli imprevisti.', 'Pick what suits you. What matters is doing it regularly and having a rainy-day fund.'),
    },
  ],
  link: [
    {
      href: t('/calcolatori/risparmio-annuale/', '/en/calcolatori/risparmio-annuale/'),
      testo: t('Calcolatore risparmio annuale', 'Yearly saving calculator'),
      perche: t('Prova importi settimanali o mensili e un tasso.', 'Try weekly or monthly amounts and a rate.'),
    },
    {
      href: t('/calcolatori/conto-deposito/', '/en/calcolatori/conto-deposito/'),
      testo: t('Conto deposito', 'Deposit account'),
      perche: t('Per calcolare interessi netti e bollo.', 'To calculate net interest and stamp duty.'),
    },
    {
      href: t('/scenari/spese-mensili-famiglia-4-persone/', '/en/scenari/spese-mensili-famiglia-4-persone/'),
      testo: t('Spese mensili di una famiglia', 'Monthly costs of a family'),
      perche: t('Per sapere quanto resta dopo le uscite.', 'To see what is left after spending.'),
    },
  ],
  fonti: [SO.bollo, SO.tassi],
};

// IRPEF 30.000
export const irp = irpefReddito(30000);
export const irpefScenario: ScenarioGrezzo = {
  slug: 'irpef-30000',
  calcolatore: 'irpef',
  hrefCalcolatore: t('/tasse/come-si-calcola-irpef/?reddito=30000&tipo=dipendente', '/en/tasse/come-si-calcola-irpef/'),
  h1: t('IRPEF su 30.000 €: quanto si paga davvero', 'IRPEF on €30,000: how much tax you really pay'),
  title: t('IRPEF su 30.000 €: quanto si paga | Soldi Chiari', 'IRPEF on €30,000: how much tax | Soldi Chiari'),
  description: t(
    'IRPEF 2026 su 30.000 € di reddito: imposta lorda 7.100 €, detrazione 1.736,36 €, IRPEF netta 5.363,64 €. Scaglioni e calcolo passo per passo.',
    'IRPEF 2026 on €30,000 income: gross tax €7,100, tax credit €1,736.36, net IRPEF €5,363.64. Brackets and step-by-step calculation.',
  ),
  inBreveLead: t(
    'Con 30.000 € di reddito da lavoro dipendente, l’IRPEF (l’imposta sul reddito) netta è circa 5.363,64 € all’anno.',
    'On €30,000 employment income, net IRPEF (income tax) is about €5,364.36 a year.',
  ),
  inBrevePunti: [
    t(
      `L’imposta lorda è 7.100,00 €. La detrazione da lavoro è ${e2(irp.detrazione).it}.`,
      `Gross tax is €7,100.00. The employment tax credit is ${e2(irp.detrazione).en}.`,
    ),
    t(
      'Senza contributi, addizionali e altre detrazioni. Il netto in busta paga è diverso.',
      'Contributions, local surcharges and other credits are excluded. Net pay is different.',
    ),
  ],
  tabellaTitolo: t('Gli scaglioni IRPEF, passo per passo', 'The IRPEF brackets, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Reddito annuo lordo', 'Yearly gross income', 'Reddito da lavoro dipendente', 'Employment income', e0(30000)),
    r('Primo scaglione', 'First bracket', '28.000 € × 23%', '€28,000 × 23%', e2(irp.primo * 0.23)),
    r('Secondo scaglione', 'Second bracket', '2.000 € × 33%', '€2,000 × 33%', e2(irp.secondo * 0.33)),
    r('Terzo scaglione', 'Third bracket', 'Nessuna parte sopra 50.000 €', 'Nothing above €50,000', e2(0)),
    r('IRPEF lorda', 'Gross IRPEF', 'Somma degli scaglioni', 'Sum of the brackets', e2(irp.lorda)),
    r('Detrazione lavoro', 'Employment tax credit', '1.910 € × (50.000 − 30.000) ÷ 22.000', '€1,910 × (€50,000 − €30,000) ÷ 22,000', e2(irp.detrazione)),
    r('IRPEF netta', 'Net IRPEF', 'IRPEF lorda meno detrazione', 'Gross IRPEF minus tax credit', e2(irp.netta)),
    r('Aliquota media', 'Average rate', 'IRPEF lorda ÷ reddito', 'Gross IRPEF ÷ income', pct1(irp.media)),
    r('Netto indicativo annuo', 'Indicative yearly net', 'Reddito meno IRPEF netta', 'Income minus net IRPEF', e2(irp.netto)),
  ],
  come: [
    t('Applichiamo gli scaglioni 2026: 23% fino a 28.000 €, 33% fino a 50.000 € e 43% oltre.', 'We apply the 2026 brackets: 23% up to €28,000, 33% up to €50,000 and 43% above.'),
    t('Togliamo la detrazione da lavoro dipendente. Il conto non include contributi, addizionali e altre detrazioni.', 'We subtract the employment tax credit. The calculation excludes contributions, local surcharges and other credits.'),
    t('L’aliquota media è il 23,7%, non il 33%. L’aliquota più alta vale solo sulla parte di reddito che supera la soglia.', 'The average rate is 23.7%, not 33%. The higher rate applies only to the income above the threshold.'),
    t(`Aliquote ufficiali: Agenzia delle Entrate e legge 199/2025. Valori verificati al ${DATA_IT}.`, `Official rates: Agenzia delle Entrate and Law 199/2025. Values checked on ${DATA_EN}.`),
  ],
  nota: t(
    'Sopra 200.000 € una regola riduce il vantaggio del secondo scaglione: qui non è calcolata. Il netto in busta paga è più basso per contributi e addizionali.',
    'Above €200,000 a rule reduces the benefit of the second bracket: it is not calculated here. Net pay is lower because of contributions and surcharges.',
  ),
  faq: [
    {
      domanda: t('Quanto si paga di IRPEF su 30.000 €?', 'How much IRPEF do you pay on €30,000?'),
      risposta: t('L’IRPEF lorda è 7.100 €. Con la detrazione da lavoro scende a circa 5.364 €.', 'Gross IRPEF is €7,100. With the employment credit it falls to about €5,364.'),
    },
    {
      domanda: t('Quali sono gli scaglioni IRPEF 2026?', 'What are the 2026 IRPEF brackets?'),
      risposta: t('23% fino a 28.000 €, 33% da 28.000 a 50.000 €, 43% oltre 50.000 €.', '23% up to €28,000, 33% from €28,000 to €50,000, 43% above €50,000.'),
    },
    {
      domanda: t('Si paga l’aliquota più alta su tutto il reddito?', 'Is the top rate paid on all income?'),
      risposta: t('No. Ogni aliquota vale solo sulla fascia di reddito che la riguarda.', 'No. Each rate applies only to the slice of income in its bracket.'),
    },
    {
      domanda: t('Le addizionali sono comprese?', 'Are local surcharges included?'),
      risposta: t('No. Addizionali regionali e comunali si aggiungono all’IRPEF (l’imposta sul reddito).', 'No. Regional and municipal surcharges are added to IRPEF (income tax).'),
    },
  ],
  link: [
    {
      href: t('/calcolatori/stipendio-netto/', '/en/calcolatori/stipendio-netto/'),
      testo: t('Calcolatore stipendio netto', 'Net salary calculator'),
      perche: t('Per il netto completo con contributi e addizionali.', 'For full net pay with contributions and surcharges.'),
    },
    {
      href: t('/scenari/stipendio-netto-30000/', '/en/scenari/stipendio-netto-30000/'),
      testo: t('Stipendio netto con 30.000 € di RAL', 'Net salary on €30,000 gross'),
      perche: t('Per confrontare l’IRPEF con la busta paga completa.', 'To compare IRPEF with the full payslip.'),
    },
    {
      href: t('/tasse/addizionali/', '/en/tasse/addizionali/'),
      testo: t('Addizionali regionali e comunali', 'Regional and municipal surcharges'),
      perche: t('Per capire cosa si aggiunge all’IRPEF.', 'To understand what is added to IRPEF.'),
    },
  ],
  fonti: [SO.irpef, SO.legge, SO.tuir],
};

// Elettrodomestico: forno 2.000 W, 1 ora al giorno per 30 giorni, 0,15 €/kWh.
export const el = elettrodomestico(2000, 1, 0.15, 30);
export const elettroScenario: ScenarioGrezzo = {
  slug: 'forno-2000-w-costo',
  calcolatore: 'elettrodomestico',
  hrefCalcolatore: t(
    '/risparmio/consumi-elettrodomestici/?potenza=2000&ore=1&prezzo=0.15&giorni=30',
    '/en/risparmio/consumi-elettrodomestici/?potenza=2000&ore=1&prezzo=0.15&giorni=30',
  ),
  h1: t('Quanto costa un forno da 2.000 W acceso un’ora al giorno', 'What a 2,000 W oven costs for one hour a day'),
  title: t('Forno 2.000 W: costo in bolletta | Soldi Chiari', '2,000 W oven: cost on your bill | Soldi Chiari'),
  description: t(
    'Un forno da 2.000 W acceso un’ora al giorno costa circa 9 € al mese e 109,50 € all’anno a 0,15 €/kWh. kWh (chilowattora), formule e limiti.',
    'A 2,000 W oven on for one hour a day costs about €9 a month and €109.50 a year at €0.15/kWh. kWh (kilowatt-hours), formulas and limits.',
  ),
  inBreveLead: t(
    'Un forno da 2.000 W acceso un’ora al giorno costa circa 9,00 € al mese a 0,15 €/kWh.',
    'A 2,000 W oven on for one hour a day costs about €9.00 a month at €0.15/kWh.',
  ),
  inBrevePunti: [
    t(
      `Consuma 60 kWh (chilowattora) al mese. In un anno sono ${e2(el.costoAnno).it}.`,
      `It uses 60 kWh (kilowatt-hours) a month. In a year that is ${e2(el.costoAnno).en}.`,
    ),
    t(
      'Il prezzo di 0,15 €/kWh è un esempio. Con il tuo prezzo, il conto cambia in proporzione.',
      'The €0.15/kWh price is an example. With your price, the result changes in proportion.',
    ),
  ],
  tabellaTitolo: t('Watt, ore e euro, passo per passo', 'Watts, hours and euros, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Potenza del forno', 'Oven power', 'Potenza dichiarata', 'Rated power', t('2.000 W', '2,000 W')),
    r('Ore di uso al giorno', 'Hours a day', 'Uso quotidiano', 'Daily use', t('1 ora', '1 hour')),
    r('Giorni di uso al mese', 'Days a month', 'Giorni in cui lo accendi', 'Days you turn it on', t('30 giorni', '30 days')),
    r('Prezzo dell’energia', 'Energy price', 'Valore di esempio dalla bolletta', 'Example value from the bill', t('0,15 €/kWh', '€0.15/kWh')),
    r('Consumo al giorno', 'Daily use', 'Potenza ÷ 1.000 × ore', 'Power ÷ 1,000 × hours', t(`${n1(el.kwhGiorno).it} kWh`, `${n1(el.kwhGiorno).en} kWh`)),
    r('Consumo al mese', 'Monthly use', 'Consumo al giorno × giorni', 'Daily use × days', t(`${n1(el.kwhMese).it} kWh`, `${n1(el.kwhMese).en} kWh`)),
    r('Costo al giorno', 'Daily cost', 'Consumo al giorno × prezzo', 'Daily use × price', e2(el.costoGiorno)),
    r('Costo al mese', 'Monthly cost', 'Costo al giorno × giorni', 'Daily cost × days', e2(el.costoMese)),
    r('Costo in un anno', 'Yearly cost', 'Costo al giorno × 365', 'Daily cost × 365', e2(el.costoAnno)),
  ],
  come: [
    t('Moltiplichiamo 2.000 W per un’ora al giorno. Sono 2 kWh (chilowattora) al giorno.', 'We multiply 2,000 W by one hour a day. That is 2 kWh (kilowatt-hours) a day.'),
    t('Al prezzo di esempio di 0,15 €/kWh, un’ora di forno costa 0,30 €. Al mese sono 9,00 €.', 'At the example price of €0.15/kWh, one hour of oven costs €0.30. A month is €9.00.'),
    t('Il conto non include l’IVA (l’imposta sul valore aggiunto) e gli oneri fissi della bolletta. Il prezzo di 0,15 €/kWh è solo un esempio.', 'The calculation excludes VAT (value added tax) and fixed bill charges. The €0.15/kWh price is only an example.'),
    t(`Valore di esempio: controlla la voce materia energia della tua bolletta. Data di calcolo: ${DATA_IT}.`, `Example value: check the energy item on your bill. Calculation date: ${DATA_EN}.`),
  ],
  nota: t(
    'Un forno scalda e non resta accesso a potenza piena per tutta l’ora. Il conto è una stima per eccesso. Frigoriferi e condizionatori hanno cicli diversi: usa i kWh annui dell’etichetta.',
    'An oven heats up and does not stay at full power for the whole hour. The result overestimates. Fridges and air conditioners cycle: use the yearly kWh on the label.',
  ),
  faq: [
    {
      domanda: t('Quanto consuma un forno da 2.000 W?', 'How much does a 2,000 W oven use?'),
      risposta: t('Un’ora al giorno è circa 2 kWh al giorno, cioè 60 kWh al mese e circa 730 kWh all’anno.', 'One hour a day is about 2 kWh a day, that is 60 kWh a month and about 730 kWh a year.'),
    },
    {
      domanda: t('Quanto costa il forno in bolletta?', 'How much does the oven cost on the bill?'),
      risposta: t('A 0,15 €/kWh costa circa 9 € al mese. Con un prezzo diverso il costo cambia in proporzione.', 'At €0.15/kWh it costs about €9 a month. With a different price the cost changes in proportion.'),
    },
    {
      domanda: t('Il prezzo di 0,15 €/kWh è ufficiale?', 'Is the €0.15/kWh price official?'),
      risposta: t('No. È un esempio. Il prezzo vero è nella voce materia energia della tua bolletta o nella tua offerta.', 'No. It is an example. The real price is in the energy item on your bill or in your offer.'),
    },
    {
      domanda: t('Come si calcola il costo di un elettrodomestico?', 'How do you calculate an appliance cost?'),
      risposta: t('Potenza in watt ÷ 1.000 × ore × prezzo €/kWh. Poi moltiplica per i giorni di uso.', 'Power in watts ÷ 1,000 × hours × price €/kWh. Then multiply by the days of use.'),
    },
  ],
  link: [
    {
      href: t('/risparmio/consumi-elettrodomestici/', '/en/risparmio/consumi-elettrodomestici/'),
      testo: t('Calcolatore consumi elettrodomestici', 'Appliance use calculator'),
      perche: t('Prova la potenza e le ore di un altro elettrodomestico.', 'Try the power and hours of another appliance.'),
    },
    {
      href: t('/calcolatori/bolletta/', '/en/calcolatori/bolletta/'),
      testo: t('Calcolatore bolletta luce', 'Electricity bill calculator'),
      perche: t('Per il costo della luce con IVA (l’imposta sul valore aggiunto).', 'For the electricity cost with VAT (value added tax).'),
    },
    {
      href: t('/trucchi/standby-consumi-nascosti/', '/en/trucchi/standby-consumi-nascosti/'),
      testo: t('Standby e consumi nascosti', 'Standby and hidden use'),
      perche: t('Per capire quanto pesano gli apparecchi in pausa.', 'To see how much devices on standby cost.'),
    },
    {
      href: t('/calcolatori/bioraria-monoraria/', '/en/calcolatori/bioraria-monoraria/'),
      testo: t('Bioraria o monoraria', 'Two-rate or flat rate'),
      perche: t('Per usare il forno nella fascia che costa meno.', 'To run the oven in the cheaper time band.'),
    },
  ],
  fonti: [SO.areraLuce, SO.iva],
};

export function aumentoScenario(): ScenarioGrezzo {
  const a = aumento(30000, 31300);
  const diffMensile = a.diffAnno / 13;
  return {
    slug: 'aumento-stipendio-100-euro',
    calcolatore: 'aumento-stipendio',
    hrefCalcolatore: t(
      '/calcolatori/aumento-stipendio/?ralAtt=30000&ralNuova=31300&mens=13',
      '/en/calcolatori/aumento-stipendio/?ralAtt=30000&ralNuova=31300&mens=13',
    ),
    h1: t('Aumento di stipendio di 100 € lordi al mese: quanto resta netto', 'A €100 gross monthly raise: how much stays net'),
    title: t('Aumento stipendio 100 € lordi al mese | Soldi Chiari', 'A €100 gross monthly raise | Soldi Chiari'),
    description: t(
      'Aumento di 100 € lordi al mese su 13 mensilità, da 30.000 a 31.300 € di RAL: +837,14 € netti all’anno, cioè +64,40 € al mese. Formule e fonti.',
      'A €100 gross monthly raise over 13 payments, from €30,000 to €31,300 gross a year: +€837.14 net a year, that is +€64.40 a month. Formulas and sources.',
    ),
    inBreveLead: t(
      'Un aumento di 100 € lordi al mese, su 13 mensilità, porta circa 64,40 € netti in più al mese.',
      'A €100 gross monthly raise, over 13 payments, brings about €64.40 more net a month.',
    ),
    inBrevePunti: [
      t(
        `All’anno il netto sale di ${e2(a.diffAnno).it}: da ${e2(a.attuale).it} a ${e2(a.nuova).it}.`,
        `Yearly net pay rises by ${e2(a.diffAnno).en}: from ${e2(a.attuale).en} to ${e2(a.nuova).en}.`,
      ),
      t(
        'Lo stipendio lordo passa da 30.000 € a 31.300 € di RAL (retribuzione annua lorda).',
        'Gross pay goes from €30,000 to €31,300 a year (RAL, annual gross pay).',
      ),
    ],
    tabellaTitolo: t('Dall’aumento lordo al netto, passo per passo', 'From gross raise to net, step by step'),
    colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
    righe: [
      r('RAL attuale', 'Current RAL', 'Stipendio lordo annuo di partenza', 'Starting yearly gross pay', e0(30000)),
      r('Nuova RAL', 'New RAL', '30.000 € più 100 € × 13 mensilità', '€30,000 plus €100 × 13 payments', e0(31300)),
      r('Aumento lordo annuo', 'Yearly gross raise', '100 € × 13', '€100 × 13', e2(1300)),
      r('Netto annuo attuale', 'Current yearly net', 'Stima semplificata del simulatore', 'Simplified simulator estimate', e2(a.attuale)),
      r('Netto annuo nuovo', 'New yearly net', 'Stima semplificata del simulatore', 'Simplified simulator estimate', e2(a.nuova)),
      r('Differenza netta annua', 'Yearly net difference', 'Netto nuovo meno netto attuale', 'New net minus current net', e2(a.diffAnno)),
      r('Differenza netta mensile', 'Monthly net difference', 'Differenza annua ÷ 13', 'Yearly difference ÷ 13', e2(diffMensile)),
    ],
    come: [
      t('Partiamo da 30.000 € di RAL (retribuzione annua lorda) e aggiungiamo 100 € per 13 mensilità: 31.300 €.', 'We start from €30,000 gross a year (RAL, annual gross pay) and add €100 for 13 payments: €31,300.'),
      t('Il simulatore toglie contributi INPS (l’Istituto per la pensione) al 9,19%, IRPEF (l’imposta sul reddito) a scaglioni e addizionali stimate al 2,5%.', 'The simulator subtracts INPS (the pension institute) contributions at 9.19%, IRPEF (income tax) in brackets and surcharges estimated at 2.5%.'),
      t('La detrazione usata è di 1.955 €. È una stima semplificata: il calcolatore dello stipendio netto fa un conto più preciso.', 'The tax credit used is €1,955. It is a simplified estimate: the net salary calculator does a more precise calculation.'),
      t(`Aliquote 2026 ufficiali: Agenzia delle Entrate e legge 199/2025. Valori verificati al ${DATA_IT}.`, `Official 2026 rates: Agenzia delle Entrate and Law 199/2025. Values checked on ${DATA_EN}.`),
    ],
    nota: t(
      'Il netto in più può cambiare con regione, Comune, detrazioni personali e conguaglio. Il simulatore usa una formula semplificata.',
      'The extra net pay can change with region, municipality, personal credits and year-end adjustment. The simulator uses a simplified formula.',
    ),
    faq: [
      {
        domanda: t('Quanto resta netto di un aumento di 100 € lordi al mese?', 'How much net is left from a €100 gross monthly raise?'),
        risposta: t('Circa 64 € al mese su 13 mensilità, secondo il simulatore. Più la RAL è alta, più l’aumento netto diminuisce.', 'About €64 a month over 13 payments, according to the simulator. The higher your gross pay, the smaller the net raise.'),
      },
      {
        domanda: t('Perché non arrivano 100 € netti?', 'Why do I not get €100 net?'),
        risposta: t('Perché contributi e imposte si pagano anche sull’aumento. Contributi 9,19%, IRPEF e addizionali riducono la cifra.', 'Because contributions and taxes apply to the raise too. Contributions at 9.19%, IRPEF and surcharges reduce the amount.'),
      },
      {
        domanda: t('Quanto lordo serve per avere 100 € netti in più?', 'How much gross do I need for €100 more net?'),
        risposta: t('Dipende dal reddito e dalla regione. Prova il simulatore con più RAL finché il netto mensile sale di 100 €.', 'It depends on income and region. Try the simulator with more gross pay until monthly net pay rises by €100.'),
      },
      {
        domanda: t('L’aumento cambia anche la tredicesima?', 'Does the raise change the 13th payment?'),
        risposta: t('Di solito sì, perché la RAL comprende tutte le mensilità. In questo esempio l’aumento è già spalmato su 13 mensilità.', 'Usually yes, because gross pay includes all payments. In this example the raise is already spread over 13 payments.'),
      },
    ],
    link: [
      {
        href: t('/calcolatori/aumento-stipendio/', '/en/calcolatori/aumento-stipendio/'),
        testo: t('Simulatore aumento stipendio', 'Salary raise simulator'),
        perche: t('Prova la tua RAL e il tuo aumento.', 'Try your own gross pay and raise.'),
      },
      {
        href: t('/scenari/stipendio-netto-30000/', '/en/scenari/stipendio-netto-30000/'),
        testo: t('Stipendio netto con 30.000 € di RAL', 'Net salary on €30,000 gross'),
        perche: t('Per il conto completo con Lombardia e 13 mensilità.', 'For the full calculation with Lombardy and 13 payments.'),
      },
      {
        href: t('/calcolatori/stipendio-netto/', '/en/calcolatori/stipendio-netto/'),
        testo: t('Calcolatore stipendio netto', 'Net salary calculator'),
        perche: t('Per il netto preciso con regione e detrazioni.', 'For precise net pay with region and credits.'),
      },
    ],
    fonti: [SO.irpef, SO.legge, SO.inps],
  };
}
