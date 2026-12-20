import type { Articolo } from './tipi';

const consultato = '10 dicembre 2026';

const fonteDetrazioni = {
  nome: 'Agenzia delle Entrate — Circolare n. 4 del 16 maggio 2025, detrazioni per lavoro dipendente',
  url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare%20lavoro%20dipendente%20LB2025%20DD%20IRPEF%20n.%204%20del%2016%20maggio%202025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91',
  consultato,
};

export const bustaPaga: Articolo[] = [
  {
    slug: 'come-leggerla',
    sezione: 'busta-paga',
    titolo: 'Come leggere la busta paga',
    descrizione:
      'La busta paga spiegata dall’alto: competenze, trattenute, netto e TFR. Come trovare in trenta secondi il numero che conta e i tre dati da controllare.',
    sommario:
      'Il cedolino si legge dal basso verso l’alto: dal netto risali alle trattenute, poi alle voci che le hanno generate.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a sapere se il netto che hai ricevuto corrisponde al lordo del contratto.',
      'Serve anche a trovare subito una voce sbagliata, prima che l’errore si ripeta per mesi.',
    ],
    passi: [
      {
        titolo: 'Parti dal netto e dalle trattenute',
        testo:
          'In fondo al cedolino c’è il netto da pagare. Sopra trovi le trattenute: contributi, IRPEF, addizionali e altre voci. La somma delle trattenute spiega la differenza fra lordo e netto.',
      },
      {
        titolo: 'Risali alle competenze del mese',
        testo:
          'Le competenze sono ciò che ti spetta: paga base, indennità, straordinari, eventuali arretrati. Confronta la paga base con quella del tuo contratto collettivo e con il mese precedente.',
      },
      {
        titolo: 'Controlla periodo, giorni e qualifica',
        testo:
          'Il periodo di competenza e i giorni retribuiti devono corrispondere al mese lavorato. Anche la qualifica e il livello devono essere quelli del contratto.',
      },
    ],
    voci: {
      titolo: 'Le quattro parti del cedolino',
      elenco: [
        {
          nome: 'Dati del rapporto',
          significato:
            'Azienda, lavoratore, qualifica, livello, periodo di competenza e giorni retribuiti. È la carta d’identità del mese.',
          esito: 'non-evitabile',
          etichettaEsito: 'Da controllare',
        },
        {
          nome: 'Competenze',
          significato: 'Tutto ciò che ti spetta: paga base, indennità, straordinari, ferie non godute, arretrati.',
          esito: 'dipende',
          etichettaEsito: 'Il tuo lordo',
        },
        {
          nome: 'Trattenute',
          significato: 'Contributi previdenziali a tuo carico, IRPEF, addizionali, sindacato, anticipi, cessioni.',
          esito: 'non-evitabile',
          etichettaEsito: 'Obbligatorie o richieste',
        },
        {
          nome: 'TFR',
          significato:
            'La quota che l’azienda accantona per te ogni mese. Non è nel netto: è un importo che matura e ti spetta alla fine del rapporto.',
          esito: 'non-evitabile',
          etichettaEsito: 'Fuori dal netto',
        },
      ],
    },
    tabella: {
      titolo: 'Esempio: da 2.000 € lordi a un netto indicativo',
      colonne: ['Voce', 'Importo', 'Nota'],
      righe: [
        ['Lordo del mese', '2.000,00 €', 'Retribuzione lorda'],
        ['Contributi a tuo carico', 'trattenuta', 'Percentuale del tuo contratto'],
        ['IRPEF', 'trattenuta', 'Calcolata sull’imponibile fiscale'],
        ['Addizionali', 'trattenuta', 'Regione e comune'],
        ['Netto', 'lordo meno trattenute', 'Il numero in fondo al cedolino'],
      ],
      nota: 'Gli importi delle trattenute dipendono da contratto, regione e comune: per questo qui non ci sono cifre.',
    },
    errori: [
      {
        titolo: 'Confrontare il netto con il lordo del contratto',
        testo: 'Fra i due ci sono contributi e imposte. Il netto è sempre più basso, e non è un errore.',
      },
      {
        titolo: 'Ignorare i giorni retribuiti',
        testo: 'Un mese con assenze non pagate o con part-time ha un netto diverso. Guarda i giorni, non solo l’importo.',
      },
      {
        titolo: 'Dimenticare il TFR',
        testo: 'Il TFR non compare nel netto. Se non lo vedi nel cedolino, chiedi dove viene accantonato.',
      },
    ],
    controllo: [
      'Trova il netto in fondo al cedolino.',
      'Verifica periodo, giorni retribuiti e qualifica.',
      'Controlla che la paga base sia quella del contratto.',
      'Guarda se ci sono trattenute che non riconosci: chiedile all’ufficio del personale.',
    ],
    link: [
      {
        href: '/busta-paga/voci-della-busta-paga/',
        testo: 'Le voci della busta paga',
        perche: 'Per dare un nome a ogni riga del cedolino.',
      },
      {
        href: '/busta-paga/stipendio-giusto-checklist/',
        testo: 'Lo stipendio è giusto? La checklist',
        perche: 'Per fare un controllo completo in cinque passi.',
      },
      {
        href: '/busta-paga/certificazione-unica/',
        testo: 'Certificazione Unica',
        perche: 'Per confrontare il cedolino con il riepilogo annuale del datore.',
      },
      {
        href: '/busta-paga/estratto-conto-contributivo-inps/',
        testo: 'Estratto conto contributivo INPS',
        perche: 'Per verificare che i contributi versati siano registrati.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — Il cedolino della pensione e le voci della busta paga',
        url: 'https://www.inps.it',
        consultato,
      },
      fonteDetrazioni,
    ],
  },
  {
    slug: 'voci-della-busta-paga',
    sezione: 'busta-paga',
    titolo: 'Le voci della busta paga, una per una',
    descrizione:
      'Dizionario della busta paga: paga base, superminimo, straordinari, ferie, tredicesima, contributi, IRPEF, addizionali, TFR e anticipi. Guida',
    sommario:
      'Ogni riga del cedolino ha un nome preciso. Quando lo conosci, il numero in fondo smette di essere un mistero.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire quali voci compongono il lordo e quali sono trattenute.',
      'Serve anche a riconoscere le voci che non dovrebbero esserci.',
    ],
    passi: [
      {
        titolo: 'Separa competenze e trattenute',
        testo:
          'Le competenze aumentano il lordo, le trattenute lo riducono. Nel cedolino sono in due blocchi separati, spesso con totali distinti.',
      },
      {
        titolo: 'Trova le voci che dipendono dal contratto',
        testo:
          'Paga base, scatti di anzianità, superminimo e indennità seguono il contratto collettivo e l’accordo individuale. Confrontali con la tua lettera di assunzione.',
      },
      {
        titolo: 'Riconosci le voci fiscali e previdenziali',
        testo:
          'Contributi, IRPEF e addizionali non sono scelte dell’azienda: sono calcolati per legge sull’imponibile. Se cambiano molto da un mese all’altro, di solito c’è un conguaglio.',
      },
    ],
    voci: {
      titolo: 'Le voci più comuni',
      elenco: [
        { nome: 'Paga base', significato: 'La retribuzione minima del tuo livello, fissata dal contratto collettivo.', esito: 'non-evitabile' },
        { nome: 'Scatti di anzianità', significato: 'Aumenti periodici legati agli anni di servizio, se il contratto li prevede.', esito: 'non-evitabile' },
        { nome: 'Superminimo', significato: 'Una parte di retribuzione concordata in più rispetto al contratto.', esito: 'dipende' },
        { nome: 'Straordinari', significato: 'Ore lavorate oltre l’orario, pagate con la maggiorazione del contratto.', esito: 'dipende' },
        { nome: 'Indennità', significato: 'Importi legati a turni, mansioni, trasferte o condizioni particolari.', esito: 'dipende' },
        { nome: 'Ferie e permessi', significato: 'Quando li usi, il cedolino li mostra come goduti. Il compenso è già nella retribuzione.', esito: 'non-evitabile' },
        { nome: 'Tredicesima', significato: 'Una mensilità aggiuntiva, di solito a dicembre. Ha una tassazione separata dal mese.', esito: 'non-evitabile' },
        { nome: 'Contributi previdenziali', significato: 'La parte a tuo carico per la pensione. Si trattiene dal lordo prima delle imposte.', esito: 'non-evitabile' },
        { nome: 'IRPEF', significato: 'L’imposta sul reddito, trattenuta dall’azienda come sostituto d’imposta.', esito: 'non-evitabile' },
        { nome: 'Addizionali', significato: 'Regionale e comunale, trattenute in rate durante l’anno o in conguaglio.', esito: 'non-evitabile' },
        { nome: 'Trattenute sindacali', significato: 'La quota che hai scelto di versare al sindacato. Si può revocare.', esito: 'evitabile' },
        { nome: 'Anticipi e cessioni', significato: 'Somme già ricevute o rate di prestiti che l’azienda trattiene per tuo conto.', esito: 'dipende' },
      ],
    },
    errori: [
      {
        titolo: 'Leggere solo il totale',
        testo: 'Una voce in più o in meno si vede solo riga per riga. Il totale nasconde gli errori piccoli.',
      },
      {
        titolo: 'Confondere lordo e imponibile',
        testo: 'L’imponibile fiscale è il lordo meno i contributi. L’IRPEF si calcola su quello, non sul lordo.',
      },
      {
        titolo: 'Pensare che il TFR sia una trattenuta',
        testo: 'Il TFR non è una trattenuta: è un accantonamento a tuo favore. Non riduce il netto del mese.',
      },
    ],
    tabella: {
      titolo: 'Come si passa dal lordo al netto',
      colonne: ['Passaggio', 'Cosa succede', 'Dove lo vedi'],
      righe: [
        ['Lordo', 'Somma delle competenze', 'Totale competenze'],
        ['Meno contributi', 'Quota a tuo carico', 'Trattenute'],
        ['Uguale imponibile fiscale', 'Base per l’IRPEF', 'Rigo imponibile'],
        ['Meno IRPEF e addizionali', 'Imposte del mese', 'Trattenute'],
        ['Uguale netto', 'Somma pagata', 'Netto in fondo'],
      ],
    },
    controllo: [
      'Cerca la paga base e confrontala con il contratto.',
      'Controlla che gli straordinari corrispondano alle ore fatte.',
      'Verifica che le trattenute abbiano un nome riconoscibile.',
      'Se una voce non ti torna, chiedila prima di firmare il cedolino.',
    ],
    link: [
      {
        href: '/busta-paga/come-leggerla/',
        testo: 'Come leggere la busta paga',
        perche: 'Per capire la struttura del cedolino.',
      },
      {
        href: '/busta-paga/tfr/',
        testo: 'Il TFR',
        perche: 'Per sapere quanto maturi ogni mese e dove finisce.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — Contributi e cedolino',
        url: 'https://www.inps.it',
        consultato,
      },
    ],
  },
  {
    slug: 'conguaglio-irpef',
    sezione: 'busta-paga',
    titolo: 'Conguaglio IRPEF: perché cambia il netto',
    descrizione:
      'Cos’è il conguaglio IRPEF in busta paga, perché arriva a dicembre o a marzo e come controllare se il calcolo è corretto. Durante l’anno. Guida',
    sommario:
      'Durante l’anno l’azienda trattiene un’imposta stimata. A fine anno fa i conti veri. La differenza è il conguaglio.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché a dicembre o a marzo il netto cambia senza che cambi lo stipendio.',
      'Serve anche a distinguere un conguaglio fiscale da un errore di calcolo.',
    ],
    passi: [
      {
        titolo: 'Capisci il meccanismo',
        testo:
          'Ogni mese l’azienda trattiene l’IRPEF in base alla retribuzione del mese. A fine anno somma tutti i redditi e ricalcola l’imposta vera sull’anno.',
      },
      {
        titolo: 'Leggi la differenza',
        testo:
          'Se durante l’anno hai pagato più del dovuto, la differenza torna a credito nel netto. Se hai pagato meno, viene trattenuta. Nel cedolino compare come conguaglio.',
      },
      {
        titolo: 'Controlla la Certificazione Unica',
        testo:
          'La CU riporta redditi, contributi, ritenute e detrazioni dell’anno. È il documento da confrontare con il conguaglio: se i numeri non combaciano, chiedi la correzione.',
      },
    ],
    tabella: {
      titolo: 'Le cause più comuni di un conguaglio',
      colonne: ['Causa', 'Effetto sul netto'],
      righe: [
        ['Più redditi nello stesso anno', 'Conguaglio, a debito o a credito'],
        ['Detrazioni non applicate', 'Credito'],
        ['Detrazioni applicate in più', 'Debito'],
        ['Addizionali regionali e comunali', 'Trattenute o rimborsi'],
        ['Cambio di aliquota o di contratto', 'Differenza da recuperare'],
      ],
    },
    errori: [
      {
        titolo: 'Pensare a uno stipendio più basso',
        testo: 'Il conguaglio è una voce una tantum. Il mese dopo il netto torna quello normale.',
      },
      {
        titolo: 'Non conservare le CU',
        testo: 'Senza Certificazione Unica non puoi controllare il conguaglio né fare il 730 con i dati giusti.',
      },
      {
        titolo: 'Ignorare un debito alto',
        testo: 'Un conguaglio a debito può essere rateizzato nella dichiarazione. Chiedilo prima che venga trattenuto tutto.',
      },
    ],
    controllo: [
      'Cerca la voce “conguaglio” nel cedolino di dicembre o di marzo.',
      'Confronta reddito e ritenute con la Certificazione Unica.',
      'Verifica che le detrazioni applicate siano quelle che ti spettano.',
      'Se l’importo non torna, chiedi il dettaglio all’ufficio del personale o al CAF.',
    ],
    link: [
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni',
        perche: 'Per capire una delle cause più comuni del conguaglio.',
      },
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato',
        perche: 'Per vedere dove finiscono i dati della tua busta paga.',
      },
      {
        href: '/busta-paga/certificazione-unica/',
        testo: 'Certificazione Unica',
        perche: 'Per trovare redditi e ritenute da confrontare con il conguaglio.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Modello 730/2026, istruzioni',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
    ],
  },
  {
    slug: 'detrazioni',
    sezione: 'busta-paga',
    titolo: 'Le detrazioni: quanto valgono davvero',
    descrizione:
      'Come funzionano le detrazioni per lavoro dipendente nel 2026: importi per fascia di reddito, differenza con le deduzioni e cosa succede se l’imposta è bassa.',
    sommario:
      'Una detrazione non è uno sconto sullo stipendio. È una riduzione dell’imposta, e vale solo se l’imposta c’è.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché il netto non scende in proporzione quando il lordo aumenta.',
      'Serve anche a distinguere una detrazione da una deduzione, che sono cose diverse.',
    ],
    passi: [
      {
        titolo: 'Distingui deduzione e detrazione',
        testo:
          'La deduzione riduce il reddito su cui si calcola l’imposta. La detrazione riduce l’imposta già calcolata. La prima abbassa la base, la seconda il conto.',
      },
      {
        titolo: 'Applica la detrazione per lavoro dipendente',
        testo:
          'Per i redditi da lavoro dipendente la detrazione base è di 1.955 € se il reddito non supera 15.000 €. Sopra quella soglia diminuisce secondo formule fissate dalla legge, fino ad azzerarsi a 50.000 €.',
      },
      {
        titolo: 'Controlla il limite dell’imposta',
        testo:
          'Le detrazioni non possono superare l’imposta dovuta e non generano rimborsi oltre quel limite. Se l’imposta è zero, la detrazione non produce un pagamento in più.',
      },
    ],
    tabella: {
      titolo: 'Detrazione per lavoro dipendente, 2026',
      colonne: ['Reddito complessivo', 'Detrazione annua'],
      righe: [
        ['Fino a 15.000 €', '1.955 €'],
        ['Da 15.000 a 28.000 €', '1.910 + 1.190 × (28.000 − reddito) / 13.000'],
        ['Da 28.000 a 50.000 €', '1.910 × (50.000 − reddito) / 22.000'],
        ['Oltre 50.000 €', 'Nessuna detrazione'],
      ],
      nota: 'Importi da circolare Agenzia delle Entrate n. 4 del 2025, in vigore dal 2025 e confermati per il 2026. Le altre detrazioni (famiglia, spese) si aggiungono con regole proprie.',
    },
    errori: [
      {
        titolo: 'Sommare detrazioni e deduzioni',
        testo: 'Non si sommano allo stesso modo: una toglie reddito, l’altra toglie imposta. Il risultato sul netto è diverso.',
      },
      {
        titolo: 'Aspettarsi un rimborso oltre l’imposta',
        testo: 'La detrazione si ferma all’imposta dovuta. Il resto non diventa un credito.',
      },
      {
        titolo: 'Non comunicare i dati al datore di lavoro',
        testo: 'Per alcune detrazioni servono documenti e scelte. Senza, l’azienda applica solo la parte base.',
      },
    ],
    controllo: [
      'Trova nel cedolino la voce “detrazioni” o “detrazione lavoro dipendente”.',
      'Confronta il tuo reddito annuo con le fasce della tabella.',
      'Controlla la Certificazione Unica per gli importi riconosciuti.',
      'Se hai spese detraibili, valuta il 730 per recuperare la parte non applicata.',
    ],
    link: [
      {
        href: '/tasse/come-si-calcola-irpef/',
        testo: 'Come si calcola l’IRPEF',
        perche: 'Per vedere dove si inserisce la detrazione nel calcolo.',
      },
      {
        href: '/busta-paga/conguaglio-irpef/',
        testo: 'Il conguaglio IRPEF',
        perche: 'Per capire cosa succede quando le detrazioni cambiano il conto.',
      },
    ],
    fonti: [fonteDetrazioni],
  },
  {
    slug: 'tfr',
    sezione: 'busta-paga',
    titolo: 'Il TFR: quanto maturi e dove finisce',
    descrizione:
      'Il trattamento di fine rapporto spiegato: come si calcola, la rivalutazione, la scelta del fondo pensione e cosa controllare in busta paga. Guida',
    sommario:
      'Ogni mese maturi una quota che non vedi nel netto. È il TFR, e alla fine del rapporto vale come uno stipendio in più.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a sapere quanto denaro si accumula mentre lavori, anche se non lo vedi in busta paga.',
      'Serve anche a capire la scelta fra lasciarlo in azienda e versarlo a un fondo pensione.',
    ],
    passi: [
      {
        titolo: 'Calcola la quota annua',
        testo:
          'Ogni anno si accantona una quota della retribuzione lorda pari a circa il 6,91%: è un tredicesimo della retribuzione annua diviso per 13,5. L’importo esatto lo trovi nel cedolino.',
      },
      {
        titolo: 'Segui la rivalutazione',
        testo:
          'Il TFR accantonato si rivaluta ogni anno con una quota fissa dell’1,5% più il 75% dell’aumento dei prezzi al consumo. La rivalutazione è soggetta a un’imposta separata.',
      },
      {
        titolo: 'Scegli dove destinarlo',
        testo:
          'Puoi lasciarlo in azienda o versarlo a un fondo pensione. La scelta si fa di solito entro sei mesi dall’assunzione e può essere cambiata in casi previsti. Vale la pena leggere le condizioni prima di firmare.',
      },
    ],
    tabella: {
      titolo: 'Come si forma il TFR',
      colonne: ['Elemento', 'Regola', 'Nota'],
      righe: [
        ['Accantonamento annuo', 'Circa 6,91% della retribuzione lorda', 'Un tredicesimo diviso 13,5'],
        ['Rivalutazione', '1,5% fisso più 75% dell’inflazione', 'Prevista dal codice civile'],
        ['Imposta sulla rivalutazione', 'Applicata sulla parte rivalutata', 'Si paga alla fine o all’anticipo'],
        ['Anticipo', 'Possibile in casi previsti', 'Serve una richiesta formale'],
      ],
    },
    errori: [
      {
        titolo: 'Cercare il TFR nel netto',
        testo: 'Il TFR non è una voce del netto mensile. È un accantonamento separato.',
      },
      {
        titolo: 'Non controllare l’estratto conto del fondo',
        testo: 'Se hai scelto un fondo pensione, il TFR va lì. Controlla almeno una volta all’anno che i versamenti arrivino.',
      },
      {
        titolo: 'Dimenticare il TFR quando cambi lavoro',
        testo: 'Alla fine del rapporto il TFR maturato va liquidato o trasferito. Chiedi il conteggio prima di firmare la chiusura.',
      },
    ],
    controllo: [
      'Cerca la voce TFR nel cedolino: c’è una quota ogni mese.',
      'Controlla la destinazione: azienda o fondo pensione.',
      'Se hai un fondo, verifica i versamenti nell’area riservata.',
      'Alla fine del rapporto chiedi il conteggio scritto del TFR.',
    ],
    link: [
      {
        href: '/busta-paga/voci-della-busta-paga/',
        testo: 'Le voci della busta paga',
        perche: 'Per trovare la riga del TFR nel cedolino.',
      },
      {
        href: '/busta-paga/stipendio-giusto-checklist/',
        testo: 'Lo stipendio è giusto? La checklist',
        perche: 'Per controllare il cedolino completo, TFR compreso.',
      },
      {
        href: '/busta-paga/fondo-pensione/',
        testo: 'Fondo pensione: contributi e tasse',
        perche: 'Per capire come funziona il TFR versato al fondo.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — Trattamento di fine rapporto',
        url: 'https://www.inps.it',
        consultato,
      },
    ],
  },
  {
    slug: 'stipendio-giusto-checklist',
    sezione: 'busta-paga',
    titolo: 'Lo stipendio è giusto? La checklist',
    descrizione:
      'Cinque controlli per verificare lo stipendio netto: lordo di contratto, giorni, straordinari, trattenute e conguagli. Una checklist da usare ogni mese.',
    sommario:
      'Non serve un commercialista per accorgersi di un errore. Serve un ordine: cinque controlli, sempre gli stessi.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a verificare il netto mese per mese senza rifare i calcoli da zero.',
      'Serve anche a raccogliere le prove giuste quando qualcosa non torna.',
    ],
    passi: [
      {
        titolo: 'Prendi i tre documenti',
        testo:
          'Ti servono il contratto (o la lettera di assunzione), il cedolino del mese e il cedolino del mese precedente. Con questi tre fogli fai quasi tutti i controlli.',
      },
      {
        titolo: 'Confronta le voci fisse',
        testo:
          'Paga base, livello e qualifica non devono cambiare senza motivo. Se cambiano, deve esserci un atto scritto: un aumento, un cambio di mansione, un nuovo contratto.',
      },
      {
        titolo: 'Verifica le voci variabili',
        testo:
          'Straordinari, trasferte, indennità e assenze cambiano ogni mese. Confronta le ore e i giorni con quello che hai lavorato davvero, non con la memoria.',
      },
    ],
    elenco: {
      titolo: 'Le cinque domande da farsi',
      punti: [
        'Il lordo di questo mese corrisponde al mio contratto, più le voci variabili?',
        'I giorni retribuiti sono tutti i giorni lavorativi del mese?',
        'Gli straordinari e le indennità corrispondono a quello che ho fatto?',
        'Le trattenute hanno un nome che riconosco e un importo plausibile?',
        'C’è un conguaglio o una voce una tantum che non mi aspettavo?',
      ],
    },
    tabella: {
      titolo: 'Dove guardare per ogni controllo',
      colonne: ['Controllo', 'Dove lo vedi', 'Cosa fare se non torna'],
      righe: [
        ['Lordo', 'Totale competenze', 'Chiedi il dettaglio al personale'],
        ['Giorni', 'Intestazione del cedolino', 'Segnala assenze o part-time'],
        ['Variabili', 'Righe delle competenze', 'Confronta con i turni'],
        ['Trattenute', 'Blocco trattenute', 'Chiedi la spiegazione della voce'],
        ['Conguagli', 'Righe di conguaglio', 'Chiedi il ricalcolo scritto'],
      ],
    },
    errori: [
      {
        titolo: 'Controllare solo a fine anno',
        testo: 'Un errore ripetuto per dodici mesi è più difficile da correggere. Il controllo mensile costa cinque minuti.',
      },
      {
        titolo: 'Chiedere a voce',
        testo: 'Le richieste scritte lasciano traccia. Usa l’email o l’area del personale e conserva la risposta.',
      },
      {
        titolo: 'Dare la colpa al netto',
        testo: 'Il netto cambia per tante ragioni. Il controllo va fatto sulle voci, non sul totale.',
      },
    ],
    controllo: [
      'Prendi contratto, cedolino del mese e cedolino precedente.',
      'Controlla paga base, livello e giorni.',
      'Confronta le voci variabili con le ore reali.',
      'Leggi ogni trattenuta e chiedi quelle che non riconosci.',
      'Conserva tutto: cedolini, CU e risposte dell’ufficio del personale.',
    ],
    link: [
      {
        href: '/busta-paga/come-leggerla/',
        testo: 'Come leggere la busta paga',
        perche: 'Per la struttura del cedolino, prima dei controlli.',
      },
      {
        href: '/busta-paga/conguaglio-irpef/',
        testo: 'Il conguaglio IRPEF',
        perche: 'Per capire le voci una tantum di dicembre e marzo.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — Cedolino e contributi',
        url: 'https://www.inps.it',
        consultato,
      },
    ],
  },
];
