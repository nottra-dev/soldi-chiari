import { t, r, e0, e2, n0, n1, n2, pct1, SO, DATA_IT, DATA_EN, stipendio, mutuo, isee, bolletta, finanziamento, contoDeposito, irpefReddito, aumento, elettrodomestico, type ScenarioGrezzo } from './scenari-dati-base';

// --- Scenari ---

export const scenariStipendio = [30000, 35000, 40000, 50000].map((ral) => {
  const s = stipendio(ral);
  const slug = `stipendio-netto-${ral}`;
  return {
    slug,
    calcolatore: 'stipendio-netto',
    hrefCalcolatore: t(
      `/calcolatori/stipendio-netto/?ral=${ral}&mensilita=13&regione=lombardia&giorni=365&comunale=0.8&soglia=0&contratto=indeterminato`,
      `/en/calcolatori/stipendio-netto/?ral=${ral}&mensilita=13&regione=lombardia&giorni=365&comunale=0.8&soglia=0&contratto=indeterminato`,
    ),
    h1: t(
      `Stipendio netto ${e0(ral).it}: quanto arriva davvero`,
      `Net salary on ${e0(ral).en} gross: what actually arrives`,
    ),
    title: t(
      `Stipendio netto ${e0(ral).it} di RAL | Soldi Chiari`,
      `Net salary on ${e0(ral).en} gross | Soldi Chiari`,
    ),
    description: t(
      `Stipendio netto da ${e0(ral).it} di RAL in Lombardia: ${e0(s.netto).it} netti all’anno, ${e0(s.mensile).it} al mese su 13 mensilità. Contributi, IRPEF e addizionali passo per passo.`,
      `Net pay on ${e0(ral).en} gross in Lombardy, Italy: ${e0(s.netto).en} a year, ${e0(s.mensile).en} a month over 13 payments. Contributions, IRPEF and surcharges step by step.`,
    ),
    inBreveLead: t(
      `Con ${e0(ral).it} di RAL (retribuzione annua lorda) in Lombardia restano circa ${e0(s.netto).it} netti all’anno.`,
      `On ${e0(ral).en} gross a year (RAL, annual gross pay) in Lombardy, about ${e0(s.netto).en} stays net.`,
    ),
    inBrevePunti: [
      t(
        `Sono circa ${e0(s.mensile).it} al mese su 13 mensilità.`,
        `That is about ${e0(s.mensile).en} a month over 13 payments.`,
      ),
      t(
        `Lo Stato trattiene ${e2(s.contributi + s.netta + s.regionale + s.comunale).it} tra contributi, IRPEF (l’imposta sul reddito) e addizionali.`,
        `The State takes ${e2(s.contributi + s.netta + s.regionale + s.comunale).en} in contributions, IRPEF (income tax) and local surcharges.`,
      ),
    ],
    tabellaTitolo: t(`Dal lordo al netto, passo per passo`, `From gross to net, step by step`),
    colonne: {
      it: ['Voce', 'Come si ottiene', 'Risultato'],
      en: ['Item', 'How it is calculated', 'Result'],
    },
    righe: [
      r('Stipendio lordo annuo (RAL)', 'Annual gross salary (RAL)', 'Il lordo del contratto', 'Gross pay in the contract', e0(ral)),
      r('Contributi INPS', 'INPS contributions', 'RAL × 9,19%', 'RAL × 9.19%', e2(s.contributi)),
      r('Imponibile fiscale', 'Taxable income', 'RAL meno i contributi', 'RAL minus contributions', e0(s.imponibile)),
      r('IRPEF lorda', 'Gross IRPEF', '23% fino a 28.000 €, 33% fino a 50.000 €, 43% oltre', '23% up to €28,000, 33% up to €50,000, 43% above', e2(s.lorda)),
      r('Detrazioni', 'Tax credits', 'Lavoro dipendente, cuneo fiscale e 65 € se spettano', 'Employment credit, tax wedge bonus and €65 if due', e2(s.detrazioni)),
      r('IRPEF netta', 'Net IRPEF', 'IRPEF lorda meno detrazioni', 'Gross IRPEF minus tax credits', e2(s.netta)),
      r('Addizionale regionale', 'Regional surcharge', 'Aliquote Lombardia 2026 a scaglioni', 'Lombardy 2026 bracket rates', e2(s.regionale)),
      r('Addizionale comunale', 'Municipal surcharge', 'Imponibile × 0,8%', 'Taxable income × 0.8%', e2(s.comunale)),
      r('Netto annuo', 'Net per year', 'RAL meno contributi, IRPEF e addizionali', 'RAL minus contributions, IRPEF and surcharges', e0(s.netto)),
      r('Netto mensile (13 mensilità)', 'Net per month (13 payments)', 'Netto annuo ÷ 13', 'Net per year ÷ 13', e0(s.mensile)),
    ],
    come: [
      t(
        `Abbiamo usato ${e0(ral).it} di RAL, 13 mensilità, 365 giorni lavorati e residenza in Lombardia.`,
        `We used ${e0(ral).en} gross a year, 13 payments, 365 working days and tax residence in Lombardy.`,
      ),
      t(
        `Contributi INPS (l’Istituto per la pensione) al 9,19%. Poi IRPEF (l’imposta sul reddito) a scaglioni: 23%, 33% e 43%.`,
        `INPS (the pension institute) contributions at 9.19%. Then IRPEF (income tax) in brackets: 23%, 33% and 43%.`,
      ),
      t(
        `Togliamo le detrazioni da lavoro e aggiungiamo l’addizionale regionale e comunale allo 0,8%.`,
        `We subtract the employment tax credit and add the regional and municipal surcharge at 0.8%.`,
      ),
      t(
        `Aliquote e soglie sono ufficiali al ${DATA_IT}: Agenzia delle Entrate e legge 199/2025.`,
        `Rates and thresholds are official as of ${DATA_EN}: Agenzia delle Entrate and Law 199/2025.`,
      ),
    ],
    nota: t(
      'È una stima, non una busta paga. Il cedolino vero dipende da conguaglio, straordinari, premi e altre voci del contratto. La cifra si arrotonda all’euro, come nel calcolatore.',
      'This is an estimate, not a payslip. The real payslip depends on year-end adjustment, overtime, bonuses and other contract items. The figure is rounded to the euro, as in the calculator.',
    ),
    faq: [
      {
        domanda: t(
          `Quanto si prende netto con ${e0(ral).it} di RAL?`,
          `What is the net pay on ${e0(ral).en} gross a year?`,
        ),
        risposta: t(
          `Circa ${e0(s.netto).it} all’anno in Lombardia, cioè ${e0(s.mensile).it} al mese su 13 mensilità. La cifra cambia con regione, Comune e mensilità.`,
          `About ${e0(s.netto).en} a year in Lombardy, that is ${e0(s.mensile).en} a month over 13 payments. The figure changes with region, municipality and number of payments.`,
        ),
      },
      {
        domanda: t(
          `Quanto si paga di contributi con ${e0(ral).it}?`,
          `How much are contributions on ${e0(ral).en}?`,
        ),
        risposta: t(
          `Circa ${e2(s.contributi).it} all’anno. Sono il 9,19% del lordo e vanno all’INPS (l’Istituto per la pensione).`,
          `About ${e2(s.contributi).en} a year. They are 9.19% of gross pay and go to INPS (the pension institute).`,
        ),
      },
      {
        domanda: t(
          'Perché il netto cambia se cambio regione?',
          'Why does net pay change if I move region?',
        ),
        risposta: t(
          'L’addizionale regionale e comunale cambiano da luogo a luogo. Conta la residenza fiscale, non la sede del lavoro.',
          'Regional and municipal surcharges change from place to place. Tax residence counts, not the workplace.',
        ),
      },
      {
        domanda: t(
          'Il netto è uguale con 12, 13 o 14 mensilità?',
          'Is net pay the same with 12, 13 or 14 payments?',
        ),
        risposta: t(
          'Il netto annuo non cambia. Cambia la divisione in mensilità: con più mensilità l’importo di ogni mese è più basso.',
          'Yearly net pay does not change. The split changes: with more payments each month is smaller.',
        ),
      },
    ],
    link: [
      {
        href: t('/calcolatori/stipendio-netto/', '/en/calcolatori/stipendio-netto/'),
        testo: t('Rifai il conto con i tuoi dati', 'Redo the calculation with your data'),
        perche: t('Cambia RAL, regione e giorni lavorati.', 'Change gross pay, region and working days.'),
      },
      {
        href: t('/busta-paga/come-leggerla/', '/en/busta-paga/come-leggerla/'),
        testo: t('Come leggere la busta paga', 'How to read your payslip'),
        perche: t('Per riconoscere contributi e trattenute.', 'To recognise contributions and deductions.'),
      },
      {
        href: t('/tasse/come-si-calcola-irpef/', '/en/tasse/come-si-calcola-irpef/'),
        testo: t('Come si calcola l’IRPEF', 'How IRPEF is calculated'),
        perche: t('Gli scaglioni spiegati uno per uno.', 'The brackets explained one by one.'),
      },
    ],
    fonti: [SO.irpef, SO.legge, SO.tuir, SO.inps, SO.mefReg, SO.mefCom],
  } satisfies ScenarioGrezzo;
});

export const mutuoScenari = (importo: number, anni: number, tasso: number, slug: string): ScenarioGrezzo => {
  const m = mutuo(importo, anni, tasso);
  const e = e0(importo);
  const rate = anni * 12;
  return {
    slug,
    calcolatore: 'rata-mutuo',
    hrefCalcolatore: t(
      `/calcolatori/rata-mutuo/?importo=${importo}&anni=${anni}&tasso=${tasso}&tipo=fisso`,
      `/en/calcolatori/rata-mutuo/?importo=${importo}&anni=${anni}&tasso=${tasso}&tipo=fisso`,
    ),
    h1: t(
      `Mutuo da ${e.it} in ${anni} anni: quanto è la rata`,
      `A ${e.en} mortgage over ${anni} years: what is the monthly payment`,
    ),
    title: t(
      `Rata mutuo ${e.it} in ${anni} anni | Soldi Chiari`,
      `Mortgage ${e.en} over ${anni} years | Soldi Chiari`,
    ),
    description: t(
      `Rata del mutuo da ${e.it} in ${anni} anni al ${n1(tasso).it}%: ${e2(m.rata).it} al mese, ${e0(m.interessiTotali).it} di interessi e costo totale ${e0(m.costo).it}. Con formula e fonti.`,
      `Monthly payment on a ${e.en} mortgage over ${anni} years at ${n1(tasso).en}%: ${e2(m.rata).en} a month, ${e0(m.interessiTotali).en} interest and ${e0(m.costo).en} total cost. With formula and sources.`,
    ),
    inBreveLead: t(
      `Con ${e.it} in ${anni} anni al TAN (tasso annuo nominale) del ${n1(tasso).it}%, la rata è ${e2(m.rata).it} al mese.`,
      `For ${e.en} over ${anni} years at a TAN (annual nominal rate) of ${n1(tasso).en}%, the payment is ${e2(m.rata).en} a month.`,
    ),
    inBrevePunti: [
      t(
        `Interessi totali: ${e0(m.interessiTotali).it}. Costo totale del mutuo: ${e0(m.costo).it}.`,
        `Total interest: ${e0(m.interessiTotali).en}. Total mortgage cost: ${e0(m.costo).en}.`,
      ),
      t(
        `Sono ${rate} rate mensili. Il TAN non include spese, perizia, assicurazioni e notaio.`,
        `That is ${rate} monthly payments. The TAN does not include fees, survey, insurance or notary costs.`,
      ),
    ],
    tabellaTitolo: t('La rata e il costo, passo per passo', 'Payment and cost, step by step'),
    colonne: { it: ['Voce', 'Come si ottiene', 'Risultato'], en: ['Item', 'How it is calculated', 'Result'] },
    righe: [
      r('Importo del mutuo', 'Mortgage amount', 'La somma chiesta alla banca', 'The amount borrowed', e0(importo)),
      r('Durata', 'Term', `${anni} anni × 12 = ${rate} rate`, `${anni} years × 12 = ${rate} payments`, t(`${anni} anni`, `${anni} years`)),
      r('TAN', 'TAN', 'Tasso annuo nominale, fisso per tutto il mutuo', 'Annual nominal rate, fixed for the whole loan', t(`${n1(tasso).it}%`, `${n1(tasso).en}%`)),
      r('Rata mensile', 'Monthly payment', 'Importo × i ÷ (1 − (1 + i)^−n), con i = TAN ÷ 12', 'Amount × i ÷ (1 − (1 + i)^−n), where i = TAN ÷ 12', e2(m.rata)),
      r('Interessi totali', 'Total interest', 'Rata × numero rate meno importo', 'Payment × number of payments minus amount', e0(m.interessiTotali)),
      r('Costo totale del mutuo', 'Total mortgage cost', 'Importo più interessi totali', 'Amount plus total interest', e0(m.costo)),
      r('Rata netta, primo anno', 'Net payment, first year', 'Rata meno il 19% sugli interessi del primo anno (massimo 4.000 €)', 'Payment minus 19% of first-year interest (cap €4,000)', e2(m.rataNetta)),
    ],
    come: [
      t(
        `Usiamo la formula dell’ammortamento alla francese: rata costante per ${rate} mesi al ${n1(tasso).it}% annuo.`,
        `We use the French amortisation formula: fixed payment for ${rate} months at ${n1(tasso).en}% a year.`,
      ),
      t(
        `Il TAN (tasso annuo nominale) del ${n1(tasso).it}% è un valore di esempio. Ogni banca applica il suo tasso: controlla il preventivo.`,
        `The TAN (annual nominal rate) of ${n1(tasso).en}% is an example value. Each bank sets its own rate: check the offer.`,
      ),
      t(
        `La rata netta del primo anno vale solo per la prima casa, con IRPEF (l’imposta sul reddito) capiente.`,
        `The first-year net payment applies only to a main home, with enough IRPEF (income tax) to use the relief.`,
      ),
      t(
        `Spese, assicurazioni e imposte restano fuori. Il costo reale del credito è il TAEG (il costo totale del credito), scritto nel preventivo.`,
        `Fees, insurance and taxes are excluded. The real cost of credit is the APRC (total cost of credit), shown in the offer.`,
      ),
    ],
    nota: t(
      'La simulazione non è un’offerta e non conosce il tuo merito di credito. Per confrontare due banche guarda il TAEG (il costo totale del credito) e il preventivo europeo standardizzato.',
      'This simulation is not an offer and does not know your credit profile. To compare two banks, check the APRC (total cost of credit) and the European standardised offer.',
    ),
    faq: [
      {
        domanda: t(
          `Qual è la rata di un mutuo da ${e.it} in ${anni} anni?`,
          `What is the payment on a ${e.en} mortgage over ${anni} years?`,
        ),
        risposta: t(
          `Al ${n1(tasso).it}% di TAN (tasso annuo nominale) la rata è ${e2(m.rata).it} al mese. Con un tasso diverso, la rata cambia.`,
          `At a TAN (annual nominal rate) of ${n1(tasso).en}% the payment is ${e2(m.rata).en} a month. With a different rate, the payment changes.`,
        ),
      },
      {
        domanda: t(
          `Quanti interessi costa un mutuo da ${e.it} in ${anni} anni?`,
          `How much interest does a ${e.en} mortgage over ${anni} years cost?`,
        ),
        risposta: t(
          `Circa ${e0(m.interessiTotali).it} in ${anni} anni. Il costo totale, importo più interessi, è ${e0(m.costo).it}.`,
          `About ${e0(m.interessiTotali).en} over ${anni} years. The total cost, amount plus interest, is ${e0(m.costo).en}.`,
        ),
      },
      {
        domanda: t(
          'Conviene scegliere più anni o meno anni?',
          'Should I choose more years or fewer years?',
        ),
        risposta: t(
          'Più anni abbassano la rata ma alzano gli interessi totali. Meno anni fanno il contrario. Prova due durate nel calcolatore.',
          'More years lower the payment but raise total interest. Fewer years do the opposite. Try two terms in the calculator.',
        ),
      },
      {
        domanda: t(
          'La rata comprende tutte le spese del mutuo?',
          'Does the payment include all mortgage costs?',
        ),
        risposta: t(
          'No. Restano fuori istruttoria, perizia, assicurazioni, imposta sostitutiva e notaio. Per questo il TAEG (il costo totale del credito) è più alto.',
          'No. Arrangement fees, survey, insurance, substitute tax and notary costs are excluded. That is why the APRC (total cost of credit) is higher.',
        ),
      },
    ],
    link: [
      {
        href: t('/calcolatori/rata-mutuo/', '/en/calcolatori/rata-mutuo/'),
        testo: t('Rifai il conto con il tuo tasso', 'Redo the calculation with your rate'),
        perche: t('Cambia importo, anni e TAN (tasso annuo nominale).', 'Change amount, years and TAN (annual nominal rate).'),
      },
      {
        href: t('/trucchi/surroga-gratuita/', '/en/trucchi/surroga-gratuita/'),
        testo: t('La surroga è gratuita', 'Changing lender is free'),
        perche: t('Per passare a un’altra banca senza spese.', 'To move to another bank at no cost.'),
      },
      {
        href: t('/trucchi/rinegoziare-mutuo/', '/en/trucchi/rinegoziare-mutuo/'),
        testo: t('Rinegoziare il mutuo', 'Renegotiating your mortgage'),
        perche: t('Per chiedere condizioni nuove alla stessa banca.', 'To ask your bank for new terms.'),
      },
      {
        href: t('/trucchi/interessi-mutuo-detrazione/', '/en/trucchi/interessi-mutuo-detrazione/'),
        testo: t('Detrazione interessi mutuo', 'Mortgage interest relief'),
        perche: t('Per il 19% sugli interessi della prima casa.', 'For the 19% relief on main-home interest.'),
      },
    ],
    fonti: [SO.mutuo, SO.interessi, SO.tassi],
  };
};
