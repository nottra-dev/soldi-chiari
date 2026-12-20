import type { Articolo } from './tipi';

const consultato = '10 dicembre 2026';

export const bollette: Articolo[] = [
  {
    slug: 'come-leggere-bolletta-luce',
    sezione: 'bollette',
    titolo: 'Come leggere la bolletta della luce',
    descrizione:
      'Guida alla bolletta della luce: dove sono il POD, il periodo, i consumi in kWh e le voci di spesa. Con esempi e controllo in 1 minuto. Guida',
    sommario:
      'Una bolletta della luce ha sempre la stessa ossatura. Se trovi cinque dati, hai capito tutto il resto.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a rispondere a tre domande: quanto ho consumato, quanto costa ogni kWh, e quali voci hanno formato il totale.',
      'Serve anche a scoprire se stai pagando consumi stimati invece di quelli letti davvero.',
    ],
    passi: [
      {
        titolo: 'Trova i dati che identificano la fornitura',
        testo:
          'In alto ci sono il numero cliente e il POD, il codice che identifica il tuo contatore. Il POD inizia con IT e resta lo stesso anche se cambi fornitore. Accanto trovi il periodo di fatturazione e la data di emissione.',
      },
      {
        titolo: 'Leggi il consumo e la lettura',
        testo:
          'La bolletta mostra le letture di partenza e di arrivo, la differenza in kWh e se la lettura è effettiva, stimata o comunicata da te. Se le due date non coincidono con il periodo scritto in alto, chiedi una rettifica.',
      },
      {
        titolo: 'Segui le voci fino al totale',
        testo:
          'La spesa si divide in quattro gruppi: materia energia, trasporto e gestione del contatore, oneri di sistema, imposte. Ognuno ha una sua logica e non tutti dipendono dal fornitore che hai scelto.',
      },
    ],
    voci: {
      titolo: 'Le voci principali, una per una',
      elenco: [
        {
          nome: 'Spesa per la materia energia',
          significato:
            'È il prezzo dell’energia che hai consumato, più le quote fisse del contratto. È la voce su cui il fornitore fa la sua offerta.',
          esito: 'evitabile',
        },
        {
          nome: 'Trasporto e gestione del contatore',
          significato:
            'Paga il trasporto sulla rete e la lettura del contatore. Le tariffe sono fissate da ARERA e sono uguali per tutti.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Oneri di sistema',
          significato:
            'Coprono incentivi alle rinnovabili e altre voci decise dallo Stato, non dal fornitore. Compaiono con lo stesso importo in tutte le offerte.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Accise e IVA',
          significato:
            'Sono le imposte. Sulle forniture domestiche l’IVA è al 10%. Accisa e IVA le incassa lo Stato, non il fornitore.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Servizi aggiuntivi e contributi',
          significato:
            'Voci facoltative come la protezione degli elettrodomestici o il contributo per il bonus sociale. Se non le hai chieste, puoi farle togliere.',
          esito: 'evitabile',
        },
      ],
    },
    tabella: {
      titolo: 'Esempio: 250 kWh in una bolletta da 41,25 € di sola energia',
      colonne: ['Voce', 'Come si calcola', 'Importo'],
      righe: [
        ['Energia', '250 kWh × 0,15 €/kWh', '37,50 €'],
        ['IVA', '10% di 37,50 €', '3,75 €'],
        ['Totale parziale', 'Energia più IVA', '41,25 €'],
        ['Trasporto e oneri', 'Non inclusi in questo esempio', 'a parte'],
      ],
      nota: 'I numeri sono un esempio didattico, non un prezzo di mercato. Trasporto, oneri e accise alzano sempre il totale.',
      numeriDopoLaPrima: false,
    },
    errori: [
      {
        titolo: 'Guardare solo il totale',
        testo:
          'Due bollette con lo stesso totale possono avere consumi e prezzi diversi. Confronta sempre il totale, i kWh e il prezzo al kWh insieme.',
      },
      {
        titolo: 'Confondere il periodo con le letture',
        testo:
          'Il periodo scritto in alto è quello di fatturazione. Le date delle letture possono essere diverse: è normale, ma se lo scarto è grande chiedi la rettifica.',
      },
      {
        titolo: 'Credere che il prezzo dell’offerta sia il costo finale',
        testo: 'Il prezzo in €/kWh copre una sola voce. Trasporto, oneri e imposte si aggiungono sempre.',
      },
    ],
    controllo: [
      'Apri la bolletta e cerca il POD: deve essere lo stesso della bolletta precedente.',
      'Confronta i kWh con la bolletta dello stesso periodo dell’anno scorso.',
      'Cerca la parola “stimata”: se c’è, la lettura non è reale.',
      'Dividi il totale per i kWh: ottieni il costo reale di ogni kWh, l’unico numero da confrontare fra offerte.',
    ],
    link: [
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa un kWh',
        perche: 'Per trasformare il totale della bolletta in un numero confrontabile.',
      },
      {
        href: '/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Bolletta stimata o effettiva',
        perche: 'Per capire se i consumi che paghi sono quelli che hai fatto davvero.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore, la bolletta elettrica',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Norme generali e aliquote IVA',
        url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
        consultato,
      },
    ],
  },
  {
    slug: 'come-leggere-bolletta-gas',
    sezione: 'bollette',
    titolo: 'Come leggere la bolletta del gas',
    descrizione:
      'Come si legge la bolletta del gas: Smc, letture, quote fisse, trasporto, accisa e addizionale regionale. Con esempi e controlli pratici. Guida',
    sommario: 'Il gas si misura in metri cubi, non in kWh. Da lì parte tutto il resto della bolletta.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché il consumo scritto in Smc non coincide con i kWh che leggi nella scheda di confronto delle offerte.',
      'Serve anche a distinguere le voci che puoi cambiare da quelle fissate per legge.',
    ],
    passi: [
      {
        titolo: 'Parti dal contatore e dal PDR',
        testo:
          'Il PDR è il codice del punto di riconsegna: identifica il contatore del gas e resta uguale se cambi fornitore. Cerca anche la classe del contatore e la lettura attuale.',
      },
      {
        titolo: 'Leggi i Smc e la conversione in kWh',
        testo:
          'Il consumo è in Smc, standard metri cubi. Per confrontare le offerte in €/kWh serve la conversione: la fa il fornitore e la scrive in bolletta, perché dipende dal potere calorifico del gas della tua zona.',
      },
      {
        titolo: 'Dividi le voci fisse da quelle a consumo',
        testo:
          'Quote fisse, trasporto e oneri si pagano anche con consumi bassi. La materia prima gas e le imposte seguono i consumi. Se la bolletta è alta d’estate, spesso sono le quote fisse.',
      },
    ],
    voci: {
      titolo: 'Le voci della bolletta gas',
      elenco: [
        {
          nome: 'Materia prima gas',
          significato: 'Il prezzo del gas che hai consumato, più l’eventuale quota fissa del contratto.',
          esito: 'evitabile',
        },
        {
          nome: 'Trasporto e distribuzione',
          significato: 'Il costo della rete e della lettura del contatore. Le tariffe sono decise da ARERA.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Oneri di sistema',
          significato: 'Voci decise dallo Stato, uguali per tutti i fornitori.',
          esito: 'non-evitabile',
        },
        {
          nome: 'Accisa e addizionale regionale',
          significato:
            'Imposte sul gas. L’addizionale regionale cambia da regione a regione e la applica il fornitore per conto della Regione.',
          esito: 'non-evitabile',
        },
        {
          nome: 'IVA',
          significato:
            'Per le forniture domestiche l’aliquota è ridotta. L’importo esatto e le basi su cui si applica sono nel riquadro imposte della bolletta.',
          esito: 'non-evitabile',
        },
      ],
    },
    tabella: {
      titolo: 'Cosa cambia fra luce e gas',
      colonne: ['Aspetto', 'Luce', 'Gas'],
      righe: [
        ['Unità di misura', 'kWh', 'Smc, poi convertiti in kWh'],
        ['Codice della fornitura', 'POD', 'PDR'],
        ['Lettura', 'Contatore elettronico', 'Contatore o autolettura'],
        ['Imposte locali', 'Nessuna', 'Addizionale regionale'],
      ],
    },
    errori: [
      {
        titolo: 'Confrontare i Smc con i kWh',
        testo: 'Sono unità diverse. Per confrontare due offerte usa sempre il costo totale in euro, oppure i kWh.',
      },
      {
        titolo: 'Dimenticare le quote fisse',
        testo: 'Con consumi bassi le quote fisse pesano più del gas. Una bolletta estiva alta non è un errore.',
      },
      {
        titolo: 'Non fare l’autolettura',
        testo: 'Se il contatore non viene letto, il fornitore stima. Le stime si correggono dopo, ma nel frattempo paghi importi non reali.',
      },
    ],
    controllo: [
      'Cerca il PDR e verifica che sia sempre lo stesso.',
      'Guarda se la lettura è effettiva o stimata.',
      'Confronta il consumo con lo stesso mese dell’anno prima.',
      'Somma le quote fisse: se sono più della metà del totale, il consumo è basso e il peso è tutto lì.',
    ],
    link: [
      {
        href: '/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Bolletta stimata o effettiva',
        perche: 'Per imparare a fare l’autolettura e a chiedere la rettifica.',
      },
      {
        href: '/bollette/mercato-libero-e-tutelato/',
        testo: 'Mercato libero e tutelato',
        perche: 'Per sapere in che regime si trova oggi la tua fornitura.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore, la bolletta gas',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
    ],
  },
  {
    slug: 'costo-al-kwh',
    sezione: 'bollette',
    titolo: 'Quanto costa davvero un kWh',
    descrizione:
      'Differenza fra prezzo dell’offerta e costo reale del kWh: come si calcola, cosa aggiungono oneri e IVA, con un calcolatore e un esempio. Guida',
    sommario:
      'Il prezzo in €/kWh dell’offerta è solo una parte. Il costo vero lo trovi dividendo il totale della bolletta per i kWh.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a confrontare due offerte senza farti ingannare dal prezzo pubblicitario.',
      'Serve anche a capire quanto pesano le voci che non dipendono dal fornitore.',
    ],
    passi: [
      {
        titolo: 'Calcola il costo reale con la bolletta che hai',
        testo:
          'Prendi il totale della bolletta, togli eventuali servizi aggiuntivi e dividi per i kWh del periodo. Quel numero è il costo reale di un kWh, imposte comprese.',
      },
      {
        titolo: 'Separa il prezzo dell’energia dalle altre voci',
        testo:
          'Nella scheda di confronto il fornitore indica il prezzo della materia energia. Trasporto, oneri di sistema e imposte si aggiungono dopo, e sono uguali per tutti gli offerenti della stessa zona.',
      },
      {
        titolo: 'Confronta solo ciò che è confrontabile',
        testo:
          'Metti a confronto due offerte con gli stessi kWh e lo stesso periodo. Se il prezzo è uno fisso e l’altro indicizzato, confronta il costo totale che avresti pagato, non l’etichetta.',
      },
    ],
    widget: 'bolletta',
    tabella: {
      titolo: 'Esempio di calcolo su 250 kWh',
      colonne: ['Voce', 'Calcolo', 'Importo'],
      righe: [
        ['Energia', '250 × 0,15', '37,50 €'],
        ['IVA 10%', '10% di 37,50', '3,75 €'],
        ['Totale energia e IVA', '37,50 + 3,75', '41,25 €'],
        ['Costo per kWh di questa parte', '41,25 / 250', '0,165 €'],
      ],
      nota: 'Esempio didattico. La bolletta reale aggiunge trasporto, gestione del contatore, oneri di sistema e accise.',
    },
    errori: [
      {
        titolo: 'Confrontare solo €/kWh',
        testo: 'Due offerte con lo stesso prezzo possono avere quote fisse molto diverse. Con consumi bassi la quota fissa decide il totale.',
      },
      {
        titolo: 'Ignorare il consumo annuo',
        testo: 'Un’offerta conveniente su 3.000 kWh può non esserlo su 1.200. Usa sempre il tuo consumo annuo reale.',
      },
      {
        titolo: 'Dimenticare l’IVA',
        testo: 'L’IVA si applica su quasi tutte le voci, accise comprese. Un conto senza IVA non è il conto della bolletta.',
      },
    ],
    controllo: [
      'Trova il totale della bolletta e i kWh del periodo.',
      'Dividi il totale per i kWh: ottieni il costo reale di un kWh.',
      'Rifai il conto sulla bolletta precedente: se il costo per kWh è salito, il problema è nel prezzo, non nel consumo.',
      'Se stai valutando un cambio, confronta il costo reale per kWh, non solo il prezzo dell’offerta.',
    ],
    link: [
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare i kWh e le voci da sommare.',
      },
      {
        href: '/risparmio/ridurre-bolletta-luce/',
        testo: 'Ridurre la bolletta della luce',
        perche: 'Per capire quali consumi pesano davvero.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore, cosa si paga in bolletta',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Aliquote IVA, 10% per l’energia elettrica per uso domestico',
        url: 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote',
        consultato,
      },
    ],
  },
];
