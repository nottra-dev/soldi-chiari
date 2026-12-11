import type { Trucco } from './tipi';

const consultato = '11 dicembre 2026';

export const trucchiMulte3: Trucco[] = [
  {
    slug: 'multa-vecchio-indirizzo',
    gruppo: 'multe',
    titolo: 'Multa notificata al vecchio indirizzo',
    descrizione:
      'Il verbale arriva dove non abiti più: quando la notifica è valida, quando è nulla e come si fa opposizione in 60 giorni al Prefetto.',
    sommario:
      'La multa segue l’indirizzo che risulta dai registri, non quello che ricordi tu. Se i registri sono aggiornati e la notifica è regolare, il verbale resta valido.',
    verificato: '11 dicembre 2026',
    cosa: [
      'La notifica è valida se arriva alla residenza che risulta dall’archivio dei veicoli o dal PRA, anche se non ci abiti più (art. 201, comma 3, Codice della Strada).',
      'È nulla se il cambio di residenza era già registrato e la notifica al vecchio indirizzo è stata fatta senza le formalità dell’art. 140 c.p.c.',
      'I termini per opporsi sono 60 giorni al Prefetto o 30 al Giudice di Pace. Il ricorso al Prefetto è gratuito.',
    ],
    regola:
      'Le notificazioni del verbale si intendono valide quando sono fatte alla residenza, al domicilio o alla sede risultanti dalla carta di circolazione, dall’archivio nazionale dei veicoli o dal PRA (art. 201, comma 3, Codice della Strada).',
    funziona: [
      'Chi cambia casa dichiara la nuova residenza al Comune. Il Comune aggiorna l’anagrafe e trasmette la variazione alla Motorizzazione, che aggiorna l’archivio dei veicoli e il PRA.',
      'Se nella pratica di cambio residenza non hai indicato la targa, l’archivio del veicolo resta al vecchio indirizzo. La Cassazione ha stabilito che in quel caso l’errore è del proprietario, non dell’amministrazione (ord. 8803/2026).',
      'Se la notifica avviene a un indirizzo diverso da quello dei registri, devono scattare le formalità dell’art. 140 c.p.c.: deposito nella casa comunale, affissione dell’avviso e raccomandata. Senza, la notifica è nulla.',
      'La notifica va fatta entro 90 giorni dall’accertamento. Oltre, l’obbligo di pagare si estingue, ma il vizio va fatto valere con il ricorso.',
    ],
    passi: [
      'Prendi il verbale e annota la data di notifica e l’indirizzo scritto sulla busta.',
      'Chiedi al Comune lo storico di residenza con le date: serve a dimostrare quando ti sei trasferito.',
      'Cerca la pratica di cambio residenza e controlla se hai indicato la targa del veicolo.',
      'Se l’indirizzo del verbale non era più il tuo e i registri erano aggiornati, scrivi il ricorso al Prefetto entro 60 giorni, senza bollo.',
      'Se la notifica è avvenuta senza le formalità dell’art. 140 c.p.c., chiedi la nullità nello stesso ricorso e allega lo storico di residenza.',
      'Se il termine è passato, valuta il ricorso al Giudice di Pace entro 30 giorni dalla notifica: costa 43 € di contributo.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Il valore è la multa più interessi e spese di riscossione, se il verbale diventa esecutivo. Su una violazione da 100 € la somma finale può essere molto più alta.',
        'Il ricorso al Prefetto non costa nulla. Quello al Giudice di Pace costa 43 € di contributo unificato.',
      ],
      daCosa: [
        'Dall’importo della multa e dagli interessi.',
        'Dalla data del cambio di residenza rispetto alla notifica.',
        'Dalla prova che hai comunicato la targa.',
        'Dai termini: 60 giorni per il Prefetto, 30 per il Giudice di Pace.',
      ],
    },
    limiti: [
      'Trasferirsi non basta: senza la prova del cambio di residenza e della targa comunicata, la notifica al vecchio indirizzo resta valida.',
      'Ricorso al Prefetto e ricorso al Giudice di Pace sono alternativi: se scegli il Prefetto, non puoi andare dal giudice sullo stesso verbale.',
      'Se hai già pagato in misura ridotta, il ricorso è inammissibile.',
      'Il ricorso al Giudice di Pace richiede 43 € di contributo unificato.',
      'Le regole cambiano con le sentenze e con il nuovo Codice della Strada: controlla la data di verifica e la fonte.',
    ],
    link: [
      {
        href: '/trucchi/verbale-oltre-90-giorni/',
        testo: 'Il verbale oltre i 90 giorni',
        perche: 'Per l’altro vizio che si contesta nel ricorso.',
      },
      {
        href: '/trucchi/ricorso-multa/',
        testo: 'Come si fa ricorso',
        perche: 'Per la procedura completa davanti al Prefetto o al giudice.',
      },
    ],
    fonti: [
      {
        nome: 'Codice della Strada — notificazione del verbale, art. 201 (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-201',
        consultato,
      },
      {
        nome: 'Codice di procedura civile — notifica all’irreperibile, art. 140',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1940-10-28;1443~art140',
        consultato,
      },
      {
        nome: 'ACI — cambio di residenza e aggiornamento del PRA',
        url: 'https://aci.gov.it/pratica-auto/cambio-di-residenza',
        consultato,
      },
      {
        nome: 'Prefettura di Roma — ricorso contro violazioni del Codice della Strada',
        url: 'https://prefettura.interno.gov.it/it/prefetture/roma/ricorso-violazioni-codice-strada',
        consultato,
      },
      {
        nome: 'Cass. ord. 8803/2026 — cambio di residenza e targa del veicolo',
        url: 'http://www.circolazione-stradale.it/Giurisprudenza/Anno-2026/Ordinanza-CC-8803-2026',
        consultato,
      },
    ],
  },
  {
    slug: 'rateizzare-multa',
    gruppo: 'multe',
    titolo: 'Rateizzare la multa: come funziona',
    descrizione:
      'Importo sopra 200 € e reddito basso: la rateizzazione è una procedura scritta nella legge, con 12, 24 o 60 rate e una rata minima di 100 €.',
    sommario:
      'Non è una trattativa con il Comune: è una procedura scritta nella legge, con soglie di reddito e un numero massimo di rate.',
    verificato: '11 dicembre 2026',
    cosa: [
      'La rateizzazione si chiede solo se la somma supera 200 € e il reddito non supera 10.628,16 €, più 1.032,91 € per ogni familiare convivente (art. 202-bis CdS).',
      'Le rate possono essere 12, 24 o 60 a seconda dell’importo, con un minimo di 100 € a rata.',
      'Chiedere la rateizzazione significa rinunciare al ricorso al Prefetto e al Giudice di Pace. Se salti una rata o due, il piano decade.',
    ],
    regola:
      'Chi ha un reddito imponibile non superiore a 10.628,16 €, elevato di 1.032,91 € per ogni familiare convivente, può chiedere di pagare a rate una sanzione superiore a 200 € (art. 202-bis, Codice della Strada).',
    funziona: [
      'La domanda si presenta entro 30 giorni dalla notifica, con il verbale, un documento e l’ultima dichiarazione dei redditi.',
      'Si chiede al Prefetto se il verbale viene da Polizia Stradale, Carabinieri o Guardia di Finanza; al Sindaco o al Presidente della Giunta se viene dalla Polizia locale o dalla Regione.',
      'Numero di rate: fino a 2.000 € al massimo 12, da 2.001 a 5.000 € al massimo 24, oltre 5.000 € al massimo 60. Con la rata minima di 100 €, un verbale da 1.000 € si paga in 10 rate.',
      'Sulle somme rateizzate si applicano interessi al 4,5% annuo (art. 21, DPR 602/1973). L’autorità risponde entro 90 giorni; senza risposta la domanda si considera respinta.',
      'Se salti la prima rata o due rate successive, decade il beneficio: il verbale diventa titolo esecutivo per metà del massimo della sanzione, più le spese.',
    ],
    passi: [
      'Controlla l’importo del verbale: sotto 200 € la rateizzazione dell’art. 202-bis non si applica.',
      'Prendi l’ultima dichiarazione dei redditi e calcola la soglia: 10.628,16 € più 1.032,91 € per ogni familiare convivente.',
      'Scrivi la domanda entro 30 giorni al Prefetto o al Comune, indicando il numero di rate che chiedi.',
      'Allega verbale, documento, ISEE e ultima dichiarazione: le Prefetture chiedono questi documenti.',
      'Prima di firmare, considera la rinuncia al ricorso: se pensi di opporti, non chiedere la rateizzazione.',
      'Paga la prima rata alla scadenza e conserva le ricevute: una rata saltata fa decadere il piano.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Il numero di rate dipende dall’importo, non dal reddito: la legge fissa tre scaglioni.',
        'La rata minima è di 100 €, quindi l’importo decide anche quante rate puoi davvero ottenere.',
      ],
      tabella: {
        titolo: 'Quante rate, per quale importo',
        colonne: ['Importo dovuto', 'Numero massimo di rate', 'Rata minima'],
        numeriDopoLaPrima: true,
        righe: [
          ['Fino a 2.000 €', '12', '100 €'],
          ['Da 2.001 a 5.000 €', '24', '100 €'],
          ['Oltre 5.000 €', '60', '100 €'],
        ],
        nota: 'Art. 202-bis, comma 4, Codice della Strada. Interessi al 4,5% annuo (art. 21, DPR 602/1973).',
      },
    },
    limiti: [
      'La soglia di reddito è bassa: molti verbali non entrano nella rateizzazione dell’art. 202-bis.',
      'Se la violazione è stata accertata da un agente locale, la domanda va al Comune, non alla Prefettura.',
      'Chiedere la rateizzazione fa perdere il diritto al ricorso.',
      'Saltare una rata fa decadere il piano e cambia l’importo dovuto.',
      'Dopo l’ordinanza-ingiunzione si applica un’altra rateizzazione (art. 26, L. 689/1981): da 3 a 30 rate, minimo 15 €.',
    ],
    link: [
      {
        href: '/trucchi/sconto-30-per-cento/',
        testo: 'Lo sconto del 30% in 5 giorni',
        perche: 'Per la strada più economica, se hai i soldi e i termini.',
      },
      {
        href: '/trucchi/multa-vecchio-indirizzo/',
        testo: 'Multa al vecchio indirizzo',
        perche: 'Per controllare prima se la notifica è valida.',
      },
    ],
    fonti: [
      {
        nome: 'Codice della Strada — rateizzazione, art. 202-bis (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-202-bis',
        consultato,
      },
      {
        nome: 'Prefettura di Milano — rateazione sanzioni art. 202-bis CdS',
        url: 'https://prefettura.interno.gov.it/it/prefetture/milano/rateazione-sanzioni-art-202-bis-cds',
        consultato,
      },
      {
        nome: 'DPR 602/1973 — interessi di rateizzazione, art. 21',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1973-09-29;602~art21',
        consultato,
      },
      {
        nome: 'Legge 689/1981 — rateizzazione della sanzione, art. 26',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1981-11-24;689~art26',
        consultato,
      },
    ],
  },
];
