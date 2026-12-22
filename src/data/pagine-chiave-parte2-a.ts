import type { PaginaChiave } from './tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2A: Record<string, PaginaChiave> = {
  'cambiare-fornitore': {
    inBreve: {
      lead:
        'Cambiare fornitore di luce o gas è gratuito e non tocca il contatore. Cambia solo chi ti manda la bolletta.',
      punti: [
        'Il POD (codice del contatore della luce) o il PDR (codice del contatore del gas) restano gli stessi.',
        'Il passaggio parte dalla data di decorrenza scritta nel contratto.',
        'Il vecchio fornitore ti manda una bolletta di chiusura con i consumi fino al cambio.',
      ],
    },
    aChiServe: [
      'A chi vuole pagare meno o cambiare le condizioni del contratto.',
      'A chi ha trovato un’offerta migliore e vuole capire cosa succede dopo.',
    ],
    aChiNo: [
      'A chi pensa che serva un tecnico in casa: il contatore resta lo stesso.',
      'A chi ha bollette non pagate con il vecchio fornitore: restano dovute.',
    ],
    esempio: {
      titolo: 'Esempio: da 90 € a 80 € a bolletta',
      righe: [
        'Bolletta con il vecchio fornitore: 90 €.',
        'Offerta del nuovo fornitore: 80 € con gli stessi consumi.',
        'Il POD (codice del contatore) resta lo stesso e la luce non si interrompe.',
      ],
      totale: 'Risparmio: 10 € a bolletta.',
      nota: 'Esempio didattico. Confronta la spesa annua con i tuoi consumi reali.',
    },
    dati: {
      titolo: 'Cosa cambia e cosa no',
      colonne: ['Voce', 'Cosa succede', 'Costo'],
      righe: [
        ['Contatore', 'Resta lo stesso, con lo stesso POD o PDR', 'Zero'],
        ['Cambio fornitore', 'Il nuovo fornitore gestisce il passaggio', 'Gratuito'],
        ['Lettura di passaggio', 'La misura il distributore', 'Zero'],
        ['Bolletta di chiusura', 'Copre i consumi fino alla data del cambio', 'Si paga per i consumi fatti'],
        ['Rate o bollette non pagate', 'Restano dovute al vecchio fornitore', 'Da verificare'],
      ],
      nota: 'Il POD identifica il contatore della luce, il PDR quello del gas. Non cambiano con il fornitore.',
      fonte: {
        nome: 'ARERA — Il Servizio a Tutele Graduali e il passaggio al mercato libero',
        url: 'https://www.arera.it/consumatori/il-servizio-a-tutele-graduali',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come cambiare fornitore di luce e gas?',
        risposta:
          'Scegli l’offerta, firma il contratto e prepara POD (codice del contatore della luce) o PDR (codice del contatore del gas), codice fiscale e indirizzo della fornitura. Il passaggio parte dalla data di decorrenza scritta nel contratto.',
      },
      {
        domanda: 'Quanto costa cambiare fornitore?',
        risposta:
          'Il passaggio a un altro fornitore è gratuito e non richiede un tecnico in casa. Controlla comunque nel contratto eventuali condizioni, per esempio offerte a prezzo fisso con durata determinata.',
      },
      {
        domanda: 'Quanto tempo ci vuole per cambiare fornitore?',
        risposta:
          'Dipende dalla data di decorrenza indicata nel contratto. Fino a quel giorno paghi il vecchio fornitore, poi parte la fornitura con il nuovo.',
      },
      {
        domanda: 'Cambiare fornitore stacca la luce o il gas?',
        risposta:
          'No. Il contatore resta lo stesso e la fornitura non si interrompe. Il cambio riguarda solo il contratto e chi ti manda la bolletta.',
      },
      {
        domanda: 'Cosa devo controllare nella bolletta di chiusura?',
        risposta:
          'Controlla che i consumi arrivino alla data del passaggio. Poi verifica che la prima bolletta del nuovo fornitore parta dallo stesso giorno.',
      },
    ],
    strumento: {
      href: '/calcolatori/confronto-offerte/',
      nome: 'Confronto offerte luce e gas',
      perche: 'Confronta due offerte sulla spesa annua, non solo sullo sconto del primo mese.',
    },
  },

  'mercato-libero-e-tutelato': {
    inBreve: {
      lead:
        'Il mercato tutelato non è più la regola. Oggi le famiglie sono nel mercato libero, tranne alcune persone vulnerabili che restano in un servizio regolato.',
      punti: [
        'Nel mercato libero il prezzo lo decide il fornitore con l’offerta che firmi.',
        'Chi non vulnerabile non ha scelto è nel Servizio a Tutele Graduali, che secondo ARERA finisce il 1° aprile 2027.',
        'La tutela per vulnerabili resta: per esempio over 75, chi riceve il bonus sociale o ha una disabilità grave.',
      ],
    },
    aChiServe: [
      'A chi non sa se è ancora nel tutelato o è già passato al mercato libero.',
      'A chi deve scegliere un’offerta prima della scadenza del servizio temporaneo.',
    ],
    aChiNo: [
      'A chi cerca un prezzo unico valido per tutti: dipende dal contratto e dai consumi.',
      'A chi è vulnerabile e vuole solo capire come restare nel servizio regolato: qui c’è il quadro generale.',
    ],
    esempio: {
      titolo: 'Esempio: non hai mai scelto un’offerta',
      righe: [
        'Sei nel Servizio a Tutele Graduali, un servizio temporaneo.',
        'Il servizio per i clienti non vulnerabili finisce il 1° aprile 2027 secondo ARERA.',
        'Da quel giorno ti serve un’offerta del mercato libero.',
      ],
      totale: 'Se non fai nulla, il passaggio è automatico: leggi la comunicazione del fornitore.',
      nota: 'Esempio didattico. Le date possono cambiare: controlla la pagina ARERA.',
    },
    dati: {
      titolo: 'I tre regimi, in breve',
      colonne: ['Regime', 'Chi ci sta', 'Chi decide il prezzo'],
      righe: [
        ['Mercato libero', 'Chi ha scelto un’offerta', 'Il fornitore, secondo il contratto'],
        ['Tutele graduali', 'Clienti non vulnerabili senza offerta', 'ARERA, con aste e condizioni definite'],
        ['Tutela per vulnerabili', 'Clienti vulnerabili', 'ARERA'],
      ],
      nota: 'Il Servizio a Tutele Graduali per i clienti non vulnerabili termina il 1° aprile 2027 secondo ARERA.',
      fonte: {
        nome: 'ARERA — Clienti vulnerabili e Servizio a Tutele Graduali',
        url: 'https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Mercato libero e mercato tutelato: qual è la differenza?',
        risposta:
          'Nel mercato libero il prezzo lo decide il fornitore con l’offerta che firmi. Nella tutela il prezzo lo decide ARERA, l’autorità dell’energia. Oggi la tutela resta solo per alcune persone vulnerabili.',
      },
      {
        domanda: 'Il mercato tutelato esiste ancora?',
        risposta:
          'Sì, ma solo per i clienti vulnerabili. Per gli altri la tutela è finita e chi non ha scelto è passato a un servizio temporaneo, il Servizio a Tutele Graduali.',
      },
      {
        domanda: 'Chi è un cliente vulnerabile per luce e gas?',
        risposta:
          'Per esempio chi ha più di 75 anni, chi riceve il bonus sociale, chi ha una disabilità grave ai sensi della legge 104/1992 o vive in una struttura residenziale. I requisiti esatti sono nella pagina ARERA.',
      },
      {
        domanda: 'Cosa succede il 1° aprile 2027?',
        risposta:
          'Secondo ARERA termina il Servizio a Tutele Graduali per i clienti non vulnerabili. Da quel giorno serve un’offerta del mercato libero. Leggi la comunicazione del tuo fornitore.',
      },
      {
        domanda: 'Come capisco in quale regime sono?',
        risposta:
          'Guarda la bolletta: cerca il nome dell’offerta e le condizioni economiche. Se le condizioni sono decise da ARERA sei in un servizio regolato. Se sono del fornitore sei nel mercato libero.',
      },
    ],
    strumento: {
      href: '/calcolatori/confronto-offerte/',
      nome: 'Confronto offerte luce e gas',
      perche: 'Confronta le offerte del mercato libero con i tuoi consumi annui.',
    },
  },

  'bolletta-stimata-o-effettiva': {
    inBreve: {
      lead:
        'Se manca la lettura del contatore, il fornitore stima i consumi. Il conguaglio corregge il conto quando arriva la lettura vera.',
      punti: [
        'In bolletta cerca la parola «effettiva», «comunicata» o «stimata».',
        'Con una stima paghi un’ipotesi: puoi fare l’autolettura e comunicare i numeri.',
        'Se la stima è troppo alta, il conguaglio restituisce la differenza.',
      ],
    },
    aChiServe: [
      'A chi ha ricevuto una bolletta con la parola «stimata».',
      'A chi vuole capire perché due bollette vicine hanno importi molto diversi.',
    ],
    aChiNo: [
      'A chi ha letto il contatore e comunicato i numeri: la lettura è già comunicata.',
      'A chi cerca un rimborso automatico: il conguaglio arriva con la lettura vera.',
    ],
    esempio: {
      titolo: 'Esempio: stima da 300 kWh, consumo vero da 220 kWh',
      righe: [
        'Stima del fornitore: 300 kWh (chilowattora).',
        'Lettura vera del contatore: 220 kWh.',
        'Differenza: 80 kWh, cioè circa 13 € in più con l’IVA (imposta sul valore aggiunto).',
      ],
      totale: 'Il conguaglio restituisce la differenza nella bolletta dopo.',
      nota: 'Esempio didattico. L’importo esatto dipende dal tuo prezzo al kWh.',
    },
    dati: {
      titolo: 'Le tre letture possibili',
      colonne: ['Tipo di lettura', 'Cosa significa', 'Cosa fare'],
      righe: [
        ['Effettiva', 'Il contatore è stato letto dal distributore', 'Niente, è il dato reale'],
        ['Comunicata', 'Hai dato tu i numeri del contatore', 'Conserva la conferma di invio'],
        ['Stimata', 'Il consumo è stato ipotizzato sui mesi passati', 'Fai l’autolettura al più presto'],
      ],
      nota: 'La lettura di partenza e quella di arrivo devono tornare con la bolletta precedente.',
      fonte: {
        nome: 'ARERA — Atlante per il consumatore, letture e conguagli',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Che differenza c’è tra bolletta stimata e bolletta effettiva?',
        risposta:
          'Effettiva vuol dire che il contatore è stato letto. Stimata vuol dire che il consumo è stato calcolato sui mesi passati, senza lettura. Comunicata vuol dire che hai dato tu i numeri.',
      },
      {
        domanda: 'Cosa fare se la bolletta è stimata?',
        risposta:
          'Leggi il contatore e comunica i numeri al fornitore con l’autolettura, usando il canale indicato in bolletta. Conserva la conferma di invio.',
      },
      {
        domanda: 'Cos’è il conguaglio in bolletta?',
        risposta:
          'È la differenza tra le stime pagate prima e il consumo reale. Se hai pagato troppo va a credito, se hai pagato poco lo paghi ora.',
      },
      {
        domanda: 'La stima è un errore del fornitore?',
        risposta:
          'Non sempre. La stima si usa quando la lettura non arriva in tempo o il contatore non è raggiungibile. Diventa un problema se non viene corretta con la lettura vera.',
      },
      {
        domanda: 'Perché il conguaglio è così alto?',
        risposta:
          'Perché le stime si accumulano. Più mesi passano senza lettura vera, più grande è la differenza da recuperare. Per questo conviene fare l’autolettura appena possibile.',
      },
    ],
    strumento: {
      href: '/calcolatori/bolletta/',
      nome: 'Calcolatore bolletta',
      perche: 'Rifai il conto con i tuoi kWh (chilowattora) e il prezzo dell’offerta.',
    },
  },

  'disdetta-recesso-luce-gas': {
    inBreve: {
      lead:
        'Cambiare fornitore e chiudere la fornitura sono cose diverse. Per chiudere la fornitura serve una comunicazione scritta al fornitore.',
      punti: [
        'Se cambi fornitore, di solito il recesso lo comunica il nuovo venditore per tuo conto.',
        'Se chiudi la fornitura, devi scriverlo tu e indicare il contatore e la data di uscita.',
        'Il recesso per cambiare fornitore è gratuito, salvo condizioni scritte per alcune offerte a prezzo fisso.',
      ],
    },
    aChiServe: [
      'A chi cambia casa e deve chiudere luce o gas.',
      'A chi vuole cambiare fornitore e non sa chi deve comunicare il recesso.',
    ],
    aChiNo: [
      'A chi vuole solo spostare la fornitura in una nuova casa: è un’altra pratica.',
      'A chi ha contratti intestati a un’altra persona: deve firmare l’intestatario.',
    ],
    esempio: {
      titolo: 'Esempio: lasci la casa e chiudi la luce',
      righe: [
        'Scrivi al fornitore indicando il POD (codice del contatore) e la data di uscita.',
        'Aggiungi la lettura del contatore il giorno in cui lasci la casa.',
        'Conserva la conferma di invio e l’ultima bolletta.',
      ],
      totale: 'Costo del recesso per chiusura: dipende dal contratto. Chiedi il conteggio finale.',
      nota: 'Esempio didattico. I canali di invio sono scritti in bolletta o nell’area clienti.',
    },
    dati: {
      titolo: 'Cambio fornitore e cessazione: chi fa cosa',
      colonne: ['Situazione', 'Chi comunica il recesso', 'Cosa succede'],
      righe: [
        ['Vuoi un altro fornitore', 'Il nuovo venditore, su tuo mandato', 'La fornitura passa senza interruzione'],
        ['Vuoi chiudere la fornitura', 'Tu, con comunicazione scritta', 'Il contratto si chiude e la fornitura si interrompe'],
        ['Vuoi ripensare dopo aver firmato a distanza', 'Tu, entro il termine di recesso', 'Il contratto si scioglie, di norma entro 14 giorni'],
      ],
      nota: 'Per la luce a prezzo fisso e durata determinata può esserci un onere di recesso, se scritto nel contratto.',
      fonte: {
        nome: 'ARERA — Atlante per il consumatore: Cosa è il recesso?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/cosa-e-il-recesso',
        verificato: '22 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come disdire il contratto della luce o del gas?',
        risposta:
          'Se cambi fornitore, il recesso lo comunica il nuovo venditore per tuo conto. Se vuoi chiudere la fornitura, manda una comunicazione scritta al fornitore con il codice del contatore e la data di uscita.',
      },
      {
        domanda: 'Quanto costa il recesso luce e gas?',
        risposta:
          'Il recesso per cambiare fornitore è gratuito. Per la luce a prezzo fisso e durata determinata può esserci un onere, solo se previsto dal contratto e comunicato. Chiedi il conteggio finale al fornitore.',
      },
      {
        domanda: 'Ho 14 giorni per recedere dopo aver firmato?',
        risposta:
          'Se hai firmato a distanza o fuori dal locale commerciale, di norma hai 14 giorni per recedere. Il termine e le modalità sono nel contratto e nella conferma d’ordine.',
      },
      {
        domanda: 'Cosa succede dopo la disdetta della fornitura?',
        risposta:
          'La fornitura si chiude dalla data indicata. Il fornitore ti manda la bolletta finale con i consumi fino a quel giorno. Conserva la conferma della disdetta.',
      },
      {
        domanda: 'Devo restituire il contatore o chiamare il distributore?',
        risposta:
          'No. Il contatore resta sul posto. La comunicazione va fatta al fornitore, che gestisce la chiusura del contratto.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi il tuo caso e ti indica la guida giusta per la disdetta o il cambio.',
    },
  },

  'bioraria-o-monoraria': {
    inBreve: {
      lead:
        'La bioraria costa meno solo se sposti davvero i consumi nelle ore in cui l’energia costa meno. Altrimenti la monoraria è più semplice.',
      punti: [
        'Con la bioraria paghi un prezzo in F1 (giorno) e un altro in F2 e F3 (sera e fine settimana).',
        'Lavatrice, lavastoviglie e ricarica dell’auto fanno la differenza.',
        'Nel mercato libero le fasce possono essere diverse da quelle ARERA: leggi il contratto.',
      ],
    },
    aChiServe: [
      'A chi usa soprattutto elettrodomestici la sera o nel fine settimana.',
      'A chi confronta un’offerta bioraria con una monoraria.',
    ],
    aChiNo: [
      'A chi consuma soprattutto di giorno, per esempio lavorando da casa.',
      'A chi ha un contatore non configurato per le fasce.',
    ],
    esempio: {
      titolo: 'Esempio: 3.000 kWh all’anno, stesso prezzo di partenza',
      righe: [
        'Monoraria: 3.000 kWh × 0,20 € = 600 €.',
        'Profilo A, 70% in F1: 2.100 × 0,22 + 900 × 0,16 = 606 €.',
        'Profilo B, 40% in F1: 1.200 × 0,22 + 1.800 × 0,16 = 552 €.',
      ],
      totale: 'La bioraria costa 6 € in più al profilo A e 48 € in meno al profilo B.',
      nota: 'Esempio didattico con prezzi inventati solo per il calcolo: i prezzi reali sono nella scheda dell’offerta.',
    },
    dati: {
      titolo: 'Due profili, stesso consumo, stesso prezzo',
      colonne: ['Profilo', 'Quota in F1', 'Bioraria', 'Monoraria', 'Differenza'],
      righe: [
        ['A — consumi diurni', '70%', '606 €', '600 €', '+6 € con la bioraria'],
        ['B — consumi serali', '40%', '552 €', '600 €', '−48 € con la bioraria'],
      ],
      nota: 'Fasce: TIV, delibera 362/2023/R/eel, Tabella 6. I prezzi reali sono nella scheda sintetica della tua offerta.',
      fonte: {
        nome: 'ARERA — Cosa sono i prezzi per fasce orarie',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Bioraria o monoraria: quale conviene?',
        risposta:
          'La bioraria conviene se sposti molti consumi in F2 e F3, cioè sera e fine settimana. Se consumi soprattutto di giorno, la differenza è piccola o negativa.',
      },
      {
        domanda: 'Cosa sono F1, F2 e F3?',
        risposta:
          'F1 è la fascia diurna dal lunedì al venerdì. F2 è la sera e il sabato mattina. F3 è la domenica e la notte. I prezzi per fascia li fissa ARERA e le offerte possono seguire fasce diverse.',
      },
      {
        domanda: 'Quanto si risparmia con la bioraria?',
        risposta:
          'Dipende da quanta energia sposti. Nell’esempio, con il 40% dei consumi in F1 il risparmio è 48 € all’anno. Con il 70% in F1 la bioraria costa 6 € in più.',
      },
      {
        domanda: 'La bioraria conviene con l’auto elettrica?',
        risposta:
          'Può convenire se ricarichi la sera o nel fine settimana, quando l’energia costa meno. Se ricarichi sempre di giorno, la monoraria è spesso più adatta.',
      },
      {
        domanda: 'Il cambio fornitore cambia la convenienza?',
        risposta:
          'No. Il cambio fornitore cambia il prezzo, non il tuo profilo di consumo. La convenienza dipende da quando usi l’energia.',
      },
    ],
    strumento: {
      href: '/calcolatori/bioraria-monoraria/',
      nome: 'Calcolatore bioraria o monoraria',
      perche: 'Confronta la bioraria e la monoraria con i tuoi consumi per fascia.',
    },
  },
  'voci-della-busta-paga': {
    inBreve: {
      lead:
        'Ogni riga della busta paga ha un nome preciso. Se conosci le sei voci principali, capisci tutto il foglio.',
      punti: [
        'Sopra ci sono le competenze (i soldi che ti spettano), sotto le trattenute.',
        'La paga base è il minimo del tuo contratto collettivo (CCNL) per il tuo livello.',
        'Il netto è la differenza tra competenze e trattenute: 1.500 € meno 300 € fa 1.200 €.',
      ],
    },
    aChiServe: [
      'A chi riceve la busta paga e non sa da dove iniziare a leggerla.',
      'A chi vuole controllare che paga base e trattenute siano giuste.',
    ],
    aChiNo: [
      'A chi cerca un parere sul proprio caso: questa è informazione generale.',
      'A chi non ha un contratto collettivo da confrontare: manca la paga base da verificare.',
    ],
    esempio: {
      titolo: 'Dal lordo al netto: un esempio',
      righe: [
        'Lordo (competenze): 1.500 €.',
        'Contributi (quota a tuo carico): −138 €.',
        'IRPEF (l’imposta sul reddito): −90 €.',
        'Altre trattenute: −72 €.',
      ],
      totale: 'Netto: 1.200 €.',
      nota: 'Ogni voce spiega una parte dei 300 € che mancano.',
    },
    dati: {
      titolo: 'Come si passa dal lordo al netto',
      colonne: ['Passaggio', 'Cosa succede', 'Dove lo vedi'],
      righe: [
        ['Lordo', 'Somma delle competenze', 'Totale competenze'],
        ['Meno contributi', 'Quota a tuo carico', 'Trattenute'],
        ['Uguale imponibile fiscale', 'Base per l’IRPEF', 'Rigo imponibile'],
        ['Meno IRPEF e addizionali', 'Imposte del mese', 'Trattenute'],
        ['Uguale netto', 'Somma pagata', 'Netto in fondo'],
      ],
      nota: 'Esempio: paga base 1.800 € più 200 € di straordinari fanno 2.000 € lordi. Poi si tolgono circa 184 € di contributi.',
      fonte: {
        nome: 'INPS — Contributi e cedolino',
        url: 'https://www.inps.it/',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si legge la busta paga?',
        risposta:
          'Dividi il foglio in due. Sopra ci sono le competenze: paga base, indennità, straordinari, premi. Sotto ci sono le trattenute: contributi, IRPEF (l’imposta sul reddito) e addizionali. Il netto è la differenza tra i due numeri.',
      },
      {
        domanda: 'Quali sono le voci della busta paga?',
        risposta:
          'Le sei voci principali sono paga base, indennità e straordinari, contributi INPS, IRPEF, addizionali (regionale e comunale) e TFR (trattamento di fine rapporto). La paga base è il minimo previsto dal tuo contratto collettivo (CCNL) per il tuo livello.',
      },
      {
        domanda: 'Cosa sono le trattenute in busta paga?',
        risposta:
          'Sono le somme che il datore toglie dal lordo e versa allo Stato o all’INPS (l’istituto che gestisce contributi e pensioni). Sono contributi, imposta sul reddito e addizionali. Devono essere coerenti con il lordo: una trattenuta strana va chiesta subito.',
      },
      {
        domanda: 'Perché il netto è più basso del lordo?',
        risposta:
          'Perché dal lordo si tolgono contributi, IRPEF e addizionali. Con 1.500 € di lordo: 138 € di contributi, 90 € di IRPEF e 72 € di altre trattenute. Il netto che arriva è 1.200 €.',
      },
      {
        domanda: 'Cosa fare se una voce della busta paga non torna?',
        risposta:
          'Chiedi la causale per iscritto. Confronta la paga base con il livello del tuo contratto collettivo e controlla le ore e la tariffa di straordinari e trasferte. Conserva sempre il cedolino.',
      },
    ],
    strumento: {
      href: '/calcolatori/stipendio-netto/',
      nome: 'Calcolatore stipendio netto',
      perche: 'Scrivi il lordo annuo e vedi quanto resta dopo contributi, IRPEF (l’imposta sul reddito) e addizionali.',
    },
  },

  'tfr': {
    inBreve: {
      lead:
        'Il TFR (trattamento di fine rapporto) è una somma che il datore mette da parte ogni mese e che ricevi quando lasci il lavoro. Non è una pensione.',
      punti: [
        'Cerca la voce TFR o accantonamento nel cedolino: alcuni datori la mostrano ogni mese.',
        'Ogni anno il datore accantona circa il 6,91% della retribuzione lorda annua.',
        'La rivalutazione è 1,5% fisso più il 75% dell’inflazione: cambia ogni anno.',
      ],
    },
    aChiServe: [
      'A chi ha un lavoro dipendente e vuole capire quanto mette da parte ogni anno.',
      'A chi deve scegliere se lasciare il TFR in azienda o versarlo a un fondo pensione.',
    ],
    aChiNo: [
      'A chi ha una collaborazione senza subordinazione: in quel caso il TFR non è previsto.',
      'A chi lavora come domestico: regole e percentuale possono essere diverse.',
    ],
    esempio: {
      titolo: 'TFR su 1.500 € di lordo al mese',
      righe: [
        'Stipendio lordo: 1.500 €.',
        'Accantonamento TFR: circa 110 € al mese.',
        'Dopo 5 anni: circa 6.600 €, più gli interessi.',
      ],
      totale: 'Netto annuo accantonato: circa 1.320 €.',
      nota: 'Con 25.000 € di lordo annuo l’accantonamento è circa 1.728 €. Dopo dieci anni, con la rivalutazione, si superano i 18.000 €.',
    },
    dati: {
      titolo: 'Come si forma il TFR',
      colonne: ['Elemento', 'Regola', 'Nota'],
      righe: [
        ['Accantonamento annuo', 'Circa 6,91% della retribuzione lorda', 'Un tredicesimo diviso 13,5'],
        ['Rivalutazione', '1,5% fisso più 75% dell’inflazione', 'Prevista dal codice civile'],
        ['Imposta sulla rivalutazione', 'Si paga alla fine o all’anticipo', 'Sulla parte rivalutata'],
        ['Anticipo', 'Solo in casi previsti dalla legge', 'Serve una richiesta formale'],
      ],
      nota: 'Il tasso di interesse esatto di un singolo anno non è un numero fisso: la rivalutazione è 1,5% più tre quarti dell’inflazione. Il valore aggiornato lo indica il datore e si controlla sulla pagina ufficiale INPS.',
      fonte: {
        nome: 'INPS — Trattamento di fine rapporto',
        url: 'https://www.inps.it/',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si calcola il TFR?',
        risposta:
          'Si prende la retribuzione lorda dell’anno e si divide per 13,5: equivale a circa il 6,91% del lordo. Con 25.000 € di lordo annuo l’accantonamento è circa 1.728 €. Se il numero in busta è molto diverso, chiedi il calcolo al datore.',
      },
      {
        domanda: 'Quanto vale il TFR?',
        risposta:
          'Dipende dallo stipendio e dagli anni di lavoro. Con 1.500 € di lordo al mese si accantonano circa 110 € al mese, cioè circa 6.600 € dopo 5 anni, più gli interessi. Con 25.000 € di lordo annuo, dopo dieci anni e con la rivalutazione, si superano i 18.000 €.',
      },
      {
        domanda: 'Quando arriva il TFR?',
        risposta:
          'Quando lasci il lavoro: pensione, dimissioni o licenziamento. Di solito arriva entro pochi mesi dalla fine del rapporto. Puoi riceverlo in busta o in rate.',
      },
      {
        domanda: 'Come si rivaluta il TFR?',
        risposta:
          'Ogni anno il TFR già accantonato cresce dell’1,5% più tre quarti dell’inflazione (l’aumento medio dei prezzi). L’importo esatto in euro cambia ogni anno e non è un numero fisso: il valore aggiornato deve indicartelo il datore.',
      },
      {
        domanda: 'Posso chiedere un anticipo del TFR?',
        risposta:
          'Solo in casi precisi previsti dalla legge, per esempio spese mediche o casa. Non è un prelievo libero: serve una richiesta formale. Se hai già versato il TFR a un fondo pensione, in busta non cresce più.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi la tua domanda sul TFR e ti indica guide e calcolatori da aprire.',
    },
  },

  'conguaglio-irpef': {
    inBreve: {
      lead:
        'Il conguaglio IRPEF è il conto finale dell’anno: se hai pagato troppo ti tornano soldi, se hai pagato poco te li tolgono.',
      punti: [
        'Guarda il netto di dicembre, il mese in cui il conguaglio compare.',
        'Se hai cambiato lavoro, due datori possono aver applicato ciascuno le detrazioni piene.',
        'Il conguaglio non è un errore: è la correzione prevista dalla legge.',
      ],
    },
    aChiServe: [
      'A chi a dicembre vede un netto più alto o più basso del solito.',
      'A chi ha cambiato lavoro o ha più redditi e vuole controllare la Certificazione Unica.',
    ],
    aChiNo: [
      'A chi cerca il calcolo esatto del proprio debito: lo fa il datore di lavoro.',
      'A chi ha altri redditi (affitti, lavoro autonomo) non dichiarati: serve un CAF (centro di assistenza fiscale) o un professionista.',
    ],
    esempio: {
      titolo: 'Rimborso o debito: due casi',
      righe: [
        'Hai pagato 100 € al mese: 1.200 € in un anno.',
        'Imposta vera: 1.100 €. Differenza: rimborso di 100 € in busta.',
        'Se l’imposta vera fosse 1.300 €: 100 € in più da pagare.',
      ],
      totale: 'Rimborso o debito: la differenza tra imposta pagata e imposta dovuta.',
      nota: 'Un rimborso arriva di solito con la busta di dicembre o con quella di gennaio.',
    },
    dati: {
      titolo: 'Le cause più comuni di un conguaglio',
      colonne: ['Causa', 'Effetto sul netto', 'Dove lo vedi'],
      righe: [
        ['Più redditi nello stesso anno', 'Conguaglio, a debito o a credito', 'Voce conguaglio IRPEF'],
        ['Detrazioni non applicate', 'Credito', 'Busta di dicembre'],
        ['Detrazioni applicate in più', 'Debito', 'Busta di dicembre'],
        ['Addizionali regionali e comunali', 'Trattenute o rimborsi', 'Trattenute'],
        ['Cambio di aliquota o di contratto', 'Differenza da recuperare', 'Confronto con la Certificazione Unica'],
      ],
      nota: 'Se il debito supera una certa cifra puoi chiedere di spalmarlo sulle mensilità successive. La soglia esatta non è indicata qui: chiedi al tuo datore o a un CAF.',
      fonte: {
        nome: 'Agenzia delle Entrate — Modello 730/2026, istruzioni',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Cos’è il conguaglio IRPEF?',
        risposta:
          'È il calcolo finale dell’anno: allinea l’imposta trattenuta mese per mese con quella davvero dovuta. Se hai pagato troppo ottieni un rimborso, se hai pagato poco il datore trattiene la differenza.',
      },
      {
        domanda: 'Perché il conguaglio IRPEF mi fa perdere soldi?',
        risposta:
          'Succede quando durante l’anno hai pagato meno imposta del dovuto: per esempio due datori che hanno applicato entrambi le detrazioni piene, o altri redditi che il datore non conosce. Il debito viene trattenuto a dicembre o nei mesi successivi.',
      },
      {
        domanda: 'Quando arriva il conguaglio IRPEF?',
        risposta:
          'Di solito compare nella busta di dicembre. Un rimborso arriva in genere con la busta di dicembre o di gennaio. Se il rapporto di lavoro è finito, il conguaglio arriva con l’ultima busta.',
      },
      {
        domanda: 'Si può rateizzare il debito del conguaglio?',
        risposta:
          'Se il debito supera una certa cifra puoi chiedere di spalmarlo sulle mensilità successive. La domanda va fatta subito ed è gratuita: decide il datore. La soglia esatta non è pubblicata qui, quindi chiedila al datore o a un CAF.',
      },
      {
        domanda: 'Come controllare il conguaglio IRPEF?',
        risposta:
          'Prendi la Certificazione Unica, che riassume stipendi, contributi e trattenute dell’anno, e confrontala con le ultime buste paga. Controlla la voce conguaglio, il suo segno e che i mesi di lavoro corrispondano.',
      },
    ],
    strumento: {
      href: '/calcolatori/stipendio-netto/',
      nome: 'Calcolatore stipendio netto',
      perche: 'Stima contributi, IRPEF e addizionali per capire da dove nasce la differenza di fine anno.',
    },
  },

  'certificazione-unica': {
    inBreve: {
      lead:
        'La Certificazione Unica (CU) riassume quello che il datore ha pagato e trattenuto. Serve per controllare la busta paga e per compilare il 730.',
      punti: [
        'Cerca la CU dell’anno giusto: la CU 2026 riguarda i redditi del 2025.',
        'La CU non è la busta paga: riassume l’anno e non contiene tutte le voci del mese.',
        'Il sostituto d’imposta doveva consegnarla entro il 16 marzo 2026.',
      ],
    },
    aChiServe: [
      'A chi deve controllare che redditi e ritenute dell’anno siano corretti.',
      'A chi sta per inviare il 730 e vuole verificare i dati del precompilato.',
    ],
    aChiNo: [
      'A chi cerca il dettaglio mese per mese: quelle voci stanno nella busta paga.',
      'A chi ha più datori e non ha raccolto tutte le Certificazioni Uniche.',
    ],
    esempio: {
      titolo: 'Confronta la CU con le buste paga',
      righe: [
        'CU: 18.000 € di lordo.',
        'CU: 2.500 € di trattenute.',
        'Somma dei lordi delle buste paga dell’anno: 18.000 €.',
      ],
      totale: 'Se i numeri non tornano, chiedi spiegazioni.',
      nota: 'Altro esempio: la CU indica 25.000 € di reddito, 2.300 € di contributi e 3.500 € di ritenute IRPEF.',
    },
    dati: {
      titolo: 'Certificazione Unica: cosa cercare',
      colonne: ['Sezione o tipo', 'Cosa contiene', 'Dove guardare'],
      righe: [
        ['Lavoro dipendente', 'Reddito, contributi e ritenute IRPEF', 'Punti 1, 6 e 21'],
        ['Oneri detraibili', 'Codici e importi delle spese', 'Punti da 341 a 352'],
        ['CU sintetica', 'Solo i punti con il trattino, utili per la dichiarazione', 'Copia per il contribuente'],
        ['CU ordinaria', 'Tutti i punti, inviati all’Agenzia', 'Archivio dell’Agenzia delle Entrate'],
      ],
      nota: 'Fonti: Agenzia delle Entrate, Certificazione Unica 2026, modello e istruzioni (aggiornato al 24 febbraio 2026).',
      fonte: {
        nome: 'Agenzia delle Entrate — Certificazione Unica 2026: modello e istruzioni (aggiornato al 24 febbraio 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/certificazione-unica-2026/modello-e-istruzioni',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Cos’è la Certificazione Unica?',
        risposta:
          'È il documento che il sostituto d’imposta (di solito il datore di lavoro o l’ente che paga la pensione) invia al lavoratore. Riassume redditi, contributi, ritenute e spese detraibili comunicate all’Agenzia delle Entrate.',
      },
      {
        domanda: 'Chi manda la Certificazione Unica?',
        risposta:
          'La manda il sostituto d’imposta, per esempio il datore di lavoro o l’ente pensionistico. Il termine per il rilascio nel 2026 era il 16 marzo 2026, lo stesso per l’invio telematico all’Agenzia delle Entrate.',
      },
      {
        domanda: 'Entro quando arriva la Certificazione Unica?',
        risposta:
          'La CU 2026, che riguarda i redditi del 2025, andava consegnata entro il 16 marzo 2026. Se non ti è arrivata, chiedine una copia al sostituto d’imposta. Se non risponde, rivolgiti a un CAF (centro di assistenza fiscale) o all’Agenzia delle Entrate.',
      },
      {
        domanda: 'Dove trovo i punti della Certificazione Unica?',
        risposta:
          'Nella sezione del lavoro dipendente: punti 1, 6 e 21 per reddito, contributi e ritenute IRPEF. Gli oneri detraibili (le spese che danno diritto a una detrazione) stanno nei punti da 341 a 352.',
      },
      {
        domanda: 'La Certificazione Unica serve per il 730?',
        risposta:
          'Sì. I dati della CU finiscono nel 730 precompilato: controllali prima di inviare il modello. Se hai più Certificazioni Uniche, verifica che ci siano tutte. La CU non sostituisce il 730.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Chiedi come controllare la CU e ti indica le guide da aprire.',
    },
  },

  'estratto-conto-contributivo-inps': {
    inBreve: {
      lead:
        'L’estratto conto contributivo INPS elenca i contributi accreditati per ogni periodo di lavoro. Controllalo prima della pensione e segnala subito periodi mancanti o errori.',
      punti: [
        'Accedi all’estratto conto online sul sito INPS con le credenziali digitali.',
        'L’estratto online non ha valore certificativo: per una prova ufficiale chiedi l’Estratto conto certificativo.',
        'Un periodo senza contributi non è sempre un errore: può essere coperto da contributi figurativi.',
      ],
    },
    aChiServe: [
      'A chi vuole controllare che i contributi versati dal datore siano tutti registrati.',
      'A chi è vicino alla pensione e deve verificare la propria posizione.',
    ],
    aChiNo: [
      'A chi si aspetta un documento con valore legale dalla consultazione online.',
      'A chi cerca i contributi versati a un fondo pensione: vanno controllati nell’estratto del fondo.',
    ],
    esempio: {
      titolo: 'Manca un anno di lavoro',
      righe: [
        'Anni lavorati: 10.',
        'Anni che risultano nell’estratto: 9.',
        'Manca un anno intero.',
      ],
      totale: 'Raccogli buste paga o CU e chiedi la correzione.',
      nota: 'Altro esempio: hai lavorato da gennaio a giugno part-time. Controlla che ci siano tutti e sei i mesi e che il datore sia giusto.',
    },
    dati: {
      titolo: 'Cosa controllare nell’estratto conto',
      colonne: ['Dato', 'Cosa verificare', 'Se non torna'],
      righe: [
        ['Periodo', 'Mesi, giorni o settimane accreditati', 'Chiedi la rettifica con i documenti'],
        ['Tipo di contributi', 'Lavoro dipendente, autonomo, figurativi o da riscatto', 'Chiedi all’INPS il dettaglio'],
        ['Retribuzione', 'Importo coerente con buste paga e CU', 'Confronta con la Certificazione Unica'],
        ['Datore di lavoro', 'Nome corretto e periodo di impiego', 'Segnala il periodo mancante o errato'],
      ],
      nota: 'Il tasso di contribuzione non è un numero fisso: dipende dal tipo di rapporto e dalle regole in vigore. L’importo esatto del tuo caso si controlla sulla fonte ufficiale INPS.',
      fonte: {
        nome: 'INPS — Consultazione Estratto conto contributivo/previdenziale (ultimo aggiornamento 4 giugno 2025)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.consultazione-estratto-conto-contributivo-previdenziale-50119.consultazione-estratto-conto-contributivo-previdenziale.html',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come accedo all’estratto conto contributivo INPS?',
        risposta:
          'Puoi consultarlo online sul sito INPS con le credenziali digitali. In alternativa chiedi aiuto a un patronato o a un intermediario dell’Istituto. Puoi anche chiamare il contact center.',
      },
      {
        domanda: 'L’estratto conto INPS ha valore legale?',
        risposta:
          'L’estratto conto online serve per il controllo e non ha valore di certificazione. Se ti serve una prova ufficiale, chiedi all’INPS l’Estratto conto certificativo.',
      },
      {
        domanda: 'Cosa fare se manca un mese di lavoro nell’estratto conto?',
        risposta:
          'Presenta una segnalazione contributiva online, allegando contratti, buste paga e Certificazione Unica. L’INPS controlla la posizione e comunica l’esito. Segui lo stato della pratica e conserva domanda e ricevuta.',
      },
      {
        domanda: 'Quanto tempo ci vuole per la rettifica dei contributi?',
        risposta:
          'Il termine ordinario per il provvedimento è di 30 giorni. Per alcuni casi la legge prevede termini diversi, indicati nella scheda del servizio INPS.',
      },
      {
        domanda: 'Cosa sono i contributi figurativi nell’estratto conto?',
        risposta:
          'Sono contributi registrati anche in periodi senza lavoro, per esempio in alcuni casi di malattia o disoccupazione. Controlla che i periodi siano indicati e coerenti con la tua storia lavorativa.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi cosa vuoi controllare e ti indica guide e calcolatori da aprire.',
    },
  },
};
