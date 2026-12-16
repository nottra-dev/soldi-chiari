import type { Spiegazione } from './tipi';

export const spiegazioniNuoveA: Record<string, Spiegazione> = {
  'disdetta-recesso-luce-gas': {
    dueRighe:
      'Per cambiare fornitore non serve una disdetta: la comunica il nuovo venditore per tuo conto. Per cessare la fornitura, invece, devi scrivere tu al venditore.',
    paroleSemplici: [
      'Il recesso è il diritto di sciogliere il contratto. In luce e gas è gratuito e non prevede penali. L’unica eccezione riguarda la luce a prezzo fisso e durata determinata, se il contratto prevede un onere scritto e firmato a parte.',
      'Attenzione a due parole diverse. Il cambio fornitore fa passare la stessa fornitura a un altro venditore. La cessazione chiude il contratto e interrompe la fornitura.',
      'Per il cambio fornitore il nuovo venditore riceve un mandato e comunica il recesso al vecchio. Per la cessazione, invece, sei tu a scrivere al venditore. Il preavviso previsto non può superare un mese.',
      'Esempio: un contratto luce a prezzo fisso di 24 mesi prevede un onere di 30 € per il recesso anticipato. Se l’onere è scritto nel contratto, indicato nella scheda sintetica e firmato a parte, si paga. Se manca anche uno dei tre requisiti, non si paga.',
    ],
    glossario: [
      { termine: 'Recesso', spiegazione: 'Il diritto di sciogliere il contratto prima della scadenza naturale.' },
      {
        termine: 'Cambio fornitore',
        spiegazione: 'Il passaggio della stessa fornitura a un altro venditore, senza interruzione del servizio.',
      },
      {
        termine: 'Cessazione della fornitura',
        spiegazione: 'La chiusura del contratto e l’interruzione della fornitura di luce o gas.',
      },
      {
        termine: 'Preavviso',
        spiegazione: 'Il tempo tra la comunicazione e la chiusura o il passaggio. Per la cessazione non può superare un mese.',
      },
      {
        termine: 'Scheda sintetica',
        spiegazione: 'Il documento con le condizioni principali dell’offerta. Deve indicare anche gli oneri per il recesso.',
      },
      {
        termine: 'POD e PDR',
        spiegazione:
          'I codici che identificano la fornitura di luce (POD) e di gas (PDR). Servono per indicare con precisione il punto di prelievo.',
      },
    ],
    passi: [
      {
        titolo: 'Scegli tra cambio fornitore e cessazione',
        testo:
          'Se vuoi solo cambiare fornitore, firma il nuovo contratto e chiedi al nuovo venditore di recedere dal vecchio. Se vuoi chiudere la fornitura, scrivi tu al venditore.',
      },
      {
        titolo: 'Leggi il contratto e la scheda sintetica',
        testo:
          'Cerca la voce sugli oneri di recesso. Per la luce a prezzo fisso e durata determinata l’onere è permesso solo se scritto nel contratto. Deve essere indicato nella scheda sintetica e approvato con una firma separata. Senza questi requisiti non si paga.',
      },
      {
        titolo: 'Comunica il recesso per iscritto',
        testo:
          'Per cessare la fornitura manda una comunicazione scritta al venditore, di solito con raccomandata o posta certificata. Indica i tuoi dati, il POD o il PDR, l’indirizzo della fornitura e la lettura del contatore. Conserva la ricevuta di invio.',
      },
      {
        titolo: 'Per il cambio, usa il mandato al nuovo venditore',
        testo:
          'Il nuovo venditore ti chiede di firmare il mandato per il recesso dal vecchio contratto. Ha gli stessi requisiti del nuovo contratto, compresa la forma scritta. Chiedi conferma della data di passaggio e del costo dell’ultima bolletta.',
      },
      {
        titolo: 'Controlla l’ultima bolletta',
        testo:
          'Dopo la chiusura controlla l’ultima bolletta. Verifica che non ci siano penali non dovute e che i consumi siano coerenti con la lettura comunicata. Se trovi errori, chiedi il dettaglio per iscritto.',
      },
    ],
    controlli: [
      'Sai se vuoi cambiare fornitore o cessare la fornitura.',
      'Hai letto il riquadro sugli oneri per il recesso nella scheda sintetica.',
      'Per la cessazione, la comunicazione è scritta e contiene POD o PDR e lettura del contatore.',
      'Hai conservato la ricevuta di invio e l’ultima bolletta.',
    ],
    quantoCiVuole: [
      'Il cambio fornitore richiede di solito alcune settimane. La data di passaggio dipende dalla lettura e dalle regole del venditore.',
      'La comunicazione di cessazione si prepara in pochi minuti. Il preavviso previsto dal contratto non può superare un mese.',
      'Il recesso non ha penali. L’unico costo possibile è l’onere della luce a prezzo fisso, se previsto e firmato a parte.',
    ],
    quandoNo: [
      'Se la fornitura è intestata a un’azienda o a un condominio, le regole possono essere diverse. Fatti assistere prima di firmare.',
      'Se il contratto prevede un onere di recesso senza firma separata, non è detto che sia valido. Non pagarlo senza chiedere un controllo.',
      'Se il venditore non risponde, non smettere di pagare le bollette dovute. Chiedi aiuto e conserva tutte le comunicazioni.',
    ],
    seSbagli: [
      {
        titolo: 'Hai mandato la disdetta al vecchio fornitore',
        testo:
          'Se stai cambiando fornitore, il recesso lo comunica il nuovo venditore. Contatta il nuovo venditore e chiarisci che il passaggio deve andare avanti. Conserva la comunicazione inviata.',
      },
      {
        titolo: 'Hai chiuso la fornitura per errore',
        testo:
          'Contatta subito il venditore e chiedi se puoi annullare la cessazione. Se la fornitura è già chiusa, l’attivazione di un nuovo contratto può richiedere tempo e costi.',
      },
      {
        titolo: 'Ti hanno addebitato un onere di recesso non dovuto',
        testo:
          'Chiedi il dettaglio scritto e verifica la firma separata. Se l’onere non ha i requisiti di legge, contesta l’addebito e rivolgiti a un’associazione dei consumatori.',
      },
    ],
    tabella: {
      titolo: 'Cambio fornitore e cessazione: chi fa cosa',
      colonne: ['Situazione', 'Chi comunica il recesso', 'Cosa succede'],
      righe: [
        ['Vuoi un altro fornitore', 'Il nuovo venditore, su tuo mandato', 'La fornitura passa senza interruzione'],
        ['Vuoi chiudere la fornitura', 'Tu, con comunicazione scritta', 'Il contratto si chiude e la fornitura si interrompe'],
        ['Vuoi ripensare dopo aver firmato a distanza', 'Tu, entro il termine di recesso', 'Il contratto si scioglie, di norma entro 14 giorni'],
      ],
      nota: 'Fonti: Autorità di regolazione per energia, reti e ambiente, Atlante per il consumatore; Ministero delle Imprese e del Made in Italy, Diritto di recesso, domande frequenti.',
    },
    faq: [
      {
        domanda: 'Posso cambiare fornitore senza penali?',
        risposta:
          'Sì. Il recesso per cambiare fornitore è gratuito e non ha penali. L’unica eccezione è la luce a prezzo fisso e durata determinata, con un onere scritto, indicato nella scheda sintetica e firmato a parte.',
      },
      {
        domanda: 'Cosa succede se mando la disdetta al vecchio fornitore mentre cambio gestore?',
        risposta:
          'Il recesso per il cambio lo invia il nuovo venditore per tuo conto. Se mandi anche tu una disdetta, puoi creare confusione. Chiedi conferma al nuovo fornitore e conserva la documentazione.',
      },
      {
        domanda: 'Quanto preavviso serve per chiudere la fornitura?',
        risposta:
          'La legge prevede un preavviso non superiore a un mese. Il termine esatto è nel contratto. La comunicazione è efficace dalla data in cui il venditore la riceve.',
      },
      {
        domanda: 'Il venditore può recedere dal contratto?',
        risposta:
          'Sì, in tutti i casi previsti dalla legge, tranne per i clienti del servizio di maggior tutela. Deve comunicarlo per iscritto con un preavviso di almeno sei mesi dalla ricezione.',
      },
      {
        domanda: 'Devo pagare qualcosa per il recesso?',
        risposta:
          'No. Il recesso non prevede penali né costi di chiusura. Per la cessazione puoi dover pagare l’ultima bolletta per i consumi già fatti e gli eventuali servizi usati.',
      },
    ],
    professionista: [
      'Se la fornitura è intestata a un’azienda, a un condominio o a una persona diversa da te.',
      'Se il contratto prevede un onere di recesso che non capisci o che non è firmato a parte.',
      'Se il vecchio e il nuovo fornitore non confermano la data di passaggio o nasce una contestazione.',
    ],
  },

  'truffe-e-costi-nascosti': {
    dueRighe:
      'Una truffa può nascondersi in una telefonata o in una bolletta. Non dare consensi al telefono, chiedi sempre l’offerta scritta e controlla le voci che non riconosci.',
    paroleSemplici: [
      'I truffatori non chiedono sempre soldi subito. A volte vogliono un “sì” registrato, un codice o i dati della carta. Con quel consenso attivano un contratto o addebitano servizi.',
      'La Polizia Postale segnala le false offerte telefoniche. Un operatore può presentarsi come il tuo fornitore e registrare la tua risposta. Poi il contratto arriva per posta o compare in bolletta.',
      'Anche una bolletta può nascondere costi non richiesti. Cerca servizi facoltativi, come assistenza o protezione casa, che non hai attivato. La legge vieta da giugno 2026 le chiamate commerciali non richieste per luce e gas.',
      'Esempio: in bolletta trovi una voce di 4,90 € al mese per un’assistenza che non hai chiesto. Chiedi subito il dettaglio e la disattivazione. Se il contratto non è stato richiesto, puoi recedere entro 14 giorni e segnalare il caso.',
    ],
    glossario: [
      {
        termine: 'Truffa',
        spiegazione: 'Un raggiro che convince la vittima a fare una scelta dannosa, come firmare un contratto o pagare.',
      },
      {
        termine: 'Phishing',
        spiegazione: 'Un messaggio o un sito falso che imita un’azienda per ottenere dati, codici o pagamenti.',
      },
      {
        termine: 'Spoofing',
        spiegazione: 'La tecnica di mostrare un numero o un indirizzo falso per sembrare un’azienda conosciuta.',
      },
      {
        termine: 'Telemarketing',
        spiegazione: 'La vendita o la promozione di prodotti e servizi per telefono.',
      },
      {
        termine: 'AGCOM',
        spiegazione: 'L’Autorità per le garanzie nelle comunicazioni, che vigila su telefonia e comunicazioni.',
      },
      {
        termine: 'Recesso',
        spiegazione: 'Il diritto di sciogliere un contratto entro un termine, di norma 14 o 30 giorni.',
      },
    ],
    passi: [
      {
        titolo: 'Non dare consensi al telefono',
        testo:
          'Non rispondere “sì” a domande che non capisci. Non fornire dati personali, codici o coordinate bancarie al telefono. Chiudi la chiamata e richiama tu il numero ufficiale dell’azienda.',
      },
      {
        titolo: 'Chiedi l’offerta per iscritto',
        testo:
          'Fatti inviare condizioni, prezzo, durata e costi accessori per iscritto. Confronta il documento con una bolletta vera. Se l’operatore non vuole lasciare traccia, è un segnale d’allarme.',
      },
      {
        titolo: 'Verifica l’interlocutore',
        testo:
          'Contatta l’azienda sui canali ufficiali e chiedi se quella persona lavora per lei. Controlla il sito e diffida dei nomi simili a quelli noti. La Polizia Postale consiglia di verificare sempre prima di dare un consenso.',
      },
      {
        titolo: 'Controlla bolletta e contratto',
        testo:
          'Leggi le voci una per una. Cerca servizi facoltativi, attivazioni e rinnovi che non hai chiesto. Confronta l’importo con quello dei mesi precedenti.',
      },
      {
        titolo: 'Recedi, segnala e conserva le prove',
        testo:
          'Per un’attivazione non richiesta, chiedi il recesso entro 14 giorni. Segnala il caso alla Polizia Postale e all’AGCOM o a un’associazione dei consumatori. Conserva offerte, registrazioni, bollette ed email.',
      },
    ],
    controlli: [
      'Non hai dato consensi, codici o dati bancari al telefono.',
      'Hai chiesto l’offerta scritta e hai verificato l’identità dell’interlocutore.',
      'Hai controllato bollette e contratto cercando voci non richieste.',
      'Per un’attivazione non richiesta, hai chiesto il recesso entro 14 giorni.',
      'Hai conservato prove, ricevute e segnalazioni.',
    ],
    quantoCiVuole: [
      'Una telefonata sospetta si chiude in pochi secondi. Non serve dare spiegazioni né lasciare i tuoi dati.',
      'Il controllo di una bolletta richiede pochi minuti. Confronta la voce sospetta con le condizioni del contratto.',
      'La richiesta di recesso per un’attivazione non richiesta va fatta entro 14 giorni. La segnalazione può richiedere più tempo.',
    ],
    quandoNo: [
      'Non tutte le bollette alte sono truffe. Un aumento può dipendere da consumi, conguagli o prezzi del mercato.',
      'Il recesso non cancella un debito che hai già pagato o dovuto per un servizio usato. Serve a chiudere il contratto.',
      'Se hai già dato un codice o pagato con carta, l’operatore telefonico non può annullare il pagamento. Parla subito con la banca.',
    ],
    seSbagli: [
      {
        titolo: 'Hai detto “sì” al telefono',
        testo:
          'Annota data, numero e nome dell’operatore. Chiedi all’azienda copia della registrazione e della richiesta di contratto. Se non hai firmato nulla, contesta l’attivazione.',
      },
      {
        titolo: 'Hai pagato o dato i dati della carta',
        testo:
          'Contatta subito la banca e chiedi il blocco della carta. Segnala l’operazione e conserva la denuncia. Se ti hanno convinto a fare un bonifico, chiedi alla banca di attivare il richiamo.',
      },
      {
        titolo: 'Il fornitore ignora la tua richiesta',
        testo:
          'Invia un reclamo scritto con raccomandata o posta certificata. Se non risponde nei termini, rivolgiti all’AGCOM o a un’associazione dei consumatori. Conserva tutto.',
      },
    ],
    tabella: {
      titolo: 'Segnali di allarme e cosa fare',
      colonne: ['Segnale', 'Perché è sospetto', 'Cosa fare'],
      righe: [
        ['Ti chiedono un “sì” al telefono', 'La risposta può essere registrata come consenso', 'Chiudi la chiamata e richiama il numero ufficiale'],
        ['Offerta troppo vantaggiosa e urgente', 'La fretta serve a evitare confronti', 'Chiedi il testo scritto e confronta i prezzi'],
        ['Ti chiedono un codice o dati della carta', 'Servono per pagamenti o accessi', 'Non darli e contatta la banca se li hai dati'],
        ['In bolletta compare un servizio mai richiesto', 'Può essere un’attivazione non richiesta', 'Chiedi dettaglio, recesso e segnala il caso'],
      ],
      nota: 'Fonti: Ministero delle Imprese e del Made in Italy, 9 consigli per difendersi dalle truffe (17 giugno 2025). Polizia Postale, Attenzione alle false offerte telefoniche (30 ottobre 2025). Legge 10 aprile 2026, n. 49.',
    },
    faq: [
      {
        domanda: 'Se dico “sì” al telefono, ho firmato un contratto?',
        risposta:
          'La Polizia Postale avvisa che un “sì” registrato può essere usato come consenso. Non rispondere a domande che non capisci. Se l’attivazione non è stata richiesta, contestala subito.',
      },
      {
        domanda: 'Come riconosco una bolletta con costi non richiesti?',
        risposta:
          'Confronta le voci con quelle del mese precedente. Cerca servizi facoltativi, attivazioni e rinnovi che non hai scelto. Chiedi al fornitore il dettaglio scritto della voce.',
      },
      {
        domanda: 'Posso annullare un contratto che non ho firmato?',
        risposta:
          'Per un’attivazione non richiesta puoi chiedere il recesso entro 14 giorni. Segnala il caso all’AGCOM o a un’associazione dei consumatori. Conserva la richiesta e i documenti.',
      },
      {
        domanda: 'Da quando è vietato il telemarketing per luce e gas?',
        risposta:
          'La legge 10 aprile 2026, numero 49, vieta le chiamate commerciali non richieste dopo 60 giorni dall’entrata in vigore. In pratica il divieto vale da giugno 2026. I contratti conclusi in violazione sono nulli.',
      },
      {
        domanda: 'Cosa faccio se ho già pagato?',
        risposta:
          'Contatta subito la banca e chiedi il blocco della carta o il richiamo del bonifico. Presenta denuncia alla Polizia Postale. Conserva ogni documento e ricevuta.',
      },
    ],
    professionista: [
      'Se hai già dato un consenso, un codice o pagato con carta o bonifico.',
      'Se l’importo contestato è alto o il fornitore non risponde al reclamo.',
      'Se il contratto riguarda un finanziamento o un servizio assicurativo.',
    ],
  },

  'spese-detraibili-730': {
    dueRighe:
      'Le spese detraibili riducono l’IRPEF e quasi sempre valgono il 19%. Ogni voce ha una franchigia o un tetto: si calcola solo la parte ammessa.',
    paroleSemplici: [
      'Detrarre non significa ricevere un rimborso. La detrazione riduce l’imposta che devi allo Stato. Se l’imposta è già bassa, la detrazione può non essere usata tutta.',
      'Le spese sanitarie si detraggono al 19% sulla parte che supera 129,11 €. Se spendi 1.000 €, la base di calcolo è 870,89 € e la detrazione è 165,47 €.',
      'Esempio: hai 1.129,11 € di spese sanitarie, cioè 1.000 € oltre la franchigia. Hai anche 3.000 € di interessi sul mutuo prima casa e 210 € di sport per un figlio di 10 anni. La detrazione è 190 € + 570 € + 39,90 € = 799,90 €.',
      'Le detrazioni non sono tutte uguali. Alcune spese hanno un limite annuo, altre una franchigia. Sopra 75.000 € di reddito complessivo scatta un tetto complessivo per alcune voci. Sopra 120.000 € la detrazione si riduce in proporzione.',
    ],
    glossario: [
      {
        termine: 'Detrazione',
        spiegazione: 'Una somma che riduce l’imposta già calcolata. Non è un rimborso e non si riceve in contanti.',
      },
      {
        termine: 'Deduzione',
        spiegazione: 'Una somma che riduce il reddito su cui si calcola l’imposta. È diversa dalla detrazione.',
      },
      { termine: 'IRPEF', spiegazione: 'L’imposta sul reddito delle persone fisiche, che si paga con aliquote a scaglioni.' },
      {
        termine: 'Franchigia',
        spiegazione: 'La parte di spesa che non si detrae. Per le spese sanitarie sono 129,11 € all’anno.',
      },
      {
        termine: 'Certificazione Unica',
        spiegazione: 'Il documento del sostituto d’imposta con redditi, ritenute e spese detraibili già comunicate.',
      },
      {
        termine: 'Aliquota',
        spiegazione: 'La percentuale usata per calcolare l’imposta o la detrazione. Per molte spese è il 19%.',
      },
    ],
    passi: [
      {
        titolo: 'Raccogli i documenti dell’anno',
        testo:
          'Prendi la Certificazione Unica, gli scontrini, le fatture e le prove dei pagamenti. Controlla che le spese siano intestate a te o a un familiare a carico. Verifica che i pagamenti siano tracciabili quando è richiesto.',
      },
      {
        titolo: 'Controlla le spese già presenti',
        testo:
          'Apri il 730 precompilato e cerca le voci già caricate. Confronta importi e codici con i tuoi documenti. Annota le spese che mancano.',
      },
      {
        titolo: 'Applica franchigie e tetti',
        testo:
          'Per le spese sanitarie togli prima 129,11 €. Per il mutuo prima casa calcola il 19% su non più di 4.000 € di interessi. Per ogni altra voce controlla il limite annuo.',
      },
      {
        titolo: 'Aggiungi le spese mancanti',
        testo:
          'Inserisci le spese assenti con il codice corretto. Se non sei sicuro del codice, chiedi al centro di assistenza fiscale. Non inventare importi o categorie.',
      },
      {
        titolo: 'Controlla il tetto per i redditi alti',
        testo:
          'Se il reddito complessivo supera 75.000 €, alcune detrazioni hanno un tetto complessivo. Il tetto dipende dal reddito e dai figli a carico. Sopra 120.000 € la detrazione si riduce in proporzione.',
      },
    ],
    controlli: [
      'Hai la Certificazione Unica e il 730 precompilato.',
      'Per ogni spesa hai trovato franchigia e limite annuo.',
      'Hai verificato che la spesa sia intestata a te o a un familiare a carico.',
      'Hai conservato scontrini, fatture e prova del pagamento.',
    ],
    quantoCiVuole: [
      'Con i documenti già ordinati, il controllo richiede circa mezz’ora. Le voci più complesse, come il mutuo, richiedono qualche minuto in più.',
      'La detrazione del 19% si calcola sulla parte ammessa. Con 1.000 € di spese sanitarie oltre la franchigia, la detrazione è 190 €.',
      'Se il reddito supera 75.000 €, il calcolo del tetto complessivo richiede più attenzione. Fatti controllare il risultato.',
    ],
    quandoNo: [
      'Se non hai imposta capiente, la detrazione può non essere usata tutta. La parte in eccesso non diventa un rimborso.',
      'Se la spesa è intestata a un familiare che non è a carico, non si detrae.',
      'Se la spesa riguarda un anno precedente, non entra nel 730 di quest’anno. Vale il principio di cassa.',
    ],
    seSbagli: [
      {
        titolo: 'Hai dimenticato una spesa',
        testo:
          'Puoi correggere il 730 prima della scadenza o con una dichiarazione integrativa. Conserva i documenti e verifica il codice corretto.',
      },
      {
        titolo: 'Hai inserito una spesa non ammessa',
        testo:
          'Correggi la dichiarazione e restituisci l’imposta non dovuta. Se il controllo arriva dopo, possono essere applicate sanzioni e interessi.',
      },
      {
        titolo: 'Hai perso uno scontrino',
        testo:
          'Cerca una copia presso il fornitore o la banca. Se non la trovi, non detrarre quella spesa. Meglio rinunciare a una detrazione che rischiare un controllo.',
      },
    ],
    tabella: {
      titolo: 'Limiti e importi principali nel 730/2026',
      colonne: ['Voce', 'Base di calcolo', 'Detrazione o limite'],
      righe: [
        ['Spese sanitarie', 'Importo oltre 129,11 €', '19%'],
        ['Interessi mutuo prima casa', 'Massimo 4.000 €', '19%, cioè fino a 760 €'],
        ['Istruzione scolastica', 'Massimo 1.000 € per studente', '19%, cioè fino a 190 €'],
        ['Sport per figli di 5-18 anni', 'Massimo 210 € per figlio', '19%, cioè fino a 39,90 €'],
        ['Trasporto pubblico', 'Massimo 250 €', '19%, cioè fino a 47,50 €'],
      ],
      nota: 'Importi dalle istruzioni del Modello 730/2026 (aggiornate al 28 maggio 2026) e dalle schede dell’Agenzia delle Entrate aggiornate al 24 giugno 2026.',
    },
    faq: [
      {
        domanda: 'Qual è la differenza tra detrazione e deduzione?',
        risposta:
          'La detrazione riduce l’imposta già calcolata. La deduzione riduce il reddito su cui si calcola l’imposta. Per questo la deduzione conviene di più a chi ha un’aliquota più alta.',
      },
      {
        domanda: 'Le spese sanitarie si detraggono tutte?',
        risposta:
          'No. Si detrae il 19% solo sulla parte che supera 129,11 € all’anno. La franchigia si applica una volta, sul totale delle spese sanitarie.',
      },
      {
        domanda: 'Cosa cambia sopra 75.000 € di reddito?',
        risposta:
          'Sopra 75.000 € di reddito complessivo alcune detrazioni hanno un tetto complessivo. Il tetto dipende dal reddito e dai figli a carico. Sopra 120.000 € la detrazione si riduce in proporzione.',
      },
      {
        domanda: 'Devo conservare lo scontrino?',
        risposta:
          'Sì. Conserva scontrini, fatture e prova del pagamento. I documenti servono se l’Agenzia delle Entrate controlla la dichiarazione.',
      },
      {
        domanda: 'Posso detrarre le spese dei figli?',
        risposta:
          'Sì, se i figli sono a carico e le spese rispettano i limiti. Le spese sanitarie dei figli si sommano a quelle della famiglia e la franchigia si applica al totale.',
      },
    ],
    professionista: [
      'Se hai redditi sopra 75.000 € o più redditi da fonti diverse.',
      'Se possiedi immobili o attività finanziarie all’estero.',
      'Se il 730 precompilato contiene voci che non riconosci o importi diversi dai tuoi documenti.',
    ],
  },

  'conti-e-carte-senza-costi': {
    dueRighe:
      'Un conto di base è gratuito con ISEE sotto 11.600 € e senza bollo. Negli altri conti confronta canone e bollo, e scegli la carta in base al saldo.',
    paroleSemplici: [
      'Il conto di base è un conto essenziale che le banche devono offrire a chiunque. Include operazioni fondamentali, come accredito di stipendio o pensione, bonifici e carta di debito.',
      'Se l’ISEE è inferiore a 11.600 €, il conto di base è gratuito e non paghi il bollo. Per i pensionati con pensione annua lorda fino a 18.000 € il canone è gratuito, ma il bollo di 34,20 € si paga.',
      'Esempio: un conto ordinario costa 6 € al mese e hai una giacenza media sopra 5.000 €. Il canone annuo è 72 € e il bollo è 34,20 €. Il totale è 106,20 € all’anno. Con lo stesso uso, un conto di base gratuito costa 0 €.',
      'La carta di debito preleva dal conto. La carta di credito a saldo rimborsa a fine mese l’intero importo. La carta revolving rateizza il debito e di solito ha tassi più alti.',
    ],
    glossario: [
      {
        termine: 'Conto di base',
        spiegazione: 'Un conto corrente essenziale, con operazioni minime e canone ridotto o gratuito.',
      },
      {
        termine: 'ISEE',
        spiegazione: 'L’indicatore della situazione economica equivalente, che misura reddito e patrimonio della famiglia.',
      },
      {
        termine: 'Imposta di bollo',
        spiegazione: 'Un’imposta sul conto corrente. Si paga 34,20 € all’anno se la giacenza media supera 5.000 €.',
      },
      {
        termine: 'Portabilità',
        spiegazione: 'Il trasferimento dei servizi di pagamento da un conto a un altro, chiesto alla nuova banca.',
      },
      {
        termine: 'Carta revolving',
        spiegazione: 'Una carta di credito che permette di pagare a rate l’importo speso, con interessi.',
      },
      {
        termine: 'TAEG',
        spiegazione: 'Il tasso annuo effettivo globale, che comprende interessi e costi del credito.',
      },
    ],
    passi: [
      {
        titolo: 'Controlla se hai diritto al conto di base gratuito',
        testo:
          'Se l’ISEE è inferiore a 11.600 €, chiedi il conto di base gratuito e senza bollo. Se sei pensionato con pensione annua lorda fino a 18.000 €, il canone è gratuito ma il bollo si paga. Porta la certificazione richiesta dalla banca.',
      },
      {
        titolo: 'Confronta il costo su dodici mesi',
        testo:
          'Prendi il canone annuo del tuo conto e aggiungi il bollo, se dovuto. Somma commissioni e operazioni extra che usi davvero. Confronta il totale con un conto di base o un conto leggero.',
      },
      {
        titolo: 'Scegli la carta in base al saldo',
        testo:
          'Se paghi sempre a fine mese, una carta a saldo può andare bene. Se non riesci a pagare tutto, evita la revolving. Leggi il TAEG e la quota capitale di ogni rata.',
      },
      {
        titolo: 'Chiedi la portabilità alla nuova banca',
        testo:
          'La portabilità è gratuita. La nuova banca trasferisce stipendio, pensioni e addebiti entro 12 giorni lavorativi. Se tarda, può doverti un indennizzo automatico.',
      },
      {
        titolo: 'Chiedi la chiusura del vecchio conto',
        testo:
          'La portabilità non chiude il vecchio conto da sola. Chiedi espressamente la chiusura. Conserva la conferma e controlla che non restino addebiti.',
      },
    ],
    controlli: [
      'Hai controllato se l’ISEE è sotto 11.600 € o se la pensione è sotto 18.000 € lordi.',
      'Hai sommato canone, bollo e operazioni su un anno.',
      'Hai letto il TAEG e le condizioni della carta.',
      'Per il cambio conto, hai chiesto portabilità e chiusura del vecchio conto.',
    ],
    quantoCiVuole: [
      'Il conto di base si apre in pochi giorni, se la banca ha i documenti. Chiedi quali certificazioni servono per la gratuità.',
      'Il cambio conto richiede al massimo 12 giorni lavorativi per il trasferimento dei servizi. La chiusura del vecchio conto dipende dalla tua richiesta.',
      'Un controllo del costo annuo richiede pochi minuti. Ti bastano il documento di sintesi e l’estratto conto.',
    ],
    quandoNo: [
      'Il conto di base non ha scoperto di conto né libretto di assegni. Se ti serve un fido, valuta un altro conto.',
      'Se usi molte operazioni fuori dal pacchetto, il conto di base può costare più di un conto ordinario. Confronta il totale annuo.',
      'La gratuità per ISEE basso non vale se l’ISEE non è valido o è scaduto. Controlla che sia in corso di validità.',
    ],
    seSbagli: [
      {
        titolo: 'Hai pagato il canone del conto di base senza averne diritto',
        testo:
          'Chiedi alla banca il rimborso e porta la certificazione ISEE o la prova della pensione. Conserva la richiesta scritta e la risposta.',
      },
      {
        titolo: 'Hai accettato una carta revolving senza leggere il TAEG',
        testo:
          'Chiedi il piano di rimborso e il TAEG. Se puoi, estingui il debito o aumenta la rata. Confronta il costo con un finanziamento ordinario.',
      },
      {
        titolo: 'Hai chiesto la portabilità e un addebito non è passato',
        testo:
          'Contatta subito la nuova banca e chiedi perché. Nel frattempo paga la bolletta o l’addebito con un altro metodo. Conserva la richiesta di portabilità.',
      },
    ],
    tabella: {
      titolo: 'Conto e carta: quando convengono',
      colonne: ['Strumento', 'Quando è gratuito o conviene', 'Cosa controllare'],
      righe: [
        ['Conto di base gratuito', 'ISEE inferiore a 11.600 €: niente canone e niente bollo', 'Operazioni incluse e certificazione ISEE'],
        ['Conto di base per pensionati', 'Pensione annua lorda fino a 18.000 €: canone gratuito', 'Bollo di 34,20 € all’anno'],
        ['Conto ordinario', 'Canone e bollo dipendono dalle condizioni', 'Totale annuo di canone, bollo e operazioni'],
        ['Carta revolving', 'Rateizza il debito, ma con interessi', 'TAEG, rata minima e quota capitale'],
      ],
      nota: 'Fonti: Banca d’Italia, L’economia per tutti, Il conto di base; guida Il conto corrente in parole semplici (agosto 2026); guida Il credito ai consumatori in parole semplici.',
    },
    faq: [
      {
        domanda: 'Il conto di base è sempre gratuito?',
        risposta:
          'No. È gratuito, e senza bollo, con ISEE inferiore a 11.600 €. Negli altri casi si paga il canone previsto dalla banca, che può essere più basso di quello di un conto ordinario.',
      },
      {
        domanda: 'Se la pensione supera 18.000 € come funziona?',
        risposta:
          'Il conto di base si può aprire, ma si paga il canone previsto dalla banca. Il bollo di 34,20 € si paga, salvo il caso dell’ISEE sotto 11.600 €.',
      },
      {
        domanda: 'La carta di debito si paga?',
        risposta:
          'Il conto di base include una carta di debito e le operazioni fondamentali. Alcune operazioni oltre il pacchetto possono avere un costo. Controlla il documento di sintesi.',
      },
      {
        domanda: 'Quanto tempo ci vuole per cambiare conto?',
        risposta:
          'La nuova banca deve completare la portabilità entro 12 giorni lavorativi. La chiusura del vecchio conto non è automatica: devi chiederla espressamente.',
      },
      {
        domanda: 'Posso chiudere il conto quando voglio?',
        risposta:
          'Sì. Il conto si può chiudere in qualsiasi momento senza spese di chiusura. Puoi dover pagare il canone per il periodo in cui è rimasto aperto e i servizi usati.',
      },
    ],
    professionista: [
      'Se il conto è cointestato o ci sono deleghe e addebiti ricorrenti.',
      'Se la banca rifiuta la portabilità o chiede spese di chiusura.',
      'Se stai pensando a una carta revolving per rateizzare una spesa che non puoi pagare subito.',
    ],
  },

  'risparmiare-sulla-spesa': {
    dueRighe:
      'Per confrontare due formati dello stesso prodotto guarda il prezzo al chilo o al litro. Il prezzo della confezione, da solo, non dice quale costa meno.',
    paroleSemplici: [
      'Nei negozi il prezzo unitario è il prezzo di un’unità di misura, come un chilo o un litro. Per i prodotti venduti a peso o volume deve essere esposto insieme al prezzo di vendita.',
      'Esempio: una confezione da 500 g costa 1,20 €. Il prezzo al chilo è 1,20 diviso 0,50, cioè 2,40 €/kg. Un formato da 1 kg a 2,10 € costa 2,10 €/kg: al chilo costa meno.',
      'Secondo l’ISTAT (l’Istituto nazionale di statistica), a novembre 2026 i prezzi al consumo sono saliti del 5,4% in un anno. Il carrello della spesa è salito del 2,2%. Confrontare il prezzo unitario aiuta a difendersi dagli aumenti.',
      'Il prezzo al chilo serve anche con gli sconti. Uno sconto del 30% su un prezzo già gonfiato può nascondere un prezzo più alto di un prodotto simile senza sconto.',
    ],
    glossario: [
      {
        termine: 'Prezzo unitario',
        spiegazione: 'Il prezzo di un’unità di misura del prodotto, come un chilo, un litro o un metro.',
      },
      {
        termine: 'Prezzo al chilo',
        spiegazione: 'Il prezzo unitario per i prodotti venduti a peso. Si ottiene dividendo il prezzo per i chilogrammi.',
      },
      {
        termine: 'Marca del supermercato',
        spiegazione: 'Il prodotto con il marchio del negozio, spesso prodotto in uno stabilimento che lavora anche per altri marchi.',
      },
      {
        termine: 'Scontrino',
        spiegazione: 'Il documento di vendita con prezzi, sconti e quantità. Serve per controllare e chiedere rimborsi.',
      },
      {
        termine: 'Volantino',
        spiegazione: 'Il pieghevole con le offerte del periodo. I prezzi vanno confrontati con quelli unitari.',
      },
      {
        termine: 'ISTAT',
        spiegazione: 'L’Istituto nazionale di statistica, che misura tra l’altro l’andamento dei prezzi al consumo.',
      },
    ],
    passi: [
      {
        titolo: 'Cerca il prezzo unitario',
        testo:
          'Guarda il cartello dello scaffale e la confezione. Cerca il prezzo per chilo, litro o pezzo. Se c’è, confronta quello invece del prezzo della confezione.',
      },
      {
        titolo: 'Calcolalo quando manca',
        testo:
          'Dividi il prezzo della confezione per la quantità in chilogrammi o litri. Per 500 g, la quantità è 0,50 kg. Per 750 ml, la quantità è 0,75 litri.',
      },
      {
        titolo: 'Confronta formati e prodotti simili',
        testo:
          'Metti a confronto lo stesso tipo di prodotto e la stessa qualità. Un formato grande può costare meno al chilo, ma solo se lo consumi tutto.',
      },
      {
        titolo: 'Controlla scadenze e scorte',
        testo:
          'Guarda la data di scadenza e la quantità che usi davvero. Il formato grande conviene se non finisce nella spazzatura. Per i prodotti a lunga conservazione puoi fare scorta con calma.',
      },
      {
        titolo: 'Verifica il prezzo alla cassa',
        testo:
          'Leggi lo scontrino e confronta il prezzo pagato con quello esposto. Controlla che lo sconto sia stato applicato. Se c’è una differenza, chiedila subito al punto vendita.',
      },
    ],
    controlli: [
      'Hai trovato il prezzo al chilo o al litro sullo scaffale o sulla confezione.',
      'Hai confrontato due formati usando lo stesso prezzo unitario.',
      'Hai controllato la scadenza e la quantità che consumi.',
      'Hai letto lo scontrino e verificato il prezzo applicato.',
    ],
    quantoCiVuole: [
      'Il confronto richiede pochi secondi sullo scaffale. Per due formati basta una divisione.',
      'Se in un anno compri 20 kg di un prodotto, passare da 2,40 €/kg a 2,10 €/kg riduce la spesa di 6 €.',
      'Il risparmio più grande arriva dalle scorte che consumi davvero. Non comprare solo per il formato grande.',
    ],
    quandoNo: [
      'Il prezzo unitario non basta se il prodotto è diverso. Confronta la stessa qualità e lo stesso uso.',
      'Se il formato grande scade prima che tu lo consumi, il risparmio si perde.',
      'Alcuni servizi, la ristorazione, le aste e gli oggetti d’arte sono esclusi dall’obbligo del prezzo unitario. Per i prodotti sfusi si espone solo il prezzo per unità di misura.',
    ],
    seSbagli: [
      {
        titolo: 'Hai pagato più del prezzo esposto',
        testo:
          'Chiedi subito al punto vendita di applicare il prezzo dello scaffale o del cartello. Conserva lo scontrino e la foto del prezzo. Se non risolvono, chiedi il rimborso della differenza.',
      },
      {
        titolo: 'Lo sconto non è stato applicato',
        testo:
          'Mostra lo scontrino e il volantino o il cartello. Chiedi il rimborso della differenza. Conserva la prova dello sconto esposto.',
      },
      {
        titolo: 'Hai comprato troppo e hai buttato',
        testo:
          'La prossima volta prendi il formato che consumi entro la scadenza. Il risparmio al chilo non vale se metà prodotto finisce nella spazzatura.',
      },
    ],
    tabella: {
      titolo: 'Confronto al chilo: un esempio',
      colonne: ['Confezione', 'Prezzo', 'Prezzo al chilo'],
      righe: [
        ['500 g', '1,20 €', '2,40 €/kg'],
        ['1 kg', '2,10 €', '2,10 €/kg'],
        ['500 g in offerta', '0,99 €', '1,98 €/kg'],
      ],
      nota: 'Esempio di calcolo. Sullo scaffale cerca il prezzo unitario già esposto; se manca, dividi il prezzo per la quantità in chilogrammi o litri.',
    },
    faq: [
      {
        domanda: 'Perché il prezzo al chilo è più utile del prezzo della confezione?',
        risposta:
          'Perché mette a confronto la stessa quantità di prodotto. Una confezione più grande può costare meno al chilo anche se il prezzo totale è più alto.',
      },
      {
        domanda: 'Lo sconto in volantino è sempre conveniente?',
        risposta:
          'No. Uno sconto può essere calcolato su un prezzo già gonfiato. Confronta il prezzo unitario con quello di un prodotto simile e con il prezzo dei giorni prima.',
      },
      {
        domanda: 'Cosa faccio se il prezzo alla cassa è diverso?',
        risposta:
          'Chiedi subito che venga applicato il prezzo esposto. Conserva lo scontrino e una foto del cartello. Se il negozio non risolve, chiedi il rimborso della differenza.',
      },
      {
        domanda: 'Conviene sempre il formato grande?',
        risposta:
          'No. Conviene se il prezzo al chilo è più basso e se consumi tutto il prodotto entro la scadenza. Se lo butti, il risparmio si perde.',
      },
      {
        domanda: 'Il prezzo unitario è obbligatorio?',
        risposta:
          'Sì, per i prodotti offerti ai consumatori il prezzo per unità di misura va indicato insieme al prezzo di vendita. Non serve quando coincide con il prezzo di vendita. Ci sono alcune esclusioni, come servizi e aste.',
      },
    ],
    professionista: [
      'Se una differenza di prezzo o uno sconto riguarda un importo rilevante e il negozio non risponde.',
      'Se il prodotto è difettoso o l’etichetta non riporta il prezzo unitario.',
      'Se hai un budget molto stretto e faticisci a chiudere il mese.',
    ],
  },
};
