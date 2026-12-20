import type { Intent } from './intents-types';

export const INTENTS_PART2: Intent[] = [
  {
    id: 'mutuo',
    keywords: [
      'mutuo', 'rata', 'casa', 'interessi', 'tasso', 'surroga', 'fisso', 'variabile', 'durata', 'capitale', 'mortgage', 'payment', 'rate', 'interest', 'fixed', 'variable', 'surrogation', 'home loan',
    ],
    title: { it: 'Mutuo casa', en: 'Home mortgage' },
    reply: {
      it: `Per capire e gestire il mutuo (valori verificati il 16 dicembre 2026):

1. Calcola la rata con il calcolatore rata mutuo: inserisci capitale, tasso e durata. Verifica che la rata non superi il 30-35% del reddito netto mensile.
2. Tasso fisso: rata costante, prevedibile; tasso variabile: rata che segue l'Euribor, più rischioso ma a volte più basso.
3. Prima di firmare, confronta almeno 3 offerte: guarda TAEG (costo totale) non solo il tasso nominale.
4. Surroga gratuita: puoi trasferire il mutuo a un'altra banca senza costi (legge Bersani), se trovi condizioni migliori.
5. Ammortamento francese: all'inizio paghi più interessi e meno capitale; alla fine è il contrario. Gli estinti anticipati hanno penale solo su mutui vecchi (prima del 2007).
6. Se le rate diventano pesanti, valuta la rinegoziazione con la stessa banca o la surroga.

Calcolatore giusto: https://soldi-chiari.pages.dev/calcolatori/rata-mutuo/`,
      en: `To understand and manage a mortgage (values verified on 16 December 2026):

1. Calculate the payment with the mortgage calculator: enter principal, rate and duration. Check the payment does not exceed 30-35% of monthly net income.
2. Fixed rate: constant payment, predictable; variable rate: payment follows Euribor, riskier but sometimes lower.
3. Before signing, compare at least 3 offers: look at APR (total cost), not just the nominal rate.
4. Free surrogation: you can move the mortgage to another bank at no cost (Bersani law), if you find better terms.
5. French amortisation: at the start you pay more interest and less principal; at the end it is the opposite. Early repayment penalties apply only to old mortgages (before 2007).
6. If payments become heavy, consider renegotiating with the same bank or surrogation.

Right calculator: https://soldi-chiari.pages.dev/en/calcolatori/rata-mutuo/`,
    },
    links: {
      it: [
        { label: 'Calcolatore rata mutuo', href: '/calcolatori/rata-mutuo/' },
        { label: 'Surroga gratuita', href: '/trucchi/surroga-gratuita/' },
        { label: 'Trucchi mutuo', href: '/trucchi/' },
      ],
      en: [
        { label: 'Mortgage payment calculator', href: '/en/calcolatori/rata-mutuo/' },
        { label: 'Free surrogation', href: '/en/trucchi/' },
        { label: 'Tricks', href: '/en/trucchi/' },
      ],
    },
    plan: {
      it: '1. Calcola la rata massima sostenibile (30-35% del netto).\n2. Confronta 3 offerte sul TAEG.\n3. Scegli fisso o variabile consapevolmente.\n4. Valuta la surroga se trovi condizioni migliori.\n5. Controlla le penali di estinzione anticipata.',
      en: '1. Calculate the max sustainable payment (30-35% of net).\n2. Compare 3 offers on APR.\n3. Choose fixed or variable knowingly.\n4. Consider surrogation if better terms exist.\n5. Check early repayment penalties.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'conto-deposito',
    keywords: ['conto', 'deposito', 'risparmio', 'interessi', 'vincolato', 'liquidita', 'conto deposito', 'deposit account', 'savings account', 'interest', 'locked'],
    title: { it: 'Conto deposito', en: 'Deposit account' },
    reply: {
      it: `Per scegliere un conto deposito (valori verificati il 16 dicembre 2026):

1. Distingui conto corrente (pagamenti quotidiani) da conto deposito (soldi parcheggiati per guadagnare interessi).
2. Conto deposito libero: prelevi quando vuoi, tasso più basso. Vincolato: tasso più alto, ma i soldi sono bloccati per mesi.
3. Guarda il tasso lordo e netto (dopo ritenuta del 26% sugli interessi) e le spese (apertura, chiusura, bollo).
4. Verifica la copertura del Fondo Interbancario di Tutela dei Depositi: fino a 100.000 € per depositante per banca.
5. Confronta almeno 3 offerte sul TAEG/rendimento netto annuo.
6. Non mettere tutto in un solo conto: diversifica tra banche per restare sotto i 100.000 €.

Guide: https://soldi-chiari.pages.dev/risparmio/conti-e-carte-senza-costi/`,
      en: `To choose a deposit account (values verified on 16 December 2026):

1. Distinguish current account (daily payments) from deposit account (money parked to earn interest).
2. Free deposit account: withdraw anytime, lower rate. Locked: higher rate, but money is blocked for months.
3. Look at gross and net rate (after 26% withholding on interest) and fees (opening, closing, stamp duty).
4. Check Deposit Guarantee Scheme coverage: up to €100,000 per depositor per bank.
5. Compare at least 3 offers on net annual yield.
6. Do not put everything in one account: diversify across banks to stay under €100,000.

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
      it: '1. Scegli libero o vincolato.\n2. Confronta tasso netto e spese.\n3. Verifica la copertura FITD (100.000 €).\n4. Diversifica tra banche.\n5. Rinnova al tasso migliore alla scadenza.',
      en: '1. Choose free or locked.\n2. Compare net rate and fees.\n3. Check deposit guarantee (€100,000).\n4. Diversify across banks.\n5. Renew at the best rate at maturity.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'fondo-emergenza',
    keywords: ['fondo', 'emergenza', 'risparmio', 'liquidita', 'mesi', 'spese', 'imprevisti', 'emergency', 'fund', 'months', 'expenses', 'unexpected'],
    title: { it: 'Fondo di emergenza', en: 'Emergency fund' },
    reply: {
      it: `Per costruire un fondo di emergenza (valori verificati il 16 dicembre 2026):

1. Obiettivo: 3-6 mesi di spese fisse (affitto, bollette, spesa, trasporti). Se il lavoro è instabile, punta a 6-9 mesi.
2. Calcola le tue spese fisse mensili e moltiplica per 3 (minimo) o 6 (consigliato).
3. Tienilo separato dal conto corrente, su un conto deposito libero o un conto dedicato, per non spenderlo per errore.
4. Alimentalo con un versamento automatico il giorno dello stipendio: anche 50-100 € al mese bastano per iniziare.
5. Usalo solo per vere emergenze (perdita di lavoro, spesa sanitaria, rottura auto): non per vacanze o acquisti.
6. Dopo averlo usato, ricostruiscilo con priorità prima di altri risparmi.

Guide: https://soldi-chiari.pages.dev/risparmio/`,
      en: `To build an emergency fund (values verified on 16 December 2026):

1. Target: 3-6 months of fixed expenses (rent, bills, groceries, transport). If your job is unstable, aim for 6-9 months.
2. Calculate your monthly fixed expenses and multiply by 3 (minimum) or 6 (recommended).
3. Keep it separate from the current account, on a free deposit account or a dedicated account, so you do not spend it by mistake.
4. Feed it with an automatic transfer on payday: even €50-100 a month is enough to start.
5. Use it only for real emergencies (job loss, medical expense, car breakdown): not for holidays or purchases.
6. After using it, rebuild it with priority over other savings.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Risparmio', href: '/risparmio/' },
        { label: 'Conti e carte', href: '/risparmio/conti-e-carte-senza-costi/' },
        { label: 'Regola 50/30/20', href: '/risparmio/' },
      ],
      en: [
        { label: 'Saving', href: '/en/risparmio/' },
        { label: 'Accounts and cards', href: '/en/risparmio/' },
        { label: '50/30/20 rule', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Calcola le spese fisse mensili.\n2. Moltiplica per 3-6 mesi.\n3. Apri un conto separato.\n4. Imposta un versamento automatico.\n5. Usalo solo per emergenze.',
      en: '1. Calculate monthly fixed expenses.\n2. Multiply by 3-6 months.\n3. Open a separate account.\n4. Set an automatic transfer.\n5. Use it only for emergencies.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'regola-50-30-20',
    keywords: ['50', '30', '20', 'regola', 'budget', 'percentuale', 'bisogni', 'desideri', 'risparmio', 'rule', 'budgeting', 'needs', 'wants', 'savings'],
    title: { it: 'Regola 50/30/20', en: '50/30/20 rule' },
    reply: {
      it: `Per applicare la regola 50/30/20 (valori verificati il 16 dicembre 2026):

1. Prendi il reddito netto mensile (dopo tasse e contributi).
2. 50% per i bisogni: affitto/mutuo, bollette, spesa, trasporti, assicurazioni.
3. 30% per i desideri: ristoranti, hobby, abbonamenti, viaggi, shopping non essenziale.
4. 20% per il risparmio e il rimborso debiti: fondo emergenza, investimenti, estinzione carte.
5. Se i bisogni superano il 50%, hai un problema di costi fissi: riduci l'affitto, cambia fornitore, rinegozia.
6. Se non riesci a risparmiare il 20%, inizia dal 5-10% e aumenta ogni 3 mesi.
7. Ricalcola quando cambia il reddito o le spese fisse.

Guide: https://soldi-chiari.pages.dev/risparmio/`,
      en: `To apply the 50/30/20 rule (values verified on 16 December 2026):

1. Take your monthly net income (after taxes and contributions).
2. 50% for needs: rent/mortgage, bills, groceries, transport, insurance.
3. 30% for wants: restaurants, hobbies, subscriptions, travel, non-essential shopping.
4. 20% for saving and debt repayment: emergency fund, investments, card payoff.
5. If needs exceed 50%, you have a fixed-cost problem: reduce rent, switch supplier, renegotiate.
6. If you cannot save 20%, start with 5-10% and raise it every 3 months.
7. Recalculate when income or fixed expenses change.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Risparmio', href: '/risparmio/' },
        { label: 'Fondo emergenza', href: '/risparmio/' },
        { label: 'Conti e carte', href: '/risparmio/conti-e-carte-senza-costi/' },
      ],
      en: [
        { label: 'Saving', href: '/en/risparmio/' },
        { label: 'Emergency fund', href: '/en/risparmio/' },
        { label: 'Accounts and cards', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Calcola il netto mensile.\n2. Assegna 50% bisogni, 30% desideri, 20% risparmio.\n3. Se i bisogni superano il 50%, riduci i costi fissi.\n4. Automatizza il 20% di risparmio.\n5. Ricalcola ad ogni cambiamento.',
      en: '1. Calculate monthly net.\n2. Assign 50% needs, 30% wants, 20% saving.\n3. If needs exceed 50%, cut fixed costs.\n4. Automate the 20% saving.\n5. Recalculate on any change.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'risparmio-automatico',
    keywords: ['risparmio', 'automatico', 'automatic', 'versamento', 'giroconto', 'payday', 'stipendio', 'accantonamento', 'saving', 'automatic saving', 'transfer', 'payday'],
    title: { it: 'Risparmio automatico', en: 'Automatic saving' },
    reply: {
      it: `Per automatizzare il risparmio (valori verificati il 16 dicembre 2026):

1. Il giorno dello stipendio, fai partire un giroconto automatico verso un conto separato: "prima paga te stesso".
2. Parti da una cifra piccola (5-10% del netto) e aumentala ogni 3 mesi.
3. Usa un conto diverso da quello delle spese, per non vedere i soldi e non spenderli.
4. Se il saldo è altalenante, imposta il versamento dopo l'accredito ma con un piccolo ritardo (2-3 giorni).
5. Automatizza anche il fondo emergenza e gli obiettivi (vacanze, auto): conti separati o sottoconti.
6. Rivedi l'importo ad ogni aumento di stipendio o diminuzione di spese.

Guide: https://soldi-chiari.pages.dev/risparmio/`,
      en: `To automate saving (values verified on 16 December 2026):

1. On payday, set an automatic transfer to a separate account: "pay yourself first".
2. Start small (5-10% of net) and raise it every 3 months.
3. Use an account different from the spending one, so you do not see the money and do not spend it.
4. If the balance fluctuates, set the transfer after the credit but with a small delay (2-3 days).
5. Automate the emergency fund and goals (holidays, car) too: separate accounts or sub-accounts.
6. Review the amount at every pay rise or expense cut.

Guide: https://soldi-chiari.pages.dev/en/risparmio/`,
    },
    links: {
      it: [
        { label: 'Risparmio', href: '/risparmio/' },
        { label: 'Conti e carte', href: '/risparmio/conti-e-carte-senza-costi/' },
        { label: 'Fondo emergenza', href: '/risparmio/' },
      ],
      en: [
        { label: 'Saving', href: '/en/risparmio/' },
        { label: 'Accounts and cards', href: '/en/risparmio/' },
        { label: 'Emergency fund', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Imposta un giroconto automatico il giorno dello stipendio.\n2. Parti dal 5-10% del netto.\n3. Usa un conto separato.\n4. Aumenta ogni 3 mesi.\n5. Rivedi ad ogni cambiamento.',
      en: '1. Set an automatic transfer on payday.\n2. Start with 5-10% of net.\n3. Use a separate account.\n4. Raise every 3 months.\n5. Review on any change.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'stipendio-netto',
    keywords: ['stipendio', 'netto', 'lordo', 'ral', 'busta', 'paga', 'cedolino', 'irpef', 'contributi', 'net salary', 'gross', 'payslip', 'take home'],
    title: { it: 'Stipendio netto', en: 'Net salary' },
    reply: {
      it: `Per calcolare lo stipendio netto (valori verificati il 16 dicembre 2026):

1. Parti dalla RAL (retribuzione annua lorda) scritta nel contratto.
2. Sottrai i contributi INPS (circa il 9,19% per i dipendenti).
3. Applica l'IRPEF a scaglioni sul reddito imponibile (scaglioni aggiornati ogni anno: verifica sul sito).
4. Sottrai le addizionali regionali e comunali.
5. Aggiungi le detrazioni per lavoro dipendente e per familiari a carico.
6. Dividi per 12, 13 o 14 mensilità per il netto mensile; il netto annuo non cambia.
7. Usa il calcolatore stipendio netto per una stima voce per voce (scarto tipico 1-3%).

Calcolatore giusto: https://soldi-chiari.pages.dev/calcolatori/stipendio-netto/`,
      en: `To calculate net salary (values verified on 16 December 2026):

1. Start from the gross annual salary (RAL) in your contract.
2. Subtract INPS contributions (about 9.19% for employees).
3. Apply IRPEF brackets on taxable income (brackets updated yearly: check the site).
4. Subtract regional and municipal surcharges.
5. Add deductions for employment income and dependent family members.
6. Divide by 12, 13 or 14 monthly instalments for monthly net; yearly net does not change.
7. Use the net salary calculator for a line-by-line estimate (typical error 1-3%).

Right calculator: https://soldi-chiari.pages.dev/en/calcolatori/stipendio-netto/`,
    },
    links: {
      it: [
        { label: 'Calcolatore stipendio netto', href: '/calcolatori/stipendio-netto/' },
        { label: 'Busta paga', href: '/busta-paga/' },
        { label: 'Tasse e IRPEF', href: '/tasse/' },
      ],
      en: [
        { label: 'Net salary calculator', href: '/en/calcolatori/stipendio-netto/' },
        { label: 'Payslip', href: '/en/busta-paga/' },
        { label: 'Taxes and IRPEF', href: '/en/tasse/' },
      ],
    },
    plan: {
      it: '1. Prendi la RAL dal contratto.\n2. Sottrai contributi INPS.\n3. Applica IRPEF a scaglioni.\n4. Sottrai addizionali.\n5. Aggiungi detrazioni.\n6. Dividi per le mensilità.',
      en: '1. Take RAL from the contract.\n2. Subtract INPS contributions.\n3. Apply IRPEF brackets.\n4. Subtract surcharges.\n5. Add deductions.\n6. Divide by instalments.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'straordinari',
    keywords: ['straordinari', 'straordinario', 'overtime', 'ore', 'notturno', 'festivo', 'maggiorazione', 'extra hours', 'night', 'holiday', 'premium'],
    title: { it: 'Straordinari', en: 'Overtime' },
    reply: {
      it: `Per gestire gli straordinari (valori verificati il 16 dicembre 2026):

1. Lo straordinario si paga con maggiorazione sul salario orario: di norma +25% per le prime ore, +50% oltre, +100% nei festivi (verifica il tuo CCNL).
2. Controlla il contratto collettivo: i valori cambiano per settore e livello.
3. Gli straordinari devono essere autorizzati dal datore prima di essere fatti: se non autorizzati, possono non essere pagati.
4. In busta paga, la voce "straordinari" deve indicare ore e maggiorazione applicata.
5. Se non vengono pagati, scrivi al datore e, se non risolve, rivolgiti all'ispettorato del lavoro.
6. Attenzione: gli straordinari eccessivi possono essere un campanello d'allarme su carichi di lavoro.

Guide: https://soldi-chiari.pages.dev/busta-paga/`,
      en: `To manage overtime (values verified on 16 December 2026):

1. Overtime is paid with a premium on the hourly wage: usually +25% for the first hours, +50% beyond, +100% on holidays (check your collective agreement).
2. Check the collective agreement: values change by sector and level.
3. Overtime must be authorised by the employer before being done: if not authorised, it may not be paid.
4. On the payslip, the "overtime" item must show hours and premium applied.
5. If not paid, write to the employer and, if unresolved, contact the labour inspectorate.
6. Note: excessive overtime can be a warning sign about workload.

Guide: https://soldi-chiari.pages.dev/en/busta-paga/`,
    },
    links: {
      it: [
        { label: 'Busta paga', href: '/busta-paga/' },
        { label: 'Stipendio netto', href: '/calcolatori/stipendio-netto/' },
        { label: 'Tasse', href: '/tasse/' },
      ],
      en: [
        { label: 'Payslip', href: '/en/busta-paga/' },
        { label: 'Net salary', href: '/en/calcolatori/stipendio-netto/' },
        { label: 'Taxes', href: '/en/tasse/' },
      ],
    },
    plan: {
      it: '1. Verifica il CCNL per le maggiorazioni.\n2. Fai autorizzare gli straordinari prima.\n3. Controlla la voce in busta paga.\n4. Reclama se non pagati.',
      en: '1. Check the collective agreement for premiums.\n2. Get overtime authorised beforehand.\n3. Check the payslip item.\n4. Claim if unpaid.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'trucchi-sito',
    keywords: ['trucchi', 'trucco', 'segreti', 'nascosto', 'poco conosciuto', 'tricks', 'secrets', 'hidden', 'little known', 'tips'],
    title: { it: 'Trucchi del sito', en: 'Site tricks' },
    reply: {
      it: `I trucchi poco conosciuti di Soldi Chiari (valori verificati il 16 dicembre 2026):

1. Autolettura luce e gas: comunicando la lettura reale eviti i conguagli e le stime sbagliate.
2. Surroga gratuita del mutuo: puoi cambiare banca senza costi (legge Bersani) se trovi condizioni migliori.
3. Indennizzo automatico in bolletta: se il fornitore sbaglia, hai diritto a un indennizzo automatico.
4. Prezzo a scaffale vs cassa: il prezzo esposto deve essere rispettato; se alla cassa costa di più, hai diritto alla differenza.
5. Sconto volantino prezzo gonfiato: verifica che lo sconto sia reale confrontando il prezzo unitario.
6. Marca del supermercato = stabilimento del marchio famoso: spesso stesso produttore.
7. Tutti i trucchi sono nella sezione Trucchi, con fonte ufficiale.

Guide: https://soldi-chiari.pages.dev/trucchi/`,
      en: `Little-known tricks on Soldi Chiari (values verified on 16 December 2026):

1. Electricity and gas self-reading: reporting the real reading avoids settlements and wrong estimates.
2. Free mortgage surrogation: you can change bank at no cost (Bersani law) if you find better terms.
3. Automatic bill compensation: if the supplier makes a mistake, you are entitled to automatic compensation.
4. Shelf price vs till price: the displayed price must be honoured; if the till charges more, you are entitled to the difference.
5. Inflated flyer discount: check the discount is real by comparing the unit price.
6. Supermarket brand = famous brand's plant: often the same producer.
7. All tricks are in the Tricks section, with an official source.

Guide: https://soldi-chiari.pages.dev/en/trucchi/`,
    },
    links: {
      it: [
        { label: 'Trucchi', href: '/trucchi/' },
        { label: 'Autolettura', href: '/trucchi/autolettura-luce-gas/' },
        { label: 'Surroga gratuita', href: '/trucchi/surroga-gratuita/' },
      ],
      en: [
        { label: 'Tricks', href: '/en/trucchi/' },
        { label: 'Self-reading', href: '/en/trucchi/' },
        { label: 'Free surrogation', href: '/en/trucchi/' },
      ],
    },
    plan: {
      it: '1. Leggi la sezione Trucchi.\n2. Applica l’autolettura.\n3. Valuta la surroga del mutuo.\n4. Controlla prezzi a scaffale e cassa.\n5. Confronta marche e stabilimenti.',
      en: '1. Read the Tricks section.\n2. Apply self-reading.\n3. Consider mortgage surrogation.\n4. Check shelf vs till prices.\n5. Compare brands and plants.',
    },
    verificato: '16 dicembre 2026',
  },
];
