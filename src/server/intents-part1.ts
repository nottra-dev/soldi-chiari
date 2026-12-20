import type { Intent } from './intents-types';

export const INTENTS_PART1: Intent[] = [
  {
    id: 'bolletta-luce',
    keywords: [
      'bolletta', 'luce', 'elettricita', 'kwh', 'pod', 'consumo', 'consumi', 'bolletta luce', 'abbassare', 'abbasso', 'abbassare bolletta',
      'bill', 'electricity', 'electric', 'power', 'kwh', 'lower bill', 'reduce bill', 'light',
    ],
    title: { it: 'Bolletta della luce', en: 'Electricity bill' },
    reply: {
      it: `Per abbassare la bolletta della luce, parti da qui (valori verificati il 16 dicembre 2026):

1. Trova il tuo consumo annuo in kWh: è scritto nella bolletta, nel quadro di riepilogo o nell'area clienti del fornitore. Cerca il codice POD (inizia con IT) e il periodo.
2. Calcola il costo reale di un kWh: dividi il totale della bolletta per i kWh consumati. Esempio dalla guida: 250 kWh a 0,15 €/kWh costano 37,50 € di energia. Se la lettura è "stimata", fai l'autolettura.
3. Confronta almeno due offerte sul calcolatore bolletta: inserisci i tuoi kWh e vedi il costo annuo. Verifica se conviene la bioraria (due fasce) o la monoraria.
4. Controlla che non ci siano servizi extra non richiesti (assistenza, protezione elettrodomestici): puoi farli togliere.
5. Se il risparmio annuo è chiaro, cambia fornitore: firma il nuovo contratto e dai il mandato al nuovo venditore. Il passaggio dura circa 1-2 mesi, senza interruzione della fornitura.
6. Dopo il cambio, fai autolettura per chiudere bene la vecchia fornitura.

Calcolatore giusto: https://soldi-chiari.pages.dev/calcolatori/bolletta/`,
      en: `To lower your electricity bill, start here (values verified on 16 December 2026):

1. Find your yearly consumption in kWh: it is in the bill, in the summary box or in the supplier's customer area. Look for the POD code (starts with IT) and the period.
2. Calculate the real cost of one kWh: divide the bill total by the kWh consumed. Example from the guide: 250 kWh at €0.15/kWh cost €37.50 of energy. If the reading is "estimated", take your own reading.
3. Compare at least two offers on the bill calculator: enter your kWh and see the yearly cost. Check whether two-rate (two bands) or single-rate suits you.
4. Check for extra services you did not request (assistance, appliance protection): you can have them removed.
5. If the yearly saving is clear, switch supplier: sign the new contract and give the mandate to the new seller. The switch takes about 1-2 months, with no supply interruption.
6. After the switch, take a meter reading to close the old supply cleanly.

Right calculator: https://soldi-chiari.pages.dev/en/calcolatori/bolletta/`,
    },
    links: {
      it: [
        { label: 'Come leggere la bolletta della luce', href: '/bollette/come-leggere-bolletta-luce/' },
        { label: 'Calcolatore bolletta', href: '/calcolatori/bolletta/' },
        { label: 'Bioraria vs monoraria', href: '/calcolatori/bioraria-monoraria/' },
      ],
      en: [
        { label: 'How to read an electricity bill', href: '/en/bollette/come-leggere-bolletta-luce/' },
        { label: 'Bill calculator', href: '/en/calcolatori/bolletta/' },
        { label: 'Two-rate vs single-rate', href: '/en/calcolatori/bioraria-monoraria/' },
      ],
    },
    plan: {
      it: '1. Trova il consumo annuo in kWh e il POD in bolletta.\n2. Calcola il costo reale di un kWh.\n3. Confronta due offerte sul calcolatore bolletta.\n4. Togli i servizi extra non richiesti.\n5. Cambia fornitore se il risparmio annuo è chiaro.\n6. Fai autolettura dopo il cambio.',
      en: '1. Find yearly consumption in kWh and the POD on the bill.\n2. Calculate the real cost of one kWh.\n3. Compare two offers on the bill calculator.\n4. Remove extra services you did not request.\n5. Switch supplier if yearly saving is clear.\n6. Take a meter reading after the switch.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'bolletta-gas',
    keywords: [
      'gas', 'smc', 'bolletta gas', 'metano', 'riscaldamento', 'caldaia', 'gas naturale',
      'gas bill', 'cubic meters', 'heating', 'boiler',
    ],
    title: { it: 'Bolletta del gas', en: 'Gas bill' },
    reply: {
      it: `Per abbassare la bolletta del gas (valori verificati il 16 dicembre 2026):

1. Trova il consumo annuo in Smc (metri cubi standard): è nel quadro di riepilogo della bolletta o nell'area clienti. Cerca il codice PDR (inizia con un numero, 14 cifre).
2. Controlla la lettura: se è "stimata", fai l'autolettura e comunicala. Un consumo stimato troppo alto gonfia la bolletta.
3. Calcola il costo per Smc: totale bolletta diviso per gli Smc consumati. Confrontalo con la media del tuo territorio.
4. Regola la caldaia: temperatura dell'acqua a 50-55 °C, riscaldamento a 19-20 °C, manutenzione annuale. Ogni grado in meno fa risparmiare circa il 6-7%.
5. Confronta almeno due offerte sul calcolatore gas con i tuoi Smc annui.
6. Se cambi fornitore, firma il nuovo contratto e dai il mandato al nuovo venditore: il passaggio dura 1-2 mesi, senza interruzione.

Calcolatore giusto: https://soldi-chiari.pages.dev/calcolatori/gas/`,
      en: `To lower your gas bill (values verified on 16 December 2026):

1. Find your yearly consumption in Smc (standard cubic metres): it is in the bill summary box or in the customer area. Look for the PDR code (14 digits).
2. Check the reading: if it is "estimated", take your own reading and send it. An overestimated consumption inflates the bill.
3. Calculate the cost per Smc: bill total divided by Smc consumed. Compare it with the average for your area.
4. Tune the boiler: hot water at 50-55 °C, heating at 19-20 °C, yearly maintenance. Each degree less saves about 6-7%.
5. Compare at least two offers on the gas calculator with your yearly Smc.
6. If you switch supplier, sign the new contract and give the mandate to the new seller: the switch takes 1-2 months, with no supply interruption.

Right calculator: https://soldi-chiari.pages.dev/en/calcolatori/gas/`,
    },
    links: {
      it: [
        { label: 'Come leggere la bolletta del gas', href: '/bollette/' },
        { label: 'Calcolatore gas', href: '/calcolatori/gas/' },
        { label: 'Autolettura luce e gas', href: '/trucchi/autolettura-luce-gas/' },
      ],
      en: [
        { label: 'Gas bill guide', href: '/en/bollette/' },
        { label: 'Gas calculator', href: '/en/calcolatori/gas/' },
        { label: 'Self-reading meter', href: '/en/trucchi/autolettura-luce-gas/' },
      ],
    },
    plan: {
      it: '1. Trova il consumo annuo in Smc e il PDR.\n2. Verifica che la lettura non sia stimata.\n3. Calcola il costo per Smc.\n4. Regola la caldaia e fai manutenzione.\n5. Confronta offerte sul calcolatore gas.\n6. Cambia fornitore se conviene.',
      en: '1. Find yearly consumption in Smc and the PDR.\n2. Check the reading is not estimated.\n3. Calculate cost per Smc.\n4. Tune the boiler and service it.\n5. Compare offers on the gas calculator.\n6. Switch supplier if it saves money.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'cambio-fornitore',
    keywords: [
      'cambio', 'fornitore', 'switch', 'recesso', 'disdetta', 'passaggio', 'nuovo fornitore', 'mandato', 'switch supplier', 'change supplier',
    ],
    title: { it: 'Cambio fornitore luce e gas', en: 'Switching electricity and gas supplier' },
    reply: {
      it: `Per cambiare fornitore luce o gas senza sorprese (valori verificati il 16 dicembre 2026):

1. Prima di firmare, calcola il tuo consumo annuo reale (kWh o Smc) e il costo attuale per unità.
2. Confronta almeno due offerte sul calcolatore bolletta/gas con i tuoi numeri, non con quelli "standard" del fornitore.
3. Leggi la scheda sintetica: prezzo fisso o variabile, durata, oneri di recesso anticipato, servizi extra.
4. Se il nuovo contratto è a prezzo fisso e durata determinata, l'onere di recesso anticipato deve essere scritto e firmato a parte.
5. Firma il nuovo contratto: il nuovo venditore recede dal vecchio per te. Non mandare tu la disdetta, altrimenti rischi il doppio pagamento.
6. Il passaggio dura circa 1-2 mesi e non interrompe la fornitura. Al termine, fai autolettura per chiudere il vecchio contratto.
7. Conserva la conferma della data di passaggio.

Guide: https://soldi-chiari.pages.dev/bollette/disdetta-recesso-luce-gas/`,
      en: `To switch electricity or gas supplier without surprises (values verified on 16 December 2026):

1. Before signing, calculate your real yearly consumption (kWh or Smc) and your current cost per unit.
2. Compare at least two offers on the bill/gas calculator with your numbers, not the supplier's "standard" ones.
3. Read the summary sheet: fixed or variable price, duration, early-exit fees, extra services.
4. If the new contract is fixed price with fixed duration, the early-exit fee must be written and signed separately.
5. Sign the new contract: the new seller cancels the old one for you. Do not send the cancellation yourself, or you risk paying twice.
6. The switch takes about 1-2 months and does not interrupt supply. At the end, take a meter reading to close the old contract.
7. Keep the confirmation of the switch date.

Guide: https://soldi-chiari.pages.dev/en/bollette/disdetta-recesso-luce-gas/`,
    },
    links: {
      it: [
        { label: 'Disdire luce e gas', href: '/bollette/disdetta-recesso-luce-gas/' },
        { label: 'Calcolatore bolletta', href: '/calcolatori/bolletta/' },
        { label: 'Calcolatore gas', href: '/calcolatori/gas/' },
      ],
      en: [
        { label: 'Cancel electricity and gas', href: '/en/bollette/disdetta-recesso-luce-gas/' },
        { label: 'Bill calculator', href: '/en/calcolatori/bolletta/' },
        { label: 'Gas calculator', href: '/en/calcolatori/gas/' },
      ],
    },
    plan: {
      it: '1. Calcola consumo annuo reale.\n2. Confronta due offerte sul calcolatore.\n3. Leggi la scheda sintetica.\n4. Firma il nuovo contratto (mandato al nuovo venditore).\n5. Attendi 1-2 mesi, senza interruzione.\n6. Fai autolettura finale.',
      en: '1. Calculate real yearly consumption.\n2. Compare two offers on the calculator.\n3. Read the summary sheet.\n4. Sign the new contract (mandate to new seller).\n5. Wait 1-2 months, no interruption.\n6. Take a final meter reading.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'bioraria-monoraria',
    keywords: [
      'bioraria', 'monoraria', 'due fasce', 'f1', 'f2', 'f3', 'fascia', 'oraria', 'tariffa', 'sera', 'weekend',
      'two-rate', 'single-rate', 'bands', 'peak', 'off-peak', 'time-of-use',
    ],
    title: { it: 'Bioraria o monoraria', en: 'Two-rate or single-rate' },
    reply: {
      it: `Per scegliere tra bioraria e monoraria (valori verificati il 16 dicembre 2026):

1. La monoraria ha un unico prezzo a tutte le ore: conviene se consumi in modo regolare tutto il giorno.
2. La bioraria ha due prezzi: più alto nelle ore di punta (giorni feriali, ore centrali), più basso la sera, la notte e nei weekend.
3. Regola pratica: la bioraria conviene se almeno il 40-50% del consumo cade nelle ore fuori punta (sera/notte/weekend).
4. Guarda le tue abitudini: lavatrice, lavastoviglie, forno e auto elettrica conviene farli girare fuori punta.
5. Usa il calcolatore bioraria/monoraria inserendo i tuoi kWh per fascia: ti dice quale costa meno.
6. Se non hai i dati per fascia, parti dalla monoraria: è più semplice e prevedibile.

Calcolatore giusto: https://soldi-chiari.pages.dev/calcolatori/bioraria-monoraria/`,
      en: `To choose between two-rate and single-rate (values verified on 16 December 2026):

1. Single-rate has one price at all hours: it suits you if you consume steadily throughout the day.
2. Two-rate has two prices: higher at peak hours (weekdays, central hours), lower in the evening, at night and on weekends.
3. Rule of thumb: two-rate pays off if at least 40-50% of consumption falls in off-peak hours (evening/night/weekend).
4. Check your habits: run washing machine, dishwasher, oven and electric car off-peak.
5. Use the two-rate/single-rate calculator entering your kWh per band: it tells you which costs less.
6. If you do not have per-band data, start with single-rate: it is simpler and more predictable.

Right calculator: https://soldi-chiari.pages.dev/en/calcolatori/bioraria-monoraria/`,
    },
    links: {
      it: [
        { label: 'Calcolatore bioraria/monoraria', href: '/calcolatori/bioraria-monoraria/' },
        { label: 'Calcolatore bolletta', href: '/calcolatori/bolletta/' },
        { label: 'Come leggere la bolletta', href: '/bollette/come-leggere-bolletta-luce/' },
      ],
      en: [
        { label: 'Two-rate/single-rate calculator', href: '/en/calcolatori/bioraria-monoraria/' },
        { label: 'Bill calculator', href: '/en/calcolatori/bolletta/' },
        { label: 'How to read a bill', href: '/en/bollette/come-leggere-bolletta-luce/' },
      ],
    },
    plan: {
      it: '1. Stima la quota di consumo fuori punta.\n2. Se è sopra il 40-50%, valuta la bioraria.\n3. Sposta gli elettrodomestici fuori punta.\n4. Calcola con il calcolatore bioraria/monoraria.\n5. Scegli la tariffa più bassa.',
      en: '1. Estimate off-peak share of consumption.\n2. If above 40-50%, consider two-rate.\n3. Move appliances off-peak.\n4. Calculate with the two-rate/single-rate calculator.\n5. Pick the cheaper tariff.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'abbonamenti',
    keywords: [
      'abbonamenti', 'abbonamento', 'subscription', 'subscriptions', 'netflix', 'spotify', 'palestra', 'dimenticati', 'rinnovo', 'disdetta abbonamento', 'costi ricorrenti',
    ],
    title: { it: 'Abbonamenti dimenticati', en: 'Forgotten subscriptions' },
    reply: {
      it: `Per ripulire gli abbonamenti dimenticati (valori verificati il 16 dicembre 2026):

1. Scarica gli estratti conto degli ultimi 3 mesi di banca e carta.
2. Evidenzia ogni addebito ricorrente (mensile o annuale): streaming, palestra, app, software, riviste.
3. Per ognuno chiediti: lo uso davvero? Se no, disdici prima del rinnovo automatico.
4. Controlla le condizioni: molti servizi si disdicono online in 2 minuti; altri chiedono raccomandata o disdetta con preavviso (spesso 30 giorni).
5. Annota data di rinnovo e costo annuo: un abbonamento da 9,99 €/mese sono 119,88 €/anno.
6. Metti un promemoria 7 giorni prima del rinnovo per decidere con calma.
7. Dopo la pulizia, imposta un limite mensile per i nuovi abbonamenti.

Guide: https://soldi-chiari.pages.dev/risparmio/`,
      en: `To clean up forgotten subscriptions (values verified on 16 December 2026):

1. Download the last 3 months of bank and card statements.
2. Highlight every recurring charge (monthly or yearly): streaming, gym, apps, software, magazines.
3. For each ask: do I really use it? If not, cancel before the auto-renewal.
4. Check the terms: many services cancel online in 2 minutes; others require registered mail or notice (often 30 days).
5. Note the renewal date and yearly cost: a €9.99/month subscription is €119.88/year.
6. Set a reminder 7 days before renewal to decide calmly.
7. After the cleanup, set a monthly cap for new subscriptions.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Risparmio', href: '/risparmio/' },
        { label: 'Trucchi poco conosciuti', href: '/trucchi/' },
        { label: 'Guide', href: '/guide/' },
      ],
      en: [
        { label: 'Saving', href: '/en/risparmio/' },
        { label: 'Little-known tricks', href: '/en/trucchi/' },
        { label: 'Guides', href: '/en/guide/' },
      ],
    },
    plan: {
      it: '1. Scarica 3 mesi di estratti conto.\n2. Evidenzia gli addebiti ricorrenti.\n3. Disdici ciò che non usi.\n4. Annota rinnovi e costi annui.\n5. Imposta promemoria prima del rinnovo.',
      en: '1. Download 3 months of statements.\n2. Highlight recurring charges.\n3. Cancel what you do not use.\n4. Note renewals and yearly costs.\n5. Set reminders before renewal.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'spesa-alimentare',
    keywords: [
      'spesa', 'supermercato', 'alimentare', 'volantino', 'sconto', 'marca', 'stabilimento', 'scaffale', 'prezzo', 'carrello', 'groceries', 'supermarket', 'flyer', 'discount', 'brand', 'shelf', 'price', 'cart',
    ],
    title: { it: 'Spesa alimentare', en: 'Grocery shopping' },
    reply: {
      it: `Per spendere meno al supermercato (valori verificati il 16 dicembre 2026):

1. Fai la lista prima di entrare e comprala: riduce gli acquisti impulsivi del 20-30%.
2. Confronta il prezzo al kg/litro, non il prezzo del pacchetto: è l'unico numero confrontabile.
3. Controlla la marca dello stabilimento: spesso il prodotto a marchio del supermercato è fatto dallo stesso produttore del marchio famoso.
4. Guarda il prezzo a scaffale vs quello in volantino: il volantino può gonfiare il "prima" per far sembrare lo sconto maggiore.
5. Evita la corsia centrale: i prodotti più cari stanno all'altezza degli occhi; i più economici in alto o in basso.
6. Compra i prodotti di stagione e congela: costa meno e dura di più.
7. Fai la spesa a stomaco pieno e con tempo: riduce gli acquisti inutili.

Guide: https://soldi-chiari.pages.dev/risparmio/risparmiare-sulla-spesa/`,
      en: `To spend less at the supermarket (values verified on 16 December 2026):

1. Make a list before entering and stick to it: it cuts impulse buys by 20-30%.
2. Compare price per kg/litre, not per package: it is the only comparable number.
3. Check the plant brand: the supermarket's own brand is often made by the same producer as the famous brand.
4. Watch shelf price vs flyer price: the flyer may inflate the "before" price to make the discount look bigger.
5. Avoid the central aisle: the priciest products are at eye level; cheaper ones are high or low.
6. Buy seasonal products and freeze: cheaper and longer-lasting.
7. Shop on a full stomach and with time: fewer useless purchases.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Risparmiare sulla spesa', href: '/risparmio/risparmiare-sulla-spesa/' },
        { label: 'Trucchi poco conosciuti', href: '/trucchi/' },
        { label: 'Risparmio', href: '/risparmio/' },
      ],
      en: [
        { label: 'Save on groceries', href: '/en/risparmio/' },
        { label: 'Little-known tricks', href: '/en/trucchi/' },
        { label: 'Saving', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Fai la lista della spesa.\n2. Confronta il prezzo al kg/litro.\n3. Controlla la marca dello stabilimento.\n4. Evita gli acquisti impulsivi.\n5. Compra di stagione e congela.',
      en: '1. Make a shopping list.\n2. Compare price per kg/litre.\n3. Check the plant brand.\n4. Avoid impulse buys.\n5. Buy seasonal and freeze.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'tfr',
    keywords: [
      'tfr', 'trattamento', 'fine rapporto', 'liquidazione', 'severance', 'pension', 'fondo pensione', 'anticipo', 'tfr in busta paga',
    ],
    title: { it: 'TFR (trattamento di fine rapporto)', en: 'TFR (severance pay)' },
    reply: {
      it: `Per capire il TFR (valori verificati il 16 dicembre 2026):

1. Il TFR è una parte del tuo stipendio che il datore accantona ogni anno: circa il 6,91% della retribuzione utile.
2. Lo ricevi quando finisce il rapporto di lavoro, oppure puoi anticiparlo per spese importanti (casa, cure) con limiti.
3. Puoi destinarlo al fondo pensione complementare: in quel caso non lo ricevi in contanti ma va a integrare la pensione.
4. Il TFR rivalutato ogni anno con un tasso fisso più l'inflazione (circa 1,5% + 75% dell'inflazione).
5. Su di esso si applica una tassazione separata, in genere più bassa dell'IRPEF ordinaria.
6. Controlla il TFR nella busta paga: deve essere accantonato ogni mese.

Guide: https://soldi-chiari.pages.dev/busta-paga/tfr/`,
      en: `To understand TFR (values verified on 16 December 2026):

1. TFR is part of your salary that the employer sets aside each year: about 6.91% of useful pay.
2. You receive it when employment ends, or you can advance it for major expenses (home, care) within limits.
3. You can direct it to the supplementary pension fund: then you do not get it in cash but it boosts your pension.
4. TFR is revalued yearly at a fixed rate plus inflation (about 1.5% + 75% of inflation).
5. It is taxed separately, usually lower than ordinary IRPEF.
6. Check TFR on your payslip: it must be accrued every month.

Guide: https://soldi-chiari.pages.dev/en/busta-paga/tfr/`,
    },
    links: {
      it: [
        { label: 'TFR', href: '/busta-paga/tfr/' },
        { label: 'Fondo pensione', href: '/busta-paga/fondo-pensione/' },
        { label: 'Busta paga', href: '/busta-paga/' },
      ],
      en: [
        { label: 'TFR', href: '/en/busta-paga/tfr/' },
        { label: 'Pension fund', href: '/en/busta-paga/' },
        { label: 'Payslip', href: '/en/busta-paga/' },
      ],
    },
    plan: {
      it: '1. Verifica l’accantonamento mensile in busta paga.\n2. Decidi se destinarlo al fondo pensione.\n3. Calcola il valore accumulato.\n4. Valuta l’anticipo se serve.\n5. Controlla la tassazione separata.',
      en: '1. Check the monthly accrual on the payslip.\n2. Decide whether to direct it to the pension fund.\n3. Calculate the accumulated value.\n4. Consider an advance if needed.\n5. Check the separate taxation.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'isee',
    keywords: [
      'isee', 'indicatore', 'situazione economica', 'dsu', 'bonus sociale', 'agevolazioni', 'soglia', 'isee ordinario', 'isee corrente',
    ],
    title: { it: 'ISEE', en: 'ISEE' },
    reply: {
      it: `Per capire e usare l'ISEE (valori verificati il 16 dicembre 2026):

1. L'ISEE è l'indicatore della situazione economica equivalente: serve per accedere a bonus e agevolazioni (asili nido, bonus sociale luce/gas, mensa).
2. Si calcola con la DSU (Dichiarazione Sostitutiva Unica): redditi e patrimonio dell'anno precedente, divisi per la scala di equivalenza della famiglia.
3. ISEE corrente: se il reddito è calato di oltre il 25% rispetto all'anno precedente, puoi chiederlo per avere valori aggiornati.
4. L'ISEE ordinario vale fino al 15 gennaio dell'anno successivo; va rifatto ogni anno.
5. Il bonus sociale luce/gas si ottiene se l'ISEE è sotto la soglia (circa 9.530 € per il 2026, verificare sul sito INPS).
6. Calcola l'ISEE con il calcolatore del sito per una stima prima di fare la DSU vera.

Calcolatore giusto: https://soldi-chiari.pages.dev/calcolatori/isee/`,
      en: `To understand and use ISEE (values verified on 16 December 2026):

1. ISEE is the equivalent economic situation indicator: it unlocks benefits and concessions (nurseries, social electricity/gas bonus, school meals).
2. It is calculated with the DSU (Single Substitute Declaration): income and assets of the previous year, divided by the family equivalence scale.
3. Current ISEE: if income fell by more than 25% compared to the previous year, you can request it for updated values.
4. Ordinary ISEE is valid until 15 January of the following year; it must be redone every year.
5. The social electricity/gas bonus applies if ISEE is below the threshold (about €9,530 for 2026, check on the INPS site).
6. Estimate ISEE with the site calculator before filing the real DSU.

Right calculator: https://soldi-chiari.pages.dev/en/calcolatori/isee/`,
    },
    links: {
      it: [
        { label: 'Calcolatore ISEE', href: '/calcolatori/isee/' },
        { label: 'Bonus sociale', href: '/risparmio/bonus-sociale/' },
        { label: 'Risparmio', href: '/risparmio/' },
      ],
      en: [
        { label: 'ISEE calculator', href: '/en/calcolatori/isee/' },
        { label: 'Social bonus', href: '/en/risparmio/' },
        { label: 'Saving', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Raccogli redditi e patrimonio dell’anno precedente.\n2. Fai la DSU per l’ISEE ordinario.\n3. Se il reddito è calato >25%, chiedi l’ISEE corrente.\n4. Verifica le soglie per i bonus.\n5. Rifai l’ISEE ogni anno entro gennaio.',
      en: '1. Gather income and assets of the previous year.\n2. File the DSU for ordinary ISEE.\n3. If income fell >25%, request current ISEE.\n4. Check thresholds for benefits.\n5. Redo ISEE every year by January.',
    },
    verificato: '16 dicembre 2026',
  },
];
