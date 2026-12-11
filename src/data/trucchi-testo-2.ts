import type { TestoTrucco } from './trucchi-testo-tipi';

export const testoTrucchi2: Record<string, TestoTrucco> = {
  'estinzione-anticipata': {
    glossario: [
      {
        termine: 'TUB',
        spiegazione:
          'Il testo unico bancario: la legge che raccoglie le regole su credito e conti. Qui fissa il diritto all’estinzione anticipata.',
      },
      {
        termine: 'ABI',
        spiegazione:
          'L’associazione delle banche italiane. I suoi accordi valgono per i contratti firmati prima del febbraio 2007.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Calcoli il costo di estinzione senza il conteggio della banca',
        testo:
          'La cifra comprende rate, interessi e spese. Chiedi il conteggio estintivo prima di versare.',
      },
      {
        titolo: 'Versi l’importo senza indicare la causale',
        testo:
          'La banca può registrare il pagamento come rata. Sulla causale scrivi estinzione anticipata e il numero del mutuo.',
      },
    ],
  },

  'sospendere-rate-mutuo': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'L’indicatore che misura reddito e patrimonio della famiglia. La domanda si basa su questo valore.',
      },
      {
        termine: 'MEF',
        spiegazione:
          'Il Ministero dell’economia. Con l’ABI gestisce il fondo che copre le rate sospese.',
      },
      {
        termine: 'ASL',
        spiegazione:
          'L’azienda sanitaria locale. Rilascia il certificato che prova la condizione sanitaria.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Chiedi la sospensione alla banca sbagliata',
        testo:
          'La domanda va alla banca che ha il mutuo, con i moduli del fondo. Presentarla altrove non ferma le rate.',
      },
      {
        titolo: 'Sospendi e non sai cosa succede dopo',
        testo:
          'Alla fine del periodo le rate sospese si aggiungono in coda. La durata del mutuo si allunga.',
      },
    ],
  },

  'rinegoziare-mutuo': {
    glossario: [
      {
        termine: 'TUB',
        spiegazione:
          'Il testo unico bancario. Fissa il diritto di sapere prima il costo della rinegoziazione.',
      },
      {
        termine: 'TAN',
        spiegazione:
          'Il tasso annuo nominale, cioè il prezzo del mutuo senza le spese. È il numero da confrontare.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Accetti la prima proposta',
        testo:
          'La banca può offrire un tasso più alto di quello che chiedevi. Confronta con un’altra banca prima di firmare.',
      },
      {
        titolo: 'Non chiedi il costo dell’operazione',
        testo:
          'La rinegoziazione può avere spese. Prima della firma chiedi il conteggio completo per iscritto.',
      },
    ],
  },

  'interessi-mutuo-detrazione': {
    glossario: [
      {
        termine: 'TUIR',
        spiegazione:
          'Il testo unico delle imposte sui redditi. Nell’articolo 15 sta la detrazione degli interessi del mutuo.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'L’imposta sul reddito delle persone fisiche. La detrazione riduce questa imposta, non il mutuo.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Dichiari interessi che non risultano',
        testo:
          'La banca comunica gli importi all’Agenzia. Un numero diverso fa scattare un controllo.',
      },
      {
        titolo: 'Dimentichi la cointestazione',
        testo:
          'Con il mutuo al 50% il limite si divide. Chiedi alla banca l’attestazione con le quote giuste.',
      },
    ],
  },

  'sconti-bolletta-veri-o-finti': {
    glossario: [
      {
        termine: 'kWh',
        spiegazione:
          'Il chilowattora: l’unica unità che permette di confrontare due offerte sulla stessa base.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Scegli l’offerta dallo sconto',
        testo:
          'Lo sconto del primo mese vale pochi euro. Il prezzo per kWh pesa per tutto l’anno.',
      },
      {
        titolo: 'Non leggi la durata',
        testo:
          'Dopo la promozione il prezzo cambia. Annota la data di scadenza e rifai il confronto prima.',
      },
    ],
  },

  'canone-conto-corrente': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'L’indicatore che misura reddito e patrimonio. Serve per il conto di base gratuito e per il bonus sociale.',
      },
      {
        termine: 'DM',
        spiegazione:
          'Il decreto ministeriale che aggiorna le soglie dell’ISEE. Cambia ogni anno: controlla la data.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Dimentichi il bollo',
        testo:
          'Sono 34,20 € all’anno su saldo medio sopra 5.000 €. Compaiono una volta e sfuggono.',
      },
      {
        titolo: 'Chiudi il conto con addebiti attivi',
        testo:
          'Stipendio e bollette restano appesi. Sposta prima gli addebiti, poi chiudi.',
      },
    ],
  },

  'prezzo-scaffale-e-cassa': {
    glossario: [
      {
        termine: 'AGCM',
        spiegazione:
          'L’autorità che controlla la concorrenza e la pubblicità dei prezzi. Puoi segnalare un prezzo sbagliato.',
      },
      {
        termine: 'PEC',
        spiegazione:
          'La posta elettronica certificata. Ha valore legale e prova la data dell’invio.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Chiedi solo a voce',
        testo:
          'Senza una richiesta scritta non resta traccia. Chiedi il rimborso per iscritto e conserva lo scontrino.',
      },
      {
        titolo: 'Non fotografi lo scaffale',
        testo:
          'La foto con il cartellino e la data è la prova principale. Fallo prima di lasciare il negozio.',
      },
    ],
  },

  'scadenza-o-preferibilmente-entro': {
    glossario: [
      {
        termine: 'Marcatura CE',
        spiegazione:
          'Il segno europeo che dichiara la conformità di un prodotto alle norme di sicurezza.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Mangi il prodotto oltre la data',
        testo:
          'Dopo la scadenza il cibo può non essere sicuro. La legge vieta la vendita, non ti obbliga a buttarlo subito.',
      },
      {
        titolo: 'Confondi le due diciture',
        testo:
          'Scadenza e preferibilmente entro non sono la stessa cosa. La prima riguarda la sicurezza, la seconda la qualità.',
      },
    ],
  },

  'sconto-volantino-prezzo-gonfiato': {
    glossario: [
      {
        termine: 'Prezzo di riferimento',
        spiegazione:
          'Il prezzo minimo praticato nei 30 giorni prima della promozione. Lo sconto si calcola su questo, non sul prezzo di listino.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Calcoli lo sconto sul prezzo di prima',
        testo:
          'Se il prezzo era gonfiato, lo sconto vero è più basso. Guarda il prezzo minimo dei trenta giorni.',
      },
      {
        titolo: 'Non controlli il prezzo finale',
        testo:
          'Un’offerta può sembrare conveniente e non esserlo. Confronta il prezzo finale con quello di un altro negozio.',
      },
    ],
  },

  'marca-supermercato-stabilimento': {
    glossario: [
      {
        termine: 'Bollo CE',
        spiegazione:
          'Il marchio di identificazione sugli alimenti di origine animale. Indica paese e stabilimento di produzione.',
      },
      {
        termine: 'ASL',
        spiegazione:
          'L’azienda sanitaria locale. Controlla gli stabilimenti alimentari e riceve le segnalazioni.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Cerchi lo stabilimento sul sito del marchio',
        testo:
          'Il codice identifica lo stabilimento, non il marchio. Chiedi al produttore indicando il codice completo.',
      },
      {
        titolo: 'Scrivi una segnalazione senza dati',
        testo:
          'Senza lotto, scadenza e codice la verifica è difficile. Fotografa l’etichetta prima di aprire la confezione.',
      },
    ],
  },

  'spese-detraibili-dimenticate': {
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione:
          'L’imposta sul reddito delle persone fisiche. La detrazione riduce questa imposta, non è un rimborso.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'Il centro di assistenza fiscale. Compila la dichiarazione e controlla i codici delle spese.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Inserisci la spesa con il codice sbagliato',
        testo:
          'La detrazione non passa. Controlla il codice nella guida dell’Agenzia o chiedi al centro di assistenza fiscale.',
      },
      {
        titolo: 'Sommi spese senza documenti',
        testo:
          'Al controllo non puoi dimostrare il pagamento. Conserva scontrini parlanti e fatture.',
      },
    ],
  },

  'conguaglio-irpef-busta-paga': {
    glossario: [
      {
        termine: 'F24',
        spiegazione:
          'Il modulo con cui si versano imposte e contributi. Si usa quando il debito non passa dalla busta paga.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'Il centro di assistenza fiscale. Verifica il conguaglio e la dichiarazione prima della scadenza.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ignori il segno del conguaglio',
        testo:
          'Un debito non contestato viene trattenuto. Leggi la voce e chiedi il dettaglio se non torna.',
      },
      {
        titolo: 'Dichiari senza aspettare la certificazione unica',
        testo:
          'Rischi di riportare importi diversi da quelli certificati. Parti sempre dal documento del datore.',
      },
    ],
  },
};
