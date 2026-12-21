import type { Spiegazione } from './tipi';

export const spiegazioniSegreti: Record<string, Spiegazione> = {
  'evasione-fiscale-come-funziona': {
    dueRighe:
      'Evasione significa nascondere al Fisco redditi o operazioni che dovresti dichiarare. I meccanismi sono pochi e si ripetono: fatture false, contanti non dichiarati, lavoro in nero, società di comodo.',
    paroleSemplici: [
      'Evasione non è un errore di calcolo: è una scelta di nascondere. Il Fisco non sa cosa non gli dici, finché non incrocia i dati.',
      'Fatture false o gonfiate: si emettono fatture per operazioni che non esistono, per abbassare le tasse o per far uscire soldi dall’azienda.',
      'Contanti non dichiarati: si incassano soldi in contanti e non si dichiarano. Il contante riduce la tracciabilità, non la elimina.',
      'Lavoro in nero: si lavora senza contratto e senza contributi. Chi lo fa perde tutele e pensione; chi lo dà rischia sanzioni.',
      'Società di comodo: scatole vuote che emettono fatture senza fare nulla, per spostare profitti o evadere.',
      'Risparmio legale: usare detrazioni, deduzioni, agevolazioni previste dalla legge. La linea è netta: o usi le regole, o le aggiri.',
    ],
    glossario: [
      { termine: 'Evasione', spiegazione: 'Non dichiarare redditi o operazioni che la legge obbliga a dichiarare.' },
      { termine: 'Elusione', spiegazione: 'Usare schemi legali ma contro lo spirito della legge.' },
      { termine: 'Risparmio legale', spiegazione: 'Usare detrazioni, deduzioni e agevolazioni previste dalla legge.' },
      { termine: 'Società di comodo', spiegazione: 'Società che emette fatture senza fare attività reale.' },
    ],
    passi: [
      { titolo: 'Capire cos’è l’evasione', testo: 'Evasione è non dichiarare redditi o operazioni che la legge ti obbliga a dichiarare.' },
      { titolo: 'Riconoscere i quattro meccanismi', testo: 'Fatture false, contanti non dichiarati, lavoro in nero, società di comodo.' },
      { titolo: 'Distinguere da risparmio legale', testo: 'Risparmio legale usa le regole; evasione le aggira.' },
    ],
    controlli: [
      'Hai capito la differenza fra evasione, elusione e risparmio legale.',
      'Sai nominare i quattro meccanismi principali.',
      'Sai che il Fisco incrocia i dati nel tempo.',
    ],
    quantoCiVuole: [
      'Leggere questa guida: 3 minuti.',
      'Capire il meccanismo: una lettura attenta.',
    ],
    quandoNo: [
      'Se cerchi istruzioni per evadere: non le troverai qui.',
      'Se hai un caso personale complesso: rivolgiti a un professionista.',
    ],
    seSbagli: [
      { titolo: 'Confondi evasione con risparmio', testo: 'Rileggi la guida e fissa la differenza con gli esempi.' },
      { titolo: 'Pensi che piccoli importi non contano', testo: 'Ricorda: il Fisco incrocia nel tempo.' },
    ],
    faq: [
      { domanda: 'Cos’è l’evasione fiscale?', risposta: 'Non dichiarare redditi o operazioni che la legge obbliga a dichiarare.' },
      { domanda: 'È la stessa cosa del risparmio legale?', risposta: 'No. Il risparmio legale usa le regole; l’evasione le aggira.' },
      { domanda: 'Cosa succede se evado?', risposta: 'Sanzioni, interessi e, in alcuni casi, penale. Vedi la guida "Cosa rischi".' },
    ],
    professionista: [
      'Se hai un caso personale di controllo o accertamento.',
      'Se devi regolarizzare una posizione pregressa.',
    ],
  },
  'come-ti-beccano': {
    dueRighe:
      'Il Fisco non ti osserva direttamente: incrocia i dati. Redditometro, spesometro, ISA e pagamenti tracciati sono gli strumenti con cui confronta quello che dichiari con quello che spendi.',
    paroleSemplici: [
      'Il Fisco raccoglie dati da banche, datori di lavoro, clienti, fornitori, notai, PA. Incrocia tutto con la tua dichiarazione.',
      'Redditometro: confronta il reddito dichiarato con le spese (casa, auto, viaggi). Se spendi più di quanto dichiari, il Fisco presuppone redditi non dichiarati.',
      'ISA (Indici Sintetici di Affidabilità): valutano la coerenza dei ricavi dichiarati con quelli attesi per il tuo settore.',
      'Spesometro: registrava le operazioni tra privati (ora sostituito dalla fatturazione elettronica).',
      'Pagamenti tracciati: carta, bonifici, POS lasciano tracce. Il limite al contante (2.000 €) serve a rendere tracciabili le operazioni sopra soglia.',
    ],
    glossario: [
      { termine: 'Redditometro', spiegazione: 'Strumento che confronta reddito dichiarato e spese sostenute.' },
      { termine: 'ISA', spiegazione: 'Indici che valutano la coerenza dei ricavi dichiarati con quelli attesi per il settore.' },
      { termine: 'Spesometro', spiegazione: 'Registro delle operazioni tra privati, ora sostituito dalla fatturazione elettronica.' },
      { termine: 'Fatturazione elettronica', spiegazione: 'Sistema che invia le fatture al Fisco in tempo reale.' },
    ],
    passi: [
      { titolo: 'Capire l’incrocio dei dati', testo: 'Il Fisco raccoglie dati da molte fonti e li incrocia con la tua dichiarazione.' },
      { titolo: 'Conoscere il redditometro', testo: 'Confronta reddito dichiarato e spese.' },
      { titolo: 'Conoscere ISA e spesometro', testo: 'ISA valuta i ricavi; spesometro registrava le operazioni.' },
      { titolo: 'Capire i pagamenti tracciati', testo: 'Carta, bonifici, POS lasciano tracce.' },
    ],
    controlli: [
      'Sai che il Fisco incrocia dati di banche, datori, notai e PA.',
      'Conosci redditometro, ISA e spesometro.',
      'Sai che i pagamenti tracciati lasciano tracce.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Pensi che il Fisco non veda nulla', testo: 'Ricorda: i dati sono già incrociati.' },
    ],
    faq: [
      { domanda: 'Il Fisco mi controlla?', risposta: 'Il Fisco incrocia i dati. Se i numeri non tornano, scatta un controllo.' },
      { domanda: 'Cos’è il redditometro?', risposta: 'Confronta il reddito dichiarato con le spese sostenute.' },
      { domanda: 'Cosa sono gli ISA?', risposta: 'Indici che valutano la coerenza dei ricavi dichiarati con quelli attesi per il settore.' },
    ],
    professionista: ['Se hai ricevuto una comunicazione dall’Agenzia.'],
  },
  'cosa-rischi': {
    dueRighe:
      'L’evasione costa caro: sanzioni dal 90% al 180% dell’imposta evasa, più interessi e spese. In alcuni casi scatta anche il penale. Il tutto finisce in cartella.',
    paroleSemplici: [
      'Per omessa dichiarazione: sanzione dal 120% al 240% dell’imposta dovuta, minimo 250 €.',
      'Per infedele dichiarazione (dichiarazione falsa): sanzione dal 90% al 180% dell’imposta evasa.',
      'Si aggiungono gli interessi legali dal giorno in cui l’imposta andava pagata, più spese di notifica e riscossione.',
      'Il penale scatta per reati tributari: dichiarazione fraudolenta, omessa dichiarazione con soglie elevate, occultamento di documenti. Pene dalla multa alla reclusione.',
      'La cartella esattoriale è il documento con cui l’Agenzia chiede il pagamento. Contiene imposta, sanzioni, interessi. Scadenza: 60 giorni per pagare o opporsi.',
    ],
    glossario: [
      { termine: 'Sanzione amministrativa', spiegazione: 'Multa inflitta dall’Agenzia per violazione tributaria.' },
      { termine: 'Cartella esattoriale', spiegazione: 'Documento con cui l’Agenzia chiede il pagamento di imposta, sanzioni e interessi.' },
      { termine: 'Interessi legali', spiegazione: 'Interessi che si accumulano sulla somma dovuta.' },
      { termine: 'Reato tributario', spiegazione: 'Fatto punibile penalmente (frode, occultamento, ecc.).' },
    ],
    passi: [
      { titolo: 'Capire la sanzione amministrativa', testo: 'Omessa dichiarazione: 120%-240%. Infedele: 90%-180%.' },
      { titolo: 'Aggiungere interessi e spese', testo: 'Interessi legali + spese di notifica e riscossione.' },
      { titolo: 'Capire quando scatta il penale', testo: 'Per reati tributari specifici: frode, occultamento, ecc.' },
      { titolo: 'Capire la cartella', testo: 'Documento di pagamento con scadenza 60 giorni.' },
    ],
    controlli: [
      'Sai la forbice delle sanzioni (90%-180%, 120%-240%).',
      'Sai che gli interessi si accumulano.',
      'Sai che il penale scatta per reati specifici.',
      'Sai che la cartella ha 60 giorni di scadenza.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Pensi che la sanzione sia fissa', testo: 'Le sanzioni hanno una forbice. L’Agenzia decide in base alla gravità.' },
    ],
    faq: [
      { domanda: 'Quanto costa evadere?', risposta: 'Sanzioni dal 90% al 180% (o 120%-240%), più interessi e spese.' },
      { domanda: 'Quando scatta il penale?', risposta: 'Per reati tributari specifici: frode, occultamento, ecc.' },
      { domanda: 'Cos’è la cartella?', risposta: 'Il documento con cui l’Agenzia chiede il pagamento. Scadenza 60 giorni.' },
    ],
    professionista: ['Se hai ricevuto un avviso di accertamento o una cartella.'],
  },
  'evasione-elusione-risparmio-legale': {
    dueRighe:
      'Tre parole, tre cose diverse. Evasione è illegale. Elusione è legale ma contro lo spirito della legge. Risparmio legale è usare le regole a tuo favore. Un esempio per ognuna.',
    paroleSemplici: [
      'Evasione (esempio): un idraulico fa 10 lavori da 500 € (5.000 €) e non emette ricevuta. Nasconde 5.000 €. È illegale.',
      'Elusione (esempio): un professionista sposta la residenza in un Paese a bassa tassazione pur lavorando in Italia. Usa una regola legale per uno scopo contrario allo spirito della legge. Legale ma contestabile.',
      'Risparmio legale (esempio): una famiglia con due figli usa le detrazioni per figli, il mutuo, il bonus prima casa. Paga meno tasse usando le regole.',
      'La linea: evasione aggira, elusione usa legalmente ma contro lo spirito, risparmio legale usa le regole come previsto.',
    ],
    glossario: [
      { termine: 'Evasione', spiegazione: 'Illegale: nascondere redditi o operazioni.' },
      { termine: 'Elusione', spiegazione: 'Legale ma contro lo spirito della legge.' },
      { termine: 'Risparmio legale', spiegazione: 'Usare detrazioni, deduzioni, agevolazioni previste dalla legge.' },
      { termine: 'Clausola anti-elusione', spiegazione: 'Regola che blocca gli schemi elusivi.' },
    ],
    passi: [
      { titolo: 'Evasione: esempio', testo: 'Idraulico che non emette ricevuta per 5.000 €. Illegale.' },
      { titolo: 'Elusione: esempio', testo: 'Spostare residenza in paradiso fiscale pur lavorando in Italia. Legale ma contestabile.' },
      { titolo: 'Risparmio legale: esempio', testo: 'Usare detrazioni per figli, mutuo, prima casa. Legale.' },
    ],
    controlli: [
      'Sai distinguere evasione, elusione, risparmio legale.',
      'Hai un esempio per ognuna.',
      'Sai che le clausole anti-elusione esistono.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Pensi che elusione sia illegale', testo: 'L’elusione non è reato, ma può essere contestata.' },
    ],
    faq: [
      { domanda: 'Cos’è l’elusione?', risposta: 'Usare schemi legali ma contro lo spirito della legge.' },
      { domanda: 'Il risparmio legale è evasione?', risposta: 'No. Usare le detrazioni previste dalla legge è il tuo diritto.' },
      { domanda: 'Cosa sono le clausole anti-elusione?', risposta: 'Regole che bloccano gli schemi elusivi, anche se legali.' },
    ],
    professionista: ['Se hai dubbi su schemi fiscali complessi.'],
  },
  'come-i-ricchi-pagano-meno-tasse': {
    dueRighe:
      'Non è magia: è struttura. Holding, ammortamenti, plusvalenze, trust e residenza fiscale sono strumenti legali che chi ha capitali usa per ridurre le tasse. Li spieghiamo come funzionano.',
    paroleSemplici: [
      'Holding: società che controlla altre società. Permette di spostare profitti, usare deduzioni, gestire dividendi con tassazione agevolata (participation exemption).',
      'Ammortamenti: riducono il reddito imponibile di un’azienda.',
      'Plusvalenze: guadagni dalla vendita di beni, tassati con aliquote ridotte o differite.',
      'Trust: istituto giuridico che trasferisce la proprietà di beni a un trustee per beneficiari.',
      'Residenza fiscale: determina dove paghi le tasse. Spostarla in un Paese a bassa tassazione riduce il carico fiscale.',
      'Questi strumenti sono legali. Hanno costi e complessità: non convengono a tutti.',
    ],
    glossario: [
      { termine: 'Holding', spiegazione: 'Società che controlla altre società.' },
      { termine: 'Participation exemption', spiegazione: 'Regime che esenta in parte i dividendi e le plusvalenze da partecipazioni.' },
      { termine: 'Ammortamento', spiegazione: 'Costo che riduce il reddito imponibile di un’azienda.' },
      { termine: 'Plusvalenza', spiegazione: 'Guadagno dalla vendita di un bene.' },
      { termine: 'Trust', spiegazione: 'Istituto giuridico che trasferisce proprietà a un trustee per beneficiari.' },
      { termine: 'Residenza fiscale', spiegazione: 'Il luogo dove una persona o società paga le tasse.' },
    ],
    passi: [
      { titolo: 'Holding e società', testo: 'Holding controlla altre società, permette di spostare profitti e gestire dividendi con tassazione agevolata.' },
      { titolo: 'Ammortamenti e plusvalenze', testo: 'Ammortamenti riducono il reddito; plusvalenze tassate con aliquote ridotte o differite.' },
      { titolo: 'Trust e residenza fiscale', testo: 'Trust trasferisce proprietà; residenza fiscale determina dove paghi le tasse.' },
    ],
    controlli: [
      'Sai che holding, ammortamenti, plusvalenze, trust e residenza sono legali.',
      'Sai che hanno costi e complessità.',
      'Sai che non sono evasione.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Pensi che sia illegale', testo: 'Questi strumenti sono legali. Il problema è l’equità, non la legalità.' },
    ],
    faq: [
      { domanda: 'È legale pagare meno tasse così?', risposta: 'Sì, sono strumenti legali previsti dalla legge.' },
      { domanda: 'Perché non li usa tutti?', risposta: 'Hanno costi e complessità. Non convengono a tutti.' },
      { domanda: 'È evasione?', risposta: 'No. Pianificare le tasse usando le regole è legale.' },
    ],
    professionista: ['Se hai capitali e vuoi pianificare le tasse legalmente.'],
  },
  'panama-papers-paradise-papers': {
    dueRighe:
      'Panama Papers (2016) e Paradise Papers (2017) sono state due grandi fughe di documenti. Hanno mostrato come ricchi e potenti usavano società offshore per nascondere ricchezza e ridurre le tasse.',
    paroleSemplici: [
      'Panama Papers (2016): 11,5 milioni di documenti dello studio Mossack Fonseca (Panama). Migliaia di società offshore usate da politici, imprenditori, VIP per nascondere ricchezza.',
      'Paradise Papers (2017): 13,4 milioni di documenti dallo studio Appleby (Bermuda) e altri. Schemi simili: trust, società offshore, riduzione tasse per i più ricchi.',
      'Cosa è cambiato: più trasparenza, registri beneficiari effettivi, scambio automatico di informazioni (CRS). Ma le società offshore esistono ancora e sono legali in molti casi.',
    ],
    glossario: [
      { termine: 'Società offshore', spiegazione: 'Società registrata in un Paese a bassa tassazione o alta segretezza.' },
      { termine: 'Beneficiario effettivo', spiegazione: 'La persona fisica che controlla o beneficia di una società.' },
      { termine: 'CRS', spiegazione: 'Common Reporting Standard: scambio automatico di informazioni fiscali tra Paesi.' },
    ],
    passi: [
      { titolo: 'Panama Papers (2016)', testo: '11,5 milioni di documenti, migliaia di società offshore, scandalo globale.' },
      { titolo: 'Paradise Papers (2017)', testo: '13,4 milioni di documenti, schemi simili.' },
      { titolo: 'Cosa è cambiato dopo', testo: 'Più trasparenza, registri beneficiari, CRS. Ma le società offshore esistono ancora.' },
    ],
    controlli: [
      'Sai cosa sono stati i Panama Papers e i Paradise Papers.',
      'Sai cosa hanno scoperto.',
      'Sai cosa è cambiato dopo.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Pensi che fosse tutto illegale', testo: 'Molte operazioni erano legali. Lo scandalo era la trasparenza.' },
    ],
    faq: [
      { domanda: 'Cos’erano i Panama Papers?', risposta: 'Una fuga di 11,5 milioni di documenti che mostrava l’uso di società offshore.' },
      { domanda: 'Cos’erano i Paradise Papers?', risposta: 'Una fuga di 13,4 milioni di documenti con schemi simili.' },
      { domanda: 'Cosa è cambiato?', risposta: 'Più trasparenza e scambio di informazioni, ma le società offshore esistono ancora.' },
    ],
    professionista: ['Se hai interessi in società estere.'],
  },
  'lavoro-in-nero': {
    dueRighe:
      'Lavoro in nero significa lavorare senza contratto e senza versare contributi. Chi lo fa perde tutele e pensione. Chi lo dà rischia sanzioni pesanti e, in alcuni casi, il penale.',
    paroleSemplici: [
      'Chi lavora in nero: niente malattia, maternità, disoccupazione, pensione. Se ti fai male, nessun rimborso. Se il datore non ti paga, non hai prove.',
      'Chi dà lavoro in nero: sanzioni da 1.500 € a 9.000 € per lavoratore (D.Lgs. 81/2008, art. 3). In alcuni casi penale (intermediazione illecita di manodopera, art. 603-bis c.p.).',
      'Lavoro occasionale registrato è legale. Lavoro in nero è lavoro non registrato. La differenza è la registrazione, non l’importo.',
    ],
    glossario: [
      { termine: 'Lavoro in nero', spiegazione: 'Lavoro svolto senza contratto e senza contributi.' },
      { termine: 'Lavoro occasionale', spiegazione: 'Prestazione occasionale registrata, legale.' },
      { termine: 'Intermediazione illecita', spiegazione: 'Reato di sfruttamento del lavoro (art. 603-bis c.p.).' },
    ],
    passi: [
      { titolo: 'Cosa rischia chi lavora in nero', testo: 'Niente tutele, niente pensione, nessuna prova.' },
      { titolo: 'Cosa rischia chi dà lavoro in nero', testo: 'Sanzioni 1.500-9.000 € per lavoratore, in alcuni casi penale.' },
      { titolo: 'Differenza con lavoro occasionale', testo: 'Il lavoro occasionale registrato è legale.' },
    ],
    controlli: [
      'Sai cosa perde chi lavora in nero (tutele, pensione).',
      'Sai le sanzioni per chi dà lavoro in nero (1.500-9.000 €).',
      'Sai che il lavoro occasionale registrato è legale.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Pensi che sia un accordo privato', testo: 'Il lavoro in nero viola la legge. Non è un accordo fra privati.' },
    ],
    faq: [
      { domanda: 'Cos’è il lavoro in nero?', risposta: 'Lavoro svolto senza contratto e senza contributi.' },
      { domanda: 'Cosa rischia chi lo fa?', risposta: 'Niente tutele, niente pensione, nessuna prova.' },
      { domanda: 'Cosa rischia chi lo dà?', risposta: 'Sanzioni da 1.500 € a 9.000 € per lavoratore, in alcuni casi penale.' },
    ],
    professionista: ['Se ti capita di lavorare o dare lavoro in nero.'],
  },
  'accertamento-e-cartella': {
    dueRighe:
      'L’accertamento è un percorso con passi e scadenze precise. Dalla prima lettera alla cartella esattoriale: ogni passo ha un termine e un diritto di difesa.',
    paroleSemplici: [
      'Passo 1: la verifica. L’Agenzia avvia un controllo. Ti arriva una comunicazione con i dati che non tornano. Hai 30 giorni per rispondere.',
      'Passo 2: l’avviso di accertamento. Se il controllo conferma l’irregolarità, l’Agenzia emette l’avviso con imposta, sanzioni, interessi. Hai 60 giorni per impugnarlo.',
      'Passo 3: la cartella esattoriale. Se non paghi e non impugni, l’Agenzia affida la riscossione. Arriva la cartella con l’importo totale. Hai 60 giorni per pagare o opporre.',
      'Passo 4: la riscossione coattiva. Se non paghi, l’Agenzia può avviare fermo, ipoteca, pignoramento. Sono gli ultimi passi, evitabili se si interviene prima.',
    ],
    glossario: [
      { termine: 'Avviso di accertamento', spiegazione: 'Documento con cui l’Agenzia comunica l’irregolarità e l’imposta dovuta.' },
      { termine: 'Cartella esattoriale', spiegazione: 'Documento con cui l’Agenzia chiede il pagamento.' },
      { termine: 'Riscossione coattiva', spiegazione: 'Procedure di recupero forzato (fermo, ipoteca, pignoramento).' },
    ],
    passi: [
      { titolo: 'Passo 1: la verifica', testo: 'Controllo dell’Agenzia, comunicazione, 30 giorni per rispondere.' },
      { titolo: 'Passo 2: l’avviso di accertamento', testo: 'Irregolarità confermata, imposta + sanzioni + interessi, 60 giorni per impugnare.' },
      { titolo: 'Passo 3: la cartella esattoriale', testo: 'Riscossione, importo totale, 60 giorni per pagare o opporre.' },
      { titolo: 'Passo 4: la riscossione coattiva', testo: 'Fermo, ipoteca, pignoramento. Evitabili se si interviene prima.' },
    ],
    controlli: [
      'Sai le 4 fasi: verifica, avviso, cartella, riscossione.',
      'Sai le scadenze (30 giorni, 60 giorni, 60 giorni).',
      'Sai che conservare i documenti è fondamentale.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: ['Se cerchi istruzioni per evadere: non le troverai qui.'],
    seSbagli: [
      { titolo: 'Ignori la prima lettera', testo: 'La prima comunicazione è l’occasione per chiarire. Non rispondere fa presumere che hai torto.' },
    ],
    faq: [
      { domanda: 'Cos’è l’avviso di accertamento?', risposta: 'Il documento con cui l’Agenzia comunica l’irregolarità e l’imposta dovuta.' },
      { domanda: 'Cos’è la cartella?', risposta: 'Il documento con cui l’Agenzia chiede il pagamento. Scadenza 60 giorni.' },
      { domanda: 'Cosa succede se non pago?', risposta: 'Riscossione coattiva: fermo, ipoteca, pignoramento.' },
    ],
    professionista: ['Se hai ricevuto una comunicazione dall’Agenzia.'],
  },
  'condoni-e-rottamazioni': {
    dueRighe: 'Il condono non cancella il debito: lo rende pagabile a rate senza sanzioni e interessi. Le regole cambiano ad ogni legge di bilancio.',
    paroleSemplici: [
      'La rottamazione (definizione agevolata) ti permette di pagare le cartelle versando solo il capitale e le spese di notifica, senza sanzioni, interessi e aggio.',
      'La rottamazione quinquies (L. 199/2025) copre i carichi dal 2000 al 2023. Domanda entro il 30 aprile 2026, pagamento unico entro il 31 luglio 2026 o fino a 54 rate bimestrali in 9 anni, con interesse del 3% dal 1 agosto 2026.',
      'La rottamazione quater (L. 197/2022) copre i carichi dal 2000 al 30 giugno 2022, con massimo 18 rate e interesse del 2% dal 1 novembre 2023.',
      'Se non paghi una rata (o ne salti due, oppure l\'ultima), perdi il beneficio: i versamenti già fatti contano come acconto, ripartono i termini di prescrizione e riprendono i pignoramenti.',
      'Il saldo e stralcio (ISEE fino a 20.000 euro) era del 2018 e oggi è archiviato. I debiti decaduti rientrano nella quinquies.',
    ],
    glossario: [
      { termine: 'Rottamazione', spiegazione: 'Definizione agevolata che permette di pagare le cartelle senza sanzioni e interessi.' },
      { termine: 'Capitale', spiegazione: 'L\'importo principale del debito, senza sanzioni e interessi.' },
      { termine: 'Aggio', spiegazione: 'Commissione dell\'agente della riscossione.' },
      { termine: 'Decadenza', spiegazione: 'Perdita del beneficio per mancato pagamento.' },
    ],
    passi: [
      { titolo: 'Capire la rottamazione', testo: 'Paghi solo capitale e spese, senza sanzioni e interessi.' },
      { titolo: 'Conoscere la quinquies', testo: 'Carichi 2000-2023, domanda entro 30 aprile 2026, fino a 54 rate.' },
      { titolo: 'Conoscere la quater', testo: 'Carichi 2000-30 giugno 2022, massimo 18 rate.' },
      { titolo: 'Sapere cosa perdi', testo: 'Saltando due rate perdi il beneficio.' },
    ],
    controlli: [
      'Sai che la rottamazione paga solo capitale e spese.',
      'Conosci le scadenze 2026 della quinquies.',
      'Sai cosa perdi se salti due rate.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: [
      'Se cerchi istruzioni per non pagare: non le troverai qui.',
      'Se hai un caso personale complesso: rivolgiti a un professionista.',
    ],
    seSbagli: [
      { titolo: 'Confondi quater e quinquies', testo: 'Rileggi la guida e verifica quale si applica alla tua cartella.' },
      { titolo: 'Pensi che il condono cancelli il debito', testo: 'Ricorda: il capitale resta dovuto.' },
    ],
    faq: [
      { domanda: 'Il condono cancella il debito?', risposta: 'No. Rende il debito pagabile a rate, senza sanzioni e interessi. Il capitale resta dovuto.' },
      { domanda: 'Qual è la scadenza della rottamazione quinquies?', risposta: 'Domanda entro il 30 aprile 2026; pagamento unico entro il 31 luglio 2026 o rate fino al 2035.' },
      { domanda: 'Cosa succede se salto una rata?', risposta: 'Se salti due rate (anche non consecutive) o l\'ultima, perdi il beneficio e ripartono i pignoramenti.' },
      { domanda: 'Il saldo e stralcio esiste ancora?', risposta: 'No. Era del 2018 ed è archiviato. I debiti decaduti rientrano nella quinquies.' },
    ],
    professionista: ['Se hai ricevuto una comunicazione dall\'Agenzia.', 'Se devi regolarizzare una posizione pregressa.'],
  },
  'iva-e-scontrino': {
    dueRighe: 'L\'IVA è un\'imposta sul consumo che il commerciante riscuote e versa. Lo scontrino elettronico rende la riscossione tracciabile.',
    paroleSemplici: [
      'L\'aliquota ordinaria è il 22%. Le ridotte sono il 10% (gas, elettricità domestica, farmaci), il 5% (alcuni alimenti) e il 4% (pane, pasta, frutta, verdura).',
      'Il commerciante addebita l\'IVA al cliente, la versa allo Stato e detrae quella pagata ai fornitori. La differenza è il debito IVA.',
      'Dal 2021 lo scontrino cartaceo è sostituito dal documento commerciale, emesso con registratore telematico. I corrispettivi vengono memorizzati e trasmessi all\'Agenzia ogni giorno.',
      'Se paghi con carta e dai il codice lotteria, partecipi a estrazioni settimanali, mensili e annuali (fino a 5 milioni di euro).',
      'Le sanzioni 2026: omessa dichiarazione IVA 120% (75% se in ritardo), dichiarazione infedele 70%, mancata fattura 90% con minimo 500 euro.',
      'Nel carosello si creano società fittizie che emettono fatture false per IVA inesistente. La Guardia di Finanza ha scoperto casi da centinaia di milioni nel 2026.',
    ],
    glossario: [
      { termine: 'IVA', spiegazione: 'Imposta sul valore aggiunto, tassa sul consumo.' },
      { termine: 'Registratore telematico', spiegazione: 'Apparecchio che emette lo scontrino elettronico e trasmette i dati al Fisco.' },
      { termine: 'Reverse charge', spiegazione: 'Meccanismo per cui l\'IVA è versata dal cliente, non dal fornitore.' },
      { termine: 'Carosello', spiegazione: 'Frode IVA con società fittizie che emettono fatture false.' },
    ],
    passi: [
      { titolo: 'Conoscere le aliquote', testo: 'Ordinaria 22%, ridotte 10%, 5%, 4%.' },
      { titolo: 'Capire il meccanismo', testo: 'Il commerciante riscuote, versa e detrae.' },
      { titolo: 'Conoscere lo scontrino elettronico', testo: 'Documento commerciale con registratore telematico.' },
      { titolo: 'Capire la lotteria', testo: 'Codice lotteria e pagamento con carta.' },
      { titolo: 'Conoscere le sanzioni', testo: 'Omessa dichiarazione 120%, infedele 70%, mancata fattura 90%.' },
    ],
    controlli: [
      'Conosci le quattro aliquote IVA.',
      'Sai come funziona lo scontrino elettronico.',
      'Conosci le sanzioni principali del 2026.',
    ],
    quantoCiVuole: ['Leggere questa guida: 3 minuti.'],
    quandoNo: [
      'Se cerchi istruzioni per evadere l\'IVA: non le troverai qui.',
      'Se hai un caso personale complesso: rivolgiti a un professionista.',
    ],
    seSbagli: [
      { titolo: 'Pensi che l\'IVA sia un costo del commerciante', testo: 'Ricorda: l\'IVA è a carico del consumatore finale.' },
      { titolo: 'Credi che la lotteria sia automatica', testo: 'Devi mostrare il codice lotteria e pagare con carta.' },
    ],
    faq: [
      { domanda: 'Cos\'è l\'IVA?', risposta: 'Un\'imposta sul consumo che il commerciante riscuote dal cliente e versa allo Stato.' },
      { domanda: 'Quali sono le aliquote IVA in Italia?', risposta: 'Ordinaria 22%, ridotte 10%, 5% e 4%.' },
      { domanda: 'Come funziona la lotteria degli scontrini?', risposta: 'Paghi con carta, mostri il codice lotteria, partecipi a estrazioni fino a 5 milioni di euro.' },
      { domanda: 'Cosa succede se non emetto lo scontrino?', risposta: 'Sanzione del 70% dell\'imposta, minimo 300 euro.' },
    ],
    professionista: ['Se hai un\'attività e devi gestire l\'IVA.', 'Se hai ricevuto un avviso dall\'Agenzia.'],
  },
};
