import type { TestoTrucco } from './trucchi-testo-tipi';

export const testoTrucchi1: Record<string, TestoTrucco> = {
  'indennizzo-automatico-bolletta': {
    glossario: [
      {
        termine: 'TIQV',
        spiegazione:
          'Il testo che fissa tempi e indennizzi del fornitore. È un allegato della delibera ARERA 399/2025, in vigore dal 1° gennaio 2026.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'L’autorità che regola luce, gas e acqua. Decide gli standard e gli importi degli indennizzi.',
      },
      {
        termine: 'G6',
        spiegazione:
          'La classe del contatore del gas più diffusa nelle case. Identifica la capacità del contatore, non il consumo.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Chiedi l’indennizzo senza un reclamo scritto',
        testo:
          'Senza una richiesta scritta con data la pratica non parte. Il fornitore non sa da quando contare i giorni.',
      },
      {
        titolo: 'Non controlli la bolletta',
        testo:
          'L’indennizzo si perde se non lo cerchi. La voce è obbligatoria e deve avere la causale accanto.',
      },
    ],
  },

  'bolletta-stimata-rettifica': {
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora: conta l’energia consumata, ed è il numero su cui si discute la stima.',
      },
      {
        termine: 'TIQV',
        spiegazione:
          'Il testo degli standard di qualità del fornitore. Fissa i tempi della rettifica e l’indennizzo se scadono.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Comunichi l’autolettura fuori tempo',
        testo:
          'La lettura può arrivare dopo la chiusura del periodo. In quel caso entra nella bolletta successiva, non in quella già emessa.',
      },
      {
        titolo: 'Non conservi la foto del contatore',
        testo:
          'Senza la prova della lettura e della data, la contestazione è più difficile da sostenere.',
      },
    ],
  },

  'bioraria-o-monoraria': {
    glossario: [
      {
        termine: 'F1, F2, F3',
        spiegazione:
          'Le tre fasce orarie del prezzo. F1 è il giorno feriale, F2 la sera e il sabato, F3 la notte e i festivi.',
      },
      {
        termine: 'TIV',
        spiegazione:
          'Il testo integrato che regola la vendita dell’energia. La tabella 6 elenca le fasce e i giorni festivi.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'L’autorità dell’energia: decide le fasce orarie e le regole delle offerte.',
      },
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora, l’unità con cui si misurano i consumi e si confrontano le offerte.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Sposti solo una parte dei consumi',
        testo:
          'Se la lavatrice resta accesa di giorno, la bioraria costa più della monoraria. Conta prima le ore serali vere.',
      },
      {
        titolo: 'Guardi solo il prezzo della sera',
        testo:
          'Il prezzo di F2 e F3 è più basso, ma contano anche la quota fissa e le altre voci. Il confronto va fatto sul totale.',
      },
    ],
  },

  'standby-consumi-nascosti': {
    glossario: [
      {
        termine: 'standby',
        spiegazione:
          'La modalità di attesa: l’apparecchio è spento ma resta collegato e consuma. Si vede dalla lucina rossa.',
      },
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora: misura l’energia consumata in un’ora da un apparecchio da 1.000 watt.',
      },
      {
        termine: 'ENEA',
        spiegazione:
          'L’ente pubblico che si occupa di energia e efficienza. Pubblica i dati sui consumi degli apparecchi.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'L’autorità dell’energia. Fissa le regole della bolletta e le voci che puoi contestare.',
      },
      {
        termine: 'TV',
        spiegazione: 'Il televisore. In standby resta collegato e consuma anche quando lo schermo è spento.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Stacchi tutto dalla presa',
        testo:
          'Decoder, modem e frigorifero non vanno spenti. Perdi registrazioni e consumi più di quanto risparmi.',
      },
      {
        titolo: 'Compri le ciabatte senza misurare',
        testo:
          'Una ciabatta costa e non serve se l’apparecchio consuma poco. Misura prima con un misuratore da presa.',
      },
    ],
  },

  'bonus-sociale-automatico': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'L’indicatore che misura reddito e patrimonio della famiglia. Da questo valore dipende il diritto al bonus.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'La dichiarazione sostitutiva unica: il modulo con cui si calcola l’ISEE. Si presenta online o al centro di assistenza fiscale.',
      },
      {
        termine: 'CAF',
        spiegazione: 'Il centro di assistenza fiscale. Compila la dichiarazione e la trasmette per te.',
      },
      {
        termine: 'INPS',
        spiegazione: 'L’istituto che riceve la dichiarazione e riconosce il bonus.',
      },
      {
        termine: 'SII',
        spiegazione: 'Il bonus idrico, cioè lo sconto sull’acqua. Vale per le famiglie con ISEE sotto la soglia.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'L’autorità che stabilisce le regole del bonus per luce, gas e acqua.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Presenti la DSU con il codice sbagliato',
        testo:
          'Lo sconto non viene attribuito. Controlla il POD e il PDR della fornitura prima di inviare.',
      },
      {
        titolo: 'Non rinnovi l’ISEE',
        testo:
          'Alla scadenza il bonus si ferma. Rifai la dichiarazione ogni anno, anche se nulla è cambiato.',
      },
    ],
  },

  'contatore-starato': {
    glossario: [
      {
        termine: 'TIQC',
        spiegazione:
          'Il testo che fissa la qualità del servizio di misura: tempi e indennizzi per la verifica del contatore.',
      },
      {
        termine: 'RQDG',
        spiegazione: 'Il regolamento che fissa la qualità del servizio gas, compresa la verifica del contatore.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'L’autorità che decide tempi, costi e indennizzi delle verifiche.',
      },
      {
        termine: 'POD',
        spiegazione: 'Il codice del contatore della luce. Serve per aprire la pratica di verifica.',
      },
      {
        termine: 'PDR',
        spiegazione: 'Il codice del contatore del gas. Ha la stessa funzione del POD, ma per il gas.',
      },
      {
        termine: 'G6',
        spiegazione:
          'La classe del contatore del gas, cioè la sua capacità. Fino a G6 vale un indennizzo più basso.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Chiedi la verifica senza letture',
        testo:
          'Senza le letture degli ultimi mesi la pratica si blocca. Allega le bollette e le foto del contatore.',
      },
      {
        titolo: 'Confondi consumo alto e contatore guasto',
        testo:
          'Prima escludi perdite e apparecchi nuovi. La verifica costa e non rimborsa un consumo che hai fatto davvero.',
      },
    ],
  },

  'verbale-oltre-90-giorni': {
    glossario: [
      {
        termine: 'Notifica',
        spiegazione:
          'La consegna del verbale, fatta dal messo o per posta. Da quel giorno partono i termini, non dalla data dell’infrazione.',
      },
      {
        termine: 'Ricorso al prefetto',
        spiegazione:
          'La richiesta scritta di annullare la multa, da inviare al prefetto entro 60 giorni dalla notifica.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Fai ricorso dopo i 60 giorni',
        testo:
          'Il ricorso diventa inammissibile. Conta i giorni dalla notifica, non dalla data dell’infrazione.',
      },
      {
        titolo: 'Senza prova della data di notifica',
        testo:
          'Se non conservi la busta o la ricevuta, la data diventa quella che risulta all’ufficio. La contestazione si indebolisce.',
      },
    ],
  },

  'ricorso-multa': {
    glossario: [
      {
        termine: 'PEC',
        spiegazione:
          'La posta elettronica certificata. Ha valore legale e dimostra quando il messaggio è stato inviato e ricevuto.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Invii il ricorso all’ufficio sbagliato',
        testo:
          'Il termine decorre lo stesso e il ricorso si perde. Controlla l’intestazione sul verbale prima di inviare.',
      },
      {
        titolo: 'Alleghi foto senza data',
        testo:
          'Una foto senza data e luogo prova poco. Servono i dati di scatto e il riferimento al cartello.',
      },
    ],
  },

  'autovelox-omologazione': {
    glossario: [
      {
        termine: 'MIT',
        spiegazione:
          'Il Ministero delle infrastrutture e dei trasporti. Approva gli strumenti di misura e le loro modifiche.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Contesti senza chiedere gli atti',
        testo:
          'Senza il decreto di approvazione e il verbale di taratura il ricorso è debole. Chiedili prima di scrivere.',
      },
      {
        titolo: 'Aspetti troppo',
        testo:
          'I termini per ricorrere decorrono dalla notifica. Passati i 60 giorni resta solo il ricorso al giudice di pace.',
      },
    ],
  },

  'sconto-30-per-cento': {
    glossario: [
      {
        termine: 'Oblazione',
        spiegazione:
          'Il pagamento ridotto che chiude la multa senza ricorso. Vale solo entro 60 giorni dalla notifica.',
      },
      {
        termine: 'Cartella esattoriale',
        spiegazione:
          'L’atto con cui l’agenzia delle entrate riscuote una multa non pagata. Arriva dopo i solleciti.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Paghi dopo il termine',
        testo:
          'Lo sconto si perde e resta l’importo pieno. Il termine è di 60 giorni dalla notifica, non dalla data dell’infrazione.',
      },
      {
        titolo: 'Paghi una cifra diversa dal dovuto',
        testo:
          'Un pagamento parziale non chiude la pratica. Resta un residuo che può diventare cartella esattoriale.',
      },
    ],
  },

  'multa-vecchio-indirizzo': {
    glossario: [
      {
        termine: 'Anagrafe',
        spiegazione:
          'L’ufficio del Comune che registra dove abiti. Le notifiche fatte lì sono valide anche se non ti arrivano.',
      },
      {
        termine: 'Residenza',
        spiegazione:
          'Il luogo dove risulti abitare per l’anagrafe. Non coincide sempre con l’indirizzo che usi davvero.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Non aggiorni la residenza',
        testo:
          'Le notifiche restano valide se arrivano all’indirizzo dell’anagrafe. Così scopri il verbale solo con la cartella.',
      },
      {
        titolo: 'Ignori il verbale',
        testo:
          'Il termine per ricorrere passa e la sanzione cresce. Aprire la pratica subito costa meno che aspettare.',
      },
    ],
  },

  'rateizzare-multa': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'L’indicatore che misura il reddito e il patrimonio della famiglia. Serve per chiedere il pagamento rateale.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Chiedi il rate senza l’ISEE',
        testo:
          'La domanda si blocca. Presenta prima la dichiarazione sostitutiva unica e allega l’attestazione.',
      },
      {
        titolo: 'Salti una rata',
        testo:
          'Il beneficio decade e il debito torna in una volta. Se prevedi un problema, chiedi subito la sospensione.',
      },
    ],
  },

  'surroga-gratuita': {
    glossario: [
      {
        termine: 'TAN',
        spiegazione:
          'Il tasso annuo nominale: è il prezzo del mutuo, senza le spese accessorie. Va confrontato, non lo si guarda da solo.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Firmi senza guardare il TAN',
        testo:
          'La surroga è gratuita, non è gratis. Se il nuovo tasso è più alto, paghi di più per tutti gli anni.',
      },
      {
        titolo: 'Sbagli i dati della pratica',
        testo:
          'La banca rinvia o blocca la surroga. Controlla importo residuo, durata e intestatari prima di firmare.',
      },
    ],
  },
};
