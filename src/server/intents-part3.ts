import type { Intent } from './intents-types';

export const INTENTS_PART3: Intent[] = [
  {
    id: 'autolettura',
    keywords: ['autolettura', 'lettura', 'contatore', 'stimata', 'comunicare', 'self reading', 'meter', 'reading', 'estimated'],
    title: { it: 'Autolettura contatore', en: 'Meter self-reading' },
    reply: {
      it: `Per fare l'autolettura del contatore (valori verificati il 16 dicembre 2026):

1. Trova il contatore: luce (ha il codice POD), gas (ha il PDR).
2. Leggi solo le cifre prima della virgola (i numeri neri o bianchi su fondo nero): ignora i decimali rossi.
3. Per il gas, la lettura è in metri cubi (mc); il fornitore la converte in Smc.
4. Comunica la lettura sul sito o sull'app del fornitore, o al numero verde, entro le date indicate in bolletta.
5. Fai l'autolettura quando la bolletta segna "stimata": eviti il conguaglio.
6. Conserva la conferma della comunicazione.

Guide: https://soldi-chiari.pages.dev/trucchi/autolettura-luce-gas/`,
      en: `To take a meter self-reading (values verified on 16 December 2026):

1. Find the meter: electricity (has POD code), gas (has PDR code).
2. Read only the digits before the comma (black or white on black): ignore the red decimals.
3. For gas, the reading is in cubic metres (mc); the supplier converts it to Smc.
4. Send the reading on the supplier's site or app, or by phone, within the dates on the bill.
5. Self-read when the bill says "estimated": you avoid settlements.
6. Keep the confirmation of the submission.

Guide: https://soldi-chiari.pages.dev/en/trucchi/autolettura-luce-gas/`,
    },
    links: {
      it: [
        { label: 'Autolettura luce e gas', href: '/trucchi/autolettura-luce-gas/' },
        { label: 'Bollette', href: '/bollette/' },
        { label: 'Calcolatore bolletta', href: '/calcolatori/bolletta/' },
      ],
      en: [
        { label: 'Self-reading', href: '/en/trucchi/' },
        { label: 'Bills', href: '/en/bollette/' },
        { label: 'Bill calculator', href: '/en/calcolatori/bolletta/' },
      ],
    },
    plan: {
      it: '1. Trova il contatore.\n2. Leggi le cifre prima della virgola.\n3. Comunica la lettura al fornitore.\n4. Conserva la conferma.',
      en: '1. Find the meter.\n2. Read digits before the comma.\n3. Send the reading to the supplier.\n4. Keep the confirmation.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'bonus-sociale',
    keywords: ['bonus', 'sociale', 'luce', 'gas', 'isee', 'sconto', 'agevolazione', 'social bonus', 'discount', 'benefit'],
    title: { it: 'Bonus sociale luce e gas', en: 'Social electricity and gas bonus' },
    reply: {
      it: `Per ottenere il bonus sociale luce e gas (valori verificati il 16 dicembre 2026):

1. Il bonus è automatico: se hai un ISEE sotto la soglia, l'ente (INPS/Comune) lo comunica al fornitore.
2. Soglia indicativa per il 2026: ISEE fino a circa 9.530 € (verifica sul sito dell'ARERA/INPS, cambia ogni anno).
3. Serve anche per famiglie numerose (4+ figli) con ISEE sotto circa 20.000 €.
4. Il bonus riduce le bollette di luce e gas per 12 mesi; poi si rinnova se l'ISEE resta sotto soglia.
5. Non devi fare domanda: basta avere l'ISEE aggiornato.
6. Se non ti è stato riconosciuto, verifica l'ISEE e contatta il fornitore o il Comune.

Guide: https://soldi-chiari.pages.dev/risparmio/bonus-sociale/`,
      en: `To get the social electricity and gas bonus (values verified on 16 December 2026):

1. The bonus is automatic: if your ISEE is below the threshold, the body (INPS/Municipality) notifies the supplier.
2. Indicative 2026 threshold: ISEE up to about €9,530 (check ARERA/INPS site, changes yearly).
3. It also applies to large families (4+ children) with ISEE below about €20,000.
4. The bonus reduces electricity and gas bills for 12 months; it renews if ISEE stays below threshold.
5. You do not apply: you just need an updated ISEE.
6. If not granted, check your ISEE and contact the supplier or Municipality.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Bonus sociale', href: '/risparmio/bonus-sociale/' },
        { label: 'Calcolatore ISEE', href: '/calcolatori/isee/' },
        { label: 'Risparmio', href: '/risparmio/' },
      ],
      en: [
        { label: 'Social bonus', href: '/en/risparmio/' },
        { label: 'ISEE calculator', href: '/en/calcolatori/isee/' },
        { label: 'Saving', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Fai l’ISEE aggiornato.\n2. Verifica la soglia.\n3. Il bonus è automatico.\n4. Controlla la bolletta.\n5. Rinnova ogni anno.',
      en: '1. File an updated ISEE.\n2. Check the threshold.\n3. The bonus is automatic.\n4. Check the bill.\n5. Renew every year.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'irpef-tasse',
    keywords: ['irpef', 'tasse', 'scaglioni', '730', 'precompilato', 'detrazioni', 'addizionali', 'tax', 'taxes', 'brackets', 'declaration', 'deductions'],
    title: { it: 'Tasse e IRPEF', en: 'Taxes and IRPEF' },
    reply: {
      it: `Per capire le tasse e l'IRPEF (valori verificati il 16 dicembre 2026):

1. L'IRPEF è progressiva a scaglioni: si paga di più solo sulla parte di reddito che supera ogni soglia.
2. Scaglioni 2026 (verifica sul sito dell'Agenzia delle Entrate, possono cambiare): fino a 28.000 € il 23%, da 28.001 a 50.000 il 35%, oltre 50.000 il 43%.
3. Dal reddito imponibile si sottraggono le detrazioni (lavoro dipendente, familiari a carico, spese mediche).
4. Si aggiungono le addizionali regionali e comunali (variano per territorio).
5. Il 730 precompilato è disponibile dal 30 aprile: controlla i dati, aggiungi le spese detraibili, invia entro il 30 settembre.
6. Usa il calcolatore o la guida per stimare l'IRPEF prima della dichiarazione.

Guide: https://soldi-chiari.pages.dev/tasse/come-si-calcola-irpef/`,
      en: `To understand taxes and IRPEF (values verified on 16 December 2026):

1. IRPEF is progressive by bracket: you pay more only on the part of income above each threshold.
2. 2026 brackets (check the Revenue Agency site, may change): up to €28,000 at 23%, €28,001 to €50,000 at 35%, above €50,000 at 43%.
3. Deductions are subtracted from taxable income (employment, dependants, medical expenses).
4. Regional and municipal surcharges are added (vary by area).
5. The pre-filled 730 is available from 30 April: check the data, add deductible expenses, file by 30 September.
6. Use the calculator or the guide to estimate IRPEF before filing.

Guide: https://soldi-chiari.pages.dev/en/tasse/come-si-calcola-irpef/`,
    },
    links: {
      it: [
        { label: 'Come si calcola l\'IRPEF', href: '/tasse/come-si-calcola-irpef/' },
        { label: 'Tasse', href: '/tasse/' },
        { label: 'Calcolatore stipendio netto', href: '/calcolatori/stipendio-netto/' },
      ],
      en: [
        { label: 'How IRPEF is calculated', href: '/en/tasse/come-si-calcola-irpef/' },
        { label: 'Taxes', href: '/en/tasse/' },
        { label: 'Net salary calculator', href: '/en/calcolatori/stipendio-netto/' },
      ],
    },
    plan: {
      it: '1. Calcola il reddito imponibile.\n2. Applica gli scaglioni IRPEF.\n3. Sottrai le detrazioni.\n4. Aggiungi le addizionali.\n5. Verifica con il 730 precompilato.',
      en: '1. Calculate taxable income.\n2. Apply IRPEF brackets.\n3. Subtract deductions.\n4. Add surcharges.\n5. Check with the pre-filled 730.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'busta-paga',
    keywords: ['busta', 'paga', 'cedolino', 'payslip', 'stipendio', 'voci', 'trattenute', 'contributi', 'payslip', 'salary slip'],
    title: { it: 'Busta paga', en: 'Payslip' },
    reply: {
      it: `Per leggere la busta paga (valori verificati il 16 dicembre 2026):

1. Parte alta: dati del lavoratore, periodo, CCNL applicato, livello.
2. Retribuzione lorda: stipendio base + straordinari + bonus + indennità.
3. Trattenute: contributi INPS (circa 9,19%), IRPEF, addizionali, fondo pensione (se aderisci).
4. Netto da pagare: ciò che arriva sul conto.
5. Controlla le voci che non riconosci: chiedi all'ufficio personale.
6. Verifica l'accantonamento TFR (circa 6,91% della retribuzione utile).
7. Conserva la busta paga: serve per ISEE, mutuo, disoccupazione.

Guide: https://soldi-chiari.pages.dev/busta-paga/come-leggerla/`,
      en: `To read a payslip (values verified on 16 December 2026):

1. Top: worker data, period, collective agreement applied, level.
2. Gross pay: base salary + overtime + bonuses + allowances.
3. Deductions: INPS contributions (about 9.19%), IRPEF, surcharges, pension fund (if you joined).
4. Net to pay: what reaches your bank account.
5. Check items you do not recognise: ask HR.
6. Verify TFR accrual (about 6.91% of useful pay).
7. Keep the payslip: needed for ISEE, mortgage, unemployment.

Guide: https://soldi-chiari.pages.dev/en/busta-paga/`,
    },
    links: {
      it: [
        { label: 'Come leggere la busta paga', href: '/busta-paga/come-leggerla/' },
        { label: 'TFR', href: '/busta-paga/tfr/' },
        { label: 'Fondo pensione', href: '/busta-paga/fondo-pensione/' },
      ],
      en: [
        { label: 'How to read a payslip', href: '/en/busta-paga/' },
        { label: 'TFR', href: '/en/busta-paga/tfr/' },
        { label: 'Pension fund', href: '/en/busta-paga/' },
      ],
    },
    plan: {
      it: '1. Leggi dati e periodo.\n2. Verifica la retribuzione lorda.\n3. Controlla le trattenute.\n4. Verifica il netto.\n5. Controlla TFR e voci sconosciute.',
      en: '1. Read data and period.\n2. Verify gross pay.\n3. Check deductions.\n4. Verify net pay.\n5. Check TFR and unknown items.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'fondo-pensione',
    keywords: ['fondo', 'pensione', 'complementare', 'pension fund', 'supplementary', 'tfr', 'adesione', 'contributo', 'employer'],
    title: { it: 'Fondo pensione complementare', en: 'Supplementary pension fund' },
    reply: {
      it: `Per valutare il fondo pensione complementare (valori verificati il 16 dicembre 2026):

1. Il fondo pensione integra la pensione pubblica: versi tu e/o il datore (che può versare il TFR).
2. Adesione: puoi aderire al fondo del tuo settore (negoziale) o a un fondo aperto.
3. Contributo del datore: spesso se versi tu, il datore aggiunge una quota (verifica il CCNL).
4. Vantaggio fiscale: i contributi sono deducibili dall'IRPEF fino a 5.164,57 €/anno.
5. Anticipo: puoi prelevare parte del capitale per spese importanti (casa, cure) con limiti.
6. Al pensionamento, puoi scegliere rendita (vita) o capitale (fino al 50%).
7. Confronta i costi (TER) e le performance storiche dei fondi.

Guide: https://soldi-chiari.pages.dev/busta-paga/fondo-pensione/`,
      en: `To assess a supplementary pension fund (values verified on 16 December 2026):

1. The pension fund tops up the state pension: you and/or the employer pay in (the employer may pay the TFR).
2. Joining: you can join your sector fund (negotiated) or an open fund.
3. Employer contribution: often if you pay in, the employer adds a share (check the collective agreement).
4. Tax benefit: contributions are deductible from IRPEF up to €5,164.57/year.
5. Advance: you can withdraw part of the capital for major expenses (home, care) within limits.
6. At retirement, you can choose an annuity (for life) or capital (up to 50%).
7. Compare costs (TER) and historical performance of funds.

Guide: https://soldi-chiari.pages.dev/en/busta-paga/`,
    },
    links: {
      it: [
        { label: 'Fondo pensione', href: '/busta-paga/fondo-pensione/' },
        { label: 'TFR', href: '/busta-paga/tfr/' },
        { label: 'Tasse', href: '/tasse/' },
      ],
      en: [
        { label: 'Pension fund', href: '/en/busta-paga/' },
        { label: 'TFR', href: '/en/busta-paga/tfr/' },
        { label: 'Taxes', href: '/en/tasse/' },
      ],
    },
    plan: {
      it: '1. Valuta se aderire al fondo di settore.\n2. Verifica il contributo del datore.\n3. Sfrutta la deducibilità (5.164,57 €).\n4. Confronta costi e performance.\n5. Decidi rendita o capitale al pensionamento.',
      en: '1. Consider joining the sector fund.\n2. Check the employer contribution.\n3. Use the deduction (€5,164.57).\n4. Compare costs and performance.\n5. Choose annuity or capital at retirement.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'conti-carte',
    keywords: ['conto', 'corrente', 'carta', 'carte', 'banca', 'costi', 'canone', 'spese', 'iban', 'account', 'card', 'bank', 'fees'],
    title: { it: 'Conti e carte senza costi', en: 'Fee-free accounts and cards' },
    reply: {
      it: `Per ridurre i costi di conto e carte (valori verificati il 16 dicembre 2026):

1. Controlla il canone annuo del conto corrente: molti conti online sono gratuiti.
2. Verifica i costi delle carte: canone, prelievi fuori rete, commissioni estero.
3. Attenzione al bollo: 34,20 €/anno se il saldo medio supera 5.000 € (esente per ISEE basso).
4. Confronta almeno 3 offerte su costi totali annui, non solo sul canone.
5. Se paghi un canone, chiedi la riduzione o cambia banca: il passaggio del conto è gratuito (portabilità).
6. Carte gratuite: molte banche offrono carte di debito gratuite con il conto.

Guide: https://soldi-chiari.pages.dev/risparmio/conti-e-carte-senza-costi/`,
      en: `To reduce account and card costs (values verified on 16 December 2026):

1. Check the annual fee of the current account: many online accounts are free.
2. Check card costs: annual fee, out-of-network withdrawals, foreign commissions.
3. Watch the stamp duty: €34.20/year if average balance exceeds €5,000 (exempt for low ISEE).
4. Compare at least 3 offers on total annual costs, not just the fee.
5. If you pay a fee, ask for a reduction or change bank: switching account is free (portability).
6. Free cards: many banks offer free debit cards with the account.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Conti e carte senza costi', href: '/risparmio/conti-e-carte-senza-costi/' },
        { label: 'Risparmio', href: '/risparmio/' },
        { label: 'Trucchi', href: '/trucchi/' },
      ],
      en: [
        { label: 'Fee-free accounts and cards', href: '/en/risparmio/' },
        { label: 'Saving', href: '/en/risparmio/' },
        { label: 'Tricks', href: '/en/trucchi/' },
      ],
    },
    plan: {
      it: '1. Controlla il canone annuo.\n2. Confronta 3 offerte.\n3. Verifica il bollo.\n4. Chiedi riduzione o cambia banca.',
      en: '1. Check the annual fee.\n2. Compare 3 offers.\n3. Check stamp duty.\n4. Ask for a reduction or switch bank.',
    },
    verificato: '16 dicembre 2026',
  },
];
