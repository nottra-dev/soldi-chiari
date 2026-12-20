import type { Articolo } from './tipi';

const consultato = '10 dicembre 2026';

export const risparmio: Articolo[] = [
  {
    slug: 'ridurre-bolletta-luce',
    sezione: 'risparmio',
    titolo: 'Ridurre la bolletta della luce',
    descrizione:
      'Come ridurre la bolletta della luce senza spendere: fasce orarie, standby, illuminazione, elettrodomestici e potenza impegnata. Con esempi concreti.',
    sommario:
      'Buona parte della bolletta non la decidi tu. L’altra parte dipende da tre o quattro abitudini, e si può cambiare.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire dove si consuma davvero, prima di comprare qualcosa di nuovo.',
      'Serve anche a distinguere il risparmio sul consumo da quello sul prezzo.',
    ],
    passi: [
      {
        titolo: 'Guarda le fasce orarie',
        testo:
          'Con una tariffa bioraria, F1 copre i giorni feriali dalle 8 alle 19, F2 le altre ore feriali e il sabato diurno, F3 le notti, le domeniche e i festivi. Spostare lavatrice e lavastoviglie in F3 ha senso solo se la differenza di prezzo è reale.',
      },
      {
        titolo: 'Elimina i consumi che non vedi',
        testo:
          'Standby, caricatori lasciati attaccati, lampade accese in stanze vuote: sono piccoli consumi continui. Contano poco da soli, ma su un anno si sommano.',
      },
      {
        titolo: 'Controlla la potenza e l’offerta',
        testo:
          'Se la potenza impegnata è più alta del necessario paghi una quota fissa maggiore. Se l’offerta è scaduta o indicizzata, il prezzo può essere salito senza che tu faccia nulla.',
      },
    ],
    tabella: {
      titolo: 'Dove si risparmia, in ordine di impatto',
      colonne: ['Intervento', 'Costo', 'Effetto'],
      righe: [
        ['Cambiare offerta o fornitore', 'Zero', 'Sul prezzo al kWh'],
        ['Ridurre la potenza impegnata', 'Zero o basso', 'Sulla quota fissa'],
        ['Sostituire le lampade con LED', 'Basso', 'Sui consumi di illuminazione'],
        ['Spegnere gli standby', 'Zero', 'Sui consumi continui'],
        ['Elettrodomestici in classe alta', 'Alto', 'Sui consumi, nel tempo'],
      ],
    },
    errori: [
      {
        titolo: 'Comprare prima di misurare',
        testo: 'Senza sapere cosa consuma, un acquisto nuovo può non risolvere nulla. Misura con un misuratore di presa o con l’etichetta.',
      },
      {
        titolo: 'Cambiare offerta ogni mese',
        testo: 'Il risparmio si vede su un anno. Cambiare troppo spesso confonde i conti e non sempre conviene.',
      },
      {
        titolo: 'Ignorare la quota fissa',
        testo: 'Con consumi bassi la quota fissa è la voce più grande. Ridurla vale più che spegnere una lampada.',
      },
    ],
    controllo: [
      'Prendi l’ultima bolletta e guarda i kWh del periodo.',
      'Confronta lo stesso periodo dell’anno prima.',
      'Cerca le fasce F1, F2, F3 e guarda dove consumi di più.',
      'Controlla la potenza impegnata e il prezzo dell’offerta attuale.',
    ],
    link: [
      {
        href: '/risparmio/consumi-elettrodomestici/',
        testo: 'Quanto consumano gli elettrodomestici',
        perche: 'Per misurare prima di cambiare abitudini.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per capire quale parte della bolletta puoi abbassare.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore, fasce orarie e consumi',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'consumi-elettrodomestici',
    sezione: 'risparmio',
    titolo: 'Quanto consumano gli elettrodomestici',
    descrizione:
      'Calcola il costo di un elettrodomestico con potenza, ore e prezzo al kWh. Con la differenza fra watt, kWh ed etichetta energetica. Con esempi in euro e passi.',
    sommario:
      'Il numero di watt non è il consumo. Il consumo è potenza per tempo, e si paga in kWh.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire quanto costa tenere acceso un apparecchio, prima di usarlo o comprarlo.',
      'Serve anche a leggere l’etichetta energetica senza confondere watt e kWh.',
    ],
    passi: [
      {
        titolo: 'Trova la potenza in watt',
        testo:
          'È scritta sull’etichetta dell’apparecchio o nel libretto. Un forno può dichiarare 2.000 W, una lampada LED 9 W.',
      },
      {
        titolo: 'Moltiplica per il tempo',
        testo:
          'Potenza in kW per ore di uso dà i kWh. Un forno da 2 kW acceso un’ora consuma 2 kWh. Il conto va fatto sulle ore reali di funzionamento, non su quelle in cui è attaccato.',
      },
      {
        titolo: 'Moltiplica per il prezzo',
        testo:
          'kWh per prezzo in €/kWh dà il costo. Con 0,15 €/kWh, 2 kWh costano 0,30 €. Il prezzo da usare è quello della materia energia della tua bolletta.',
      },
    ],
    widget: 'elettrodomestico',
    tabella: {
      titolo: 'Esempio: tre apparecchi, stesso prezzo al kWh',
      colonne: ['Apparecchio', 'Potenza', 'Uso', 'Costo al mese'],
      righe: [
        ['Forno elettrico', '2.000 W', '1 ora, 8 volte al mese', '2,40 €'],
        ['Lampada LED', '9 W', '4 ore al giorno', '0,16 €'],
        ['Asciugacapelli', '1.800 W', '10 minuti al giorno', '1,35 €'],
      ],
      nota: 'Esempi didattici con 0,15 €/kWh. I costi reali dipendono dal prezzo della tua offerta.',
    },
    errori: [
      {
        titolo: 'Confondere watt e kWh',
        testo: 'I watt indicano la potenza, i kWh il consumo nel tempo. La bolletta si paga in kWh.',
      },
      {
        titolo: 'Usare la potenza massima per il frigorifero',
        testo: 'Il frigo accende il compressore a intermittenza. Il dato utile è quello dell’etichetta: kWh all’anno.',
      },
      {
        titolo: 'Dimenticare le ore di standby',
        testo: 'Un apparecchio in standby consuma poco ogni ora, ma per 8.760 ore all’anno.',
      },
    ],
    controllo: [
      'Leggi la potenza sull’etichetta dell’apparecchio.',
      'Stima le ore di uso reale in un giorno.',
      'Cerca il prezzo in €/kWh nella tua bolletta.',
      'Usa il calcolatore e confronta il risultato con il peso della bolletta.',
    ],
    link: [
      {
        href: '/risparmio/ridurre-bolletta-luce/',
        testo: 'Ridurre la bolletta della luce',
        perche: 'Per trasformare il calcolo in abitudini.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per trovare il prezzo giusto da inserire.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore, consumi e fasce',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'bonus-sociale',
    sezione: 'risparmio',
    titolo: 'Il bonus sociale per luce, gas e acqua',
    descrizione:
      'Bonus sociale 2026: soglia ISEE di 9.796 € e 20.000 €, importi del bonus e requisiti della fornitura e come si ottiene con la DSU. Con esempi in euro e passi.',
    sommario:
      'Non serve una domanda separata. Serve un ISEE valido e una fornitura intestata a qualcuno del nucleo familiare.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire se hai diritto al bonus e perché a volte non arriva anche con un ISEE basso.',
      'Serve anche a sapere quanto vale, per riconoscerlo in bolletta.',
    ],
    passi: [
      {
        titolo: 'Controlla la soglia ISEE',
        testo:
          'Dal 1° gennaio 2026 la soglia è di 9.796 € per i nuclei con massimo tre figli a carico e di 20.000 € per le famiglie con almeno quattro figli a carico. Il valore è aggiornato da ARERA ogni tre anni.',
      },
      {
        titolo: 'Verifica la fornitura',
        testo:
          'Il contratto deve essere intestato a una persona del nucleo familiare che compare nella DSU, la fornitura deve essere attiva e per uso domestico. Se la bolletta è intestata al proprietario di casa, il bonus non arriva.',
      },
      {
        titolo: 'Presenta la DSU e aspetta',
        testo:
          'Il bonus non si chiede: si attiva con la Dichiarazione Sostitutiva Unica presentata all’INPS. Il riconoscimento in bolletta arriva di solito dopo alcuni mesi dall’attestazione ISEE.',
      },
    ],
    tabella: {
      titolo: 'Bonus sociale elettrico 2026, importi annui',
      colonne: ['Componenti del nucleo', 'Bonus annuo', 'Bonus mensile'],
      righe: [
        ['1 o 2 componenti', '146,00 €', '12,00 €'],
        ['3 o 4 componenti', '186,15 €', '15,30 €'],
        ['Oltre 4 componenti', '204,40 €', '16,80 €'],
      ],
      nota: 'Valori ARERA in vigore dal primo trimestre 2026 fino al 31 dicembre 2026. Lo sconto è lo stesso ogni mese e si somma a quello del gas e dell’acqua, se spettano.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Pensare che basti un ISEE basso',
        testo: 'Serve anche la fornitura intestata a una persona del nucleo e l’uso domestico.',
      },
      {
        titolo: 'Cercare un modulo per il bonus',
        testo: 'Per il disagio economico non c’è una domanda separata: basta la DSU. La domanda serve per il bonus per disagio fisico.',
      },
      {
        titolo: 'Dimenticare il rinnovo annuale',
        testo: 'La DSU va rifatta ogni anno. Senza, il bonus si interrompe.',
      },
    ],
    controllo: [
      'Controlla il valore ISEE nell’attestazione INPS.',
      'Verifica a chi è intestata la bolletta.',
      'Cerca in bolletta la voce “bonus sociale” e l’importo.',
      'Se non compare, controlla che la DSU sia valida e che la fornitura risulti attiva.',
    ],
    link: [
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare la voce del bonus e le imposte.',
      },
      {
        href: '/risparmio/costi-conto-corrente/',
        testo: 'Quanto costa un conto corrente',
        perche: 'Per tenere sotto controllo le spese fisse, bonus compreso.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Requisiti per il bonus sociale',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        consultato,
      },
      {
        nome: 'ARERA — Importi del bonus sociale elettrico 2026',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/a-quanto-ammontano',
        consultato,
      },
      {
        nome: 'ARERA — Delibera 2/2026/R/com, aggiornamento soglia ISEE',
        url: 'https://www.arera.it/atti-e-provvedimenti/dettaglio/26/2-26',
        consultato,
      },
    ],
  },
  {
    slug: 'costi-conto-corrente',
    sezione: 'risparmio',
    titolo: 'Quanto costa un conto corrente',
    descrizione:
      'Le voci di costo di un conto corrente: canone, bollo, prelievi, bonifici, carta. Come leggere il documento di sintesi e confrontare due conti.',
    sommario:
      'Un conto corrente costa poco solo se sai quante volte usi ogni servizio. Il resto è marketing.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a calcolare il costo annuo reale del conto, non solo il canone.',
      'Serve anche a capire quale documento contiene tutte le voci di spesa.',
    ],
    passi: [
      {
        titolo: 'Trova il documento di sintesi',
        testo:
          'La banca deve consegnarti il documento di sintesi con le condizioni economiche. Elenca canone, bolli, prelievi, bonifici, carta e altri servizi, con le voci che dipendono dal tuo uso.',
      },
      {
        titolo: 'Conta quante operazioni fai',
        testo:
          'Prendi un estratto conto di tre mesi e conta prelievi, bonifici, pagamenti con carta. Le voci “a operazione” costano molto a chi ne fa molte.',
      },
      {
        titolo: 'Aggiungi le imposte',
        testo:
          'Sui conti correnti si paga l’imposta di bollo di 34,20 € all’anno per le persone fisiche, se la giacenza media supera 5.000 €. Non è una spesa della banca e non si può negoziare.',
      },
    ],
    voci: {
      titolo: 'Le voci che compongono il costo',
      elenco: [
        { nome: 'Canone mensile', significato: 'La quota fissa del conto. Può essere azzerata con condizioni di utilizzo.', esito: 'evitabile' },
        { nome: 'Imposta di bollo', significato: '34,20 € all’anno per le persone fisiche, con giacenza media sopra 5.000 €.', esito: 'non-evitabile' },
        { nome: 'Prelievi e versamenti', significato: 'Spesso gratuiti presso la propria banca, a pagamento presso altri istituti.', esito: 'evitabile' },
        { nome: 'Bonifici', significato: 'I bonifici ordinari possono avere un costo per operazione. I SEPA in euro hanno regole comuni.', esito: 'evitabile' },
        { nome: 'Carta di debito o credito', significato: 'Canone annuo e costi per operazioni extra. Verifica se è inclusa nel canone.', esito: 'dipende' },
      ],
    },
    tabella: {
      titolo: 'Esempio: due conti, stesso uso',
      colonne: ['Voce', 'Conto A', 'Conto B'],
      righe: [
        ['Canone annuo', '0 €', '72 €'],
        ['Prelievi, 24 all’anno', '0 €', '24 × 1 € = 24 €'],
        ['Bonifici, 12 all’anno', '0 €', '12 × 1,50 € = 18 €'],
        ['Totale senza bollo', '0 €', '114 €'],
      ],
      nota: 'Esempio didattico con costi ipotetici. Le condizioni reali sono nel documento di sintesi della tua banca.',
    },
    errori: [
      {
        titolo: 'Guardare solo il canone',
        testo: 'Un conto a canone zero può costare più di uno con canone, se paghi ogni operazione.',
      },
      {
        titolo: 'Dimenticare il bollo',
        testo: 'Il bollo si paga sulla giacenza media, non sul saldo di fine anno. Non è una scelta della banca.',
      },
      {
        titolo: 'Non controllare le condizioni dopo un anno',
        testo: 'Le condizioni possono cambiare con preavviso. La comunicazione arriva, ma spesso si ignora.',
      },
    ],
    controllo: [
      'Trova il documento di sintesi nell’area clienti.',
      'Conta prelievi e bonifici di tre mesi.',
      'Moltiplica per quattro e somma il canone annuo.',
      'Aggiungi 34,20 € se la giacenza media supera 5.000 €.',
    ],
    link: [
      {
        href: '/risparmio/leggere-estratto-conto/',
        testo: 'Leggere l’estratto conto',
        perche: 'Per collegare le singole voci al costo annuo.',
      },
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Il bonus sociale',
        perche: 'Per recuperare parte delle spese fisse domestiche.',
      },
      {
        href: '/risparmio/conti-e-carte-senza-costi/',
        testo: 'Conti e carte senza costi',
        perche: 'Per sapere quando il conto di base è gratuito e come evitare il bollo.',
      },
      {
        href: '/risparmio/errori-nei-contratti/',
        testo: 'Errori nei contratti',
        perche: 'Per leggere clausole, firme e costi accessori.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — Conto corrente, documenti e costi',
        url: 'https://www.bancaditalia.it',
        consultato,
      },
    ],
  },
  {
    slug: 'leggere-estratto-conto',
    sezione: 'risparmio',
    titolo: 'Leggere l’estratto conto senza sbagliare',
    descrizione:
      'Come si legge un estratto conto: data valuta, data contabile, saldo, competenze e addebiti. Con i controlli per riconoscere un errore. Con esempi in euro e.',
    sommario:
      'Due saldi, due date, tante righe. Una volta capito l’ordine delle colonne, l’estratto conto si legge in due minuti.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché il saldo disponibile non coincide con quello contabile.',
      'Serve anche a trovare addebiti che non riconosci prima che diventino un problema.',
    ],
    passi: [
      {
        titolo: 'Distingui valuta e contabile',
        testo:
          'La data contabile è quando l’operazione è registrata. La data valuta è da quando produce interessi. Servono a due calcoli diversi e per questo sono due colonne.',
      },
      {
        titolo: 'Leggi i due saldi',
        testo:
          'Il saldo contabile somma le operazioni registrate. Il saldo disponibile tiene conto anche di ciò che è già impegnato, come assegni non ancora incassati.',
      },
      {
        titolo: 'Controlla le competenze',
        testo:
          'Una volta al trimestre o all’anno compaiono interessi, commissioni e imposte. È il momento giusto per confrontare il costo effettivo con il documento di sintesi.',
      },
    ],
    tabella: {
      titolo: 'Le colonne che contano',
      colonne: ['Colonna', 'Significato', 'A cosa serve'],
      righe: [
        ['Data operazione', 'Quando hai fatto l’operazione', 'Per collegarla alla tua memoria'],
        ['Data valuta', 'Da quando conta per gli interessi', 'Per calcolare interessi e bolli'],
        ['Descrizione', 'Tipo di operazione', 'Per riconoscere l’addebito'],
        ['Importo', 'Entrata o uscita', 'Per rifare i conti'],
        ['Saldo', 'Totale dopo l’operazione', 'Per verificare il progressivo'],
      ],
    },
    errori: [
      {
        titolo: 'Confondere i due saldi',
        testo: 'Il disponibile è quello che puoi usare. Il contabile è quello che risulta dalla registrazione.',
      },
      {
        titolo: 'Saltare le righe piccole',
        testo: 'Commissioni e canoni piccoli, ripetuti ogni mese, sono la voce più cara dell’anno.',
      },
      {
        titolo: 'Non contestare subito',
        testo: 'Gli addebiti non riconosciuti vanno segnalati in fretta alla banca, con l’estratto alla mano.',
      },
    ],
    controllo: [
      'Apri l’ultimo estratto conto e cerca le date di valuta.',
      'Trova il saldo contabile e quello disponibile.',
      'Evidenzia le voci che non riconosci.',
      'Confronta la somma delle commissioni con il documento di sintesi.',
    ],
    link: [
      {
        href: '/risparmio/costi-conto-corrente/',
        testo: 'Quanto costa un conto corrente',
        perche: 'Per collegare le singole voci al costo annuo.',
      },
      {
        href: '/bollette/bolletta-troppo-alta/',
        testo: 'Bolletta troppo alta',
        perche: 'Per applicare lo stesso metodo di controllo a una fattura.',
      },
      {
        href: '/risparmio/risparmiare-sulla-spesa/',
        testo: 'Risparmiare sulla spesa',
        perche: 'Per applicare lo stesso controllo a scontrini e prezzi al chilo.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — Estratto conto e trasparenza',
        url: 'https://www.bancaditalia.it',
        consultato,
      },
    ],
  },
];
