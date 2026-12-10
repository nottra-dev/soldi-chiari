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
    aggiornato: '10 dicembre 2026',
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
      'Dizionario della busta paga: paga base, superminimo, straordinari, ferie, tredicesima, contributi, IRPEF, addizionali, TFR e anticipi.',
    sommario:
      'Ogni riga del cedolino ha un nome preciso. Quando lo conosci, il numero in fondo smette di essere un mistero.',
    minuti: 3,
    aggiornato: '10 dicembre 2026',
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
];
