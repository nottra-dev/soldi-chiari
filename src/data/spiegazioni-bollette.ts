import type { Spiegazione } from './tipi';

export const spiegazioniBollette: Record<string, Spiegazione> = {
  'come-leggere-bolletta-luce': {
    dueRighe:
      'Una bolletta della luce ha sempre gli stessi cinque punti. Se li trovi, capisci perché paghi quella cifra.',
    paroleSemplici: [
      'Prendi l’ultima bolletta e mettila sul tavolo. Non partire dal totale: parti dall’alto.',
      'In alto trovi il periodo, cioè i mesi che stai pagando. Poco sotto ci sono due numeri: la lettura di partenza e quella di arrivo del contatore.',
      'La differenza fra le due letture è il consumo, misurato in kWh, cioè chilowattora: l’unità che misura l’energia.',
      'Esempio: se il contatore passa da 10.500 a 10.750, hai consumato 250 kWh. A 0,15 € per kWh, l’energia costa 37,50 €.',
      'Poi arrivano trasporto, oneri e imposte. Per questo il totale è sempre più alto della sola energia.',
    ],
    glossario: [
      {
        termine: 'POD',
        spiegazione:
          'Il codice che identifica il tuo contatore della luce. Inizia con due lettere fisse, I e T, e non cambia se cambi fornitore.',
      },
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora. Misura quanta energia consumi: è come il litro per l’acqua.',
      },
      {
        termine: 'Materia energia',
        spiegazione:
          'La parte che paga l’energia consumata e le quote fisse del contratto. È l’unica voce su cui il fornitore fa la sua offerta.',
      },
      {
        termine: 'Oneri di sistema',
        spiegazione:
          'Soldi che vanno allo Stato per incentivi e altre spese decise per legge. Sono uguali per tutti i fornitori.',
      },
      {
        termine: 'Accisa',
        spiegazione: 'Un’imposta fissa su ogni kWh consumato. La incassa lo Stato, non il fornitore.',
      },
      {
        termine: 'Lettura stimata',
        spiegazione:
          'Il fornitore non ha letto il contatore e stima il consumo. Può essere sbagliata in alto o in basso, e si corregge con il conguaglio.',
      },
    ],
    passi: [
      {
        titolo: 'Trova il POD e il periodo',
        testo:
          'Cerca in alto il codice POD, cioè quello del contatore. Controlla che sia lo stesso della bolletta precedente. Accanto leggi il periodo: sono i mesi che stai pagando.',
      },
      {
        titolo: 'Confronta le due letture',
        testo:
          'Sottrai la lettura di partenza da quella di arrivo. Il risultato sono i kWh consumati. Se le date delle letture non cadono dentro il periodo, lo scarto è normale, ma deve essere piccolo.',
      },
      {
        titolo: 'Calcola il costo di un kWh',
        testo:
          'Dividi il totale della bolletta per i kWh. Ottieni il prezzo vero di ogni kWh, l’unico numero che puoi confrontare con un’altra offerta.',
      },
      {
        titolo: 'Cerca la parola stimata',
        testo:
          'Se compare vicino alla lettura, stai pagando un consumo calcolato e non letto. Fai l’autolettura e comunicala al fornitore.',
      },
      {
        titolo: 'Controlla i servizi extra',
        testo:
          'In fondo possono esserci voci facoltative, come la protezione degli elettrodomestici. Se non le hai chieste, puoi farle togliere.',
      },
    ],
    controlli: [
      'Il POD è identico a quello della bolletta prima.',
      'I kWh sono simili a quelli dello stesso periodo dell’anno scorso.',
      'La lettura non è segnata come stimata.',
      'Il totale diviso per i kWh dà un numero che riconosci.',
    ],
    quantoCiVuole: [
      'La prima lettura completa richiede circa dieci minuti. Dalla seconda bastano due minuti.',
      'Il controllo non costa niente. Una rettifica può valere da pochi euro a qualche centinaio, secondo l’errore.',
      'Scrivere al fornitore per chiedere una rettifica è gratuito. Non serve un intermediario.',
    ],
    quandoNo: [
      'La bolletta contiene un conguaglio di più mesi: il consumo non è quello del solo periodo scritto in alto.',
      'Hai appena cambiato fornitore: la prima bolletta può contenere la chiusura del vecchio contratto.',
      'La fornitura è nuova e non hai ancora una bolletta precedente da confrontare.',
      'Il contatore è guasto o non raggiungibile: la lettura manca e il consumo è per forza stimato.',
    ],
    seSbagli: [
      {
        titolo: 'Paghi una stima troppo alta',
        testo:
          'Il debito non sparisce: il conguaglio successivo lo corregge. Se però la stima è sbagliata di molto, chiedi subito la rettifica con l’autolettura.',
      },
      {
        titolo: 'Non controlli il POD',
        testo:
          'Puoi pagare la bolletta di un’altra casa o di un’altra persona. In quel caso chiedi il rimborso al fornitore e segnala l’errore subito.',
      },
      {
        titolo: 'Sbagli a dividere per i kWh',
        testo:
          'Confronti due offerte su numeri diversi e scegli quella sbagliata. Rifai la divisione: totale diviso kWh consumati.',
      },
    ],
  },

  'come-leggere-bolletta-gas': {
    dueRighe:
      'La bolletta del gas si legge come quella della luce, ma il consumo si misura in metri cubi e poi si converte in energia.',
    paroleSemplici: [
      'Il gas esce dal contatore misurato in Smc, cioè metri cubi standard: il volume di gas che hai usato.',
      'La bolletta però ti fa pagare l’energia, non il volume. Per questo il fornitore moltiplica gli Smc per un numero che dipende dal potere calorifico del gas.',
      'Esempio: 100 Smc diventano più o meno 1.050 kWh. Se paghi 0,50 € per Smc di materia prima, sono 50 € prima delle altre voci.',
      'Le quote fisse del gas sono più alte di quelle della luce. Le paghi anche in agosto, quando il riscaldamento è spento.',
      'In fondo trovi oneri, trasporto e imposte. Come per la luce, il totale è più alto del solo gas consumato.',
    ],
    glossario: [
      {
        termine: 'PDR',
        spiegazione: 'Il codice del tuo contatore del gas. Come il POD per la luce, resta uguale anche se cambi fornitore.',
      },
      {
        termine: 'Smc',
        spiegazione:
          'Il metro cubo standard. Misura il volume di gas in condizioni di riferimento, così il numero è confrontabile.',
      },
      {
        termine: 'Potere calorifico',
        spiegazione:
          'Quanta energia contiene un metro cubo di gas. Cambia poco da zona a zona e serve per passare da Smc a kWh.',
      },
      {
        termine: 'Quota fissa',
        spiegazione: 'La parte della bolletta che paghi anche se non consumi gas. Copre il contatore e il contratto.',
      },
      {
        termine: 'Autolettura',
        spiegazione: 'Il numero che leggi tu sul contatore e comunichi al fornitore. Evita le bollette stimate.',
      },
      {
        termine: 'Accisa',
        spiegazione: 'Un’imposta sullo smc consumato. La incassa lo Stato e vale anche per il gas da riscaldamento.',
      },
    ],
    passi: [
      {
        titolo: 'Parti dal contatore e dal PDR',
        testo:
          'Apri il vano del contatore e leggi il numero. Poi cerca il PDR in bolletta: deve coincidere con quello del contratto.',
      },
      {
        titolo: 'Leggi gli Smc del periodo',
        testo:
          'Sottrai la lettura iniziale da quella finale. Ottieni gli Smc consumati. Se la bolletta riporta anche i kWh, controlla che il rapporto sia di circa dieci volte.',
      },
      {
        titolo: 'Dividi le voci fisse da quelle a consumo',
        testo:
          'Le quote fisse ci sono sempre, anche con consumo zero. Le voci a consumo crescono con gli Smc. Sapere quale parte pesa ti dice dove puoi risparmiare.',
      },
      {
        titolo: 'Comunica l’autolettura',
        testo:
          'Ogni mese, o quando il fornitore la chiede, scrivi il numero sul sito o con l’app. Così la bolletta non è stimata.',
      },
      {
        titolo: 'Confronta lo stesso periodo',
        testo:
          'Il gas si consuma d’inverno. Confronta la bolletta di gennaio con gennaio dell’anno prima, non con luglio.',
      },
    ],
    controlli: [
      'Il PDR in bolletta è quello del tuo contatore.',
      'Il rapporto fra Smc e kWh è di circa dieci a uno.',
      'Le quote fisse sono indicate a parte.',
      'Non ci sono servizi extra che non hai chiesto.',
    ],
    quantoCiVuole: [
      'Leggere una bolletta del gas richiede circa dieci minuti la prima volta.',
      'L’autolettura richiede due minuti al mese. Basta quella per evitare le stime.',
      'Una rettifica per lettura sbagliata non costa nulla. I rimborsi arrivano in bolletta, di solito entro due fatture.',
    ],
    quandoNo: [
      'Il contatore è in un locale chiuso o non accessibile: devi chiedere al proprietario o all’amministratore.',
      'Hai un bombolone o il gas in bombole: la bolletta non esiste e le regole sono diverse.',
      'La casa è vuota da mesi: paghi comunque le quote fisse, e il consumo zero non le cancella.',
      'Il condominio ha un contatore centralizzato: la ripartizione la fa l’amministratore, non il fornitore.',
    ],
    seSbagli: [
      {
        titolo: 'Non comunichi l’autolettura',
        testo:
          'Il fornitore stima e il conguaglio arriva dopo. In inverno la stima può essere molto più bassa del vero, e il conto finale fa male.',
      },
      {
        titolo: 'Confronti Smc con kWh',
        testo:
          'Sono unità diverse: i numeri non sono paragonabili. Se confronti due offerte, usa la stessa unità e lo stesso periodo.',
      },
      {
        titolo: 'Dimentichi le quote fisse',
        testo:
          'Un’offerta con un buon prezzo al metro cubo può costare di più di un’altra, se le quote fisse sono alte. Guarda sempre la somma annua.',
      },
    ],
  },

  'costo-al-kwh': {
    dueRighe:
      'Il costo di un kWh è il totale della bolletta diviso i kWh consumati. È l’unico numero che ti permette di confrontare due offerte.',
    paroleSemplici: [
      'Il prezzo scritto nell’offerta non è quello che paghi. Copre solo l’energia, non trasporto, oneri e imposte.',
      'Prendi una bolletta vera e dividi il totale per i kWh. Se hai pagato 82,50 € per 250 kWh, ogni kWh ti è costato 0,33 €.',
      'Nella stessa bolletta l’energia poteva costare 0,15 € per kWh. Il resto sono le altre voci, che nessuna offerta può abbassare.',
      'Per confrontare due offerte, rifai lo stesso conto con i tuoi consumi annui. Non usare il prezzo pubblicitario.',
      'Il calcolatore qui sotto fa la prima parte: kWh e prezzo dell’energia, più l’imposta.',
    ],
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora, l’unità con cui si misura l’energia elettrica consumata.',
      },
      {
        termine: 'Prezzo monorario',
        spiegazione: 'Un prezzo unico per tutte le ore del giorno. Si contrappone alla tariffa a fasce orarie.',
      },
      {
        termine: 'Quota fissa',
        spiegazione: 'La parte della bolletta che paghi anche se consumi zero. Dipende dal contatore e dal contratto.',
      },
      {
        termine: 'Oneri di sistema',
        spiegazione: 'Voci decise per legge, uguali per tutti. Non dipendono dall’offerta che scegli.',
      },
      {
        termine: 'Consumo annuo',
        spiegazione: 'I kWh che usi in dodici mesi. È il numero da inserire per stimare il costo di un’offerta.',
      },
      {
        termine: 'Imposta sul valore aggiunto',
        spiegazione:
          'L’imposta che si aggiunge al totale. Sull’energia delle case è al 10%, quindi un decimo del prezzo.',
      },
    ],
    passi: [
      {
        titolo: 'Prendi una bolletta completa',
        testo:
          'Serve una bolletta con il totale e i kWh. Se hai solo il prezzo dell’offerta, non puoi calcolare il costo vero.',
      },
      {
        titolo: 'Dividi il totale per i kWh',
        testo:
          'Usa il totale comprensivo di imposte. Il risultato è il costo reale di un kWh, quello che paghi davvero.',
      },
      {
        titolo: 'Separa l’energia dalle altre voci',
        testo:
          'Guarda quanto pesa la materia energia. Il resto non cambia con il fornitore, quindi non entra nel confronto.',
      },
      {
        titolo: 'Rifai il conto sui tuoi consumi annui',
        testo:
          'Moltiplica il costo per kWh dell’offerta nuova per i tuoi kWh annui. Aggiungi le quote fisse. Solo allora vedi la differenza.',
      },
    ],
    controlli: [
      'Hai usato il totale con le imposte, non il prezzo dell’offerta.',
      'I kWh sono quelli del periodo scritto in alto.',
      'Hai aggiunto le quote fisse al confronto annuo.',
      'Hai usato lo stesso periodo dell’anno per entrambe le offerte.',
    ],
    quantoCiVuole: [
      'Il conto richiede due minuti con la calcolatrice del telefono.',
      'Cambiare fornitore è gratuito e non serve un tecnico. Il contatore resta lo stesso.',
      'Un risparmio realistico sta fra il 5% e il 15% della bolletta, non di più.',
    ],
    quandoNo: [
      'La bolletta contiene un conguaglio: il costo per kWh del periodo non è confrontabile.',
      'Hai una tariffa a fasce orarie: il costo medio dipende da quando consumi.',
      'La casa è vuota per mesi: le quote fisse pesano molto e falsano il confronto.',
      'La bolletta include servizi extra: toglili prima di calcolare.',
    ],
    seSbagli: [
      {
        titolo: 'Confronti solo il prezzo dell’energia',
        testo:
          'Scegli un’offerta che sembra più bassa e paghi di più. Il confronto va fatto sul totale annuo, non sul prezzo in euro per kWh.',
      },
      {
        titolo: 'Dimentichi l’imposta',
        testo:
          'Sull’energia delle case l’imposta è al 10%. Un prezzo senza imposta è più basso del vero di un decimo.',
      },
      {
        titolo: 'Usi un consumo finto',
        testo:
          'Se dichiari 2.000 kWh e ne consumi 3.500, la stima è sbagliata. Prendi il consumo dal contatore o dall’ultima bolletta annua.',
      },
    ],
  },

  'bolletta-stimata-o-effettiva': {
    dueRighe:
      'Una bolletta stimata calcola il consumo senza leggere il contatore. Una effettiva parte da un numero letto davvero.',
    paroleSemplici: [
      'Quando il fornitore non riesce a leggere il contatore, stima il consumo con i tuoi mesi precedenti.',
      'La stima non è un errore: è una scorciatoia. Diventa un problema quando si allontana dal consumo vero.',
      'Esempio: paghi 200 kWh stimati e ne hai consumati 260. Il conguaglio successivo ti chiede i 60 kWh di differenza tutti insieme.',
      'Puoi evitarlo comunicando tu il numero del contatore. Si chiama autolettura e la maggior parte dei fornitori la accetta ogni mese.',
      'La bolletta deve dirti se la lettura è effettiva, stimata o comunicata da te. Cerca la parola accanto al consumo.',
    ],
    glossario: [
      {
        termine: 'Autolettura',
        spiegazione: 'Il numero del contatore che leggi tu e comunichi al fornitore, via sito, app o telefono.',
      },
      {
        termine: 'Conguaglio',
        spiegazione:
          'La correzione che arriva dopo. Se hai pagato stime diverse dal consumo vero, la differenza si recupera o si restituisce.',
      },
      {
        termine: 'Lettura effettiva',
        spiegazione: 'Una lettura presa davvero dal contatore, dal fornitore o dal distributore.',
      },
      {
        termine: 'Distributore',
        spiegazione:
          'L’azienda che gestisce i contatori e la rete. Non è il fornitore che ti manda la bolletta, ma è quella che legge i contatori.',
      },
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora: l’unità che misura il consumo di energia elettrica.',
      },
    ],
    passi: [
      {
        titolo: 'Cerca la parola giusta',
        testo:
          'Accanto al consumo deve esserci scritto effettiva, stimata o comunicata. Se non c’è, chiedi al fornitore di indicarla.',
      },
      {
        titolo: 'Leggi il contatore',
        testo:
          'Annota il numero e la data. Confrontalo con la lettura di partenza della bolletta: la differenza ti dice quanto hai consumato davvero.',
      },
      {
        titolo: 'Comunica l’autolettura',
        testo:
          'Invia il numero dal sito o dall’app del fornitore. Conserva la conferma: serve se la bolletta successiva ignora il dato.',
      },
      {
        titolo: 'Controlla il conguaglio',
        testo:
          'Quando arriva, verifica che i kWh recuperati corrispondano alla differenza che avevi calcolato. Se non torna, chiedi il dettaglio.',
      },
    ],
    controlli: [
      'La bolletta dice se la lettura è stimata.',
      'Il numero del contatore corrisponde a quello comunicato.',
      'Il conguaglio non supera la differenza reale.',
      'La data della lettura è dentro il periodo di fatturazione.',
    ],
    quantoCiVuole: [
      'L’autolettura richiede due minuti al mese.',
      'Una rettifica si chiede in pochi minuti ed è gratuita.',
      'Il conguaglio arriva di solito entro una o due bollette. Non è una penale.',
    ],
    quandoNo: [
      'Il contatore è inaccessibile o guasto: la stima è l’unica strada finché non lo riparano.',
      'Hai cambiato fornitore: la lettura di chiusura può richiedere qualche settimana.',
      'La casa è in affitto e il contatore è in un locale chiuso: serve il proprietario.',
      'Il consumo è cambiato molto, per esempio per una nuova famiglia in casa: la stima sbaglia di più.',
    ],
    seSbagli: [
      {
        titolo: 'Aspetti il conguaglio',
        testo:
          'Il conto arriva tutto insieme e pesa su un mese solo. Comunica l’autolettura appena vedi una stima.',
      },
      {
        titolo: 'Non annoti la lettura comunicata',
        testo:
          'Senza la conferma è difficile dimostrare che l’hai inviata. Conserva la mail o lo screenshot.',
      },
      {
        titolo: 'Pensi che la stima sia un errore del fornitore',
        testo:
          'La stima è prevista dal contratto. Diventa un errore solo se il numero è lontano dal consumo reale, e allora si corregge con una rettifica.',
      },
    ],
  },

  'cambiare-fornitore': {
    dueRighe:
      'Cambiare fornitore di luce o gas è gratuito e non tocca il contatore. Cambia solo chi ti manda la bolletta.',
    paroleSemplici: [
      'Scegli l’offerta, firmi il contratto e aspetti la data di passaggio. Non serve staccare nulla e non viene nessun tecnico.',
      'Ti servono tre dati: il codice del contatore, il tuo codice fiscale e l’indirizzo della fornitura.',
      'Esempio: firmi il 10 marzo con decorrenza 1 maggio. Fino al 30 aprile paghi il vecchio fornitore.',
      'Il vecchio fornitore ti manda una bolletta di chiusura con i consumi fino al passaggio. Non è una penale.',
      'Prima di firmare guarda la somma annua, non lo sconto del primo mese.',
    ],
    glossario: [
      {
        termine: 'POD',
        spiegazione: 'Il codice del contatore della luce. Serve al nuovo fornitore per prendere in carico la fornitura.',
      },
      {
        termine: 'PDR',
        spiegazione: 'Il codice del contatore del gas. Ha la stessa funzione del POD, ma per il gas.',
      },
      {
        termine: 'Decorrenza',
        spiegazione: 'La data da cui il nuovo contratto produce effetti. Da quel giorno paghi il nuovo fornitore.',
      },
      {
        termine: 'Bolletta di chiusura',
        spiegazione: 'L’ultima fattura del vecchio fornitore. Copre i consumi fino al giorno del passaggio.',
      },
      {
        termine: 'Codice fiscale',
        spiegazione: 'La sequenza che identifica te come cliente. Serve per intestare il contratto.',
      },
      {
        termine: 'Offerta a prezzo fisso',
        spiegazione:
          'Un prezzo bloccato per un periodo, di solito dodici o ventiquattro mesi. Dopo scade e passa al prezzo variabile.',
      },
    ],
    passi: [
      {
        titolo: 'Prepara i tre dati',
        testo:
          'Apri una bolletta e copia il codice del contatore, il tuo codice fiscale e l’indirizzo esatto della fornitura.',
      },
      {
        titolo: 'Confronta la somma annua',
        testo:
          'Usa i tuoi consumi annui e somma energia, quote fisse e imposte. Lo sconto del primo mese non dice quanto spendi in un anno.',
      },
      {
        titolo: 'Firma e aspetta la data',
        testo:
          'Il contratto indica la decorrenza. Il passaggio avviene senza interruzioni: il giorno del cambio non devi fare nulla.',
      },
      {
        titolo: 'Controlla la bolletta di chiusura',
        testo:
          'Verifica che i consumi arrivino alla data del passaggio. Poi controlla la prima bolletta del nuovo fornitore: deve partire dallo stesso giorno.',
      },
    ],
    controlli: [
      'Il codice del contatore è quello giusto.',
      'La decorrenza è scritta nel contratto.',
      'La bolletta di chiusura finisce il giorno del passaggio.',
      'La prima bolletta nuova non ripete gli stessi consumi.',
    ],
    quantoCiVuole: [
      'La richiesta richiede dieci minuti. Il passaggio arriva di solito in una o due settimane.',
      'Cambiare fornitore è gratuito. Il contatore resta uguale e non paghi penali.',
      'Il risparmio realistico sta fra il 5% e il 15% della bolletta annua.',
    ],
    quandoNo: [
      'Hai bollette non pagate con il vecchio fornitore: il passaggio può essere bloccato.',
      'La fornitura è intestata a un’altra persona: serve il suo consenso.',
      'Sei in un condominio con fornitura centralizzata: il contratto è dell’amministratore.',
      'Hai un contatore da allacciare o una casa nuova: serve prima l’attivazione.',
    ],
    seSbagli: [
      {
        titolo: 'Dai per fatto il cambio senza conferma',
        testo:
          'Il passaggio può slittare per un errore nei dati. Controlla la conferma del nuovo fornitore e la data di decorrenza.',
      },
      {
        titolo: 'Lasci bollette aperte',
        testo:
          'Il vecchio fornitore può bloccare il passaggio. Paga o contesta gli importi prima di firmare il nuovo contratto.',
      },
      {
        titolo: 'Scegli solo in base allo sconto',
        testo:
          'Lo sconto del primo mese vale pochi euro. Guarda il prezzo di ogni chilowattora e la quota fissa per dodici mesi.',
      },
    ],
  },

  'bolletta-troppo-alta': {
    dueRighe:
      'Una bolletta alta di solito ha una causa precisa: consumi, stime, conguagli o servizi extra. Si trova confrontando i numeri.',
    paroleSemplici: [
      'Prima di chiamare il fornitore, confronta la bolletta con quella dello stesso periodo dell’anno prima.',
      'Guarda tre numeri: i chilowattora (kWh) consumati, il prezzo di ogni kWh e il periodo fatturato.',
      'Esempio: la bolletta è raddoppiata, ma i kWh sono gli stessi. Allora il problema è nel prezzo o nelle voci extra.',
      'Se i kWh sono cresciuti, cerca la causa in casa: riscaldamento, elettrodomestici nuovi, perdite o un conguaglio.',
      'Una bolletta con tre mesi di consumi sembra sempre enorme. Controlla quante settimane copre.',
    ],
    glossario: [
      {
        termine: 'Premium',
        spiegazione: 'Un servizio extra a pagamento, come l’assistenza sugli elettrodomestici. Si può togliere.',
      },
      {
        termine: 'Potenza impegnata',
        spiegazione:
          'La potenza massima che il contatore ti lascia usare, misurata in kW. Se la alzi, la quota fissa cresce.',
      },
      {
        termine: 'Autolettura',
        spiegazione: 'Il numero del contatore che comunichi tu. Serve a evitare le stime.',
      },
      {
        termine: 'Conguaglio',
        spiegazione: 'La differenza fra quello che hai pagato con le stime e il consumo reale.',
      },
      {
        termine: 'Quota fissa',
        spiegazione: 'La parte che paghi anche senza consumare. Dipende dal contatore e dalla potenza.',
      },
      {
        termine: 'Materia energia',
        spiegazione: 'La voce che paga l’energia consumata. È quella che cambia da fornitore a fornitore.',
      },
    ],
    passi: [
      {
        titolo: 'Confronta consumo e periodo',
        testo:
          'Metti una bolletta accanto a quella di un anno fa. Se i giorni sono simili e i kWh no, il consumo è cambiato davvero.',
      },
      {
        titolo: 'Cerca stime e conguagli',
        testo:
          'Leggi se la lettura è stimata e se c’è un conguaglio. Molte bollette alte sono solo il recupero di mesi precedenti.',
      },
      {
        titolo: 'Controlla il prezzo e la potenza',
        testo:
          'Moltiplica il costo di un chilowattora per i chilowattora consumati. Poi guarda se la potenza impegnata è cresciuta. Entrambe le voci alzano il conto.',
      },
      {
        titolo: 'Cerca i servizi extra',
        testo:
          'Scorri le voci in fondo. Premi, protezioni e assistenze si sommano e spesso nessuno le ha chieste.',
      },
      {
        titolo: 'Chiedi il dettaglio',
        testo:
          'Se i numeri non tornano, scrivi al fornitore e chiedi il calcolo voce per voce. La risposta arriva di solito entro trenta giorni.',
      },
    ],
    controlli: [
      'Hai confrontato lo stesso periodo dell’anno prima.',
      'Hai controllato se la lettura è stimata.',
      'Hai verificato la potenza impegnata.',
      'Hai cercato servizi extra da togliere.',
    ],
    quantoCiVuole: [
      'Il controllo richiede circa quindici minuti con due bollette in mano.',
      'Una richiesta di dettaglio è gratuita e la risposta arriva entro un mese circa.',
      'Togliere un servizio extra vale di solito pochi euro al mese, non centinaia.',
    ],
    quandoNo: [
      'La casa è cambiata: nuova famiglia, nuovo riscaldamento, nuovi elettrodomestici. Allora il consumo è vero.',
      'La bolletta copre un periodo più lungo del solito: il confronto mese per mese non torna.',
      'Hai un contatore guasto: il consumo può essere stimato per mesi.',
      'Il prezzo è variabile e il mercato è salito: il conto cresce anche senza errori.',
    ],
    seSbagli: [
      {
        titolo: 'Pensi subito a un errore',
        testo:
          'Perdi tempo e non trovi la causa. Parti dai tre numeri: consumo, prezzo, periodo.',
      },
      {
        titolo: 'Paghi senza capire',
        testo:
          'Una bolletta contestata va pagata solo per la parte non contestata. Scrivi al fornitore e conserva la richiesta.',
      },
      {
        titolo: 'Non chiedi il dettaglio',
        testo:
          'Senza il calcolo voce per voce non puoi dimostrare l’errore. Chiedilo per iscritto e conserva la risposta.',
      },
    ],
  },

  'mercato-libero-e-tutelato': {
    dueRighe:
      'Dal 2024 le case sono tutte nel mercato libero. La tutela resta solo per alcune persone vulnerabili, con regole precise.',
    paroleSemplici: [
      'Nel mercato libero il prezzo lo decide il fornitore con l’offerta che firmi. Puoi cambiare quando vuoi.',
      'Nella tutela il prezzo lo decide l’autorità dell’energia, con aggiornamenti periodici. Non è un prezzo più basso per forza.',
      'Esempio: due famiglie con gli stessi consumi possono pagare 600 € o 750 € all’anno, solo per l’offerta scelta.',
      'Dalla fine della tutela, chi non ha scelto è passato a un’offerta del proprio fornitore. Si chiama offerta di salvaguardia.',
      'Alcune persone hanno diritto di restare nella tutela. Sono i vulnerabili: over 75, percettori di bonus sociale, disabili gravi.',
    ],
    glossario: [
      {
        termine: 'Mercato libero',
        spiegazione: 'Il regime in cui ogni fornitore propone le sue offerte e il cliente sceglie.',
      },
      {
        termine: 'Tutela',
        spiegazione:
          'Il vecchio regime a prezzo deciso dall’autorità. Resta solo per alcune categorie, non per tutti.',
      },
      {
        termine: 'Vulnerabile',
        spiegazione:
          'Una persona con diritto a condizioni protette: over 75, disabilità grave, bonus sociale o abitazione in zona alluvionata.',
      },
      {
        termine: 'Autorità dell’energia',
        spiegazione:
          'L’ente pubblico che fissa le regole del settore e, nella tutela, anche il prezzo: si chiama ARERA, cioè l’Autorità di regolazione per energia, reti e ambiente.',
      },
      {
        termine: 'Salvaguardia',
        spiegazione:
          'L’offerta applicata a chi non ha scelto un nuovo fornitore dopo la fine della tutela. Non è la tutela.',
      },
      {
        termine: 'Bonus sociale',
        spiegazione: 'Uno sconto in bolletta per le famiglie con reddito basso. Si ottiene con la dichiarazione dei redditi.',
      },
    ],
    passi: [
      {
        titolo: 'Riconosci il regime dalla bolletta',
        testo:
          'Cerca la dicitura mercato libero o tutela nella prima pagina. Se non la trovi, chiedi al fornitore per iscritto.',
      },
      {
        titolo: 'Controlla se sei vulnerabile',
        testo:
          'Guarda l’età, la disabilità e la presenza del bonus sociale. Se rientri, puoi chiedere il passaggio alla tutela.',
      },
      {
        titolo: 'Guarda la data, non il nome',
        testo:
          'L’offerta di salvaguardia ha un nome che cambia. Conta la data di scadenza e il prezzo, non l’etichetta.',
      },
      {
        titolo: 'Scegli con la somma annua',
        testo:
          'Prendi i tuoi consumi annui e confronta il costo totale delle offerte. Poi controlla durata, prezzo fisso o variabile e costi di uscita.',
      },
    ],
    controlli: [
      'La bolletta dice in quale regime sei.',
      'Conosci la data di scadenza della tua offerta.',
      'Sai se hai diritto alla tutela come vulnerabile.',
      'Hai confrontato la somma annua, non il prezzo spot.',
    ],
    quantoCiVuole: [
      'Capire il tuo regime richiede cinque minuti.',
      'Confrontare tre offerte richiede mezz’ora, con i consumi annui in mano.',
      'Cambiare fornitore è gratuito e richiede dieci minuti di pratica.',
    ],
    quandoNo: [
      'La fornitura è intestata a un’altra persona: decide lei.',
      'La casa è una seconda abitazione: il bonus sociale non si applica.',
      'Sei in un condominio con fornitura unica: decide l’amministratore.',
      'Hai debiti con il fornitore: il passaggio può essere bloccato finché non paghi.',
    ],
    seSbagli: [
      {
        titolo: 'Credi che la tutela sia aperta a tutti',
        testo:
          'Dopo il 2024 non lo è. Se non sei vulnerabile, l’unica strada è scegliere un’offerta del mercato libero.',
      },
      {
        titolo: 'Confondi vulnerabile con cliente domestico',
        testo:
          'Non basta abitare in casa propria. Servono i requisiti di legge, come l’età o il bonus sociale.',
      },
      {
        titolo: 'Aspetti l’ultimo giorno',
        testo:
          'Senza scelta passi all’offerta di salvaguardia, che di solito costa più della migliore offerta disponibile.',
      },
    ],
  },
};
