import { t, r, e0, e2, n0, n1, n2, n4, pct1, KWH_PER_SMC, SO, DATA_IT, DATA_EN, stipendio, mutuo, isee, bolletta, finanziamento, contoDeposito, irpefReddito, aumento, elettrodomestico, type ScenarioGrezzo } from './scenari-dati-base';

// Bolletta luce
export const bol1 = bolletta(3000, 0.15);
export const bol2 = bolletta(4500, 0.15);

function bollettaScenario(slug: string, kwh: number, prezzo: number, b: ReturnType<typeof bolletta>): ScenarioGrezzo {
  const name = `${n0(kwh).it} kWh`;
  const nameEn = `${n0(kwh).en} kWh`;
  return {
    slug,
    calcolatore: 'bolletta',
    hrefCalcolatore: t(
      `/calcolatori/bolletta/?kwh=${kwh}&prezzo=${prezzo}&uso=10`,
      `/en/calcolatori/bolletta/?kwh=${kwh}&prezzo=${prezzo}&uso=10`,
    ),
    h1: t(
      `Bolletta luce con ${name} all’anno: quanto si spende`,
      `Electricity bill with ${nameEn} a year: what you pay`,
    ),
    title: t(`Bolletta luce con ${name} all’anno | Soldi Chiari`, `Electricity bill with ${nameEn} a year | Soldi Chiari`),
    description: t(
      `Bolletta luce con ${name} all’anno a ${n2(prezzo).it} €/kWh: energia ${e2(b.energia).it}, IVA ${e2(b.iva).it}, totale ${e2(b.totale).it}. Formule, limiti e fonti ufficiali.`,
      `Electricity bill with ${nameEn} a year at €${n2(prezzo).en}/kWh: energy ${e2(b.energia).en}, VAT ${e2(b.iva).en}, total ${e2(b.totale).en}. Formulas, limits and official sources.`,
    ),
    inBreveLead: t(
      `Con ${name} all’anno a ${n2(prezzo).it} €/kWh, energia e IVA (l’imposta sul valore aggiunto) fanno ${e2(b.totale).it}.`,
      `With ${nameEn} a year at €${n2(prezzo).en}/kWh, energy and VAT (value added tax) make ${e2(b.totale).en}.`,
    ),
    inBrevePunti: [
      t(
        `Energia: ${e2(b.energia).it}. IVA al 10%: ${e2(b.iva).it}.`,
        `Energy: ${e2(b.energia).en}. VAT at 10%: ${e2(b.iva).en}.`,
      ),
      t(
        `È una parte della bolletta: mancano trasporto, oneri di sistema, quote fisse e imposte.`,
        `This is only part of the bill: transport, system charges, fixed fees and taxes are missing.`,
      ),
    ],
    tabellaTitolo: t('Energia e IVA, passo per passo', 'Energy and VAT, step by step'),
    colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
    righe: [
      r('Consumo annuo', 'Yearly consumption', 'I kWh (chilowattora) di un anno', 'kWh (kilowatt-hours) used in a year', t(name, nameEn)),
      r('Prezzo della materia energia', 'Energy price', 'Prezzo di esempio, non un prezzo di mercato', 'Example price, not a market price', t(`${n2(prezzo).it} €/kWh`, `€${n2(prezzo).en}/kWh`)),
      r('Costo dell’energia', 'Energy cost', 'kWh × prezzo €/kWh', 'kWh × price €/kWh', e2(b.energia)),
      r('IVA al 10%', 'VAT at 10%', 'Costo energia × 10% (uso casa)', 'Energy cost × 10% (home use)', e2(b.iva)),
      r('Totale energia e IVA', 'Total energy and VAT', 'Energia più IVA', 'Energy plus VAT', e2(b.totale)),
    ],
    come: [
      t(
        `Moltiplichiamo ${name} per ${n2(prezzo).it} €/kWh. Poi aggiungiamo l’IVA (l’imposta sul valore aggiunto) al 10%.`,
        `We multiply ${nameEn} by €${n2(prezzo).en}/kWh. Then we add VAT (value added tax) at 10%.`,
      ),
      t(
        `Il prezzo di ${n2(prezzo).it} €/kWh è solo un esempio: cambia con l’offerta e con il mese.`,
        `The price of €${n2(prezzo).en}/kWh is only an example: it changes with the offer and the month.`,
      ),
      t(
        'Il conto non è il totale della bolletta. Trasporto, gestione del contatore, oneri e imposte si aggiungono sempre.',
        'This is not the full bill. Transport, meter management, system charges and taxes are always added.',
      ),
      t(
        `L’IVA al 10% sugli usi domestici è ufficiale: Agenzia delle Entrate. Dati verificati al ${DATA_IT}.`,
        `VAT at 10% for home use is official: Agenzia delle Entrate. Data checked on ${DATA_EN}.`,
      ),
    ],
    nota: t(
      'Il totale vero è più alto. Per confrontare offerte usa un consumo annuo reale e il Portale Offerte di ARERA (l’autorità dell’energia).',
      'The real total is higher. To compare offers, use your real yearly consumption and ARERA’s (the energy regulator) Offers Portal.',
    ),
    faq: [
      {
        domanda: t(`Quanto costa la luce con ${name} all’anno?`, `How much does electricity cost with ${nameEn} a year?`),
        risposta: t(
          `A ${n2(prezzo).it} €/kWh, energia e IVA fanno ${e2(b.totale).it}. Il totale della bolletta è più alto per trasporto, oneri e imposte.`,
          `At €${n2(prezzo).en}/kWh, energy and VAT make ${e2(b.totale).en}. The full bill is higher because of transport, system charges and taxes.`,
        ),
      },
      {
        domanda: t('L’IVA sulla luce è sempre al 10%?', 'Is VAT on electricity always 10%?'),
        risposta: t(
          'Per la casa sì. Per uffici, negozi e altri usi l’aliquota sale al 22%.',
          'For homes yes. For offices, shops and other uses the rate rises to 22%.',
        ),
      },
      {
        domanda: t('Perché la bolletta vera costa di più?', 'Why does the real bill cost more?'),
        risposta: t(
          'Perché in bolletta si pagano anche trasporto, gestione del contatore, oneri di sistema e imposte.',
          'Because the bill also includes transport, meter management, system charges and taxes.',
        ),
      },
      {
        domanda: t('Come trovo il prezzo giusto da inserire?', 'How do I find the right price to enter?'),
        risposta: t(
          'Guarda la voce materia energia nella tua bolletta o nella scheda sintetica dell’offerta.',
          'Look at the energy supply item in your bill or in the offer summary sheet.',
        ),
      },
    ],
    link: [
      {
        href: t('/calcolatori/bolletta/', '/en/calcolatori/bolletta/'),
        testo: t('Calcolatore bolletta', 'Bill calculator'),
        perche: t('Inserisci i tuoi kWh e il tuo prezzo.', 'Enter your kWh and your price.'),
      },
      {
        href: t('/bollette/costo-al-kwh/', '/en/bollette/costo-al-kwh/'),
        testo: t('Quanto costa davvero un kWh', 'What a kWh really costs'),
        perche: t('Per leggere il costo reale dalla bolletta.', 'To read the real cost from your bill.'),
      },
      {
        href: t('/calcolatori/confronto-offerte/', '/en/calcolatori/confronto-offerte/'),
        testo: t('Confronto offerte luce e gas', 'Compare electricity and gas offers'),
        perche: t('Per capire quale offerta costa meno all’anno.', 'To see which offer costs less per year.'),
      },
    ],
    fonti: [SO.areraLuce, SO.iva],
  };
}

export const bolletta1Scenario = bollettaScenario('bolletta-luce-3000-kwh', 3000, 0.15, bol1);
export const bolletta2Scenario = bollettaScenario('bolletta-luce-4500-kwh', 4500, 0.15, bol2);

// Gas
export const gasSmc = 1200;
export const gasPrezzo = 0.5;
export const gasCosto = gasSmc * gasPrezzo;
export const gasKwh = gasSmc * KWH_PER_SMC;
export const gasScenario: ScenarioGrezzo = {
  slug: 'bolletta-gas-1200-smc',
  calcolatore: 'gas',
  hrefCalcolatore: t(
    `/calcolatori/gas/?modo=smc-euro&smc=${gasSmc}&prezzo=${gasPrezzo}`,
    `/en/calcolatori/gas/?modo=smc-euro&smc=${gasSmc}&prezzo=${gasPrezzo}`,
  ),
  h1: t('Bolletta gas con 1.200 Smc all’anno: quanto si spende', 'Gas bill with 1,200 Smc a year: what you pay'),
  title: t('Bolletta gas con 1.200 Smc all’anno | Soldi Chiari', 'Gas bill with 1,200 Smc a year | Soldi Chiari'),
  description: t(
    'Bolletta gas con 1.200 Smc all’anno a 0,50 €/Smc: materia gas 600 €, pari a 12.840 kWh. Formula ARERA, limiti e fonti ufficiali.',
    'Gas bill with 1,200 Smc a year at €0.50/Smc: gas supply €600, equal to 12,840 kWh. ARERA formula, limits and official sources.',
  ),
  inBreveLead: t(
    'Con 1.200 Smc (metri cubi standard) di gas a 0,50 €/Smc, la materia gas costa 600,00 € all’anno, IVA esclusa.',
    'With 1,200 Smc (standard cubic metres) of gas at €0.50/Smc, the gas supply costs €600.00 a year, excluding VAT.',
  ),
  inBrevePunti: [
    t('Sono circa 12.840 kWh (chilowattora), cioè un Smc vale circa 10,7 kWh.', 'That is about 12,840 kWh (kilowatt-hours): one Smc is about 10.7 kWh.'),
    t('Il totale della bolletta è più alto: si aggiungono quote fisse, trasporto, oneri e imposte.', 'The full bill is higher: fixed fees, transport, system charges and taxes are added.'),
  ],
  tabellaTitolo: t('Da Smc a euro e a kWh, passo per passo', 'From Smc to euros and kWh, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Consumo annuo', 'Yearly consumption', 'Smc (metri cubi standard) letti in bolletta', 'Smc (standard cubic metres) read on the bill', t(`${n0(gasSmc).it} Smc`, `${n0(gasSmc).en} Smc`)),
    r('Prezzo della materia gas', 'Gas supply price', 'Valore di esempio, cambia con l’offerta', 'Example value, it changes with the offer', t('0,50 €/Smc', '€0.50/Smc')),
    r('Costo materia gas', 'Gas supply cost', 'Smc × prezzo €/Smc', 'Smc × price €/Smc', e2(gasCosto)),
    r('Energia corrispondente', 'Equivalent energy', 'Smc × 0,03852 × 277,78', 'Smc × 0.03852 × 277.78', t(`${n1(gasKwh).it} kWh`, `${n1(gasKwh).en} kWh`)),
    r('Prezzo equivalente', 'Equivalent price', 'Prezzo €/Smc ÷ 10,7', 'Price €/Smc ÷ 10.7', t(`${n4(gasPrezzo / KWH_PER_SMC).it} €/kWh`, `€${n4(gasPrezzo / KWH_PER_SMC).en}/kWh`)),
  ],
  come: [
    t(`Moltiplichiamo ${n0(gasSmc).it} Smc per 0,50 €/Smc. La materia gas costa ${e2(gasCosto).it}, senza IVA (l’imposta sul valore aggiunto).`, `We multiply ${n0(gasSmc).en} Smc by €0.50/Smc. The gas supply costs ${e2(gasCosto).en}, without VAT (value added tax).`),
    t('La conversione in kWh (chilowattora) usa la formula ARERA (l’autorità dell’energia): Smc × 0,03852 × 277,78.', 'The conversion to kWh (kilowatt-hours) uses the ARERA (energy regulator) formula: Smc × 0.03852 × 277.78.'),
    t('Il prezzo di 0,50 €/Smc è solo un esempio. Il prezzo vero è scritto nel contratto e cambia ogni mese.', 'The price of €0.50/Smc is only an example. The real price is in your contract and changes every month.'),
    t(`Il potere calorifico convenzionale è ufficiale ARERA. Valori verificati al ${DATA_IT}.`, `The conventional calorific value is official ARERA data. Values checked on ${DATA_EN}.`),
  ],
  nota: t(
    'Restano fuori quote fisse, trasporto, oneri e imposte. L’IVA è al 10% sui primi 480 Smc all’anno e al 22% sul resto.',
    'Fixed fees, transport, system charges and taxes are excluded. VAT is 10% on the first 480 Smc a year and 22% above that.',
  ),
  faq: [
    {
      domanda: t('Quanti kWh sono 1.200 Smc di gas?', 'How many kWh are 1,200 Smc of gas?'),
      risposta: t('Circa 12.840 kWh. Un Smc vale circa 10,7 kWh con il potere calorifico convenzionale usato da ARERA.', 'About 12,840 kWh. One Smc is about 10.7 kWh with the conventional calorific value used by ARERA.'),
    },
    {
      domanda: t('Quanto costa il gas con 1.200 Smc all’anno?', 'How much does gas cost with 1,200 Smc a year?'),
      risposta: t('A 0,50 €/Smc la materia gas costa 600,00 €. La bolletta vera è più alta per quote fisse, trasporto, oneri e imposte.', 'At €0.50/Smc the gas supply costs €600.00. The real bill is higher because of fixed fees, transport, system charges and taxes.'),
    },
    {
      domanda: t('Come si passa da Smc a euro?', 'How do you convert Smc to euros?'),
      risposta: t('Moltiplica gli Smc per il prezzo in €/Smc scritto nel contratto. È la voce materia gas.', 'Multiply Smc by the price in €/Smc in your contract. That is the gas supply item.'),
    },
    {
      domanda: t('L’IVA sul gas è compresa nel risultato?', 'Is VAT included in the result?'),
      risposta: t('No. Il calcolatore mostra la materia gas IVA esclusa. L’IVA (l’imposta sul valore aggiunto) si aggiunge in bolletta.', 'No. The calculator shows gas supply excluding VAT. VAT (value added tax) is added on the bill.'),
    },
  ],
  link: [
    {
      href: t('/calcolatori/gas/', '/en/calcolatori/gas/'),
      testo: t('Calcolatore gas', 'Gas calculator'),
      perche: t('Converti Smc in euro e in kWh con i tuoi numeri.', 'Convert Smc to euros and kWh with your numbers.'),
    },
    {
      href: t('/bollette/come-leggere-bolletta-gas/', '/en/bollette/come-leggere-bolletta-gas/'),
      testo: t('Come leggere la bolletta del gas', 'How to read your gas bill'),
      perche: t('Per trovare consumo, PDR (il codice del contatore) e voci di spesa.', 'To find consumption, PDR (meter code) and bill items.'),
    },
    {
      href: t('/trucchi/autolettura-luce-gas/', '/en/trucchi/autolettura-luce-gas/'),
      testo: t('Autolettura di luce e gas', 'Self-reading for electricity and gas'),
      perche: t('Per pagare il consumo vero e non una stima.', 'To pay for real use, not an estimate.'),
    },
  ],
  fonti: [SO.areraGas],
};

// Bioraria o monoraria
export const bioTotale = 3000;
export const bioF1 = 1200;
export const bioF23 = 1800;
export const bioMonoPrezzo = 0.2;
export const bioP1 = 0.22;
export const bioP23 = 0.16;
export const bioMono = bioTotale * bioMonoPrezzo;
export const bioF1Costo = bioF1 * bioP1;
export const bioF23Costo = bioF23 * bioP23;
export const bioTot = bioF1Costo + bioF23Costo;
export const bioDifferenza = bioTot - bioMono;
export const bioSoglia = ((bioMonoPrezzo - bioP23) / (bioP1 - bioP23)) * 100;
export const biorariaScenario: ScenarioGrezzo = {
  slug: 'bioraria-o-monoraria',
  calcolatore: 'bioraria-monoraria',
  hrefCalcolatore: t(
    '/calcolatori/bioraria-monoraria/',
    `/en/calcolatori/bioraria-monoraria/?f1=${bioF1}&f23=${bioF23}&mono=${bioMonoPrezzo}&p1=${bioP1}&p23=${bioP23}`,
  ),
  h1: t('Bioraria o monoraria: quanto si risparmia davvero', 'Two-rate or flat rate: how much you really save'),
  title: t('Bioraria o monoraria: quanto si risparmia | Soldi Chiari', 'Two-rate or flat rate: real savings | Soldi Chiari'),
  description: t(
    'Bioraria o monoraria con 3.000 kWh all’anno: 552 € contro 600 €, cioè 48 € in meno. Prezzi di esempio, soglia del 66,7% in F1 e fonti ARERA.',
    'Two-rate or flat rate with 3,000 kWh a year: €552 against €600, that is €48 less. Example prices, 66.7% F1 break-even and ARERA sources.',
  ),
  inBreveLead: t(
    'Con 3.000 kWh all’anno, di cui 1.200 in F1 (la fascia diurna), la bioraria costa 552,00 € contro 600,00 € della monoraria.',
    'With 3,000 kWh a year, 1,200 of them in F1 (the daytime band), the two-rate plan costs €552.00 against €600.00 for the flat rate.',
  ),
  inBrevePunti: [
    t('Risparmi 48,00 € all’anno, se i prezzi restano quelli dell’esempio.', 'You save €48.00 a year, if the example prices hold.'),
    t('La bioraria conviene solo sotto il 66,7% dei consumi in F1. Sopra, conviene la monoraria.', 'The two-rate plan wins only below 66.7% of use in F1. Above that, the flat rate wins.'),
  ],
  tabellaTitolo: t('Le due offerte a confronto, passo per passo', 'The two offers compared, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Consumo annuo', 'Yearly consumption', 'F1 più F2 e F3', 'Total kWh in a year', t('3.000 kWh', '3,000 kWh')),
    r('Consumo in F1', 'F1 consumption', 'Fascia diurna, lun-ven 8-19', 'Daytime band, Mon-Fri 8-19', t('1.200 kWh', '1,200 kWh')),
    r('Consumo in F2 e F3', 'F2 and F3 consumption', 'Fascia serale e notturna', 'Evening and night bands', t('1.800 kWh', '1,800 kWh')),
    r('Monoraria', 'Flat rate', '3.000 kWh × 0,20 €/kWh', '3,000 kWh × €0.20/kWh', e2(bioMono)),
    r('Bioraria in F1', 'Two-rate F1', '1.200 kWh × 0,22 €/kWh', '1,200 kWh × €0.22/kWh', e2(bioF1Costo)),
    r('Bioraria in F2 e F3', 'Two-rate F2 and F3', '1.800 kWh × 0,16 €/kWh', '1,800 kWh × €0.16/kWh', e2(bioF23Costo)),
    r('Totale bioraria', 'Two-rate total', 'Costo F1 più costo F2 e F3', 'F1 cost plus F2 and F3 cost', e2(bioTot)),
    r('Differenza', 'Difference', 'Bioraria meno monoraria', 'Two-rate minus flat rate', e2(bioDifferenza)),
    r('Soglia di convenienza', 'Break-even point', '(monoraria − F23) ÷ (F1 − F23)', '(flat − F23) ÷ (F1 − F23)', pct1(bioSoglia)),
  ],
  come: [
    t('Dividiamo 3.000 kWh in 1.200 in F1 (la fascia diurna) e 1.800 in F2 e F3 (sera, notte e festivi).', 'We split 3,000 kWh into 1,200 in F1 (daytime) and 1,800 in F2 and F3 (evening, night and holidays).'),
    t('Prezzi di esempio: monoraria 0,20 €/kWh, bioraria 0,22 € in F1 e 0,16 € in F2 e F3.', 'Example prices: flat rate €0.20/kWh, two-rate €0.22 in F1 and €0.16 in F2 and F3.'),
    t('La bioraria costa 552,00 €, la monoraria 600,00 €. Il risparmio è di 48,00 € all’anno.', 'The two-rate plan costs €552.00, the flat rate €600.00. The saving is €48.00 a year.'),
    t('I prezzi non sono ufficiali: li decide l’offerta. Controlla la scheda sintetica e le fasce ARERA (l’autorità dell’energia).', 'Prices are not official: the offer sets them. Check the summary sheet and ARERA (energy regulator) time bands.'),
    t(`Fasce orarie verificate al ${DATA_IT}.`, `Time bands checked on ${DATA_EN}.`),
  ],
  nota: t(
    'Il confronto copre solo la materia energia. L’IVA (l’imposta sul valore aggiunto), il trasporto e gli oneri pesano uguale se il consumo totale è lo stesso.',
    'The comparison covers energy supply only. VAT (value added tax), transport and system charges weigh the same if total consumption is the same.',
  ),
  faq: [
    {
      domanda: t('Quanto si risparmia con la bioraria?', 'How much do you save with a two-rate plan?'),
      risposta: t('Con l’esempio, 48 € all’anno. Dipende da quanta energia usi in F1 e dalla differenza di prezzo tra le fasce.', 'With the example, €48 a year. It depends on how much energy you use in F1 and the price gap between bands.'),
    },
    {
      domanda: t('Quando conviene la monoraria?', 'When is the flat rate better?'),
      risposta: t('Quando usi più del 66,7% dell’energia in F1, con questi prezzi. In pratica, se consumi molto di giorno.', 'When you use more than 66.7% of energy in F1, with these prices. In practice, if you use a lot in daytime.'),
    },
    {
      domanda: t('Bisogna cambiare fornitore per passare alla bioraria?', 'Do I need to change supplier to switch to two-rate?'),
      risposta: t('No. Puoi chiedere il cambio tariffa al tuo fornitore. Prima controlla prezzi e quota fissa nella scheda sintetica.', 'No. You can ask your supplier to change the plan. First check prices and fixed fee in the summary sheet.'),
    },
    {
      domanda: t('Le fasce F1, F2 e F3 sono sempre le stesse?', 'Are F1, F2 and F3 bands always the same?'),
      risposta: t('Gli orari li fissa ARERA (l’autorità dell’energia). Il prezzo di ogni fascia lo decide l’offerta.', 'ARERA (the energy regulator) sets the hours. The offer sets the price of each band.'),
    },
  ],
  link: [
    {
      href: t('/trucchi/bioraria-o-monoraria/', '/en/trucchi/bioraria-o-monoraria/'),
      testo: t('Bioraria o monoraria: il trucco delle fasce', 'Two-rate or flat rate: the time-band trick'),
      perche: t('Per spostare lavatrice e lavastoviglie nelle fasce giuste.', 'To move washing machines and dishwashers to the right bands.'),
    },
    {
      href: t('/calcolatori/bioraria-monoraria/', '/en/calcolatori/bioraria-monoraria/'),
      testo: t('Calcolatore bioraria o monoraria', 'Two-rate or flat-rate calculator'),
      perche: t('Per confrontare i prezzi della tua offerta.', 'To compare your offer prices.'),
    },
    {
      href: t('/scenari/bolletta-luce-3000-kwh/', '/en/scenari/bolletta-luce-3000-kwh/'),
      testo: t('Bolletta luce con 3.000 kWh', 'Electricity bill with 3,000 kWh'),
      perche: t('Per il costo della sola materia energia con IVA.', 'For the energy-only cost with VAT.'),
    },
  ],
  fonti: [SO.areraFasce, SO.areraPrezzi],
};

// Confronto offerte
export const confA = 0.19 * 3000 + 1.1 * 1200 + 70;
export const confB = 0.21 * 3000 + 0.95 * 1200 + 60;
export const confrontoScenario: ScenarioGrezzo = {
  slug: 'confronto-offerte-luce-gas',
  calcolatore: 'confronto-offerte',
  hrefCalcolatore: t(
    '/calcolatori/confronto-offerte/?aKwh=0.19&aSmc=1.1&aFissa=70&aCkwh=3000&aCsmc=1200&bKwh=0.21&bSmc=0.95&bFissa=60&bCkwh=3000&bCsmc=1200',
    '/en/calcolatori/confronto-offerte/?aKwh=0.19&aSmc=1.1&aFissa=70&aCkwh=3000&aCsmc=1200&bKwh=0.21&bSmc=0.95&bFissa=60&bCkwh=3000&bCsmc=1200',
  ),
  h1: t('Confronto offerte luce e gas: quale costa meno', 'Comparing electricity and gas offers: which one costs less'),
  title: t('Confronto offerte luce e gas: quale conviene | Soldi Chiari', 'Electricity and gas offers compared | Soldi Chiari'),
  description: t(
    'Due offerte luce e gas con 3.000 kWh e 1.200 Smc all’anno: offerta A 1.960 €, offerta B 1.830 €. La B costa 130 € in meno. Prezzi di esempio e fonti.',
    'Two electricity and gas offers with 3,000 kWh and 1,200 Smc a year: offer A €1,960, offer B €1,830. B costs €130 less. Example prices and sources.',
  ),
  inBreveLead: t(
    'Con 3.000 kWh (chilowattora) e 1.200 Smc (metri cubi standard) all’anno, l’offerta B costa 1.830,00 € e l’offerta A 1.960,00 €.',
    'With 3,000 kWh (kilowatt-hours) and 1,200 Smc (standard cubic metres) a year, offer B costs €1,830.00 and offer A costs €1,960.00.',
  ),
  inBrevePunti: [
    t('L’offerta B costa 130,00 € in meno all’anno.', 'Offer B costs €130.00 less a year.'),
    t('Prezzi e quote fisse sono di esempio: controlla la scheda sintetica di ogni offerta.', 'Prices and fixed fees are examples: check each offer’s summary sheet.'),
  ],
  tabellaTitolo: t('Le due offerte, voce per voce', 'The two offers, item by item'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Offerta A: luce', 'Offer A: electricity', '0,19 €/kWh × 3.000 kWh', '€0.19/kWh × 3,000 kWh', e2(0.19 * 3000)),
    r('Offerta A: gas', 'Offer A: gas', '1,10 €/Smc × 1.200 Smc', '€1.10/Smc × 1,200 Smc', e2(1.1 * 1200)),
    r('Offerta A: quota fissa', 'Offer A: fixed fee', 'Quota annua', 'Yearly fee', e2(70)),
    r('Totale offerta A', 'Offer A total', 'Somma delle tre voci', 'Sum of the three items', e2(confA)),
    r('Offerta B: luce', 'Offer B: electricity', '0,21 €/kWh × 3.000 kWh', '€0.21/kWh × 3,000 kWh', e2(0.21 * 3000)),
    r('Offerta B: gas', 'Offer B: gas', '0,95 €/Smc × 1.200 Smc', '€0.95/Smc × 1,200 Smc', e2(0.95 * 1200)),
    r('Offerta B: quota fissa', 'Offer B: fixed fee', 'Quota annua', 'Yearly fee', e2(60)),
    r('Totale offerta B', 'Offer B total', 'Somma delle tre voci', 'Sum of the three items', e2(confB)),
    r('Differenza annua', 'Yearly difference', 'Offerta A meno offerta B', 'Offer A minus offer B', e2(confA - confB)),
    r('Offerta più conveniente', 'Cheaper offer', 'Totale più basso', 'Lower total', t('Offerta B', 'Offer B')),
  ],
  come: [
    t('Per ogni offerta sommiamo prezzo luce × consumo, prezzo gas × consumo e quota fissa annua.', 'For each offer we add electricity price × use, gas price × use and the yearly fixed fee.'),
    t('Consumi di esempio: 3.000 kWh (chilowattora) di luce e 1.200 Smc (metri cubi standard) di gas all’anno.', 'Example use: 3,000 kWh (kilowatt-hours) of electricity and 1,200 Smc (standard cubic metres) of gas a year.'),
    t('I prezzi sono valori di esempio, non tariffe ufficiali. Li sceglie il fornitore nella scheda sintetica.', 'The prices are example values, not official tariffs. The supplier sets them in the summary sheet.'),
    t('Per confrontare offerte vere usa il Portale Offerte di ARERA (l’autorità dell’energia). Valori al ' + DATA_IT + '.', 'To compare real offers use ARERA’s (the energy regulator) Offers Portal. Values as of ' + DATA_EN + '.'),
  ],
  nota: t(
    'Il conto non include oneri di sistema, trasporto, imposte e canone. Il confronto serve a ordinare le due offerte sugli stessi consumi.',
    'The calculation excludes system charges, transport, taxes and licence fee. The comparison ranks the two offers on the same use.',
  ),
  faq: [
    {
      domanda: t('Come si confrontano due offerte luce e gas?', 'How do you compare two electricity and gas offers?'),
      risposta: t('Usa gli stessi consumi annui per entrambe. Somma prezzo luce × kWh, prezzo gas × Smc e quota fissa. Poi confronta i totali.', 'Use the same yearly use for both. Add electricity price × kWh, gas price × Smc and fixed fee. Then compare the totals.'),
    },
    {
      domanda: t('Basta guardare il prezzo al kWh?', 'Is the price per kWh enough?'),
      risposta: t('No. Contano anche prezzo del gas, quota fissa, durata e condizioni della scheda sintetica.', 'No. Gas price, fixed fee, term and summary-sheet conditions also count.'),
    },
    {
      domanda: t('Perché l’offerta B costa meno?', 'Why does offer B cost less?'),
      risposta: t('Costa meno sul gas e sulla quota fissa. Costa più sulla luce, ma il risparmio sul gas pesa di più.', 'It costs less on gas and the fixed fee. It costs more on electricity, but the gas saving weighs more.'),
    },
    {
      domanda: t('La differenza di 130 € è quella vera?', 'Is the €130 difference the real one?'),
      risposta: t('È la differenza sulla materia energia con i consumi dell’esempio. Oneri e imposte possono ridurla o cambiarla.', 'It is the difference on energy supply with the example use. System charges and taxes can reduce or change it.'),
    },
  ],
  link: [
    {
      href: t('/calcolatori/confronto-offerte/', '/en/calcolatori/confronto-offerte/'),
      testo: t('Confronto offerte luce e gas', 'Compare electricity and gas offers'),
      perche: t('Metti i prezzi e i consumi delle offerte vere.', 'Enter the prices and use of real offers.'),
    },
    {
      href: t('/calcolatori/bolletta/', '/en/calcolatori/bolletta/'),
      testo: t('Calcolatore bolletta luce', 'Electricity bill calculator'),
      perche: t('Per il costo della luce con l’IVA (l’imposta sul valore aggiunto).', 'For the electricity cost with VAT (value added tax).'),
    },
    {
      href: t('/calcolatori/gas/', '/en/calcolatori/gas/'),
      testo: t('Calcolatore gas', 'Gas calculator'),
      perche: t('Per convertire gli Smc in euro e in kWh (chilowattora).', 'To convert Smc into euros and kWh (kilowatt-hours).'),
    },
  ],
  fonti: [SO.areraPrezzi, SO.areraGas],
};
