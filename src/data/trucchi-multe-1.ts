import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

const cds201 = {
  nome: 'Codice della Strada, art. 201 — notificazione del verbale',
  url: 'https://aci.gov.it/codice-della-strada/art-201',
  consultato,
};

export const trucchiMulte1: Trucco[] = [
  {
    slug: 'verbale-oltre-90-giorni',
    gruppo: 'multe',
    titolo: 'Verbale oltre 90 giorni: cosa succede',
    descrizione:
      'Se il verbale arriva oltre 90 giorni dall’accertamento, l’obbligo di pagare si estingue. I termini per residenti all’estero, i casi particolari e come si fa valere.',
    sommario:
      'La multa non è eterna: il verbale deve arrivare entro 90 giorni. Se arriva dopo, chiedi l’estinzione, con le date in mano.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Quando la violazione non viene contestata subito, il verbale deve essere notificato entro 90 giorni dall’accertamento.',
      'Se il termine passa, l’obbligo di pagare si estingue nei confronti di chi non ha ricevuto la notifica in tempo. Il Codice non usa la parola «nullità», ma l’effetto pratico è che la somma non è più dovuta.',
      'Nessuno te lo dice al momento del pagamento: il termine si fa valere con un ricorso, allegando la data dell’accertamento e quella della notifica.',
    ],
    regola:
      'Articolo 201, comma 1, Codice della Strada: notifica entro 90 giorni dall’accertamento. Per i residenti all’estero il termine è di 360 giorni.',
    funziona: [
      'Ci sono tre termini, non uno: 90 giorni per il trasgressore, 100 giorni per gli obbligati in solido quando la violazione è stata contestata subito al conducente, 360 giorni per chi risiede all’estero.',
      'L’articolo 201, comma 5, dice che l’obbligo di pagare si estingue se la notificazione non è stata effettuata nel termine prescritto. È la norma da citare nel ricorso.',
      'La prova che conta è la busta: la data di accertamento sta sul verbale, quella di notifica sta sulla relata o sull’avviso di ricevimento della raccomandata.',
    ],
    passi: [
      'Prendi il verbale e segna la data e l’ora dell’accertamento, non quella in cui l’hai trovato sul parabrezza.',
      'Guarda la relata di notifica o l’avviso di ricevimento: da lì risulta il giorno in cui il verbale è stato consegnato.',
      'Conta i giorni: se hai superato il 90° giorno e non abiti all’estero, hai un motivo di ricorso.',
      'Non pagare in misura ridotta: il pagamento chiude la strada al ricorso. Prepara il ricorso al Prefetto entro 60 giorni dalla notifica.',
      'Allega verbale, notifica e un conteggio dei giorni. Chiedi l’estinzione dell’obbligo ai sensi dell’articolo 201, comma 5.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Se il termine è scaduto, l’intero importo non è dovuto: non c’è una cifra fissa da recuperare, è la sanzione che non si paga.',
        'Il valore dipende dall’importo del verbale e dalle spese che l’ente ha aggiunto. Per questo conserva il verbale originale.',
      ],
      daCosa: [
        'Dall’importo della sanzione indicata nel verbale.',
        'Dalla differenza tra la data di accertamento e quella di notifica.',
        'Dal fatto che tu abbia già pagato: il pagamento rende più difficile far valere il termine.',
      ],
    },
    limiti: [
      'La regola non vale se la violazione è stata contestata subito: lì il verbale è già consegnato e il termine dei 90 giorni non si applica allo stesso modo.',
      'Se risiedi all’estero il termine è di 360 giorni: 90 giorni non bastano per contestare.',
      'Se la notifica è stata fatta a un altro obbligato in solido, il tuo termine può essere diverso: guarda a chi è indirizzato il verbale.',
      'Il termine non si applica se il verbale è stato notificato a mano al momento dell’accertamento.',
    ],
    link: [
      {
        href: '/trucchi/ricorso-multa/',
        testo: 'Come fare ricorso',
        perche: 'Per scegliere Prefetto o Giudice di Pace e rispettare i termini.',
      },
      {
        href: '/trucchi/sconto-30-per-cento/',
        testo: 'Lo sconto del 30%',
        perche: 'Per decidere se pagare subito o contestare.',
      },
    ],
    fonti: [
      cds201,
      {
        nome: 'Polizia di Stato — i termini di notifica delle sanzioni',
        url: 'https://poliziamoderna.poliziadistato.it/articolo/572887f70dbf1218737401',
        consultato,
      },
    ],
  },
  {
    slug: 'ricorso-multa',
    gruppo: 'multe',
    titolo: 'Ricorso al Prefetto o al Giudice di Pace',
    descrizione:
      'Ricorso a Prefetto o Giudice di Pace: termini, costi, silenzio dell’amministrazione, contributo unificato e cosa scrivere. Guida pratica con le norme.',
    sommario:
      'Due strade, non una: il Prefetto è gratis e ha tempi certi, il Giudice di Pace costa 43 € ma decide un giudice. Non si possono usare entrambe.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Contro un verbale puoi fare ricorso al Prefetto o opposizione al Giudice di Pace. Sono alternative: se scegli una, l’altra diventa inammissibile.',
      'Il ricorso al Prefetto non costa nulla e ha un automatismo forte: se i termini passano senza ordinanza, il ricorso si intende accolto.',
      'L’opposizione al Giudice di Pace costa il contributo unificato, di norma 43 €, e serve un atto scritto con i motivi e le prove.',
    ],
    regola:
      'Prefetto: 60 giorni dalla notifica, nessun contributo. Giudice di Pace: 30 giorni (60 se residenti all’estero), contributo unificato di 43 € fino a 1.100 € di valore.',
    funziona: [
      'Ricorso al Prefetto, articolo 203 CdS: si presenta all’organo accertatore o si invia con raccomandata o PEC. L’organo trasmette gli atti entro 60 giorni e il Prefetto decide entro 120 giorni: se i termini cumulati scadono senza ordinanza, il ricorso si intende accolto (articolo 204, comma 1-bis).',
      'Opposizione al Giudice di Pace: l’articolo 204-bis CdS rinvia all’articolo 7 del D.Lgs. 150/2011. Termine di 30 giorni, 60 per chi risiede all’estero. Il contributo unificato è di 43 € per controversie fino a 1.100 € (articolo 13, D.P.R. 115/2002).',
      'L’opposizione non sospende da sola l’esecuzione: la sospensione va chiesta al giudice, che la concede con ordinanza in presenza di gravi e circostanziate ragioni.',
    ],
    passi: [
      'Decidi la strada prima di scrivere: Prefetto se vuoi zero costi e tempi certi, Giudice di Pace se vuoi un giudice.',
      'Scrivi i motivi in ordine: fatti, norma violata, prova. Un motivo per paragrafo, senza racconti.',
      'Allega copia del verbale, la notifica e le prove: foto, documenti, certificati.',
      'Per il Prefetto invia tutto all’organo accertatore con raccomandata o PEC entro 60 giorni e conserva la ricevuta.',
      'Per il Giudice di Pace deposita il ricorso in cancelleria entro 30 giorni, paga il contributo unificato e porta la prova del pagamento.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Ricorso al Prefetto: costo zero, nessun contributo unificato.',
        'Opposizione al Giudice di Pace: contributo unificato di 43 € per controversie fino a 1.100 €, 98 € da 1.100 a 5.200 €, 237 € oltre. Se opponi più verbali, il valore si somma.',
      ],
      tabella: {
        titolo: 'Le due strade a confronto',
        colonne: ['Voce', 'Prefetto', 'Giudice di Pace'],
        righe: [
          ['Termine', '60 giorni', '30 giorni (60 se all’estero)'],
          ['Costo', 'Nessuno', 'Contributo unificato da 43 €'],
          ['Chi decide', 'Il Prefetto', 'Un giudice'],
          ['Se i tempi passano', 'Ricorso accolto', 'Il giudice decide comunque'],
          ['Sospensione', 'Non sospende le sanzioni accessorie', 'Solo se richiesta e motivata'],
        ],
        nota:
          'Artt. 203, 204 e 204-bis CdS; art. 7 D.Lgs. 150/2011; art. 13 D.P.R. 115/2002 per il contributo unificato.',
      },
    },
    limiti: [
      'Se hai pagato in misura ridotta, non puoi più ricorrere: il pagamento chiude la contestazione.',
      'Il ricorso al Prefetto non sospende le sanzioni accessorie, come la sospensione della patente.',
      'L’opposizione al Giudice di Pace è inammissibile se hai già proposto ricorso al Prefetto.',
      'Il contributo unificato non è sempre 43 €: dipende dal valore delle sanzioni opposte.',
    ],
    link: [
      {
        href: '/trucchi/verbale-oltre-90-giorni/',
        testo: 'Il verbale oltre i 90 giorni',
        perche: 'Per un motivo di ricorso che si prova con due date.',
      },
      {
        href: '/trucchi/autovelox-omologazione/',
        testo: 'Autovelox e omologazione',
        perche: 'Per contestare un verbale da apparecchio non omologato.',
      },
    ],
    fonti: [
      {
        nome: 'Codice della Strada, art. 203 e art. 204 — ricorso e decisione del Prefetto',
        url: 'https://aci.gov.it/codice-della-strada/art-203',
        consultato,
      },
      {
        nome: 'D.Lgs. 150/2011, art. 7 — opposizione a sanzione amministrativa',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=011G0192&art.dataPubblicazioneGazzetta=2011-09-21&art.flagTipoArticolo=0&art.idArticolo=7&art.idGruppo=2&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
    ],
  },
];
