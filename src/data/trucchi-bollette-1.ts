import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

const tiqv = {
  nome: 'ARERA — TIQV, delibera 399/2025/R/com, Allegato A aggiornato con la delibera 213/2026/R/com',
  url: 'https://www.arera.it/fileadmin/allegati/docs/26/213-2026-R-com-ALLEGATO_A.pdf',
  consultato,
};

export const trucchiBollette1: Trucco[] = [
  {
    slug: 'indennizzo-automatico-bolletta',
    gruppo: 'bollette',
    titolo: 'Indennizzo automatico: se il fornitore ritarda',
    descrizione:
      'Il fornitore non risponde al reclamo o non rettifica la bolletta nei tempi? Scatta un indennizzo automatico in bolletta: importi e cosa fare se non arriva.',
    sommario:
      'Non devi chiederlo. Se il fornitore supera i tempi di qualità, l’indennizzo arriva da solo in bolletta.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Il fornitore ha tempi fissi per rispondere a un reclamo scritto e per rettificare una bolletta sbagliata. Se li supera, deve pagarti un indennizzo automatico.',
      'Automatico vuol dire che non devi fare causa: l’importo viene detratto nella prima bolletta utile. Lo decide ARERA, non il fornitore.',
      'Pochi lo controllano, e pochi lo reclamano quando non arriva. È una delle poche voci che il cliente può verificare riga per riga.',
    ],
    regola:
      'Il TIQV fissa gli standard e l’importo: 30 € di base, che sale a 60 € se il ritardo supera il doppio del tempo e a 90 € se supera il triplo.',
    funziona: [
      'Gli standard con indennizzo automatico sono tre: risposta motivata a un reclamo scritto entro 30 giorni solari; rettifica di una fatturazione entro 60 giorni solari (90 se la bolletta è quadrimestrale); rettifica di una doppia fatturazione entro 15 giorni solari.',
      'Il TIQV (Testo Integrato della Qualità dei servizi di Vendita) è l’allegato della delibera ARERA 399/2025/R/com, in vigore dal 1° gennaio 2026. Gli importi stanno nell’articolo 19, i tempi negli articoli 15 e 21.',
      'L’indennizzo non è una cortesia: è una conseguenza del mancato rispetto di uno standard. Vale per la luce e per il gas, nel mercato libero e nei servizi regolati.',
    ],
    passi: [
      'Apri la bolletta e cerca il periodo e la voce del reclamo o della rettifica che hai chiesto. Segna la data in cui il fornitore ha ricevuto la richiesta.',
      'Conta i giorni: 30 per la risposta al reclamo, 60 per la rettifica della fatturazione (90 se quadrimestrale), 15 per la doppia fatturazione.',
      'Cerca in bolletta la voce «indennizzo automatico» o «standard di qualità». Deve essere indicata con la causale.',
      'Se l’indennizzo non c’è, manda un reclamo scritto dall’area clienti chiedendo l’indennizzo previsto dall’articolo 19 del TIQV, citando la data della richiesta originale.',
      'Se non rispondono entro 30 giorni, rivolgiti allo Sportello per il consumatore Energia e Ambiente: c’è una procedura dedicata alla mancata erogazione dell’indennizzo automatico.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'L’indennizzo base è di 30 € e si moltiplica con il ritardo: 60 € oltre il doppio del tempo, 90 € oltre il triplo. Va corrisposto entro 6 mesi dal reclamo (8 mesi per la fatturazione quadrimestrale).',
        'Con la stessa logica, il distributore paga indennizzi propri: 40,25 € per un cliente domestico in bassa tensione, 35 € per un contatore gas fino alla classe G6.',
      ],
      tabella: {
        titolo: 'Indennizzo del fornitore (TIQV, articolo 19)',
        colonne: ['Ritardo rispetto allo standard', 'Indennizzo'],
        righe: [
          ['Nessun ritardo', 'Nessun indennizzo'],
          ['Oltre il tempo, entro il doppio', '30 €'],
          ['Oltre il doppio, entro il triplo', '60 €'],
          ['Oltre il triplo', '90 €'],
        ],
        nota:
          'Standard: 30 giorni per il reclamo, 60 per la rettifica di fatturazione (90 se quadrimestrale), 15 per la doppia fatturazione. Fonte: TIQV, delibera 399/2025/R/com e aggiornamento 213/2026/R/com.',
      },
    },
    limiti: [
      'Non vale se il ritardo dipende da forza maggiore o da un errore tuo, per esempio un’autolettura sbagliata o un documento non inviato.',
      'Per il ritardo nella risposta a un reclamo non si cumula un secondo indennizzo se nello stesso anno solare è già stato pagato per la stessa doglianza.',
      'Non è un risarcimento del danno: è una somma fissa. Per un danno vero serve un’altra strada, con prove.',
      'Se la bolletta è più bassa dell’indennizzo, il fornitore deve esporre un credito o pagarti con rimessa diretta: non può sparire.',
    ],
    link: [
      {
        href: '/trucchi/bolletta-stimata-rettifica/',
        testo: 'Chiedere la rettifica di una bolletta stimata',
        perche: 'Per far partire i 60 giorni con la richiesta giusta.',
      },
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare le voci e le date che servono al reclamo.',
      },
    ],
    fonti: [
      tiqv,
      {
        nome: 'ARERA — Atlante del consumatore, cosa succede se uno standard non viene rispettato',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/diritti-e-tutele/qualita-del-servizio-di-vendita/cosa-succede-se-uno-standard-non-viene-rispettato',
        consultato,
      },
    ],
  },
  {
    slug: 'bolletta-stimata-rettifica',
    gruppo: 'bollette',
    titolo: 'Una bolletta stimata si può rettificare',
    descrizione:
      'Se la bolletta dice «stimata», i consumi sono un’ipotesi. Come si chiede la rettifica con l’autolettura, cosa deve fare il fornitore e quali tempi hai.',
    sommario:
      'La stima è un’ipotesi scritta in fattura. Con una lettura vera puoi chiedere il ricalcolo, e il fornitore deve motivare la risposta.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Quando il contatore non viene letto, il fornitore stima i consumi sui tuoi dati storici. Non è un errore: è una regola.',
      'Diventa un problema quando la stima si allontana dal consumo vero e nessuno la corregge. Il conguaglio arriva dopo, tutto insieme.',
      'L’autolettura ha valore: il fornitore deve prenderla in carico, salvo che sia palesemente sbagliata, e trasmetterla al distributore.',
    ],
    regola:
      'La stima deve ridurre al minimo lo scostamento dai consumi effettivi. L’autolettura viene presa in carico e trasmessa al distributore entro 4 giorni lavorativi.',
    funziona: [
      'La regola sta nel TIF (Testo Integrato della Trasmissione, distribuzione e misura), delibera ARERA 463/2016/R/com, articoli 6, 7, 8 e 9.',
      'Il ricalcolo in bolletta deve indicare il periodo, la lettura iniziale e finale e il motivo: lettura errata, autolettura, ricostruzione dei consumi.',
      'La risposta a una richiesta scritta di rettifica arriva entro 30 giorni solari e deve dire da dove vengono le letture usate e perché un’eventuale autolettura non è stata considerata.',
    ],
    passi: [
      'Leggi il contatore e fotografa il numero con la data visibile.',
      'Comunica l’autolettura dal canale indicato in bolletta, nella finestra temporale che il fornitore deve scrivere in fattura. Conserva la conferma di invio.',
      'Apri una richiesta scritta di rettifica dall’area clienti, allegando la foto e la lettura. Indica il periodo contestato e i kWh che risultano a te.',
      'Chiedi il ricalcolo delle fatture emesse con lettura stimata e la compensazione nella prima bolletta utile.',
      'Se la risposta non arriva in 30 giorni o non è motivata, passa allo Sportello per il consumatore: la rettifica ha uno standard di 60 giorni, con indennizzo se viene superato.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Il valore della rettifica dipende da quanto la stima si è allontanata dal consumo reale: non c’è un importo fisso.',
        'Quello che è certo è il tempo: 30 giorni per la risposta, 60 per la rettifica in bolletta. Se il fornitore li supera, scatta l’indennizzo del TIQV.',
      ],
      daCosa: [
        'Dai kWh stimati in più o in meno rispetto alla lettura vera.',
        'Dal prezzo applicato in quel periodo: la stessa differenza di kWh costa diverso con un prezzo diverso.',
        'Dal numero di fatture emesse con la stima, che può essere più di una.',
      ],
    },
    limiti: [
      'L’autolettura non viene presa in carico se è palesemente errata: per esempio un numero di un ordine di grandezza diverso dall’ultima lettura effettiva.',
      'La rettifica non cancella il debito: se hai consumato davvero quella energia, la paghi, solo con il calcolo giusto.',
      'Dopo un cambio fornitore la lettura di passaggio la fa il distributore, non il venditore: la richiesta va aperta con il fornitore che ha emesso la bolletta contestata.',
    ],
    link: [
      {
        href: '/bollette/bolletta-stimata-o-effettiva/',
        testo: 'Bolletta stimata o effettiva',
        perche: 'Per riconoscere subito il tipo di lettura in fattura.',
      },
      {
        href: '/trucchi/indennizzo-automatico-bolletta/',
        testo: 'L’indennizzo automatico',
        perche: 'Per sapere cosa spetta se la rettifica arriva tardi.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — TIF, delibera 463/2016/R/com, articoli 6-9 (letture, stime, autolettura)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/letture-e-consumi/cosa-sono-e-come-vengono-calcolati-i-consumi-stimati',
        consultato,
      },
      tiqv,
    ],
  },
  {
    slug: 'bioraria-o-monoraria',
    gruppo: 'bollette',
    titolo: 'Bioraria: conviene solo nelle ore giuste',
    descrizione:
      'La bioraria costa meno nelle fasce F2 e F3 e più in F1. Ecco le fasce orarie esatte, due profili di consumo a confronto e quando la monoraria resta meglio.',
    sommario:
      'La bioraria non è più conveniente per definizione. Conviene se sposti i consumi nelle ore in cui l’energia costa meno.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Con la bioraria paghi un prezzo diverso secondo la fascia oraria. La differenza non è un risparmio automatico: dipende da quando accendi.',
      'Le fasce le fissa ARERA: F1 è il cuore della giornata lavorativa, F2 e F3 coprono sera, notte, sabato pomeriggio e festivi.',
      'Nel mercato libero il fornitore non è obbligato a usare queste fasce: può proporre una monoraria o fasce sue. La scelta è commerciale, non regolata.',
    ],
    regola:
      'F1: lunedì-venerdì 8:00-19:00. F2: lunedì-venerdì 7:00-8:00 e 19:00-23:00, sabato 7:00-23:00. F3: lunedì-sabato 23:00-7:00 e domenica e festivi tutto il giorno.',
    funziona: [
      'Le fasce sono nella Tabella 6 del TIV, delibera ARERA 362/2023/R/eel. I festivi sono elencati nella stessa tabella: 1 e 6 gennaio, Lunedì di Pasqua, 25 aprile, 1 maggio, 2 giugno, 15 agosto, 4 ottobre, 1 novembre, 8 e 25 e 26 dicembre.',
      'Nel mercato libero il prezzo per fascia è una scelta del fornitore: puoi trovare offerte monorarie, biorarie o con tre fasce. Nel Servizio a Tutele Graduali le fasce sono tre, con valori pubblicati ogni trimestre da ARERA.',
      'Il contatore elettronico registra i consumi per fascia anche se hai un contratto monorario: i dati ci sono, cambia solo come vengono fatturati.',
    ],
    passi: [
      'Prendi due bollette e guarda quanti kWh cadono in F1 e quanti in F2 e F3. Se la bolletta non lo dice, chiedi il dettaglio al fornitore.',
      'Stima la quota serale: lavatrice, lavastoviglie, ricarica dell’auto, boiler. Sono i consumi che puoi spostare davvero.',
      'Chiedi al fornitore il prezzo in €/kWh per F1 e per F2-F3 della tua offerta attuale.',
      'Fai il conto sui tuoi kWh annui, non su un consumo tipo. Se la differenza è di pochi euro, il cambio non vale la fatica.',
      'Prima di firmare, controlla la scheda sintetica: contiene la stima della spesa annua per un cliente tipo e le condizioni economiche complete.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Non c’è un risparmio garantito. Con un esempio didattico: prezzo monorario 0,20 €/kWh, prezzo F1 0,22 €/kWh e prezzo F2-F3 0,16 €/kWh.',
        'Profilo A, 3.000 kWh con il 70% in F1: 2.100 × 0,22 + 900 × 0,16 = 606 €. Con la monoraria: 3.000 × 0,20 = 600 €. La bioraria costa 6 € in più.',
        'Profilo B, 3.000 kWh con il 40% in F1: 1.200 × 0,22 + 1.800 × 0,16 = 552 €. Con la monoraria: 600 €. La bioraria risparmia 48 €.',
      ],
      tabella: {
        titolo: 'Due profili, stesso consumo, stesso prezzo',
        colonne: ['Profilo', 'Quota in F1', 'Bioraria', 'Monoraria', 'Differenza'],
        righe: [
          ['A — consumi diurni', '70%', '606 €', '600 €', '+6 € con la bioraria'],
          ['B — consumi serali', '40%', '552 €', '600 €', '−48 € con la bioraria'],
        ],
        nota:
          'Esempio didattico con prezzi inventati solo per il calcolo: i prezzi reali stanno nella scheda sintetica della tua offerta. Fasce: TIV, delibera 362/2023/R/eel, Tabella 6.',
      },
    },
    limiti: [
      'Se vivi in una casa con tutto elettrico e consumi soprattutto la sera, la bioraria può convenire; se lavori da casa e accendi di giorno, spesso no.',
      'Nel mercato libero il fornitore può applicare fasce diverse da F1, F2 e F3: leggi il contratto, non dare per scontate le fasce ARERA.',
      'Il contatore deve essere configurato per le fasce. Con un contatore vecchio o una misura in fascia unica l’offerta a fasce non produce l’effetto sperato.',
      'Il cambio fornitore non cambia la convenienza della bioraria: cambia solo il prezzo. Il profilo di consumo resta tuo.',
    ],
    link: [
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per confrontare le offerte sul costo reale, non sull’etichetta.',
      },
      {
        href: '/risparmio/consumi-elettrodomestici/',
        testo: 'Il consumo degli elettrodomestici',
        perche: 'Per capire quali consumi puoi spostare davvero la sera.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — prezzi per fasce orarie e Tabella 6 del TIV (delibera 362/2023/R/eel)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        consultato,
      },
      {
        nome: 'ARERA — Servizio a Tutele Graduali',
        url: 'https://www.arera.it/consumatori/il-servizio-a-tutele-graduali',
        consultato,
      },
    ],
  },
];
