import type { Articolo } from './tipi';

const consultato = '10 dicembre 2026';

export const bolletteAltre: Articolo[] = [
  {
    slug: 'bolletta-stimata-o-effettiva',
    sezione: 'bollette',
    titolo: 'Bolletta stimata o effettiva: la differenza',
    descrizione:
      'Come riconoscere una bolletta stimata da una effettiva, come funziona il conguaglio e come fare l’autolettura per evitare importi sbagliati.',
    sommario:
      'Se la lettura è stimata, stai pagando un’ipotesi. Il conguaglio arriva dopo, e a volte con un importo che sorprende.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché due bollette consecutive possono avere importi molto diversi.',
      'Serve anche a evitare il conguaglio alto, quello che arriva quando il fornitore recupera mesi di stime sbagliate.',
    ],
    passi: [
      {
        titolo: 'Cerca la parola giusta in bolletta',
        testo:
          'Accanto alla lettura compare “effettiva”, “stimata” o “comunicata”. Effettiva vuol dire letta dal contatore, comunicata vuol dire che l’hai data tu. Stimata vuol dire calcolata sui tuoi consumi passati.',
      },
      {
        titolo: 'Fai l’autolettura',
        testo:
          'Leggi il contatore e comunica i numeri al fornitore nei giorni indicati in bolletta. Il canale cambia da fornitore a fornitore: area clienti, app, telefono o numero verde. Conserva la conferma.',
      },
      {
        titolo: 'Controlla il conguaglio',
        testo:
          'Quando arriva la lettura vera, il fornitore ricalcola i mesi stimati. Se hai pagato più del dovuto, la differenza va a credito; se hai pagato meno, la paghi ora. Chiedi il dettaglio del ricalcolo se non torna.',
      },
    ],
    tabella: {
      titolo: 'Le tre letture possibili',
      colonne: ['Tipo di lettura', 'Cosa significa', 'Cosa fare'],
      righe: [
        ['Effettiva', 'Il contatore è stato letto dal distributore', 'Niente, è il dato reale'],
        ['Comunicata', 'Hai dato tu i numeri del contatore', 'Conserva la conferma di invio'],
        ['Stimata', 'Il consumo è stato ipotizzato sui mesi passati', 'Fai l’autolettura al più presto'],
      ],
    },
    errori: [
      {
        titolo: 'Aspettare il conguaglio',
        testo: 'Le stime si accumulano. Più mesi passano, più grande sarà la differenza da recuperare.',
      },
      {
        titolo: 'Non controllare il numero di lettura',
        testo: 'Un numero sbagliato o una cifra in più produce un consumo enorme. Confronta sempre la lettura di partenza con quella della bolletta precedente.',
      },
      {
        titolo: 'Pensare che la stima sia un errore del fornitore',
        testo: 'La stima è prevista quando il contatore non è raggiungibile o la lettura non arriva in tempo. Diventa un problema solo se non viene corretta.',
      },
    ],
    controllo: [
      'Cerca la scritta “stimata” accanto alla lettura.',
      'Confronta la lettura di partenza con quella di arrivo della bolletta precedente: devono combaciare.',
      'Leggi il contatore oggi e confronta il numero con quello in bolletta.',
      'Se lo scarto è grande, chiedi la rettifica al fornitore indicando la lettura reale e la data.',
    ],
    link: [
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare letture e periodo di fatturazione.',
      },
      {
        href: '/bollette/bolletta-troppo-alta/',
        testo: 'Bolletta troppo alta',
        perche: 'Per capire se l’importo dipende da una stima o da altro.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore, letture e conguagli',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'cambiare-fornitore',
    sezione: 'bollette',
    titolo: 'Cambiare fornitore di luce e gas',
    descrizione:
      'Come si cambia fornitore di luce e gas: cosa serve, quanto costa, cosa resta uguale e come evitare problemi con la lettura di passaggio. Guida',
    sommario:
      'Cambiare fornitore non cambia il contatore, i cavi né il POD. Cambia chi ti manda la bolletta e a che prezzo.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire che il cambio è gratuito e non richiede interventi tecnici in casa.',
      'Serve anche a sapere quali dati preparare e cosa controllare dopo il passaggio.',
    ],
    passi: [
      {
        titolo: 'Scegli l’offerta e prepara i dati',
        testo:
          'Ti servono il codice POD per la luce e il PDR per il gas, che trovi in bolletta, più i dati del titolare e l’indirizzo della fornitura. Con questi il nuovo fornitore attiva il passaggio.',
      },
      {
        titolo: 'Firma il contratto e aspetta la data di decorrenza',
        testo:
          'Il nuovo fornitore comunica il passaggio al distributore. Il cambio diventa effettivo dal primo giorno del mese indicato nel contratto. Fino a quel giorno paghi il vecchio fornitore.',
      },
      {
        titolo: 'Controlla la bolletta di chiusura',
        testo:
          'Il vecchio fornitore emette l’ultima bolletta con la lettura di passaggio. Verifica che i consumi si fermino alla data del cambio e che non ci siano addebiti dopo.',
      },
    ],
    voci: {
      titolo: 'Cosa cambia e cosa no',
      elenco: [
        {
          nome: 'Il contatore',
          significato: 'Resta lo stesso, con lo stesso POD o PDR. Nessun tecnico deve entrare in casa per il cambio.',
          esito: 'non-evitabile',
          etichettaEsito: 'Non cambia',
        },
        {
          nome: 'Il costo del cambio',
          significato: 'Il passaggio a un altro fornitore è gratuito. Non si pagano penali per il cambio.',
          esito: 'evitabile',
          etichettaEsito: 'Zero',
        },
        {
          nome: 'La lettura di passaggio',
          significato: 'La misura il distributore. Se non torna, la puoi contestare con una foto del contatore.',
          esito: 'dipende',
          etichettaEsito: 'Da controllare',
        },
        {
          nome: 'Il contratto vecchio',
          significato: 'Si chiude con il cambio. Se hai rate o bollette non pagate, restano dovute al vecchio fornitore.',
          esito: 'dipende',
          etichettaEsito: 'Da verificare',
        },
      ],
    },
    errori: [
      {
        titolo: 'Dare per fatto il cambio senza conferma',
        testo: 'Chiedi al nuovo fornitore la data di decorrenza e conservala. Senza conferma scritta, il passaggio può slittare.',
      },
      {
        titolo: 'Lasciare bollette aperte',
        testo: 'Le morosità seguono il vecchio contratto. Chiudi i conti prima di cambiare, se puoi.',
      },
      {
        titolo: 'Cambiare senza leggere il prezzo',
        testo: 'Un’offerta con quota fissa alta conviene solo con consumi alti. Controlla il costo totale annuo, non solo il prezzo al kWh.',
      },
    ],
    controllo: [
      'Verifica di avere POD e PDR a portata di mano.',
      'Chiedi la data esatta di decorrenza del nuovo contratto.',
      'Controlla la lettura di chiusura sulla bolletta finale.',
      'Se dopo due bollette non è cambiato nulla, chiedi lo stato della pratica al nuovo fornitore.',
    ],
    link: [
      {
        href: '/bollette/mercato-libero-e-tutelato/',
        testo: 'Mercato libero e tutelato',
        perche: 'Per sapere da quale regime parti.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per confrontare le offerte sul costo reale.',
      },
      {
        href: '/bollette/disdetta-recesso-luce-gas/',
        testo: 'Disdire luce e gas: recesso e chiusura',
        perche: 'Per capire chi comunica il recesso e cosa cambia con la cessazione.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Il Servizio a Tutele Graduali e il passaggio al mercato libero',
        url: 'https://www.arera.it/consumatori/il-servizio-a-tutele-graduali',
        consultato,
      },
    ],
  },
  {
    slug: 'bolletta-troppo-alta',
    sezione: 'bollette',
    titolo: 'Bolletta troppo alta: cosa controllare',
    descrizione:
      'La bolletta è più alta del solito? Ecco i controlli in ordine di probabilità: consumi, stime, potenza, offerta scaduta, servizi aggiuntivi e morosità.',
    sommario:
      'Prima di chiamare il fornitore, guarda cinque cose. Nella maggior parte dei casi la risposta è già in bolletta.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a distinguere un consumo più alto da un errore di fatturazione.',
      'Serve anche a sapere cosa chiedere e a chi, senza perdere tempo al telefono.',
    ],
    passi: [
      {
        titolo: 'Confronta consumo e periodo',
        testo:
          'Guarda i kWh e i giorni fatturati. Una bolletta con più giorni o con il riscaldamento acceso costa di più anche a parità di prezzo. Confronta con lo stesso periodo dell’anno prima.',
      },
      {
        titolo: 'Cerca stime, conguagli e servizi extra',
        testo:
          'Una lettura stimata o un conguaglio spiegano molti aumenti improvvisi. Controlla anche le voci facoltative: protezioni, assistenza, contributi che non hai chiesto.',
      },
      {
        titolo: 'Verifica prezzo e potenza',
        testo:
          'Se il contratto è a prezzo indicizzato, il prezzo cambia con il mercato. Se hai aumentato la potenza impegnata, la quota fissa cresce. Entrambe le voci si vedono in bolletta.',
      },
    ],
    tabella: {
      titolo: 'Le cause più comuni, dalla più frequente',
      colonne: ['Causa', 'Come la riconosci', 'Cosa fare'],
      righe: [
        ['Consumo più alto', 'kWh in aumento, periodo più lungo', 'Confronta con l’anno prima'],
        ['Lettura stimata', 'La bolletta dice “stimata”', 'Fai l’autolettura e chiedi rettifica'],
        ['Conguaglio', 'Voce di ricalcolo su mesi passati', 'Chiedi il dettaglio del calcolo'],
        ['Servizi aggiuntivi', 'Voci facoltative in fattura', 'Chiedi la disattivazione'],
        ['Offerta scaduta', 'Prezzo diverso da quello del contratto', 'Verifica le condizioni economiche'],
      ],
    },
    errori: [
      {
        titolo: 'Pensare subito a un errore',
        testo: 'Nove volte su dieci l’aumento ha una causa scritta in bolletta. Cercala prima di contestare.',
      },
      {
        titolo: 'Non chiedere il dettaglio',
        testo: 'Il fornitore deve spiegare come ha calcolato il conguaglio. Chiedilo per iscritto dall’area clienti.',
      },
      {
        titolo: 'Pagare senza capire',
        testo: 'Se l’importo è contestato, chiedi la rettifica prima di pagare. Conserva sempre la richiesta e la risposta.',
      },
    ],
    controllo: [
      'Confronta i kWh con la bolletta precedente e con quella dell’anno prima.',
      'Cerca le parole “stimata” e “conguaglio”.',
      'Controlla le voci facoltative e il prezzo applicato.',
      'Se non trovi la causa, apri un reclamo scritto e chiedi il ricalcolo.',
    ],
    link: [
      {
        href: '/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Bolletta stimata o effettiva',
        perche: 'Per capire se l’aumento viene da una stima.',
      },
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare le voci e i numeri da controllare.',
      },
      {
        href: '/risparmio/truffe-e-costi-nascosti/',
        testo: 'Truffe e costi nascosti',
        perche: 'Per riconoscere un servizio mai richiesto o un’attivazione sospetta.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Sportello per il consumatore, reclami e conciliazione',
        url: 'https://www.arera.it/consumatori',
        consultato,
      },
    ],
  },
  {
    slug: 'mercato-libero-e-tutelato',
    sezione: 'bollette',
    titolo: 'Mercato libero e tutelato: dove sei adesso',
    descrizione:
      'La tutela di luce e gas è finita per i clienti non vulnerabili. Ecco cosa è il Servizio a Tutele Graduali, chi è vulnerabile e cosa succede dopo.',
    sommario:
      'Il mercato tutelato non è più la regola. Se non hai scelto un’offerta, sei in un servizio temporaneo con una data di scadenza.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire in quale regime si trova la tua fornitura, senza cercare il nome del contratto.',
      'Serve anche a sapere cosa succede se non fai nulla: il passaggio è automatico, non gratuito per caso.',
    ],
    passi: [
      {
        titolo: 'Riconosci il regime dalla bolletta',
        testo:
          'Cerca il nome dell’offerta e la voce “condizioni economiche”. Se le condizioni sono decise dall’Autorità, sei in un servizio regolato. Se sono del fornitore, sei nel mercato libero.',
      },
      {
        titolo: 'Sapere se sei un cliente vulnerabile',
        testo:
          'La vulnerabilità dà diritto a restare in un servizio regolato. I casi previsti riguardano l’età avanzata, il disagio economico con bonus sociale, la disabilità e altre condizioni indicate da ARERA.',
      },
      {
        titolo: 'Guarda la data, non il nome',
        testo:
          'Il Servizio a Tutele Graduali è temporaneo. ARERA ha fissato al 1° aprile 2027 la fine di questo servizio per i clienti non vulnerabili: chi non sceglie passa all’offerta di mercato libero del proprio venditore.',
      },
    ],
    tabella: {
      titolo: 'I tre regimi, in breve',
      colonne: ['Regime', 'Chi ci sta', 'Chi decide il prezzo'],
      righe: [
        ['Mercato libero', 'Chi ha scelto un’offerta', 'Il fornitore, secondo il contratto'],
        ['Tutele graduali', 'Clienti non vulnerabili senza offerta', 'ARERA, con aste e condizioni definite'],
        ['Tutela per vulnerabili', 'Clienti vulnerabili', 'ARERA'],
      ],
      nota: 'Il Servizio a Tutele Graduali per i clienti non vulnerabili termina il 1° aprile 2027 secondo ARERA.',
    },
    errori: [
      {
        titolo: 'Credere che la tutela sia ancora aperta a tutti',
        testo: 'Per i clienti non vulnerabili è chiusa. Chi non sceglie resta in un servizio temporaneo con scadenza.',
      },
      {
        titolo: 'Confondere vulnerabile con “cliente domestico”',
        testo: 'Non tutti i clienti domestici sono vulnerabili. La condizione dipende da requisiti precisi.',
      },
      {
        titolo: 'Aspettare l’ultimo giorno',
        testo: 'Il passaggio automatico non confronta le offerte per te. Scegliere prima vuol dire scegliere il prezzo.',
      },
    ],
    controllo: [
      'Cerca in bolletta il nome dell’offerta e del servizio.',
      'Verifica se le condizioni economiche sono indicate come definite dall’Autorità.',
      'Controlla se rientri in una condizione di vulnerabilità.',
      'Segna la data del 1° aprile 2027 se sei in tutele graduali.',
    ],
    link: [
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore',
        perche: 'Per capire come funziona il passaggio, passo per passo.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per confrontare le offerte con lo stesso metro.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Termine del Servizio a Tutele Graduali',
        url: 'https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1',
        consultato,
      },
      {
        nome: 'ARERA — Fine tutela elettricità',
        url: 'https://www.arera.it/consumatori/fine-tutela-ele',
        consultato,
      },
    ],
  },
];
