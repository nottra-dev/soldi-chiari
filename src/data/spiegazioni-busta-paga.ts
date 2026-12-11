import type { Spiegazione } from './tipi';

export const spiegazioniBustaPaga: Record<string, Spiegazione> = {
  'come-leggerla': {
    dueRighe:
      'La busta paga è un foglio di conto: parti dal lordo, togli contributi e imposte, e arrivi al netto che ricevi.',
    paroleSemplici: [
      'Il numero più grande in alto è il lordo del mese. Non è quello che prendi in mano.',
      'Sotto trovi le trattenute: i contributi per la pensione e l’imposta sul reddito. Sono circa un quarto del lordo.',
      'Esempio: con 2.000 € lordi, i contributi sono circa 184 €. Poi arriva l’imposta, che dipende dal reddito annuo.',
      'In fondo c’è il netto: la cifra che arriva in banca. Con 2.000 € lordi di solito sta fra 1.480 € e 1.550 €.',
      'Se il numero non torna, confronta la busta con il contratto e con il cedolino del mese prima. Le differenze hanno sempre una voce.',
    ],
    glossario: [
      {
        termine: 'Lordo',
        spiegazione: 'Il totale prima delle trattenute. Comprende paga base, indennità e straordinari.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'L’imposta sul reddito delle persone fisiche. Si paga a scaglioni: più guadagni, più alta è l’aliquota sulla parte in più.',
      },
      {
        termine: 'INPS',
        spiegazione:
          'L’istituto che gestisce la pensione. La voce in busta sono i contributi che tu versi ogni mese.',
      },
      {
        termine: 'TFR',
        spiegazione:
          'Il trattamento di fine rapporto. È una somma che si accumula ogni anno e la ricevi quando lasci il lavoro.',
      },
      {
        termine: 'Conguaglio',
        spiegazione: 'La correzione di fine anno: se hai pagato troppo, ti tornano soldi; se hai pagato poco, li trattengono.',
      },
      {
        termine: 'Cedolino',
        spiegazione: 'Un altro nome della busta paga. È il documento che il datore di lavoro deve consegnarti ogni mese.',
      },
    ],
    passi: [
      {
        titolo: 'Trova il lordo del mese',
        testo:
          'Cerca la voce totale competenze. Somma paga base, indennità e straordinari. Quel numero è la base di tutto il resto.',
      },
      {
        titolo: 'Leggi le trattenute',
        testo:
          'Controlla i contributi, di solito intorno al 9,19% del lordo. Poi cerca l’imposta sul reddito e le addizionali, che sono regionali e comunali.',
      },
      {
        titolo: 'Verifica il netto',
        testo:
          'Sottrai le trattenute dal lordo. Il risultato deve coincidere con la voce netto in basso. Se non coincide, c’è una voce che non hai letto.',
      },
      {
        titolo: 'Confronta con il mese prima',
        testo:
          'Due buste uguali devono avere numeri quasi uguali. Se cambiano, cerca la voce nuova: straordinari, conguaglio, trattenuta.',
      },
    ],
    controlli: [
      'Il lordo corrisponde alle ore lavorate nel mese.',
      'I contributi sono circa il 9,19% del lordo.',
      'Il netto in basso è la differenza fra lordo e trattenute.',
      'Non ci sono voci che non conosci.',
    ],
    quantoCiVuole: [
      'Leggere una busta paga richiede circa dieci minuti la prima volta.',
      'Il controllo mensile richiede due minuti, se confronti con il mese prima.',
      'Chiedere un chiarimento all’ufficio paghe è gratuito e non ha conseguenze.',
    ],
    quandoNo: [
      'Nel mese ci sono straordinari, premi o trasferte: il lordo non è quello base.',
      'C’è un conguaglio: il netto può cambiare anche di cento euro in un mese.',
      'Hai cambiato contratto o orario: le voci cambiano e il confronto con il mese prima non vale.',
      'Sei in malattia o in congedo: l’importo lo calcola l’istituto, non solo il datore di lavoro.',
    ],
    seSbagli: [
      {
        titolo: 'Guardi solo il netto',
        testo:
          'Non vedi se manca un’indennità o se una trattenuta è doppia. Parti sempre dal lordo e segui le voci.',
      },
      {
        titolo: 'Non controlli il mese di dicembre',
        testo:
          'A dicembre arriva il conguaglio. È il mese in cui si correggono gli errori dell’anno, in più o in meno.',
      },
      {
        titolo: 'Butti via le buste vecchie',
        testo:
          'Servono per i controlli e per la dichiarazione dei redditi. Conservale almeno per cinque anni.',
      },
    ],
  },

  'voci-della-busta-paga': {
    dueRighe:
      'Ogni riga della busta paga ha un nome preciso. Se conosci le sei voci principali, capisci tutto il foglio.',
    paroleSemplici: [
      'In alto ci sono le voci che ti danno soldi: paga base, indennità, straordinari, premi.',
      'In mezzo ci sono le trattenute: contributi, imposta sul reddito, addizionali.',
      'Esempio: paga base 1.800 € più 200 € di straordinari fanno 2.000 € lordi. Poi si tolgono circa 184 € di contributi.',
      'Alcune voci non sono soldi che prendi subito. Il TFR, per esempio, si accumula e arriva alla fine del rapporto.',
      'Le voci in più di solito hanno una causale: ferie non godute, trasferta, rimborso spese. Se manca la causale, chiedi.',
    ],
    glossario: [
      {
        termine: 'Paga base',
        spiegazione: 'Il minimo previsto dal contratto collettivo per il tuo livello. Non include indennità e straordinari.',
      },
      {
        termine: 'CCNL',
        spiegazione:
          'Il contratto collettivo nazionale di lavoro. Fissa paga minima, orari e ferie per un settore.',
      },
      {
        termine: 'TFR',
        spiegazione:
          'Il trattamento di fine rapporto: la somma che si accumula ogni anno e arriva quando lasci il lavoro.',
      },
      {
        termine: 'INPS',
        spiegazione: 'L’istituto che gestisce contributi e pensioni. In busta compaiono i contributi che versi ogni mese.',
      },
      {
        termine: 'Addizionale',
        spiegazione: 'Un’imposta locale che si aggiunge all’imposta sul reddito. Una è regionale, l’altra comunale.',
      },
      {
        termine: 'Trattenuta',
        spiegazione: 'Una somma che il datore toglie dal lordo e versa allo Stato o all’istituto di previdenza.',
      },
    ],
    passi: [
      {
        titolo: 'Dividi il foglio in due',
        testo:
          'Sopra ci sono le competenze, cioè i soldi che ti spettano. Sotto ci sono le trattenute. Il netto è la differenza.',
      },
      {
        titolo: 'Controlla la paga base',
        testo:
          'Confronta la cifra con il livello del tuo contratto collettivo. Se è più bassa, chiedi il motivo per iscritto.',
      },
      {
        titolo: 'Cerca le voci variabili',
        testo:
          'Straordinari, turni e trasferte cambiano ogni mese. Verifica le ore e la tariffa, non solo il totale.',
      },
      {
        titolo: 'Leggi le trattenute una per una',
        testo:
          'Contributi, imposta e addizionali devono avere un importo coerente con il lordo. Una trattenuta strana va chiesta subito.',
      },
      {
        titolo: 'Conserva il cedolino',
        testo:
          'Serve per la dichiarazione, per il mutuo e per i controlli. Tienilo in un posto che ritrovi.',
      },
    ],
    controlli: [
      'La paga base corrisponde al tuo livello.',
      'Gli straordinari sono pagati con la maggiorazione giusta.',
      'Le trattenute sono proporzionate al lordo.',
      'Le voci nuove hanno una causale scritta.',
    ],
    quantoCiVuole: [
      'Capire le voci principali richiede dieci minuti.',
      'Il controllo di ogni mese richiede due minuti.',
      'Chiedere una correzione è gratuito. Il datore deve rispondere, di solito entro pochi giorni.',
    ],
    quandoNo: [
      'Il contratto è cambiato da poco: le voci possono avere nomi nuovi.',
      'Hai più rapporti di lavoro: il conguaglio li somma e il foglio diventa più complicato.',
      'Il datore usa un consulente esterno: le risposte passano da lui e richiedono più tempo.',
      'Ci sono benefit in natura: compaiono come voci particolari, non come soldi.',
    ],
    seSbagli: [
      {
        titolo: 'Non chiedi la causale',
        testo:
          'Una trattenuta senza spiegazione può restare per mesi. Chiedi per iscritto cosa copre e con quale regola.',
      },
      {
        titolo: 'Confondi lordo e netto nel contratto',
        testo:
          'Il contratto di solito parla di lordo. Il netto cambia con le tasse e non è mai garantito dalla cifra scritta.',
      },
      {
        titolo: 'Non controlli la tredicesima',
        testo:
          'La tredicesima ha trattenute più basse e un conteggio a parte. Un errore qui si vede solo se la controlli.',
      },
    ],
  },

  'conguaglio-irpef': {
    dueRighe:
      'Il conguaglio è il conto finale dell’anno: se hai pagato troppo ti tornano soldi, se hai pagato poco te li tolgono.',
    paroleSemplici: [
      'Ogni mese il datore trattiene un’imposta stimata sul tuo reddito. A fine anno fa il conto preciso.',
      'La stima mensile non conosce tutte le tue detrazioni. Per questo il risultato può essere un rimborso o un debito.',
      'Esempio: hai versato 100 € di troppo durante l’anno. A dicembre trovi 100 € in più nel netto.',
      'Se invece hai pagato 80 € in meno, il datore li trattiene a dicembre o nei mesi successivi.',
      'Il conguaglio non è un errore: è la correzione normale prevista dalla legge.',
    ],
    glossario: [
      {
        termine: 'Conguaglio',
        spiegazione: 'Il calcolo finale che allinea imposta pagata e imposta dovuta per l’intero anno.',
      },
      {
        termine: 'CU',
        spiegazione:
          'La certificazione unica: il documento che riassume stipendi, contributi e trattenute dell’anno.',
      },
      {
        termine: 'Detrazione',
        spiegazione: 'Una somma che riduce l’imposta da pagare. Dipende dal tipo di reddito e dalle spese.',
      },
      {
        termine: 'IRPEF',
        spiegazione: 'L’imposta sul reddito delle persone fisiche, calcolata a scaglioni sul reddito annuo.',
      },
      {
        termine: 'Addizionale',
        spiegazione: 'L’imposta locale che si aggiunge all’imposta sul reddito. Una regionale e una comunale.',
      },
      {
        termine: 'Reddito complessivo',
        spiegazione: 'La somma di tutti i redditi dell’anno, prima delle detrazioni e delle imposte.',
      },
    ],
    passi: [
      {
        titolo: 'Guarda il netto di dicembre',
        testo:
          'È il mese in cui il conguaglio compare. Leggi la voce conguaglio IRPEF e il suo segno: più o meno.',
      },
      {
        titolo: 'Controlla la CU',
        testo:
          'La certificazione unica elenca redditi, contributi e detrazioni. Confrontala con le ultime buste dell’anno.',
      },
      {
        titolo: 'Cerca la causa',
        testo:
          'Un debito arriva di solito da più redditi o da detrazioni mancanti. Un rimborso da detrazioni non usate durante l’anno.',
      },
      {
        titolo: 'Chiedi la rateizzazione se pesa',
        testo:
          'Se il debito supera una certa cifra, puoi chiedere di spalmarlo sulle mensilità successive. La domanda va fatta subito.',
      },
    ],
    controlli: [
      'La voce conguaglio ha un segno chiaro.',
      'La CU riporta i redditi giusti.',
      'I mesi di lavoro corrispondono.',
      'Non ci sono doppi conteggi di detrazioni.',
    ],
    quantoCiVuole: [
      'Il controllo richiede circa quindici minuti con la CU in mano.',
      'Un rimborso arriva di solito con la busta di dicembre o con quella di gennaio.',
      'Chiedere la rateizzazione è gratuito. La risposta spetta al datore, che di solito accetta.',
    ],
    quandoNo: [
      'Hai cambiato lavoro nell’anno: due datori hanno applicato ciascuno le detrazioni piene.',
      'Hai altri redditi, come affitti o lavoro autonomo: il datore non li conosce.',
      'Hai chiesto detrazioni che non ti spettavano: il conguaglio le recupera.',
      'Il rapporto è cessato: il conguaglio arriva con l’ultima busta, non a dicembre.',
    ],
    seSbagli: [
      {
        titolo: 'Non leggi il conguaglio',
        testo:
          'Un debito non contestato viene trattenuto comunque. Controlla la voce e chiedi il dettaglio se non torna.',
      },
      {
        titolo: 'Dimentichi un secondo reddito',
        testo:
          'Il datore non lo sa e le detrazioni si sommano. Il risultato è un debito a fine anno.',
      },
      {
        titolo: 'Fai la dichiarazione senza guardare la CU',
        testo:
          'Rischi di dichiarare importi diversi da quelli certificati. Parti sempre dalla CU e confronta.',
      },
    ],
  },

  detrazioni: {
    dueRighe:
      'Le detrazioni sono sconti sull’imposta: non aumentano lo stipendio, riducono le tasse che paghi.',
    paroleSemplici: [
      'La detrazione non si somma al netto: si toglie dall’imposta. Se l’imposta è 5.000 € e la detrazione 1.955 €, paghi 3.045 €.',
      'La detrazione per lavoro dipendente dipende dal reddito. Fino a 15.000 € vale 1.955 €, poi scende.',
      'Esempio: con 30.000 € di reddito la detrazione è circa 1.736 €. Con 50.000 € scende quasi a zero.',
      'Ci sono poi le detrazioni per spese: salute, mutuo, istruzione. Valgono il 19% della spesa, entro limiti precisi.',
      'Se la detrazione supera l’imposta, la parte in più di solito non diventa un rimborso. Diventa credito solo in casi specifici.',
    ],
    glossario: [
      {
        termine: 'Detrazione',
        spiegazione: 'Una somma che si sottrae dall’imposta dovuta, non dal reddito.',
      },
      {
        termine: 'Imposta lorda',
        spiegazione: 'L’IRPEF calcolata sugli scaglioni, prima di togliere le detrazioni.',
      },
      {
        termine: 'Imposta netta',
        spiegazione: 'Quello che resta dopo le detrazioni: è la cifra che paghi davvero.',
      },
      {
        termine: 'Scaglione',
        spiegazione: 'Una fascia di reddito con la sua aliquota. L’aliquota alta vale solo sulla parte oltre la soglia.',
      },
      {
        termine: 'Reddito complessivo',
        spiegazione: 'La somma di tutti i redditi dell’anno. Serve per capire quali detrazioni ti spettano.',
      },
      {
        termine: 'IRPEF',
        spiegazione: 'L’imposta sul reddito delle persone fisiche. È la tassa che le detrazioni riducono.',
      },
    ],
    passi: [
      {
        titolo: 'Calcola l’imposta lorda',
        testo:
          'Applica gli scaglioni al reddito: 23% fino a 28.000 €, 33% fino a 50.000 €, 43% oltre. Il risultato è l’imposta lorda.',
      },
      {
        titolo: 'Trova la tua detrazione da lavoro',
        testo:
          'Guarda la fascia di reddito e applica la formula. La busta paga la applica ogni mese in modo automatico.',
      },
      {
        titolo: 'Aggiungi le spese detraibili',
        testo:
          'Salute, mutuo, istruzione e altre spese valgono il 19%, entro limiti. Servono le ricevute e i documenti.',
      },
      {
        titolo: 'Verifica il risultato',
        testo:
          'Se la detrazione supera l’imposta, l’imposta netta è zero. Controlla che la busta non trattenga nulla in più.',
      },
    ],
    controlli: [
      'Hai usato il reddito complessivo, non il lordo mensile.',
      'La detrazione da lavoro corrisponde alla tua fascia.',
      'Le spese detraibili hanno i documenti.',
      'L’imposta netta non è negativa.',
    ],
    quantoCiVuole: [
      'Il calcolo richiede dieci minuti con la calcolatrice.',
      'Raccogliere gli scontrini delle spese richiede un raccoglitore, non più di un’ora all’anno.',
      'Una detrazione da 1.955 € vale fino a 1.955 € di imposta in meno, non di stipendio.',
    ],
    quandoNo: [
      'Hai redditi da lavoro autonomo o d’impresa: le regole cambiano.',
      'Il reddito supera 50.000 €: la detrazione da lavoro scende quasi a zero.',
      'Le spese sono state pagate in contanti: molte non sono detraibili.',
      'La spesa è di un familiare a carico: serve il documento intestato a lui.',
    ],
    seSbagli: [
      {
        titolo: 'Confondi detrazione e deduzione',
        testo:
          'La detrazione toglie dall’imposta, la deduzione dal reddito. Un euro di deduzione vale molto meno di un euro di detrazione.',
      },
      {
        titolo: 'Non conservi le ricevute',
        testo:
          'Senza documento la spesa non vale. Conserva scontrini parlanti e fatture per almeno cinque anni.',
      },
      {
        titolo: 'Chiedi detrazioni non spettanti',
        testo:
          'Il conguaglio le recupera e può arrivare una sanzione. Verifica i requisiti prima di inserirle.',
      },
    ],
  },

  tfr: {
    dueRighe:
      'Il TFR è una somma che si mette da parte ogni mese e che ricevi quando lasci il lavoro. Non è una pensione.',
    paroleSemplici: [
      'Ogni anno il datore accantona circa il 6,91% della tua retribuzione lorda. La cifra cresce con il tempo.',
      'Il TFR si rivaluta ogni anno con un tasso fisso dell’1,5% più tre quarti dell’inflazione.',
      'Esempio: con 25.000 € di lordo annuo, l’accantonamento è circa 1.728 €. Dopo dieci anni, con la rivalutazione, supera i 18.000 €.',
      'Puoi lasciarlo in azienda oppure versarlo a un fondo pensione. Se lo lasci in azienda, non è investito in borsa.',
      'Quando te ne vai, lo ricevi in busta o in rate. Ci paghi le tasse con un’aliquota più bassa di quella normale.',
    ],
    glossario: [
      {
        termine: 'TFR',
        spiegazione:
          'Il trattamento di fine rapporto. È la somma accantonata ogni anno e pagata alla fine del rapporto di lavoro.',
      },
      {
        termine: 'Accantonamento',
        spiegazione: 'La parte di stipendio che il datore mette da parte per il TFR, invece di pagartela subito.',
      },
      {
        termine: 'Rivalutazione',
        spiegazione: 'L’aumento annuo del TFR già accantonato, per non farlo perdere valore con l’inflazione.',
      },
      {
        termine: 'Inflazione',
        spiegazione: 'L’aumento medio dei prezzi. Se i prezzi salgono, i soldi fermi valgono meno.',
      },
      {
        termine: 'Tassazione separata',
        spiegazione:
          'Un modo di tassare il TFR a parte, con un’aliquota media. Evita di farlo salire nello scaglione più alto.',
      },
      {
        termine: 'INPS',
        spiegazione: 'L’istituto che gestisce contributi e pensioni. È l’ente che poi paga l’assegno mensile.',
      },
    ],
    passi: [
      {
        titolo: 'Trova la voce in busta',
        testo:
          'Cerca TFR o accantonamento nel cedolino. Alcuni datori la mostrano ogni mese, altri solo a fine anno.',
      },
      {
        titolo: 'Controlla la percentuale',
        testo:
          'L’accantonamento è circa il 6,91% della retribuzione lorda annua. Se il numero è molto diverso, chiedi il calcolo.',
      },
      {
        titolo: 'Decidi dove lasciarlo',
        testo:
          'In azienda resta liquido ma si rivaluta poco. In un fondo pensione può rendere di più, ma dipende dai mercati.',
      },
      {
        titolo: 'Controlla la rivalutazione',
        testo:
          'Ogni anno il TFR cresce dell’1,5% più tre quarti dell’inflazione. Il datore deve indicare il valore aggiornato.',
      },
    ],
    controlli: [
      'La voce TFR compare nella busta o nella certificazione unica.',
      'L’accantonamento è vicino al 6,91% del lordo.',
      'La rivalutazione dell’anno è indicata.',
      'Sai dove hai scelto di lasciare il TFR.',
    ],
    quantoCiVuole: [
      'Il controllo richiede cinque minuti con la certificazione unica in mano.',
      'La scelta fra azienda e fondo richiede un’ora di lettura, non un minuto.',
      'Il TFR arriva di solito entro pochi mesi dalla fine del rapporto. La legge prevede tempi precisi.',
    ],
    quandoNo: [
      'Hai un contratto di collaborazione senza subordinazione: il TFR non c’è.',
      'Il datore è in crisi: il TFR può essere garantito da un fondo pubblico, ma i tempi si allungano.',
      'Sei un lavoratore domestico: le regole e la percentuale possono essere diverse.',
      'Hai già versato il TFR a un fondo: in busta non cresce più.',
    ],
    seSbagli: [
      {
        titolo: 'Pensi che il TFR sia una pensione',
        testo:
          'È una somma una tantum, non un assegno mensile. La pensione si costruisce con i contributi, che sono un’altra voce.',
      },
      {
        titolo: 'Non controlli la rivalutazione',
        testo:
          'Un errore di calcolo si accumula per anni. Confronta il valore con quello dell’anno prima.',
      },
      {
        titolo: 'Chiedi l’anticipo senza leggere le regole',
        testo:
          'L’anticipo si può chiedere solo in casi precisi, per esempio spese mediche o casa. Non è un prelievo libero.',
      },
    ],
  },

  'stipendio-giusto-checklist': {
    dueRighe:
      'Per capire se lo stipendio è giusto, controlla cinque cose: contratto, ore, voci, trattenute e netto.',
    paroleSemplici: [
      'Parti dal contratto: dice il livello, la paga base e le mensilità. Senza quel foglio non hai un metro di paragone.',
      'Poi conta le ore. Una busta con meno ore del previsto spiega un netto più basso, senza errori.',
      'Esempio: se mancano 8 ore di straordinario a 12 € l’ora, il netto scende di circa 90 € al lordo.',
      'Controlla le trattenute: se una voce nuova compare senza spiegazione, chiedi prima di allarmarti.',
      'Alla fine confronta il netto con quello del mese prima. Le differenze piccole sono normali, quelle grandi no.',
    ],
    glossario: [
      {
        termine: 'Livello',
        spiegazione: 'La posizione prevista dal contratto collettivo. Fissa la paga minima e le indennità.',
      },
      {
        termine: 'CCNL',
        spiegazione: 'Il contratto collettivo nazionale di lavoro: l’accordo che vale per tutto un settore.',
      },
      {
        termine: 'RAL',
        spiegazione:
          'La retribuzione annua lorda, cioè lo stipendio lordo di dodici mesi, senza mensilità in più.',
      },
      {
        termine: 'CU',
        spiegazione: 'La certificazione unica, il riepilogo annuale di stipendi e trattenute.',
      },
      {
        termine: 'INPS',
        spiegazione: 'L’istituto che gestisce contributi e pensioni. In busta compaiono i tuoi contributi.',
      },
      {
        termine: 'Conguaglio',
        spiegazione: 'La correzione di fine anno tra imposta versata e imposta dovuta.',
      },
    ],
    passi: [
      {
        titolo: 'Apri il contratto',
        testo:
          'Cerca livello, paga base, mensilità e orario. Sono i quattro numeri che ti servono per ogni controllo.',
      },
      {
        titolo: 'Conta le ore',
        testo:
          'Somma ore ordinarie, straordinari e assenze. Confronta il totale con il calendario del mese.',
      },
      {
        titolo: 'Leggi le voci una per una',
        testo:
          'Ogni importo deve avere un nome chiaro. Se una voce non ha senso, segnala la riga esatta.',
      },
      {
        titolo: 'Controlla le trattenute',
        testo:
          'Contributi e imposta devono essere proporzionati al lordo. Una trattenuta doppia si vede subito.',
      },
      {
        titolo: 'Confronta con il mese prima',
        testo:
          'Se non ci sono novità, il netto deve restare quasi uguale. Una differenza grande merita una domanda.',
      },
    ],
    controlli: [
      'Il livello in busta è quello del contratto.',
      'Le ore pagate corrispondono a quelle lavorate.',
      'Le trattenute sono proporzionate al lordo.',
      'Il netto è coerente con il mese prima.',
    ],
    quantoCiVuole: [
      'La checklist completa richiede dieci minuti.',
      'Una richiesta di chiarimento all’ufficio paghe è gratuita e di solito si risolve in pochi giorni.',
      'Un errore corretto vale di solito da poche decine a qualche centinaio di euro.',
    ],
    quandoNo: [
      'Hai cambiato contratto o orario: il confronto con il mese prima non vale.',
      'C’è un conguaglio: il netto cambia anche di molto.',
      'Sei in malattia o in congedo: gli importi li calcola anche l’istituto.',
      'Il datore ha un accordo aziendale diverso dal contratto nazionale: le voci possono cambiare.',
    ],
    seSbagli: [
      {
        titolo: 'Segnali a voce',
        testo:
          'Senza una richiesta scritta è difficile ricostruire la storia. Manda una mail con la riga e l’importo.',
      },
      {
        titolo: 'Aspetti mesi',
        testo:
          'Gli errori si accumulano e i controlli diventano più difficili. Chiedi subito, senza aspettare dicembre.',
      },
      {
        titolo: 'Accetti spiegazioni vaghe',
        testo:
          'Chiedi il calcolo e la norma applicata. Una risposta scritta ti serve se la questione continua.',
      },
    ],
  },
};
