import type { Intent } from './intents-types';

export const INTENTS_PART4: Intent[] = [
  {
    id: 'rateizzazione-multa',
    keywords: ['multa', 'verbale', 'rateizzazione', 'rate', 'sconto', '90 giorni', 'pagamento', 'fine', 'infrazione', 'installments', 'discount', 'ticket'],
    title: { it: 'Multa e rateizzazione', en: 'Fine and instalments' },
    reply: {
      it: `Per gestire una multa (valori verificati il 16 dicembre 2026):

1. Controlla la data di notifica: hai 60 giorni per pagare o ricorrere.
2. Pagamento entro 5 giorni dalla notifica: sconto del 30% (se previsto).
3. Se il verbale è notificato oltre 90 giorni dall'infrazione, è nullo (salvo eccezioni).
4. Rateizzazione: se l'importo è alto, puoi chiedere il pagamento a rate (di solito fino a 60 rate).
5. Ricorso: entro 60 giorni al prefetto o al giudice di pace, se ci sono errori formali o merito.
6. Verifica che i dati del verbale siano corretti (targa, luogo, data, ora).

Guide: https://soldi-chiari.pages.dev/trucchi/multa-vecchio-indirizzo/`,
      en: `To handle a fine (values verified on 16 December 2026):

1. Check the notification date: you have 60 days to pay or appeal.
2. Payment within 5 days of notification: 30% discount (if applicable).
3. If the notice is served more than 90 days after the offence, it is void (with exceptions).
4. Instalments: if the amount is high, you can request payment in instalments (usually up to 60).
5. Appeal: within 60 days to the prefect or justice of the peace, if there are formal or merit errors.
6. Check the notice data are correct (plate, place, date, time).

Guide: https://soldi-chiari.pages.dev/en/trucchi/`,
    },
    links: {
      it: [
        { label: 'Multa vecchio indirizzo', href: '/trucchi/multa-vecchio-indirizzo/' },
        { label: 'Rateizzare multa', href: '/trucchi/rateizzare-multa/' },
        { label: 'Trucchi', href: '/trucchi/' },
      ],
      en: [
        { label: 'Fine at old address', href: '/en/trucchi/' },
        { label: 'Instalments', href: '/en/trucchi/' },
        { label: 'Tricks', href: '/en/trucchi/' },
      ],
    },
    plan: {
      it: '1. Controlla la data di notifica.\n2. Valuta lo sconto 30% (5 giorni).\n3. Verifica il termine 90 giorni.\n4. Chiedi rateizzazione se necessario.\n5. Ricorri se ci sono errori.',
      en: '1. Check notification date.\n2. Consider the 30% discount (5 days).\n3. Verify the 90-day limit.\n4. Request instalments if needed.\n5. Appeal if there are errors.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'disdetta',
    keywords: ['disdetta', 'recesso', 'cancellazione', 'chiudere', 'cessazione', 'contratto', 'withdrawal', 'cancellation', 'terminate', 'close', 'contract'],
    title: { it: 'Disdetta e recesso', en: 'Cancellation and withdrawal' },
    reply: {
      it: `Per disdire o recedere da un contratto (valori verificati il 16 dicembre 2026):

1. Distingui cambio fornitore (firmi il nuovo contratto, il nuovo venditore recede per te) da cessazione (vuoi interrompere la fornitura).
2. Per cessare la fornitura: comunicazione scritta al venditore con dati della fornitura e lettura del contatore.
3. Diritto di ripensamento: 14 giorni per i contratti a distanza o fuori sede (30 giorni per visite non richieste a casa).
4. Per contratti a prezzo fisso e durata determinata, l'onere di recesso anticipato deve essere scritto e firmato a parte.
5. Per gli abbonamenti: verifica il preavviso (spesso 30 giorni) e la modalità (online, raccomandata).
6. Conserva sempre la conferma della disdetta con data.

Guide: https://soldi-chiari.pages.dev/bollette/disdetta-recesso-luce-gas/`,
      en: `To cancel or withdraw from a contract (values verified on 16 December 2026):

1. Distinguish switching supplier (you sign the new contract, the new seller cancels for you) from cessation (you want to stop the supply).
2. To cease supply: written notice to the seller with supply data and meter reading.
3. Cooling-off right: 14 days for distance or off-premises contracts (30 days for unsolicited home visits).
4. For fixed-price fixed-term contracts, the early-exit fee must be written and signed separately.
5. For subscriptions: check the notice period (often 30 days) and method (online, registered mail).
6. Always keep the cancellation confirmation with the date.

Guide: https://soldi-chiari.pages.dev/en/bollette/disdetta-recesso-luce-gas/`,
    },
    links: {
      it: [
        { label: 'Disdire luce e gas', href: '/bollette/disdetta-recesso-luce-gas/' },
        { label: 'Trucchi', href: '/trucchi/' },
        { label: 'Risparmio', href: '/risparmio/' },
      ],
      en: [
        { label: 'Cancel electricity and gas', href: '/en/bollette/disdetta-recesso-luce-gas/' },
        { label: 'Tricks', href: '/en/trucchi/' },
        { label: 'Saving', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Distingui cambio da cessazione.\n2. Manda comunicazione scritta.\n3. Usa il diritto di ripensamento (14/30 giorni).\n4. Verifica oneri di recesso.\n5. Conserva la conferma.',
      en: '1. Distinguish switch from cessation.\n2. Send written notice.\n3. Use the cooling-off right (14/30 days).\n4. Check exit fees.\n5. Keep the confirmation.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'conguaglio',
    keywords: ['conguaglio', 'saldo', 'acconto', 'conguaglio irpef', 'conguaglio bolletta', 'settlement', 'balance', 'advance'],
    title: { it: 'Conguaglio', en: 'Settlement' },
    reply: {
      it: `Per capire il conguaglio (valori verificati il 16 dicembre 2026):

1. Il conguaglio è il saldo tra quanto hai pagato (acconti/stime) e quanto dovresti pagare (consumo reale).
2. In bolletta: se hai pagato troppo (stima alta), ricevi un credito; se troppo poco, paghi la differenza.
3. In busta paga: il conguaglio IRPEF di dicembre riallinea le ritenute dell'anno con l'imposta vera.
4. Per evitarlo: fai autolettura e comunica il reddito corretto al datore.
5. Il conguaglio può essere a tuo favore o a tuo sfavore: controlla sempre il dettaglio.
6. Se è molto alto, chiedi la rateizzazione.

Guide: https://soldi-chiari.pages.dev/busta-paga/conguaglio-irpef-busta-paga/`,
      en: `To understand a settlement (values verified on 16 December 2026):

1. A settlement is the balance between what you paid (advances/estimates) and what you should pay (real consumption).
2. On a bill: if you overpaid (high estimate), you get a credit; if you underpaid, you pay the difference.
3. On a payslip: the December IRPEF settlement realigns the year's withholdings with the true tax.
4. To avoid it: take meter readings and report correct income to the employer.
5. A settlement can be in your favour or against you: always check the detail.
6. If it is very high, ask for instalments.

Guide: https://soldi-chiari.pages.dev/en/busta-paga/`,
    },
    links: {
      it: [
        { label: 'Conguaglio IRPEF', href: '/trucchi/conguaglio-irpef-busta-paga/' },
        { label: 'Busta paga', href: '/busta-paga/' },
        { label: 'Bollette', href: '/bollette/' },
      ],
      en: [
        { label: 'IRPEF settlement', href: '/en/trucchi/' },
        { label: 'Payslip', href: '/en/busta-paga/' },
        { label: 'Bills', href: '/en/bollette/' },
      ],
    },
    plan: {
      it: '1. Verifica il dettaglio del conguaglio.\n2. Controlla se è a tuo favore.\n3. Fai autolettura per evitare futuri conguagli.\n4. Chiedi rateizzazione se alto.',
      en: '1. Check the settlement detail.\n2. See if it is in your favour.\n3. Take meter readings to avoid future settlements.\n4. Ask for instalments if high.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'spese-detraibili',
    keywords: ['spese', 'detraibili', '730', 'detrazioni', 'mediche', 'ristrutturazione', 'bonus', 'fiscale', 'deducibili', 'deductible', 'expenses', 'medical', 'renovation'],
    title: { it: 'Spese detraibili nel 730', en: 'Deductible expenses in the 730' },
    reply: {
      it: `Per non perdere le spese detraibili (valori verificati il 16 dicembre 2026):

1. Conserva le ricevute: mediche, farmaci (con prescrizione), visite, dentisti.
2. Ristrutturazioni edilizie: detrazione del 50% (fino a 96.000 € per unità) in 10 anni.
3. Bonus mobili: detrazione del 50% per arredi (collegato a ristrutturazione).
4. Spese scolastiche: libri, mense, trasporti (con limiti).
5. Interessi sul mutuo prima casa: detrazione del 19%.
6. Assicurazioni vita/infortuni: detrazione del 19% (fino a 530 €).
7. Inseriscile nel 730 precompilato: molte sono già caricate, ma controlla.

Guide: https://soldi-chiari.pages.dev/tasse/spese-detraibili-730/`,
      en: `To not lose deductible expenses (values verified on 16 December 2026):

1. Keep receipts: medical, medicines (with prescription), visits, dentists.
2. Building renovations: 50% deduction (up to €96,000 per unit) over 10 years.
3. Furniture bonus: 50% deduction for furnishings (linked to renovation).
4. School expenses: books, canteens, transport (with limits).
5. First-home mortgage interest: 19% deduction.
6. Life/accident insurance: 19% deduction (up to €530).
7. Enter them in the pre-filled 730: many are already loaded, but check.

Guide: https://soldi-chiari.pages.dev/en/tasse/`,
    },
    links: {
      it: [
        { label: 'Spese detraibili 730', href: '/tasse/spese-detraibili-730/' },
        { label: 'Tasse', href: '/tasse/' },
        { label: 'Agevolazioni prima casa', href: '/tasse/agevolazioni-prima-casa/' },
      ],
      en: [
        { label: 'Deductible expenses 730', href: '/en/tasse/' },
        { label: 'Taxes', href: '/en/tasse/' },
        { label: 'First-home benefits', href: '/en/tasse/' },
      ],
    },
    plan: {
      it: '1. Conserva le ricevute.\n2. Inserisci le spese nel 730.\n3. Verifica le detrazioni applicate.\n4. Controlla il rimborso.',
      en: '1. Keep receipts.\n2. Enter expenses in the 730.\n3. Verify deductions applied.\n4. Check the refund.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'trasporti',
    keywords: ['trasporti', 'auto', 'benzina', 'carburante', 'trasporto', 'pubblico', 'abbonamento', 'fuel', 'petrol', 'gasoline', 'transport', 'car', 'public transport'],
    title: { it: 'Risparmiare sui trasporti', en: 'Saving on transport' },
    reply: {
      it: `Per spendere meno nei trasporti (valori verificati il 16 dicembre 2026):

1. Auto: confronta il costo totale (carburante + assicurazione + bollo + manutenzione + deprezzamento), non solo il carburante.
2. Guida economica: accelerazioni dolci, marce alte, velocità costante: risparmio del 10-15% di carburante.
3. Trasporto pubblico: l'abbonamento annuale costa meno di 12 mensili; verifica le agevolazioni per studenti/anziani.
4. Car sharing/pooling: per tragitti occasionali costa meno dell'auto propria.
5. Bici/monopattino per tragitti brevi: azzerano il costo.
6. Manutenzione: pressione pneumatici corretta e tagliandi regolari riducono i consumi.

Guide: https://soldi-chiari.pages.dev/risparmio/`,
      en: `To spend less on transport (values verified on 16 December 2026):

1. Car: compare total cost (fuel + insurance + road tax + maintenance + depreciation), not just fuel.
2. Eco-driving: gentle acceleration, high gears, constant speed: saves 10-15% fuel.
3. Public transport: annual pass costs less than 12 monthly ones; check concessions for students/elderly.
4. Car sharing/pooling: for occasional trips it costs less than owning a car.
5. Bike/scooter for short trips: zero cost.
6. Maintenance: correct tyre pressure and regular servicing reduce consumption.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Risparmio', href: '/risparmio/' },
        { label: 'Trucchi', href: '/trucchi/' },
        { label: 'Guide', href: '/guide/' },
      ],
      en: [
        { label: 'Saving', href: '/en/risparmio/' },
        { label: 'Tricks', href: '/en/trucchi/' },
        { label: 'Guides', href: '/en/guide/' },
      ],
    },
    plan: {
      it: '1. Calcola il costo totale dell\'auto.\n2. Guida in modo economico.\n3. Valuta il trasporto pubblico.\n4. Usa car sharing per tragitti occasionali.\n5. Fai manutenzione regolare.',
      en: '1. Calculate total car cost.\n2. Drive economically.\n3. Consider public transport.\n4. Use car sharing for occasional trips.\n5. Maintain regularly.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'certificazione-unica',
    keywords: ['cu', 'certificazione unica', 'cedolino annuale', 'sostituto', 'imposta', 'unique certification', 'annual'],
    title: { it: 'Certificazione Unica (CU)', en: 'Single tax certificate (CU)' },
    reply: {
      it: `Per usare la Certificazione Unica (valori verificati il 16 dicembre 2026):

1. La CU è il documento che il datore invia entro il 16 marzo con redditi e ritenute dell'anno precedente.
2. Serve per il 730: la maggior parte dei dati è già precompilata.
3. Controlla che i redditi e le ritenute corrispondano alle tue buste paga.
4. Se ci sono errori, chiedi la correzione al datore prima di inviare il 730.
5. Conservala: serve anche per ISEE e per verificare i contributi INPS.

Guide: https://soldi-chiari.pages.dev/busta-paga/certificazione-unica/`,
      en: `To use the Single Tax Certificate (values verified on 16 December 2026):

1. The CU is the document the employer sends by 16 March with income and withholdings of the previous year.
2. It is used for the 730: most data is pre-filled.
3. Check that income and withholdings match your payslips.
4. If there are errors, ask the employer to correct before filing the 730.
5. Keep it: it is also needed for ISEE and to verify INPS contributions.

Guide: https://soldi-chiari.pages.dev/en/busta-paga/`,
    },
    links: {
      it: [
        { label: 'Certificazione Unica', href: '/busta-paga/certificazione-unica/' },
        { label: 'Tasse', href: '/tasse/' },
        { label: 'Busta paga', href: '/busta-paga/' },
      ],
      en: [
        { label: 'Single tax certificate', href: '/en/busta-paga/' },
        { label: 'Taxes', href: '/en/tasse/' },
        { label: 'Payslip', href: '/en/busta-paga/' },
      ],
    },
    plan: {
      it: '1. Ricevi la CU entro il 16 marzo.\n2. Controlla i dati.\n3. Usala per il 730.\n4. Conservala.',
      en: '1. Receive the CU by 16 March.\n2. Check the data.\n3. Use it for the 730.\n4. Keep it.',
    },
    verificato: '16 dicembre 2026',
  },
];
