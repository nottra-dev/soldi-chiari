import type { Spiegazione } from './tipi';

export const spiegazioniNuoveB: Record<string, Spiegazione> = {
  'fondo-pensione': {
    dueRighe:
      'Il fondo pensione è un risparmio per la pensione che puoi dedurre dal reddito. Nel 2026 il tetto annuo dei contributi deducibili è 5.300 €.',
    paroleSemplici: [
      'Il fondo pensione è una forma di previdenza complementare. Versi contributi durante il lavoro e li investi in un comparto. Alla pensione ricevi una rendita o, in alcuni casi, un capitale.',
      'I contributi versati al fondo si deducono dal reddito fino a 5.300 € all’anno dal 2026. Nel tetto entrano anche i contributi del datore di lavoro. La quota di TFR versata al fondo resta fuori.',
      'Esempio: hai un reddito imponibile di 25.000 € e versi 3.000 € al fondo. Il reddito imponibile scende a 22.000 €. Con l’aliquota IRPEF del 23%, il risparmio di imposta è di 690 €.',
      'I rendimenti del fondo sono tassati al 20%. Per i titoli di Stato e assimilati l’aliquota è del 12,5%. Le prestazioni pensionistiche sono tassate al 15%, ridotto fino al 9% con gli anni di partecipazione.',
    ],
    glossario: [
      {
        termine: 'Fondo pensione',
        spiegazione:
          'Una forma di previdenza complementare che investe i contributi per costruire una pensione aggiuntiva.',
      },
      {
        termine: 'TFR',
        spiegazione:
          'Il trattamento di fine rapporto, cioè la quota di stipendio che matura ogni anno per quando finisce il rapporto di lavoro.',
      },
      {
        termine: 'Deducibilità',
        spiegazione:
          'La possibilità di togliere i contributi dal reddito su cui si calcola l’imposta, entro un limite annuo.',
      },
      {
        termine: 'Comparto',
        spiegazione: 'Il gruppo di investimenti scelto dentro il fondo. Può essere più rischioso o più prudente.',
      },
      { termine: 'IRPEF', spiegazione: 'L’imposta sul reddito delle persone fisiche.' },
      {
        termine: 'Rendita',
        spiegazione: 'Una somma periodica pagata dal fondo dopo la pensione, al posto del capitale.',
      },
    ],
    passi: [
      {
        titolo: 'Controlla il tetto di 5.300 €',
        testo:
          'Dal 2026 puoi dedurre contributi fino a 5.300 € all’anno. Nel limite entrano i tuoi versamenti e quelli del datore. La quota di TFR non consuma il tetto.',
      },
      {
        titolo: 'Chiedi se il datore contribuisce',
        testo:
          'Se il contratto prevede un contributo aziendale, la tua quota può attivare quella del datore. Chiedi all’ufficio del personale l’importo e le condizioni. Fatti dare il regolamento del fondo.',
      },
      {
        titolo: 'Scegli il comparto e guarda i costi',
        testo:
          'Il comparto più rischioso può rendere di più, ma può perdere di più. I costi di gestione riducono il capitale finale. Confronta il comparto con il tuo orizzonte fino alla pensione.',
      },
      {
        titolo: 'Controlla busta paga e Certificazione Unica',
        testo:
          'Verifica che i contributi siano stati versati e che il TFR sia destinato come hai scelto. I contributi deducibili compaiono nella Certificazione Unica e nel 730.',
      },
      {
        titolo: 'Leggi l’estratto conto del fondo ogni anno',
        testo:
          'Controlla versamenti, rendimenti e costi. Se manca un versamento o il TFR non è arrivato, chiedi spiegazioni al fondo e all’ufficio del personale.',
      },
    ],
    controlli: [
      'Conosci il tetto di 5.300 € e la tua quota annua di contributi.',
      'Hai verificato se il contratto prevede un contributo del datore di lavoro.',
      'Hai controllato sulla Certificazione Unica i contributi versati.',
      'Hai letto costi e comparto nel documento annuale del fondo.',
    ],
    quantoCiVuole: [
      'La scelta del fondo richiede un confronto tra costi, comparto e contributo del datore. Prendi qualche giorno, non firmare di fretta.',
      'Con un reddito imponibile di 25.000 € e 3.000 € di versamenti, il reddito scende a 22.000 €. Il risparmio IRPEF è di 690 € al 23%, senza contare addizionali e altre detrazioni.',
      'Il risparmio fiscale arriva con la dichiarazione. Il capitale cresce nel tempo e si vede nell’estratto conto annuale del fondo.',
    ],
    quandoNo: [
      'Il fondo pensione è un investimento di lungo periodo. Se ti servono i soldi fra pochi anni, valuta altre soluzioni.',
      'Le regole su rendite e prestazioni possono cambiare. Leggi il contratto e le condizioni del fondo.',
      'Se il datore non versa un contributo aggiuntivo, il vantaggio dipende solo dalla deduzione e dai costi. Fai i conti.',
    ],
    seSbagli: [
      {
        titolo: 'Hai versato più del tetto di 5.300 €',
        testo:
          'La parte oltre il tetto non si deduce in quell’anno. Chiedi al fondo se puoi recuperarla nei limiti e con le condizioni previste.',
      },
      {
        titolo: 'Hai scelto un comparto troppo rischioso',
        testo:
          'Puoi cambiare comparto secondo le regole del fondo. Verifica i costi e le finestre per il passaggio. Scegli in base agli anni che mancano alla pensione.',
      },
      {
        titolo: 'Il TFR non è arrivato al fondo',
        testo:
          'Controlla la busta paga e chiedi all’ufficio del personale. Segnala il problema al fondo e conserva i documenti.',
      },
    ],
    tabella: {
      titolo: 'Fondo pensione: regole principali nel 2026',
      colonne: ['Voce', 'Regola nel 2026'],
      righe: [
        ['Contributi deducibili', 'Fino a 5.300 € all’anno, compresi quelli del datore di lavoro'],
        ['TFR versato al fondo', 'Non entra nel tetto di 5.300 € e si tassa alla prestazione'],
        ['Rendimenti', '20%, oppure 12,5% per titoli di Stato e assimilati'],
        ['Prestazione pensionistica', '15%, ridotto dello 0,30% per ogni anno oltre il 15°, fino al 9%'],
      ],
      nota: 'Limite di 5.300 € introdotto dalla legge 30 dicembre 2025, n. 199, articolo 1, comma 201, dal 2026. Altre regole: Ministero del Lavoro, Portale previdenza complementare, domande frequenti e pagina Come funziona e quanto costa.',
    },
    faq: [
      {
        domanda: 'Nel 2026 posso dedurre fino a 5.300 €?',
        risposta:
          'Sì. Il limite annuo dei contributi deducibili è 5.300 € dal periodo d’imposta 2026. Comprende i tuoi versamenti e quelli del datore di lavoro.',
      },
      {
        domanda: 'Cosa succede se verso più di 5.300 €?',
        risposta:
          'La parte oltre il tetto non si deduce in quell’anno. Puoi verificare con il fondo se esiste un plafond da recuperare negli anni successivi.',
      },
      {
        domanda: 'Il TFR versato al fondo si deduce?',
        risposta:
          'No. Il TFR non entra nel tetto di 5.300 € e non riduce il reddito. Viene tassato quando ricevi la prestazione.',
      },
      {
        domanda: 'Come vengono tassati i rendimenti?',
        risposta:
          'I rendimenti del fondo sono tassati al 20% ogni anno. Per i titoli di Stato e assimilati l’aliquota è del 12,5%.',
      },
      {
        domanda: 'Quanto pago di tasse quando vado in pensione?',
        risposta:
          'Le prestazioni del fondo pensione sono tassate al 15%. L’aliquota scende dello 0,30% per ogni anno di partecipazione oltre il quindicesimo, fino al 9%.',
      },
      {
        domanda: 'Conviene versare per avere il contributo del datore?',
        risposta:
          'Se il contratto lo prevede, la tua quota può attivare quella del datore. Controlla importo, condizioni e costi nel regolamento del fondo.',
      },
    ],
    professionista: [
      'Se il tuo reddito è alto e vuoi capire quanto conviene davvero il tetto di 5.300 €.',
      'Se hai cambiato lavoro o datore e non sai dove finisce il TFR.',
      'Se il fondo non risponde sui costi o sui versamenti mancanti.',
    ],
  },

  'errori-nei-contratti': {
    dueRighe:
      'Prima di firmare guarda prezzo totale, durata e clausole che cambiano le regole. Le clausole onerose devono avere una firma separata.',
    paroleSemplici: [
      'Un contratto tra professionista e consumatore non può sbilanciare i diritti in modo eccessivo. Le clausole che lo fanno si chiamano vessatorie. Alcune sono nulle anche se le hai firmate.',
      'La lista nera comprende le clausole che escludono la responsabilità per morte o danno alla persona. Comprende anche quelle che escludono le azioni del consumatore per inadempimento. Sono nulle sempre.',
      'Esempio: compri un divano a rate per 1.200 € in 12 rate da 110 €. Il totale pagato è 1.320 €, quindi il costo extra è 120 €. Il TAEG riassume questo costo in percentuale.',
      'Il TAN è il tasso nominale e non comprende tutte le spese. Il TAEG comprende interessi, spese e oneri del finanziamento. Per confrontare due offerte guarda sempre il TAEG.',
    ],
    glossario: [
      {
        termine: 'Clausola vessatoria',
        spiegazione: 'Una clausola che crea un forte squilibrio di diritti e obblighi a danno del consumatore.',
      },
      {
        termine: 'Nullità',
        spiegazione: 'La regola che rende una clausola senza effetto. Può colpire solo la clausola, non tutto il contratto.',
      },
      {
        termine: 'Firma separata',
        spiegazione: 'Una firma apposta solo per approvare una clausola onerosa, diversa dalla firma del contratto.',
      },
      {
        termine: 'TAEG',
        spiegazione: 'Il tasso annuo effettivo globale, che comprende tutti i costi del credito.',
      },
      {
        termine: 'TAN',
        spiegazione: 'Il tasso annuo nominale, che indica solo il tasso di interesse e non tutte le spese.',
      },
      {
        termine: 'AGCM',
        spiegazione:
          'L’Autorità garante della concorrenza e del mercato, che tutela i consumatori anche dalle clausole scorrette.',
      },
    ],
    passi: [
      {
        titolo: 'Calcola il costo totale',
        testo:
          'Somma canone, attivazione, assicurazione, spese e interessi. Se è un finanziamento, confronta il TAEG. Il TAN da solo non basta.',
      },
      {
        titolo: 'Leggi durata, rinnovo e recesso',
        testo:
          'Cerca per quanto tempo resti vincolato e come si rinnova. Controlla se il professionista può cambiare il contratto o recedere da solo. Queste clausole sono presunte vessatorie.',
      },
      {
        titolo: 'Cerca la firma separata',
        testo:
          'Le clausole onerose, come quelle che limitano la responsabilità o permettono al professionista di recedere, vanno approvate per iscritto con una firma apposita. Una firma unica in fondo al contratto non basta.',
      },
      {
        titolo: 'Verifica il diritto di recesso',
        testo:
          'Nei contratti a distanza o conclusi fuori dai negozi hai di norma 14 giorni per recedere. Il termine sale a 30 giorni per visite non richieste a casa o escursioni organizzate. Controlla come si comunica il recesso.',
      },
      {
        titolo: 'Chiedi la modifica di una clausola nulla',
        testo:
          'La nullità di una clausola vessatoria è parziale: colpisce la clausola, non tutto il contratto. Puoi chiedere al professionista di eliminarla. Se rifiuta, rivolgiti a un’associazione dei consumatori o all’AGCM.',
      },
    ],
    controlli: [
      'Hai letto prezzo totale, durata, rinnovo e penali.',
      'Hai cercato modifiche unilaterali, limiti di responsabilità e foro competente.',
      'Hai verificato che le clausole onerose abbiano una firma separata.',
      'Hai segnato la scadenza per l’eventuale recesso e conservi una copia del contratto.',
    ],
    quantoCiVuole: [
      'La lettura delle clausole importanti richiede una decina di minuti. Se non capisci una clausola, fermati e chiedi una copia.',
      'Il diritto di recesso dura di norma 14 giorni. Per visite non richieste a casa o escursioni organizzate sale a 30 giorni.',
      'Un finanziamento da 1.200 € in 12 rate da 110 € costa 120 € in più. Il TAEG mostra quanto pesa questo costo ogni anno.',
    ],
    quandoNo: [
      'Le clausole della lista nera sono nulle, ma la nullità non cancella le prestazioni già ricevute. Il resto del contratto può restare valido.',
      'Il recesso di 14 o 30 giorni non vale per tutti i contratti. Alcuni servizi e alcuni contratti a distanza hanno regole diverse.',
      'Non puoi eliminare da solo una clausola del contratto. Devi chiedere al professionista o rivolgerti a chi tutela i consumatori.',
    ],
    seSbagli: [
      {
        titolo: 'Hai firmato senza firma separata',
        testo:
          'Se la clausola onerosa non è stata approvata a parte, può non avere effetto. Fatti aiutare da un’associazione dei consumatori a contestarla.',
      },
      {
        titolo: 'Hai perso il termine per il recesso',
        testo:
          'Il ripensamento non è più possibile, salvo che il contratto preveda un recesso. Controlla comunque se ci sono clausole nulle o costi non trasparenti.',
      },
      {
        titolo: 'Ti hanno applicato una penalità sproporzionata',
        testo:
          'Chiedi il dettaglio scritto e contesta la clausola se crea uno squilibrio. Conserva il contratto e la documentazione dei pagamenti.',
      },
    ],
    tabella: {
      titolo: 'Errori frequenti e clausole da controllare',
      colonne: ['Cosa cercare', 'Perché conta', 'Cosa fare'],
      righe: [
        ['Modifica unilaterale del contratto', 'Il professionista può cambiare le condizioni senza il tuo consenso', 'Chiedi di eliminarla o non firmare'],
        ['Recesso solo per il professionista', 'Tu resti vincolato e lui può liberarsi', 'Verifica la firma separata e contesta la clausola'],
        ['Foro competente lontano da casa', 'Difenderti diventa più costoso', 'Chiedi il foro del tuo domicilio'],
        ['Costi e penali non chiari', 'Il prezzo totale può crescere dopo la firma', 'Chiedi il costo totale scritto e confronta il TAEG'],
      ],
      nota: 'Fonti: Ministero delle Imprese e del Made in Italy, Clausole vessatorie nei contratti tra professionista e consumatore, domande frequenti aggiornate al 13 novembre 2023. Ministero delle Imprese e del Made in Italy, Diritto di recesso, domande frequenti aggiornate all’11 dicembre 2026. Banca d’Italia, Il credito ai consumatori in parole semplici.',
    },
    faq: [
      {
        domanda: 'Una clausola vessatoria annulla tutto il contratto?',
        risposta:
          'No. La nullità è parziale: colpisce la clausola, non l’intero contratto. Il resto del contratto può restare valido.',
      },
      {
        domanda: 'Cosa succede se firmo senza firma separata?',
        risposta:
          'Le clausole onerose senza specifica approvazione scritta non hanno effetto. Il professionista non può usarle contro di te.',
      },
      {
        domanda: 'Quanti giorni ho per recedere?',
        risposta:
          'Di norma 14 giorni dalla firma o dalla consegna del bene. Il termine è di 30 giorni per contratti conclusi dopo una visita non richiesta a casa o durante un’escursione organizzata.',
      },
      {
        domanda: 'Cosa è il TAEG?',
        risposta:
          'È il costo totale del finanziamento in percentuale, comprensivo di interessi e spese. Serve a confrontare due offerte di credito.',
      },
      {
        domanda: 'Posso segnalare una clausola scorretta?',
        risposta:
          'Sì. Puoi rivolgerti a un’associazione dei consumatori o segnalare il caso all’AGCM. Conserva il contratto e la pubblicità dell’offerta.',
      },
    ],
    professionista: [
      'Se il contratto contiene clausole che non capisci su costi, recesso o responsabilità.',
      'Se il professionista rifiuta di darti copia del contratto o di eliminare una clausola nulla.',
      'Se la controversia è già nata e l’importo è rilevante.',
    ],
  },

  'agevolazioni-prima-casa': {
    dueRighe:
      'Con i requisiti prima casa, l’imposta di registro scende al 2% del valore catastale. Per l’acquisto da un’impresa con IVA si paga il 4% di IVA.',
    paroleSemplici: [
      'La prima casa è l’abitazione dove hai la residenza o dove la trasferirai. I benefici fiscali riducono le imposte sull’acquisto. Non sono un finanziamento e non coprono il prezzo della casa.',
      'Da un privato paghi l’imposta di registro sul valore catastale. L’aliquota agevolata è del 2% invece del 9%. Le imposte ipotecaria e catastale sono in misura fissa.',
      'Esempio: compri da un privato una casa con valore catastale di 100.000 €. L’imposta di registro è il 2%, cioè 2.000 €. Aggiungi 50 € di ipotecaria e 50 € di catastale. Il totale è 2.100 €, senza le spese del notaio.',
      'Da un’impresa con IVA paghi il 4% di IVA sul prezzo e tre imposte fisse da 200 €. Esempio: su un prezzo di 100.000 € l’IVA è 4.000 € e il totale è 4.600 €.',
      'Le agevolazioni under 36 non risultano attive per gli atti del 2026 nelle pagine aggiornate dell’Agenzia. Prima di contare su uno sconto, verifica con il notaio e controlla eventuali nuove norme.',
    ],
    glossario: [
      {
        termine: 'Valore catastale',
        spiegazione:
          'Il valore dell’immobile calcolato con la rendita catastale e i moltiplicatori. Serve per l’imposta di registro.',
      },
      {
        termine: 'Imposta di registro',
        spiegazione: 'L’imposta principale sull’acquisto quando il venditore non applica l’IVA.',
      },
      {
        termine: 'IVA',
        spiegazione: 'L’imposta sul valore aggiunto. Si paga sull’acquisto da un’impresa che vende con IVA.',
      },
      {
        termine: 'Pertinenza',
        spiegazione:
          'Un immobile legato alla casa, come un box o una cantina. Può avere le stesse agevolazioni se rientra nelle categorie ammesse.',
      },
      {
        termine: 'Categoria catastale',
        spiegazione:
          'Il codice che classifica l’immobile, per esempio A/2 o C/6. Determina quali agevolazioni spettano.',
      },
      {
        termine: 'Under 36',
        spiegazione:
          'Le agevolazioni fiscali per chi ha meno di 36 anni. Le pagine dell’Agenzia non le danno attive per gli atti del 2026.',
      },
    ],
    passi: [
      {
        titolo: 'Verifica i requisiti',
        testo:
          'La casa deve essere nel comune dove hai la residenza o dove la trasferirai entro 18 mesi. Va bene anche il comune in cui lavori. Non devi possedere un’altra casa comprata con gli stessi benefici.',
      },
      {
        titolo: 'Controlla categoria e pertinenze',
        testo:
          'Le categorie ammesse vanno da A/2 ad A/7, più A/11, F/2 e F/3. Le pertinenze ammesse sono C/2, C/6 e C/7, una per categoria. Sono escluse le abitazioni A/1, A/8 e A/9.',
      },
      {
        titolo: 'Scegli il calcolo giusto',
        testo:
          'Da un privato calcola il 2% del valore catastale e aggiungi 100 € di imposte fisse. Da un’impresa con IVA calcola il 4% sul prezzo e aggiungi 600 € di imposte fisse. Chiedi al venditore se l’operazione è con IVA o esente.',
      },
      {
        titolo: 'Controlla la casa precedente',
        testo:
          'Se possiedi un’altra casa nello stesso comune comprata senza benefici, devi venderla prima del nuovo acquisto. Se l’avevi comprata con i benefici, hai 2 anni dal nuovo acquisto per venderla.',
      },
      {
        titolo: 'Chiedi conferma al notaio prima del rogito',
        testo:
          'Porta al notaio visure, planimetrie e dati catastali. Chiedi il calcolo delle imposte e l’elenco dei documenti. Verifica anche se il bonus under 36 è ancora previsto da qualche norma.',
      },
    ],
    controlli: [
      'Hai verificato residenza o luogo di lavoro e i 18 mesi per il trasferimento.',
      'Hai controllato la categoria catastale e le pertinenze.',
      'Hai verificato se possiedi un’altra casa comprata con gli stessi benefici.',
      'Hai chiesto al notaio il calcolo delle imposte e l’elenco dei documenti.',
    ],
    quantoCiVuole: [
      'Le imposte si calcolano in pochi minuti, se conosci valore catastale e prezzo. Il notaio verifica i dati prima del rogito.',
      'Da un privato, su un valore catastale di 100.000 €, il totale agevolato è 2.100 €. Da un’impresa con IVA, su 100.000 € di prezzo, è 4.600 €.',
      'Se compri da un’impresa con IVA, chiedi subito al venditore se l’operazione è con IVA o esente. Il calcolo cambia.',
    ],
    quandoNo: [
      'Se manca la residenza nel comune o il trasferimento entro 18 mesi, le agevolazioni possono decadere.',
      'Se compri una casa di categoria A/1, A/8 o A/9, di norma non hai le agevolazioni.',
      'Se non vendi la casa precedente nei termini, l’Agenzia può recuperare le imposte con interessi e sanzioni.',
    ],
    seSbagli: [
      {
        titolo: 'Hai comprato senza i requisiti',
        testo:
          'L’Agenzia può chiedere la differenza tra imposta ordinaria e agevolata. Conserva i documenti e chiedi a un consulente se puoi regolarizzare con un ravvedimento.',
      },
      {
        titolo: 'Hai dimenticato di trasferire la residenza',
        testo:
          'Se la casa è in un altro comune, trasferisci la residenza entro 18 mesi. Se il termine è passato, parla con il notaio o con un consulente.',
      },
      {
        titolo: 'Una pertinenza non è ammessa',
        testo:
          'Controlla la categoria catastale. Se la pertinenza è fuori elenco, non ha le agevolazioni e si applicano imposte ordinarie.',
      },
    ],
    tabella: {
      titolo: 'Imposte prima casa: due casi',
      colonne: ['Tipo di venditore', 'Imposte principali', 'Esempio su 100.000 €'],
      righe: [
        [
          'Privato o impresa esente IVA',
          'Registro 2% del valore catastale, ipotecaria 50 €, catastale 50 €',
          'Valore catastale 100.000 €: 2.100 €',
        ],
        [
          'Impresa con IVA',
          'IVA 4% sul prezzo, registro 200 €, ipotecaria 200 €, catastale 200 €',
          'Prezzo 100.000 €: 4.600 €',
        ],
      ],
      nota: 'Esempi senza le spese del notaio e del mutuo. Fonti: Agenzia delle Entrate, pagine sull’agevolazione prima casa aggiornate al 29 maggio 2026 e guida L’acquisto della casa: le imposte e le agevolazioni fiscali (ottobre 2025).',
    },
    faq: [
      {
        domanda: 'Chi ha meno di 36 anni nel 2026 ha ancora le agevolazioni?',
        risposta:
          'Secondo le pagine dell’Agenzia aggiornate, le agevolazioni fiscali under 36 non risultano attive per gli atti del 2026. Prima di comprare, chiedi al notaio e controlla eventuali nuove norme.',
      },
      {
        domanda: 'Quanto pago di imposta di registro se compro da un privato?',
        risposta:
          'Paghi il 2% del valore catastale. Aggiungi 50 € di imposta ipotecaria e 50 € di imposta catastale. Sono escluse le spese del notaio.',
      },
      {
        domanda: 'La residenza è obbligatoria subito?',
        risposta:
          'No, se la casa è in un comune diverso da quello in cui sei residente. Devi trasferire la residenza entro 18 mesi dall’acquisto. La casa va bene anche se si trova nel comune in cui lavori.',
      },
      {
        domanda: 'Cosa succede se compro una seconda casa nello stesso comune?',
        risposta:
          'Se la casa vecchia non è stata comprata con le agevolazioni, la devi vendere prima di comprare nello stesso comune. Se l’avevi comprata con i benefici, hai 2 anni dal nuovo acquisto per venderla.',
      },
      {
        domanda: 'Le pertinenze hanno lo stesso sconto?',
        risposta:
          'Sì, per C/2, C/6 e C/7, una per categoria, si applicano le stesse imposte agevolate. Le pertinenze non ammesse seguono le imposte ordinarie.',
      },
    ],
    professionista: [
      'Se compri da un’impresa, a un’asta o con un mutuo particolare.',
      'Se hai già usato le agevolazioni su un’altra casa o devi vendere la vecchia.',
      'Se la casa non è nella categoria giusta o il preliminare contiene condizioni particolari.',
    ],
  },

  'certificazione-unica': {
    dueRighe:
      'La Certificazione Unica riassume quello che il datore ha pagato e trattenuto. Serve per controllare la busta paga e per compilare il 730.',
    paroleSemplici: [
      'La Certificazione Unica (CU) è il documento che il sostituto d’imposta invia al lavoratore. Riassume redditi, contributi, ritenute e detrazioni. Il sostituto è di solito il datore di lavoro o l’ente che paga la pensione.',
      'La CU 2026 riguarda i redditi del 2025. Il sostituto deve consegnarla entro il 16 marzo 2026. La stessa scadenza vale per l’invio telematico all’Agenzia delle Entrate.',
      'Esempio: la CU indica 25.000 € di reddito, 2.300 € di contributi e 3.500 € di ritenute IRPEF. Confronta questi importi con la somma dei cedolini. Lo stesso documento riporta le spese detraibili comunicate all’Agenzia.',
      'La CU sintetica contiene solo i dati con il trattino, quelli che servono per la dichiarazione. L’ordinaria contiene tutti i punti ed è quella inviata all’Agenzia.',
    ],
    glossario: [
      {
        termine: 'Certificazione Unica (CU)',
        spiegazione:
          'Il documento che riassume redditi, contributi, ritenute e spese detraibili comunicati all’Agenzia delle Entrate.',
      },
      {
        termine: 'Sostituto d’imposta',
        spiegazione:
          'Chi paga redditi di lavoro o pensione e trattiene le imposte. Per esempio il datore di lavoro.',
      },
      { termine: 'IRPEF', spiegazione: 'L’imposta sul reddito delle persone fisiche.' },
      {
        termine: 'Ritenuta',
        spiegazione: 'La somma che il sostituto trattiene e versa all’Agenzia come anticipo dell’imposta.',
      },
      {
        termine: 'Conguaglio',
        spiegazione:
          'Il calcolo finale tra imposte dovute e ritenute versate durante l’anno. Può dare un rimborso o un importo da pagare.',
      },
      {
        termine: 'Oneri detraibili',
        spiegazione: 'Le spese che danno diritto a una detrazione. Nella CU sono indicate con un codice e un importo.',
      },
    ],
    passi: [
      {
        titolo: 'Trova la CU dell’anno giusto',
        testo:
          'La Certificazione Unica 2026 si riferisce ai redditi del 2025. Cercala tra i documenti del datore di lavoro o dell’ente pensionistico. Scaricala anche dal sito dell’Agenzia delle Entrate se è disponibile.',
      },
      {
        titolo: 'Leggi reddito, contributi e ritenute',
        testo:
          'Nella sezione del lavoro dipendente trovi il reddito, i contributi e le ritenute IRPEF. Nella parte degli oneri detraibili trovi le spese comunicate all’Agenzia, con un codice e un importo.',
      },
      {
        titolo: 'Confronta la CU con la busta paga',
        testo:
          'Somma i redditi e le ritenute dei cedolini dell’anno. Confronta il totale con la CU. Se i numeri non tornano, chiedi il dettaglio all’ufficio del personale.',
      },
      {
        titolo: 'Controlla il 730 precompilato',
        testo:
          'Apri il 730 precompilato e verifica che i dati della CU siano presenti. Se hai più Certificazioni Uniche, controlla che ci siano tutte. Verifica anche il sostituto indicato per il rimborso.',
      },
      {
        titolo: 'Chiedi la correzione se c’è un errore',
        testo:
          'Se trovi un reddito o una ritenuta sbagliata, chiedi al sostituto d’imposta la correzione per iscritto. Conserva la richiesta e la nuova Certificazione Unica. Se il 730 è già stato inviato, chiedi come correggerlo.',
      },
    ],
    controlli: [
      'Hai la CU 2026 relativa ai redditi del 2025.',
      'Hai trovato reddito, contributi e ritenute IRPEF.',
      'Hai confrontato i numeri con la somma dei cedolini o della busta paga.',
      'Hai verificato le spese detraibili e il sostituto indicato per il rimborso.',
    ],
    quantoCiVuole: [
      'La lettura richiede pochi minuti. Con più datori di lavoro, prepara tutte le Certificazioni Uniche e confrontale una per una.',
      'Se la CU manca, chiedi la copia al sostituto d’imposta. Conservala con le buste paga e con il 730.',
      'Nella CU 2026 il reddito del 2025 è al centro del controllo. Un importo diverso dai cedolini va chiarito prima di inviare il 730.',
    ],
    quandoNo: [
      'La CU non è la busta paga. Riassume l’anno e non contiene tutte le voci del mese.',
      'Se hai lavorato con più datori, ogni CU copre solo la parte di reddito pagata da quel sostituto.',
      'La CU non sostituisce il 730. Chi è obbligato a dichiarare deve presentare il modello anche se ha la Certificazione Unica.',
    ],
    seSbagli: [
      {
        titolo: 'La CU non è arrivata',
        testo:
          'Chiedi copia al sostituto d’imposta. Se non risponde, rivolgiti a un centro di assistenza fiscale o all’Agenzia delle Entrate.',
      },
      {
        titolo: 'Un importo non torna',
        testo:
          'Chiedi il dettaglio all’ufficio del personale. Confronta la somma dei cedolini con la CU e chiedi la correzione per iscritto.',
      },
      {
        titolo: 'Hai sbagliato il 730',
        testo:
          'Correggi la dichiarazione con il modello corretto. Conserva la CU e i documenti delle spese.',
      },
    ],
    tabella: {
      titolo: 'Certificazione Unica: cosa cercare',
      colonne: ['Sezione o tipo', 'Cosa contiene', 'Dove guardare'],
      righe: [
        ['Lavoro dipendente', 'Reddito, contributi e ritenute IRPEF', 'Punti 1, 6 e 21'],
        ['Oneri detraibili', 'Codici e importi delle spese', 'Punti da 341 a 352'],
        ['CU sintetica', 'Solo i punti con il trattino, utili per la dichiarazione', 'Copia per il contribuente'],
        ['CU ordinaria', 'Tutti i punti, inviati all’Agenzia', 'Archivio dell’Agenzia delle Entrate'],
      ],
      nota: 'Fonti: Agenzia delle Entrate, Certificazione Unica 2026, modello e istruzioni (aggiornato al 24 febbraio 2026).',
    },
    faq: [
      {
        domanda: 'Chi manda la Certificazione Unica?',
        risposta:
          'La manda il sostituto d’imposta, per esempio il datore di lavoro o l’ente pensionistico. Il termine per il rilascio 2026 era il 16 marzo.',
      },
      {
        domanda: 'Cosa devo fare se ho due Certificazioni Uniche?',
        risposta:
          'Controlla che il 730 precompilato contenga entrambe. Se hai più datori, il conguaglio IRPEF può cambiare e può risultare un importo da versare o da ricevere.',
      },
      {
        domanda: 'Cosa sono i punti con il trattino?',
        risposta:
          'Nella CU sintetica alcuni punti sono tratteggiati perché non servono per la dichiarazione. L’Agenzia riceve la Certificazione Unica ordinaria completa.',
      },
      {
        domanda: 'Come correggo una CU sbagliata?',
        risposta:
          'Chiedi al sostituto d’imposta la correzione per iscritto. Se il 730 è già stato inviato, verifica con chi ti assiste come correggere la dichiarazione.',
      },
      {
        domanda: 'La CU serve per il 730?',
        risposta:
          'Sì. I dati della CU finiscono nel 730 precompilato. Controllali prima di accettare o inviare il modello.',
      },
    ],
    professionista: [
      'Se hai più datori di lavoro o redditi di tipo diverso.',
      'Se la Certificazione Unica non arriva o non viene corretta.',
      'Se non capisci il conguaglio o devi correggere una dichiarazione già inviata.',
    ],
  },

  'estratto-conto-contributivo-inps': {
    dueRighe:
      'L’estratto conto contributivo INPS elenca i contributi accreditati per ogni periodo di lavoro. Controllalo prima della pensione e segnala subito periodi mancanti o errori.',
    paroleSemplici: [
      'L’estratto conto contributivo è il riepilogo della posizione presso l’INPS. Per ogni periodo indica il tipo di contributi, i giorni, le settimane o i mesi, la retribuzione e il datore.',
      'L’estratto online serve per il controllo e non ha valore legale di certificazione. Chi è vicino alla pensione può chiedere l’Estratto conto certificativo, che attesta la posizione con valore legale.',
      'Esempio: hai lavorato da gennaio a giugno con un part-time. Controlla che ci siano tutti e sei i mesi, che il datore sia giusto e che i contributi siano coerenti con la retribuzione. Se manca giugno, chiedi la rettifica.',
      'La segnalazione contributiva si presenta online. L’INPS consulta la posizione, riceve i documenti e comunica l’esito. Segui lo stato della pratica.',
    ],
    glossario: [
      {
        termine: 'INPS',
        spiegazione:
          'L’Istituto nazionale della previdenza sociale, che gestisce le pensioni e i contributi dei lavoratori.',
      },
      {
        termine: 'Estratto conto contributivo',
        spiegazione: 'Il riepilogo dei contributi accreditati a tuo nome per i diversi periodi di lavoro.',
      },
      {
        termine: 'Contributi',
        spiegazione: 'Le somme versate durante il lavoro per finanziare la futura pensione.',
      },
      {
        termine: 'Estratto conto certificativo',
        spiegazione: 'Un documento dell’INPS che attesta la posizione contributiva con valore legale.',
      },
      {
        termine: 'Segnalazione contributiva',
        spiegazione: 'La richiesta con cui contesti un errore o un periodo mancante nell’estratto conto.',
      },
      {
        termine: 'Retribuzione',
        spiegazione: 'La somma pagata dal datore, usata come base per calcolare i contributi.',
      },
    ],
    passi: [
      {
        titolo: 'Accedi all’estratto conto contributivo',
        testo:
          'Puoi consultarlo online sul sito INPS con le credenziali digitali. In alternativa chiedi aiuto a un patronato o a un intermediario dell’Istituto. Puoi anche chiamare il contact center.',
      },
      {
        titolo: 'Leggi periodo, tipo di contributi e datore',
        testo:
          'Per ogni riga controlla il periodo, il tipo di contributo, i giorni o le settimane o i mesi accreditati. Verifica anche la retribuzione e il nome del datore di lavoro.',
      },
      {
        titolo: 'Confronta con buste paga e Certificazione Unica',
        testo:
          'Confronta i periodi con i contratti e i cedolini. Il reddito della Certificazione Unica aiuta a capire se la retribuzione è plausibile. Annota le differenze.',
      },
      {
        titolo: 'Segnala periodi mancanti o errori',
        testo:
          'Usa il servizio di segnalazione contributiva per inviare la richiesta all’INPS. Allega contratti, buste paga e Certificazione Unica. Segui lo stato della pratica.',
      },
      {
        titolo: 'Chiedi l’Estratto conto certificativo se serve',
        testo:
          'Se sei vicino alla pensione o ti serve una prova ufficiale, chiedi l’Estratto conto certificativo all’INPS. L’estratto online da solo non ha valore legale di certificazione.',
      },
    ],
    controlli: [
      'Hai accesso all’estratto conto contributivo online.',
      'Hai controllato periodo, tipo di contributi, retribuzione e datore.',
      'Hai confrontato i dati con buste paga e Certificazione Unica.',
      'Hai conservato domanda, allegati e ricevuta della segnalazione.',
    ],
    quantoCiVuole: [
      'Il controllo online richiede una decina di minuti. Confronta periodo, tipo di contributi, retribuzione e datore.',
      'Se manca un periodo, prepara contratti, buste paga e Certificazione Unica. La segnalazione si invia online.',
      'Il termine ordinario per il provvedimento è di 30 giorni. Per alcuni casi la legge prevede termini diversi.',
    ],
    quandoNo: [
      'L’estratto conto online non ha valore certificativo. Se ti serve una prova ufficiale, chiedi l’Estratto conto certificativo.',
      'Un periodo senza contributi non è sempre un errore. Può essere un periodo senza lavoro o coperto da contributi figurativi.',
      'I contributi versati a un fondo pensione non compaiono nell’estratto conto INPS. Controlla l’estratto del fondo.',
    ],
    seSbagli: [
      {
        titolo: 'Manca un mese di lavoro',
        testo:
          'Controlla le buste paga e il contratto. Se il datore non ha versato, presenta la segnalazione contributiva con i documenti.',
      },
      {
        titolo: 'L’importo dei contributi non torna',
        testo:
          'Chiedi all’INPS il dettaglio del calcolo. Confronta la retribuzione imponibile con la Certificazione Unica.',
      },
      {
        titolo: 'Non trovi un periodo vecchio',
        testo:
          'Cerca contratti, buste paga e vecchie Certificazioni Uniche. Presenta la segnalazione insieme ai documenti che hai.',
      },
    ],
    tabella: {
      titolo: 'Cosa controllare nell’estratto conto',
      colonne: ['Dato', 'Cosa verificare', 'Se non torna'],
      righe: [
        ['Periodo', 'Mesi, giorni o settimane accreditati', 'Chiedi la rettifica con i documenti'],
        ['Tipo di contributi', 'Lavoro dipendente, autonomo, figurativi o da riscatto', 'Chiedi all’INPS il dettaglio'],
        ['Retribuzione', 'Importo coerente con buste paga e CU', 'Confronta con la Certificazione Unica'],
        ['Datore di lavoro', 'Nome corretto e periodo di impiego', 'Segnala il periodo mancante o errato'],
      ],
      nota: 'Fonti: INPS, Consultazione Estratto conto contributivo/previdenziale (aggiornata al 4 giugno 2025); Richiedere la rettifica del proprio estratto conto contributivo (aggiornata al 2 novembre 2026); Estratto Conto Certificativo.',
    },
    faq: [
      {
        domanda: 'Come accedo all’estratto conto INPS?',
        risposta:
          'Puoi accedere online sul sito INPS con le credenziali digitali. In alternativa chiedi aiuto a un patronato o a un intermediario dell’Istituto.',
      },
      {
        domanda: 'L’estratto conto online ha valore legale?',
        risposta:
          'No, serve per il controllo e non ha valore di certificazione. L’Estratto conto certificativo si chiede all’INPS e attesta la posizione con valore legale.',
      },
      {
        domanda: 'Cosa faccio se manca un mese di lavoro?',
        risposta:
          'Presenta una segnalazione contributiva con i documenti che provano il rapporto di lavoro. L’INPS verifica e può correggere la posizione.',
      },
      {
        domanda: 'Quanto tempo ci vuole per la rettifica?',
        risposta:
          'Il termine ordinario per il provvedimento è di 30 giorni. Per alcuni casi la legge prevede termini diversi, indicati nella scheda del servizio.',
      },
      {
        domanda: 'Devo controllare anche i contributi figurativi?',
        risposta:
          'Sì. L’estratto conto comprende anche i contributi figurativi, volontari e da riscatto. Controlla che i periodi siano indicati e coerenti con la tua storia lavorativa.',
      },
      {
        domanda: 'Ogni quanto va controllato l’estratto conto?',
        risposta:
          'Almeno ogni pochi anni, non solo alla vigilia della pensione. I documenti vecchi sono più difficili da recuperare.',
      },
    ],
    professionista: [
      'Se trovi periodi mancanti o contributi diversi da quelli che hai versato.',
      'Se il datore di lavoro non risponde o è fallito.',
      'Se sei vicino alla pensione e devi certificare la posizione.',
    ],
  },
};
