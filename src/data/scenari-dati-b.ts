import { t, r, e0, e2, n0, n1, n2, pct1, SO, DATA_IT, DATA_EN, stipendio, mutuo, isee, bolletta, finanziamento, contoDeposito, irpefReddito, aumento, elettrodomestico, type ScenarioGrezzo } from './scenari-dati-base';

// ISEE 1: famiglia di 4 persone con 2 figli, casa di proprietà con mutuo.
export const isee1 = isee({
  componenti: 4,
  figli: 2,
  lavoro: 30000,
  mobiliare: 10000,
  immobiliare: 150000,
  mutuo: 80000,
  proprieta: true,
  genitori: true,
});
export const isee1Scenario: ScenarioGrezzo = {
  slug: 'isee-famiglia-2-figli',
  calcolatore: 'isee',
  hrefCalcolatore: t(
    '/calcolatori/isee/?componenti=4&figli=2&lavoro=30000&mobiliare=10000&immobiliare=150000&mutuo=80000&proprieta=true&genitori=true',
    '/en/calcolatori/isee/?componenti=4&figli=2&lavoro=30000&mobiliare=10000&immobiliare=150000&mutuo=80000&proprieta=true&genitori=true',
  ),
  h1: t('ISEE di una famiglia con 2 figli a carico: quanto viene', 'ISEE for a family with 2 dependent children: the estimate'),
  title: t('ISEE famiglia con 2 figli: stima 2026 | Soldi Chiari', 'ISEE family with 2 children: 2026 estimate | Soldi Chiari'),
  description: t(
    `Famiglia di 4 persone con 2 figli e reddito da lavoro di 30.000 €: ISEE stimato ${e0(isee1.isee).it}. Franchigie, scala di equivalenza e conto passo per passo.`,
    `A family of 4 with 2 children and €30,000 work income: estimated ISEE ${e0(isee1.isee).en}. Allowances, equivalence scale and step-by-step calculation.`,
  ),
  inBreveLead: t(
    `Con 4 componenti, 2 figli, reddito da lavoro di 30.000 € e casa di proprietà, l’ISEE (l’indicatore che misura reddito e patrimonio) stimato è ${e0(isee1.isee).it}.`,
    `With 4 members, 2 children, €30,000 work income and an owned home, the estimated ISEE (the indicator of income and wealth) is ${e0(isee1.isee).en}.`,
  ),
  inBrevePunti: [
    t(
      `La scala di equivalenza è ${n2(isee1.scala).it}: divide un ISE (reddito più patrimonio) di ${e0(isee1.ise).it}.`,
      `The equivalence scale is ${n2(isee1.scala).en}: it divides an ISE (income plus wealth) of ${e0(isee1.ise).en}.`,
    ),
    t(
      `È una stima. L’ISEE ufficiale lo dà solo l’INPS (l’Istituto per la previdenza) dopo la DSU (la dichiarazione con cui lo chiedi).`,
      `This is an estimate. Only INPS (the social security institute) gives the official ISEE after the DSU (the declaration you submit).`,
    ),
  ],
  tabellaTitolo: t('Come nasce l’ISEE, passo per passo', 'How the ISEE is built, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Redditi del nucleo', 'Household income', 'Solo reddito da lavoro dipendente', 'Work income only', e0(30000)),
    r('Franchigia sul lavoro', 'Work allowance', '20% del lavoro, massimo 3.000 €', '20% of work income, up to €3,000', e0(isee1.franchigiaLavoro)),
    r('ISR (reddito equivalente)', 'ISR (equivalent income)', 'Redditi meno franchigia', 'Income minus allowance', e0(isee1.isr)),
    r('Patrimonio mobiliare netto', 'Net movable wealth', '10.000 € meno franchigia 10.000 € (6.000 + 2.000 per ogni componente dopo il primo)', '€10,000 minus €10,000 allowance (€6,000 + €2,000 per member after the first)', e0(isee1.mobiliareNetto)),
    r('Casa di proprietà', 'Owned home', '150.000 € meno mutuo 80.000 € = 70.000 €; sopra 52.500 € conta per 2/3 dell’eccedenza', '€150,000 minus €80,000 mortgage = €70,000; above €52,500 only 2/3 of the excess counts', e0(isee1.immobiliareIsee)),
    r('ISP (patrimonio equivalente)', 'ISP (equivalent wealth)', 'Patrimonio mobiliare netto più casa', 'Net movable wealth plus home', e0(isee1.isp)),
    r('ISE (reddito più patrimonio)', 'ISE (income plus wealth)', 'ISR più 20% dell’ISP', 'ISR plus 20% of ISP', e0(isee1.ise)),
    r('Scala di equivalenza', 'Equivalence scale', '2,46 per 4 componenti più 0,20 perché entrambi i genitori lavorano', '2.46 for 4 members plus 0.20 because both parents work', n2(isee1.scala)),
    r('ISEE stimato', 'Estimated ISEE', 'ISE diviso scala di equivalenza', 'ISE divided by the equivalence scale', e0(isee1.isee)),
  ],
  come: [
    t(
      'Usiamo i dati di esempio: 4 persone, 2 figli, reddito da lavoro 30.000 €, risparmi 10.000 €, casa 150.000 € con mutuo residuo 80.000 €.',
      'We use example data: 4 people, 2 children, €30,000 work income, €10,000 savings, a €150,000 home with €80,000 mortgage left.',
    ),
    t(
      'Seguiamo il DPCM (il decreto del Presidente del Consiglio dei ministri) 159/2013: franchigie, patrimonio netto, scala di equivalenza e maggiorazione per i genitori che lavorano.',
      'We follow Decree 159/2013 (DPCM, a Prime Minister decree): allowances, net wealth, equivalence scale and the extra scale for working parents.',
    ),
    t(
      'Le franchigie ISEE (l’indicatore che misura reddito e patrimonio) sono ufficiali. I dati della famiglia sono solo un esempio: cambiali nel calcolatore.',
      'The ISEE (income and wealth indicator) allowances are official. The family data is only an example: change it in the calculator.',
    ),
    t(
      `Fonte ufficiale: INPS, Portale unico ISEE. Valori verificati al ${DATA_IT}.`,
      `Official source: INPS, Single ISEE Portal. Values checked on ${DATA_EN}.`,
    ),
  ],
  nota: t(
    'Restano fuori dal conto redditi da lavoro autonomo, reddito figurativo del patrimonio mobiliare, spese mediche e assegni di mantenimento. L’ISEE ufficiale può essere diverso.',
    'Self-employment income, notional income from savings, medical expenses and maintenance payments are excluded. The official ISEE may differ.',
  ),
  faq: [
    {
      domanda: t('Quanto è l’ISEE di una famiglia di 4 persone con 2 figli?', 'What is the ISEE for a family of 4 with 2 children?'),
      risposta: t(
        `Con reddito da lavoro di 30.000 €, risparmi 10.000 € e casa da 150.000 € con mutuo, la stima è ${e0(isee1.isee).it}. Cambia con redditi, patrimoni e affitto.`,
        `With €30,000 work income, €10,000 savings and a €150,000 home with a mortgage, the estimate is ${e0(isee1.isee).en}. It changes with income, wealth and rent.`,
      ),
    },
    {
      domanda: t('Come si calcola l’ISEE?', 'How is the ISEE calculated?'),
      risposta: t(
        'Si sommano reddito e patrimonio, si tolgono le franchigie, si applica il 20% al patrimonio e si divide per la scala di equivalenza.',
        'Add income and wealth, subtract allowances, apply 20% to wealth and divide by the equivalence scale.',
      ),
    },
    {
      domanda: t('L’ISEE del calcolatore vale per i bonus?', 'Is the calculator ISEE valid for benefits?'),
      risposta: t(
        'È solo una stima. Per bonus e agevolazioni serve l’ISEE ufficiale, calcolato dall’INPS (l’Istituto per la previdenza) con la DSU.',
        'It is only an estimate. For benefits you need the official ISEE, calculated by INPS (the social security institute) from the DSU.',
      ),
    },
    {
      domanda: t('Perché la casa di proprietà pesa poco?', 'Why does an owned home weigh so little?'),
      risposta: t(
        'Sotto 52.500 € di valore netto non conta. Sopra, conta per due terzi della parte che supera la soglia.',
        'Below €52,500 net value it does not count. Above, two thirds of the excess counts.',
      ),
    },
  ],
  link: [
    {
      href: t('/calcolatori/isee/', '/en/calcolatori/isee/'),
      testo: t('Calcolatore ISEE completo', 'Full ISEE calculator'),
      perche: t('Metti i redditi e i patrimoni veri della tua famiglia.', 'Enter your family’s real income and wealth.'),
    },
    {
      href: t('/risparmio/bonus-sociale/', '/en/risparmio/bonus-sociale/'),
      testo: t('Bonus sociale luce, gas e acqua', 'Social bonus for electricity, gas and water'),
      perche: t('Per sapere a quali soglie di ISEE si attiva.', 'To see which ISEE thresholds unlock it.'),
    },
    {
      href: t('/tasse/isee-2027-dsu/', '/en/tasse/isee-2027-dsu/'),
      testo: t('ISEE 2027 e DSU', 'ISEE 2027 and DSU'),
      perche: t('Per capire come si presenta la dichiarazione.', 'To understand how to file the declaration.'),
    },
    {
      href: t('/scenari/isee-famiglia-affitto/', '/en/scenari/isee-famiglia-affitto/'),
      testo: t('ISEE di una famiglia in affitto', 'ISEE for a renting family'),
      perche: t('Per vedere come cambia l’affitto con un figlio.', 'To see how rent changes it with one child.'),
    },
  ],
  fonti: [SO.isee],
};

// ISEE 2: famiglia di 3 persone in affitto con 1 figlio.
export const isee2 = isee({ componenti: 3, figli: 1, lavoro: 25000, mobiliare: 8000, affitto: 6000, genitori: true });
export const isee2Scenario: ScenarioGrezzo = {
  slug: 'isee-famiglia-affitto',
  calcolatore: 'isee',
  hrefCalcolatore: t(
    '/calcolatori/isee/?componenti=3&figli=1&lavoro=25000&mobiliare=8000&affitto=6000&genitori=true',
    '/en/calcolatori/isee/?componenti=3&figli=1&lavoro=25000&mobiliare=8000&affitto=6000&genitori=true',
  ),
  h1: t('ISEE di una famiglia in affitto con 1 figlio: quanto viene', 'ISEE for a renting family with 1 child: the estimate'),
  title: t('ISEE famiglia in affitto con 1 figlio | Soldi Chiari', 'ISEE for a renting family with 1 child | Soldi Chiari'),
  description: t(
    `Famiglia di 3 persone in affitto con 1 figlio e reddito da lavoro di 25.000 €: ISEE stimato ${e0(isee2.isee).it}. Affitto, franchigie e scala di equivalenza passo per passo.`,
    `A family of 3 renting with 1 child and €25,000 work income: estimated ISEE ${e0(isee2.isee).en}. Rent, allowances and equivalence scale step by step.`,
  ),
  inBreveLead: t(
    `Con 3 componenti, 1 figlio, affitto di 6.000 € all’anno e reddito da lavoro di 25.000 €, l’ISEE (l’indicatore di reddito e patrimonio) stimato è ${e0(isee2.isee).it}.`,
    `With 3 members, 1 child, €6,000 annual rent and €25,000 work income, the estimated ISEE (income and wealth indicator) is ${e0(isee2.isee).en}.`,
  ),
  inBrevePunti: [
    t(
      `L’affitto è già compreso, fino a 7.000 € all’anno. Il patrimonio mobiliare resta sotto la franchigia di 10.000 €.`,
      `Rent is already included, up to €7,000 a year. Savings stay below the €10,000 allowance.`,
    ),
    t(
      `È una stima. Il valore ufficiale arriva dall’INPS (l’Istituto per la previdenza) con la DSU (la dichiarazione ISEE).`,
      `This is an estimate. The official value comes from INPS (the social security institute) with the DSU (the ISEE form).`,
    ),
  ],
  tabellaTitolo: t('Il conto dell’ISEE, passo per passo', 'The ISEE calculation, step by step'),
  colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
  righe: [
    r('Reddito da lavoro', 'Work income', 'Reddito annuo lordo', 'Annual gross income', e0(25000)),
    r('Franchigia sul lavoro', 'Work allowance', '20% del lavoro, massimo 3.000 €', '20% of work income, up to €3,000', e0(isee2.franchigiaLavoro)),
    r('Franchigia sull’affitto', 'Rent allowance', 'Affitto pagato, massimo 7.000 €', 'Rent paid, up to €7,000', e0(isee2.franchigiaAffitto)),
    r('ISR (reddito equivalente)', 'ISR (equivalent income)', '25.000 € meno 3.000 € e 6.000 €', '€25,000 minus €3,000 and €6,000', e0(isee2.isr)),
    r('Patrimonio mobiliare netto', 'Net movable wealth', '8.000 € meno franchigia 10.000 €', '€8,000 minus €10,000 allowance', e0(isee2.mobiliareNetto)),
    r('ISP (patrimonio equivalente)', 'ISP (equivalent wealth)', 'Nessun altro patrimonio', 'No other wealth', e0(isee2.isp)),
    r('ISE (reddito più patrimonio)', 'ISE (income plus wealth)', 'ISR più 20% dell’ISP', 'ISR plus 20% of ISP', e0(isee2.ise)),
    r('Scala di equivalenza', 'Equivalence scale', '2,04 per 3 componenti più 0,20 per il genitore che lavora', '2.04 for 3 members plus 0.20 for the working parent', n2(isee2.scala)),
    r('ISEE stimato', 'Estimated ISEE', 'ISE diviso scala di equivalenza', 'ISE divided by the equivalence scale', e0(isee2.isee)),
  ],
  come: [
    t(
      'Dati di esempio: 3 persone, 1 figlio, reddito da lavoro 25.000 €, risparmi 8.000 €, affitto registrato 6.000 € all’anno.',
      'Example data: 3 people, 1 child, €25,000 work income, €8,000 savings, registered rent of €6,000 a year.',
    ),
    t(
      'Applichiamo il DPCM 159/2013: 20% di franchigia sul lavoro fino a 3.000 € e affitto fino a 7.000 €.',
      'We apply Decree 159/2013: a 20% work allowance up to €3,000 and rent up to €7,000.',
    ),
    t(
      'L’ISEE (l’indicatore di reddito e patrimonio) divide l’ISE per la scala di equivalenza: 2,04 più 0,20 per il genitore che lavora.',
      'The ISEE (income and wealth indicator) divides the ISE by the equivalence scale: 2.04 plus 0.20 for the working parent.',
    ),
    t(
      `Le regole sono ufficiali: INPS, Portale unico ISEE. Valori verificati al ${DATA_IT}.`,
      `The rules are official: INPS, Single ISEE Portal. Values checked on ${DATA_EN}.`,
    ),
  ],
  nota: t(
    'I dati sono di esempio. Redditi diversi, altri immobili o un affitto più alto cambiano il risultato. L’ISEE ufficiale lo calcola solo l’INPS.',
    'The data is an example. Different income, other property or higher rent change the result. Only INPS calculates the official ISEE.',
  ),
  faq: [
    {
      domanda: t('L’affitto abbassa l’ISEE?', 'Does rent lower the ISEE?'),
      risposta: t(
        'Sì, fino a 7.000 € all’anno di canone registrato. Con più di due figli la soglia sale di 500 € per ogni figlio in più.',
        'Yes, up to €7,000 a year of registered rent. With more than two children the cap rises by €500 per extra child.',
      ),
    },
    {
      domanda: t('Quanto è l’ISEE con 25.000 € di reddito e un figlio?', 'What is the ISEE on €25,000 income with one child?'),
      risposta: t(
        `In questa simulazione è ${e0(isee2.isee).it}. Dipende anche da patrimonio, affitto e composizione del nucleo.`,
        `In this simulation it is ${e0(isee2.isee).en}. It also depends on wealth, rent and household members.`,
      ),
    },
    {
      domanda: t('I risparmi contano nell’ISEE?', 'Do savings count in the ISEE?'),
      risposta: t(
        'Sì, sopra la franchigia. La franchigia è 6.000 € più 2.000 € per ogni componente dopo il primo, fino a 10.000 €.',
        'Yes, above the allowance. The allowance is €6,000 plus €2,000 per member after the first, up to €10,000.',
      ),
    },
    {
      domanda: t('Serve la DSU per avere l’ISEE?', 'Is the DSU needed to get the ISEE?'),
      risposta: t(
        'Sì. La DSU (la dichiarazione con cui chiedi l’ISEE) si presenta online sul portale dell’INPS (l’Istituto per la previdenza).',
        'Yes. The DSU (the form used to request the ISEE) is filed online on the INPS (social security institute) portal.',
      ),
    },
  ],
  link: [
    {
      href: t('/calcolatori/isee/', '/en/calcolatori/isee/'),
      testo: t('Calcolatore ISEE completo', 'Full ISEE calculator'),
      perche: t('Prova i tuoi numeri e la tua composizione famigliare.', 'Try your own numbers and household.'),
    },
    {
      href: t('/tasse/isee-2027-dsu/', '/en/tasse/isee-2027-dsu/'),
      testo: t('ISEE 2027 e DSU', 'ISEE 2027 and DSU'),
      perche: t('Per la pratica e i documenti da preparare.', 'For the form and documents to prepare.'),
    },
    {
      href: t('/scenari/isee-famiglia-2-figli/', '/en/scenari/isee-famiglia-2-figli/'),
      testo: t('ISEE con 2 figli e casa di proprietà', 'ISEE with 2 children and an owned home'),
      perche: t('Per confrontare una famiglia di 4 persone.', 'To compare a family of 4.'),
    },
    {
      href: t('/risparmio/bonus-sociale/', '/en/risparmio/bonus-sociale/'),
      testo: t('Bonus sociale luce e gas', 'Social bonus for electricity and gas'),
      perche: t('Per controllare le soglie di ISEE.', 'To check the ISEE thresholds.'),
    },
  ],
  fonti: [SO.isee],
};
