import { t, r, e0, e2, n0, n1, n2, pct1, SO, DATA_IT, DATA_EN, stipendio, mutuo, isee, bolletta, finanziamento, contoDeposito, irpefReddito, aumento, elettrodomestico, type ScenarioGrezzo } from './scenari-dati-base';

// Conto deposito
export const dep1 = contoDeposito(10000, 3, 12);
export const dep2 = contoDeposito(20000, 2.5, 24);

function depositoScenario(slug: string, capitale: number, tasso: number, mesi: number, d: ReturnType<typeof contoDeposito>): ScenarioGrezzo {
  const cap = e0(capitale);
  return {
    slug,
    calcolatore: 'conto-deposito',
    hrefCalcolatore: t(
      `/calcolatori/conto-deposito/?capitale=${capitale}&tasso=${tasso}&mesi=${mesi}&bollo=si`,
      `/en/calcolatori/conto-deposito/?capitale=${capitale}&tasso=${tasso}&mesi=${mesi}&bollo=si`,
    ),
    h1: t(
      `Conto deposito: ${cap.it} per ${mesi} mesi quanto rendono`,
      `Deposit account: what ${cap.en} earns in ${mesi} months`,
    ),
    title: t(`Conto deposito ${cap.it} in ${mesi} mesi | Soldi Chiari`, `Deposit account ${cap.en}, ${mesi} months | Soldi Chiari`),
    description: t(
      `Conto deposito da ${cap.it} al ${n1(tasso).it}% per ${mesi} mesi: interessi lordi ${e0(d.lordi).it}, ritenuta 26% e bollo, netto finale ${e0(d.finale).it}. Formule e fonti.`,
      `Deposit account of ${cap.en} at ${n1(tasso).en}% for ${mesi} months: gross interest ${e0(d.lordi).en}, 26% tax and stamp duty, final net ${e0(d.finale).en}. Formulas and sources.`,
    ),
    inBreveLead: t(
      `Con ${cap.it} al ${n1(tasso).it}% lordo per ${mesi} mesi, il netto finale è ${e0(d.finale).it}.`,
      `With ${cap.en} at ${n1(tasso).en}% gross for ${mesi} months, the final net balance is ${e0(d.finale).en}.`,
    ),
    inBrevePunti: [
      t(
        `Gli interessi netti sono ${e0(d.netti).it}, dopo ritenuta del 26% e bollo dello 0,20%.`,
        `Net interest is ${e0(d.netti).en}, after the 26% tax and the 0.20% stamp duty.`,
      ),
      t(
        `Il tasso del ${n1(tasso).it}% è di esempio: cambia da banca a banca e con la durata.`,
        `The ${n1(tasso).en}% rate is an example: it changes by bank and term.`,
      ),
    ],
    tabellaTitolo: t('Dal capitale agli interessi netti, passo per passo', 'From capital to net interest, step by step'),
    colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
    righe: [
      r('Capitale depositato', 'Deposited capital', 'La somma messa sul conto', 'The amount put on the account', cap),
      r('Tasso annuo lordo', 'Gross yearly rate', 'Valore di esempio, non un tasso ufficiale', 'Example value, not an official rate', t(`${n1(tasso).it}%`, `${n1(tasso).en}%`)),
      r('Durata', 'Term', 'Mesi', 'Months', t(`${mesi} mesi`, `${mesi} months`)),
      r('Interessi lordi', 'Gross interest', 'Capitale × tasso × mesi ÷ 12 ÷ 100', 'Capital × rate × months ÷ 12 ÷ 100', e2(d.lordi)),
      r('Ritenuta del 26%', '26% tax', 'Interessi lordi × 26%', 'Gross interest × 26%', e2(d.ritenuta)),
      r('Bollo dello 0,20%', '0.20% stamp duty', 'Capitale × 0,20% × mesi ÷ 12', 'Capital × 0.20% × months ÷ 12', e2(d.bolloDovuto)),
      r('Interessi netti', 'Net interest', 'Interessi lordi meno ritenuta e bollo', 'Gross interest minus tax and stamp duty', e2(d.netti)),
      r('Netto finale', 'Final net balance', 'Capitale più interessi netti', 'Capital plus net interest', e2(d.finale)),
    ],
    come: [
      t(
        `Calcoliamo gli interessi lordi su ${cap.it} al ${n1(tasso).it}% per ${mesi} mesi con la formula del calcolatore.`,
        `We calculate gross interest on ${cap.en} at ${n1(tasso).en}% for ${mesi} months with the calculator formula.`,
      ),
      t(
        'Togliamo la ritenuta del 26% sugli interessi e il bollo dello 0,20% sul capitale, perché il bollo è dovuto.',
        'We subtract the 26% tax on interest and the 0.20% stamp duty on capital, because the duty applies.',
      ),
      t(
        `Il tasso del ${n1(tasso).it}% è un valore di esempio. Ogni banca offre tassi diversi: controlla le sue condizioni.`,
        `The ${n1(tasso).en}% rate is an example. Each bank offers different rates: check its terms.`,
      ),
      t(
        `Ritenuta e bollo sono regole fiscali: Agenzia delle Entrate. Dati verificati al ${DATA_IT}.`,
        `Tax and stamp duty are tax rules: Agenzia delle Entrate. Data checked on ${DATA_EN}.`,
      ),
    ],
    nota: t(
      'Il risultato vale se tieni il deposito per tutta la durata e se il bollo è dovuto. Vincoli, penali di svincolo anticipato e tassi promozionali possono cambiare il conto.',
      'The result holds if you keep the deposit for the full term and the stamp duty applies. Lock-ins, early-withdrawal penalties and promotional rates can change the result.',
    ),
    faq: [
      {
        domanda: t(`Quanto rendono ${cap.it} in un conto deposito?`, `How much does ${cap.en} earn in a deposit account?`),
        risposta: t(
          `Al ${n1(tasso).it}% lordo per ${mesi} mesi, gli interessi netti sono ${e0(d.netti).it} e il saldo finale ${e0(d.finale).it}.`,
          `At ${n1(tasso).en}% gross for ${mesi} months, net interest is ${e0(d.netti).en} and the final balance is ${e0(d.finale).en}.`,
        ),
      },
      {
        domanda: t('Si paga il bollo sul conto deposito?', 'Is stamp duty charged on a deposit account?'),
        risposta: t(
          'Di norma sì, lo 0,20% del capitale. Il calcolatore permette di togliere il bollo se il tuo conto ne è esente.',
          'Normally yes, 0.20% of capital. The calculator lets you remove it if your account is exempt.',
        ),
      },
      {
        domanda: t('Quanto si paga di tasse sugli interessi?', 'How much tax do you pay on interest?'),
        risposta: t(
          'La ritenuta sugli interessi è del 26%. Si applica agli interessi lordi, non al capitale.',
          'The tax on interest is 26%. It applies to gross interest, not to capital.',
        ),
      },
      {
        domanda: t('Il tasso del conto deposito è fisso?', 'Is the deposit account rate fixed?'),
        risposta: t(
          'Dipende dall’offerta. Alcuni conti vincolano il tasso per la durata, altri lo cambiano. Leggi le condizioni della banca.',
          'It depends on the offer. Some accounts fix the rate for the term, others change it. Read the bank terms.',
        ),
      },
    ],
    link: [
      {
        href: t('/calcolatori/conto-deposito/', '/en/calcolatori/conto-deposito/'),
        testo: t('Calcolatore conto deposito', 'Deposit account calculator'),
        perche: t('Cambia capitale, tasso e durata.', 'Change capital, rate and term.'),
      },
      {
        href: t('/risparmio/conti-e-carte-senza-costi/', '/en/risparmio/conti-e-carte-senza-costi/'),
        testo: t('Conti e carte senza costi', 'Accounts and cards at no cost'),
        perche: t('Per non pagare commissioni inutili.', 'To avoid useless fees.'),
      },
      {
        href: t('/scenari/risparmio-annuale-mensile/', '/en/scenari/risparmio-annuale-mensile/'),
        testo: t('Risparmio annuale ogni mese', 'Yearly saving every month'),
        perche: t('Per capire quanto accumuli in 12 mesi.', 'To see how much you build up in 12 months.'),
      },
    ],
    fonti: [SO.bollo, SO.tassi],
  };
}

export const deposito1Scenario = depositoScenario('conto-deposito-10000-12-mesi', 10000, 3, 12, dep1);
export const deposito2Scenario = depositoScenario('conto-deposito-20000-24-mesi', 20000, 2.5, 24, dep2);

// Costo finanziamento
export const fin1 = finanziamento(5000, 8, 24);
export const fin2 = finanziamento(10000, 7, 36, 50, 10000);

function finanziamentoScenario(
  slug: string,
  importo: number,
  taeg: number,
  rate: number,
  spese: number,
  contanti: number,
  f: ReturnType<typeof finanziamento>,
): ScenarioGrezzo {
  const cap = e0(importo);
  return {
    slug,
    calcolatore: 'costo-finanziamento',
    hrefCalcolatore: t(
      `/calcolatori/costo-finanziamento/?importo=${importo}&taeg=${taeg}&rate=${rate}&spese=${spese}&contanti=${contanti}`,
      `/en/calcolatori/costo-finanziamento/?importo=${importo}&taeg=${taeg}&rate=${rate}&spese=${spese}&contanti=${contanti}`,
    ),
    h1: t(
      `Finanziamento da ${cap.it} in ${rate} rate: quanto costa davvero`,
      `A ${cap.en} loan over ${rate} payments: what it really costs`,
    ),
    title: t(`Finanziamento ${cap.it} in ${rate} rate | Soldi Chiari`, `Loan of ${cap.en} over ${rate} payments | Soldi Chiari`),
    description: t(
      `Finanziamento da ${cap.it} con TAEG ${n1(taeg).it}% in ${rate} rate: rata ${e2(f.rata).it}, costo del credito ${e0(f.costo).it}. Interessi, totale pagato e fonti.`,
      `A ${cap.en} loan at ${n1(taeg).en}% APR over ${rate} payments: ${e2(f.rata).en} a month, credit cost ${e0(f.costo).en}. Interest, total paid and sources.`,
    ),
    inBreveLead: t(
      `Con ${cap.it} al TAEG (il costo totale del credito) del ${n1(taeg).it}% in ${rate} rate, paghi ${e2(f.rata).it} al mese.`,
      `For ${cap.en} at an APR (total cost of credit) of ${n1(taeg).en}% over ${rate} payments, you pay ${e2(f.rata).en} a month.`,
    ),
    inBrevePunti: [
      t(
        `Totale pagato ${e2(f.totale).it}. Costo del finanziamento ${e2(f.costo).it}.`,
        `Total paid ${e2(f.totale).en}. Cost of the loan ${e2(f.costo).en}.`,
      ),
      t(
        'Il TAEG del ' + n1(taeg).it + '% è un esempio: ogni offerta ha il suo. Controlla il preventivo.',
        `The ${n1(taeg).en}% APR is an example: each offer has its own. Check the offer.`,
      ),
    ],
    tabellaTitolo: t('Rata, totale e costo, passo per passo', 'Payment, total and cost, step by step'),
    colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
    righe: [
      r('Importo finanziato', 'Amount financed', 'La somma prestata', 'The amount lent', cap),
      r('TAEG annuo', 'Yearly APR', 'Tasso di esempio, scritto nel preventivo', 'Example rate, shown in the offer', t(`${n1(taeg).it}%`, `${n1(taeg).en}%`)),
      r('Numero di rate', 'Number of payments', 'Rate mensili', 'Monthly payments', t(`${rate} rate`, `${rate} payments`)),
      r('Spese iniziali', 'Upfront fees', 'Spese aggiunte al totale', 'Fees added to the total', e2(spese)),
      r('Rata mensile', 'Monthly payment', 'Importo × i ÷ (1 − (1 + i)^−n), con i = TAEG ÷ 12', 'Amount × i ÷ (1 − (1 + i)^−n), where i = APR ÷ 12', e2(f.rata)),
      r('Totale pagato', 'Total paid', 'Rata × numero rate più spese iniziali', 'Payment × number of payments plus upfront fees', e2(f.totale)),
      r('Costo del finanziamento', 'Cost of the loan', 'Totale pagato meno importo', 'Total paid minus amount', e2(f.costo)),
      r('Differenza con prezzo in contanti', 'Difference with cash price', 'Totale pagato meno prezzo in contanti', 'Total paid minus cash price', e2(f.diffContanti)),
    ],
    come: [
      t(
        'Usiamo la formula della rata del calcolatore con TAEG (il costo totale del credito) diviso 12 e tasso mensile.',
        'We use the calculator payment formula with APR (total cost of credit) divided by 12 as the monthly rate.',
      ),
      t(
        'Il TAEG e le spese sono valori di esempio. Il TAEG vero è scritto nel preventivo e include spese e costi obbligatori.',
        'The APR and fees are example values. The real APR is in the offer and includes mandatory fees and costs.',
      ),
      t(
        `Il costo del credito non è solo la differenza con il prezzo in contanti. Dati verificati al ${DATA_IT}.`,
        `The cost of credit is not only the gap with the cash price. Data checked on ${DATA_EN}.`,
      ),
      t(
        'Fonte ufficiale per il costo del credito: Banca d’Italia. Per il TAEG vero guarda il preventivo del venditore.',
        'Official source for the cost of credit: Banca d’Italia. For the real APR, check the seller’s offer.',
      ),
    ],
    nota: t(
      'Restano fuori assicurazioni facoltative, penali e costi che dipendono dal contratto. Il TAEG reale lo trovi nel modulo europeo di informazione sul credito.',
      'Optional insurance, penalties and contract-dependent costs are excluded. The real APR is in the European consumer credit information form.',
    ),
    faq: [
      {
        domanda: t(`Quanto costa un finanziamento da ${cap.it}?`, `How much does a ${cap.en} loan cost?`),
        risposta: t(
          `Con TAEG (il costo totale del credito) del ${n1(taeg).it}% in ${rate} rate, il costo è ${e2(f.costo).it} e il totale pagato ${e2(f.totale).it}.`,
          `At an APR (total cost of credit) of ${n1(taeg).en}% over ${rate} payments, the cost is ${e2(f.costo).en} and the total paid is ${e2(f.totale).en}.`,
        ),
      },
      {
        domanda: t('Come si calcola la rata di un finanziamento?', 'How is a loan payment calculated?'),
        risposta: t(
          'Con la formula della rata a tasso fisso: importo, tasso mensile e numero di rate. È la stessa del calcolatore.',
          'With the fixed-rate payment formula: amount, monthly rate and number of payments. It is the same as the calculator.',
        ),
      },
      {
        domanda: t('Posso estinguere prima il finanziamento?', 'Can I pay the loan off early?'),
        risposta: t(
          'Di norma sì. Chiedi al venditore se ci sono penali o costi di chiusura anticipata.',
          'Normally yes. Ask the seller if there are penalties or early-closure costs.',
        ),
      },
      {
        domanda: t('Il TAEG è uguale al TAN?', 'Is the APR the same as the TAN?'),
        risposta: t(
          'No. Il TAEG (il costo totale del credito) include spese e oneri. Il TAN è solo il tasso annuo nominale.',
          'No. The APR (total cost of credit) includes fees and charges. The TAN is only the annual nominal rate.',
        ),
      },
    ],
    link: [
      {
        href: t('/calcolatori/costo-finanziamento/', '/en/calcolatori/costo-finanziamento/'),
        testo: t('Calcolatore costo finanziamento', 'Loan cost calculator'),
        perche: t('Prova importo, TAEG e rate vere.', 'Try real amount, APR and payments.'),
      },
      {
        href: t('/scenari/conto-deposito-10000-12-mesi/', '/en/scenari/conto-deposito-10000-12-mesi/'),
        testo: t('Conto deposito 10.000 € per 12 mesi', 'Deposit account €10,000 for 12 months'),
        perche: t('Per confrontare un rendimento con un costo.', 'To compare a return with a cost.'),
      },
      {
        href: t('/calcolatori/spese-mensili/', '/en/calcolatori/spese-mensili/'),
        testo: t('Spese mensili', 'Monthly expenses'),
        perche: t('Per capire se la rata entra nel bilancio.', 'To see if the payment fits your budget.'),
      },
    ],
    fonti: [SO.credito, SO.tassi],
  };
}

export const fin1Scenario = finanziamentoScenario('costo-finanziamento-5000-24-rate', 5000, 8, 24, 0, 5000, fin1);
export const fin2Scenario = finanziamentoScenario('costo-finanziamento-10000-36-rate', 10000, 7, 36, 50, 10000, fin2);
