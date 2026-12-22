import type { Spiegazione } from './tipi';

export const spiegazioniTasse: Record<string, Spiegazione> = {
  'come-si-calcola-irpef': {
    dueRighe:
      'L’IRPEF si calcola a pezzi: ogni fascia di reddito ha la sua aliquota, e le fasce basse costano meno.',
    paroleSemplici: [
      'Immagina tre secchi. Nel primo metti i primi 28.000 € di reddito, nel secondo fino a 50.000 €, nel terzo il resto.',
      'Sul primo secchio paghi il 23%. Sul secondo il 33%. Sul terzo il 43%. Non paghi l’aliquota più alta su tutto.',
      'Esempio: con 30.000 € paghi 6.440 € sui primi 28.000 e 660 € sui 2.000 in più. Totale 7.100 €.',
      'Poi arriva la detrazione da lavoro: con 30.000 € vale circa 1.736 €. L’imposta scende a circa 5.364 €.',
      'L’imposta così calcolata si versa in busta paga ogni mese. A fine anno il conguaglio corregge gli scarti.',
    ],
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione:
          'L’imposta sul reddito delle persone fisiche. Si paga su stipendio, affitti e altri redditi, con aliquote a scaglioni.',
      },
      {
        termine: 'Scaglione',
        spiegazione: 'Una fascia di reddito con la sua aliquota. L’aliquota alta vale solo sulla parte oltre la soglia.',
      },
      {
        termine: 'Aliquota',
        spiegazione: 'La percentuale che si applica a uno scaglione. Non è la percentuale media che paghi sul totale.',
      },
      {
        termine: 'Detrazione',
        spiegazione: 'Una somma che si toglie dall’imposta calcolata. Riduce la tassa, non il reddito.',
      },
      {
        termine: 'Imponibile',
        spiegazione: 'La parte di reddito su cui si calcola l’imposta, dopo i contributi e le altre riduzioni.',
      },
    ],
    passi: [
      {
        titolo: 'Parti dal reddito imponibile',
        testo:
          'Prendi il reddito annuo e togli i contributi versati. Il risultato è la base su cui calcoli l’imposta.',
      },
      {
        titolo: 'Applica i tre scaglioni',
        testo:
          'Calcola il 23% fino a 28.000 €, il 33% sulla parte fra 28.000 e 50.000 €, il 43% su quella oltre.',
      },
      {
        titolo: 'Togli la detrazione da lavoro',
        testo:
          'La detrazione dipende dalla fascia di reddito. Sottraila dall’imposta lorda e ottieni l’imposta netta.',
      },
      {
        titolo: 'Aggiungi le addizionali',
        testo:
          'Regione e Comune applicano una propria imposta sul reddito. Si somma all’IRPEF e compare in busta paga.',
      },
    ],
    controlli: [
      'Hai applicato le aliquote solo alla parte di reddito di ogni fascia.',
      'Hai tolto i contributi prima di calcolare.',
      'Hai usato la detrazione della tua fascia.',
      'Hai aggiunto le addizionali locali.',
    ],
    quantoCiVuole: [
      'Il calcolo richiede dieci minuti con la calcolatrice.',
      'La dichiarazione annuale richiede da mezz’ora a un’ora, se hai i documenti pronti.',
      'Un errore di calcolo può valere da poche decine a qualche centinaio di euro.',
    ],
    quandoNo: [
      'Hai redditi da lavoro autonomo: le regole e le detrazioni cambiano.',
      'Hai redditi da affitto: si sommano e possono portarti in una fascia più alta.',
      'Hai più datori di lavoro: ognuno applica le detrazioni e il conguaglio sistema il conto.',
      'Hai redditi esenti o tassati alla fonte: non entrano tutti nella stessa base.',
    ],
    seSbagli: [
      {
        titolo: 'Applichi l’aliquota più alta a tutto il reddito',
        testo:
          'Ottieni un’imposta enorme e sbagliata. Le aliquote si applicano a pezzi, non al totale.',
      },
      {
        titolo: 'Dimentichi le addizionali',
        testo:
          'L’imposta che paghi è più alta di quella calcolata. Regione e Comune aggiungono la loro parte.',
      },
      {
        titolo: 'Confondi detrazione e deduzione',
        testo:
          'La detrazione riduce l’imposta, la deduzione riduce il reddito. Le due cose non valgono uguale.',
      },
    ],
  },

  addizionali: {
    dueRighe:
      'Le addizionali sono due imposte locali che si aggiungono all’imposta sul reddito: una per la Regione, una per il Comune.',
    paroleSemplici: [
      'L’addizionale regionale si paga nella regione dove hai la residenza fiscale. Le aliquote cambiano da regione a regione.',
      'L’addizionale comunale si paga nel Comune di residenza. Ogni Comune decide la sua aliquota, entro un limite di legge.',
      'Esempio: con 30.000 € di reddito, in Lombardia l’addizionale regionale è circa 360 €. Quella comunale, all’8 per mille, altri 240 €.',
      'Le due voci compaiono in busta paga insieme all’imposta sul reddito. Di solito si pagano in dieci o undici rate.',
      'Se hai cambiato residenza durante l’anno, il conto si divide fra i due Comuni. Capita spesso di vedere importi diversi.',
    ],
    glossario: [
      {
        termine: 'Addizionale regionale',
        spiegazione: 'L’imposta che si paga alla Regione di residenza, calcolata sul reddito complessivo.',
      },
      {
        termine: 'Addizionale comunale',
        spiegazione: 'L’imposta che si paga al Comune di residenza. L’aliquota la decide il Comune.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'L’imposta sul reddito delle persone fisiche. Le addizionali si calcolano sulla stessa base di reddito.',
      },
      {
        termine: 'Soglia di esonero',
        spiegazione: 'Il reddito sotto il quale l’addizionale comunale non si paga. Ogni Comune può prevederla.',
      },
      {
        termine: 'Residenza fiscale',
        spiegazione: 'Il luogo dove risulti residente per le tasse, di solito la casa in cui vivi abitualmente.',
      },
      {
        termine: 'F24',
        spiegazione:
          'Il modulo con cui si pagano imposte e contributi. Si usa per i versamenti che non passano dalla busta paga.',
      },
    ],
    passi: [
      {
        titolo: 'Trova la tua regione e il tuo Comune',
        testo:
          'Conta la residenza fiscale al 1° gennaio. Se ti sei trasferito durante l’anno, il conteggio si divide.',
      },
      {
        titolo: 'Cerca le aliquote',
        testo:
          'Le aliquote regionali le trovi sul sito della Regione. Quelle comunali nella delibera del Comune, di solito pubblicata online.',
      },
      {
        titolo: 'Calcola le due addizionali',
        testo:
          'Moltiplica l’aliquota per il reddito imponibile. Applica le soglie di esonero, se il Comune le prevede.',
      },
      {
        titolo: 'Controlla la busta paga',
        testo:
          'Le addizionali compaiono come trattenute separate. Verifica che l’aliquota usata sia quella giusta.',
      },
    ],
    controlli: [
      'La residenza usata è quella corretta.',
      'Le aliquote sono quelle dell’anno in corso.',
      'Le soglie di esonero sono applicate.',
      'Le trattenute in busta hanno l’importo atteso.',
    ],
    quantoCiVuole: [
      'Il calcolo richiede dieci minuti, con le aliquote a portata di mano.',
      'Trovare l’aliquota comunale richiede una ricerca sul sito del Comune.',
      'Un errore di residenza può valere qualche centinaio di euro in un anno.',
    ],
    quandoNo: [
      'Hai redditi solo da pensione o da lavoro dipendente: le addizionali si pagano comunque, ma il calcolo lo fa il sostituto.',
      'Hai cambiato residenza a fine anno: il Comune applica le regole del periodo.',
      'Il Comune ha deliberato un’aliquota nuova: fino all’approvazione vale quella dell’anno prima.',
      'Hai redditi esenti: non entrano nella base delle addizionali.',
    ],
    seSbagli: [
      {
        titolo: 'Non aggiorni la residenza',
        testo:
          'Paghi l’addizionale del Comune sbagliato. Comunica il cambio all’ufficio anagrafe e al datore di lavoro.',
      },
      {
        titolo: 'Applichi la soglia di esonero dove non c’è',
        testo:
          'Paghi meno del dovuto e il conguaglio ti presenta il conto. Controlla la delibera del tuo Comune.',
      },
      {
        titolo: 'Ignori le addizionali nel preventivo',
        testo:
          'Sul reddito annuo pesano anche centinaia di euro. Nel confronto fra due stipendi vanno sempre incluse.',
      },
    ],
  },

  'chi-deve-dichiarare': {
    dueRighe:
      'Devi dichiarare i redditi quando le tasse non sono state già pagate alla fonte o quando hai più fonti di reddito.',
    paroleSemplici: [
      'Se hai solo uno stipendio o una pensione, di solito la dichiarazione non serve. Le tasse le trattiene già chi ti paga.',
      'Serve quando hai due redditi, un affitto, lavori autonomi o spese che vuoi recuperare.',
      'Esempio: hai uno stipendio e un affitto di 6.000 € all’anno. L’affitto non è tassato alla fonte, quindi va dichiarato.',
      'Serve anche se hai percepito il bonus sociale o altre somme esenti e devi controllare i requisiti.',
      'Se non dichiari, l’Agenzia delle Entrate può accorgersene e chiedere imposta, interessi e sanzione.',
    ],
    glossario: [
      {
        termine: 'Dichiarazione',
        spiegazione: 'Il documento con cui comunichi all’Agenzia delle Entrate i redditi dell’anno.',
      },
      {
        termine: 'Sostituto d’imposta',
        spiegazione:
          'Chi ti paga lo stipendio o la pensione e trattiene le tasse al posto tuo. È il datore di lavoro o l’ente pensionistico.',
      },
      {
        termine: 'Reddito da affitto',
        spiegazione: 'La somma che incassi affittando un immobile. È tassata in dichiarazione, non alla fonte.',
      },
      {
        termine: 'Partita IVA',
        spiegazione: 'Il numero che identifica chi lavora in proprio. Chi ce l’ha di solito deve dichiarare.',
      },
      {
        termine: 'Modello 730',
        spiegazione:
          'Il modello semplificato della dichiarazione, pensato per lavoratori dipendenti e pensionati.',
      },
      {
        termine: 'Sanzione',
        spiegazione: 'La somma in più che si paga per un errore o un ritardo. Cresce se la dichiarazione manca del tutto.',
      },
    ],
    passi: [
      {
        titolo: 'Elenca i redditi dell’anno',
        testo:
          'Scrivi stipendi, pensioni, affitti, lavori occasionali. Se un reddito non ha subito trattenute, va dichiarato.',
      },
      {
        titolo: 'Guarda la certificazione unica',
        testo:
          'La certificazione unica riporta stipendi e trattenute. Confrontala con quello che hai ricevuto davvero.',
      },
      {
        titolo: 'Scegli il modello',
        testo:
          'Il modello 730 è più semplice, ma non copre tutti i casi. Se hai partita IVA, serve il modello completo.',
      },
      {
        titolo: 'Controlla la scadenza',
        testo:
          'Le date cambiano ogni anno. Segnale sul calendario e prepara i documenti con un mese di anticipo.',
      },
    ],
    controlli: [
      'Hai elencato tutti i redditi, anche quelli piccoli.',
      'La certificazione unica corrisponde alle buste paga.',
      'Hai scelto il modello giusto per la tua situazione.',
      'Hai conservato le ricevute delle spese detraibili.',
    ],
    quantoCiVuole: [
      'Una dichiarazione semplice richiede da mezz’ora a un’ora.',
      'Con un centro di assistenza fiscale serve di solito un appuntamento, con attese di qualche settimana.',
      'Una dichiarazione tardiva costa da 25 € in su, e la cifra cresce con il ritardo.',
    ],
    quandoNo: [
      'Hai un solo stipendio e nessuna spesa da detrarre: di solito non devi dichiarare nulla.',
      'Hai solo redditi tassati alla fonte, senza altre voci: la dichiarazione può non servire.',
      'Sei a carico di un familiare: la dichiarazione la fa chi ti mantiene.',
      'Hai redditi esenti sotto le soglie di legge: non entrano nella dichiarazione.',
    ],
    seSbagli: [
      {
        titolo: 'Non dichiari un affitto',
        testo:
          'L’Agenzia delle Entrate lo vede dal contratto registrato. Arrivano imposta, interessi e sanzione.',
      },
      {
        titolo: 'Dichiari in ritardo',
        testo:
          'La sanzione è ridotta se paghi subito e correggi. Aspettare la lettera la fa crescere.',
      },
      {
        titolo: 'Dimentichi una spesa detraibile',
        testo:
          'Non rischi sanzioni, ma perdi soldi. Puoi correggere entro i termini con una dichiarazione integrativa.',
      },
    ],
  },

  '730-precompilato': {
    dueRighe:
      'Aggiornato per il 2027. Il 730 precompilato è una dichiarazione già compilata dall’Agenzia delle Entrate. Tu la controlli, la correggi e la invii.',
    paroleSemplici: [
      'Al 22 dicembre 2026 l’Agenzia delle Entrate non ha ancora pubblicato il calendario della precompilata 2027. Le bozze del modello 730/2027 sono online, ma possono cambiare.',
      'L’Agenzia delle Entrate prepara il modello con i dati che riceve: stipendi, pensioni, spese mediche, interessi del mutuo.',
      'Tu entri, leggi e decidi se accettare o modificare. Non devi ricopiare i numeri che lo Stato ha già.',
      'Esempio: il modello riporta 700 € di spese mediche. Se ne hai altre, le aggiungi e l’imposta scende.',
      'Se accetti senza modifiche, i controlli sui documenti sono più leggeri. Se modifichi, devi conservare le ricevute.',
      'L’invio online è gratuito. Un centro di assistenza fiscale chiede una somma per aiutarti a compilarlo.',
    ],
    glossario: [
      {
        termine: '730 precompilato',
        spiegazione:
          'Il modello 730 già compilato dall’Agenzia delle Entrate con i dati che le banche e i datori le hanno inviato.',
      },
      {
        termine: 'Dichiarazione',
        spiegazione: 'Il documento con cui comunichi i redditi e le spese all’Agenzia delle Entrate.',
      },
      {
        termine: 'Detrazione',
        spiegazione: 'La somma che riduce l’imposta. Le spese mediche, per esempio, valgono il 19%.',
      },
      {
        termine: 'Conguaglio',
        spiegazione: 'La correzione tra imposta pagata e imposta dovuta, che arriva in busta o in pensione.',
      },
      {
        termine: 'Invio telematico',
        spiegazione: 'L’invio della dichiarazione fatto online, con la tua identità digitale.',
      },
      {
        termine: 'Centro di assistenza fiscale',
        spiegazione:
          'Un ufficio che aiuta a compilare la dichiarazione. Si chiama anche CAF e di solito chiede un contributo.',
      },
    ],
    passi: [
      {
        titolo: 'Controlla il calendario 2027',
        testo:
          'Al 22 dicembre 2026 il calendario della precompilata 2027 non è ancora pubblicato. Il 30 settembre era il termine del 2026: non usare quelle date per il 2027.',
      },
      {
        titolo: 'Entra con la tua identità digitale',
        testo:
          'Apri il sito dell’Agenzia delle Entrate e accedi con le credenziali che usi per i servizi pubblici.',
      },
      {
        titolo: 'Leggi i dati precompilati',
        testo:
          'Controlla redditi, spese e detrazioni. Ogni voce ha una fonte: la banca, il datore, il farmacista.',
      },
      {
        titolo: 'Modifica solo se hai i documenti',
        testo:
          'Se aggiungi una spesa, tieni la ricevuta. Le modifiche rendono i controlli più probabili, non impossibili.',
      },
      {
        titolo: 'Invia e conserva la ricevuta',
        testo:
          'Dopo l’invio scarica la ricevuta e la dichiarazione. Servono se devi correggere o dimostrare l’invio.',
      },
    ],
    controlli: [
      'I redditi elencati corrispondono alle buste paga.',
      'Le spese mediche sono complete.',
      'Gli interessi del mutuo sono indicati.',
      'Hai controllato il calendario ufficiale 2027.',
      'Hai la ricevuta dell’invio.',
    ],
    quantoCiVuole: [
      'Controllare e inviare richiede da venti minuti a un’ora.',
      'Un centro di assistenza fiscale chiede di solito da 30 € a 80 € per il modello semplice.',
      'Un errore corretto entro i termini non costa nulla. Dopo, può costare una sanzione ridotta.',
    ],
    quandoNo: [
      'Hai partita IVA: il modello 730 non basta, serve la dichiarazione completa.',
      'Hai redditi esteri: spesso il precompilato non li contiene.',
      'Hai spese non comunicate da nessuno: devi aggiungerle tu, altrimenti non valgono.',
      'Hai cambiato residenza all’estero: le regole cambiano.',
    ],
    seSbagli: [
      {
        titolo: 'Accetti senza controllare',
        testo:
          'I dati possono essere incompleti o vecchi. Un controllo di venti minuti evita correzioni dopo.',
      },
      {
        titolo: 'Aggiungi spese senza ricevute',
        testo:
          'In caso di controllo non puoi dimostrare la spesa. Tieni i documenti per cinque anni.',
      },
      {
        titolo: 'Non invii entro la scadenza',
        testo:
          'Controlla prima le date ufficiali del 2027. Se invii in ritardo puoi pagare una sanzione ridotta. Aspettare la lettera dell’Agenzia costa di più.',
      },
    ],
  },
};
