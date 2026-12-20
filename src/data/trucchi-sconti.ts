import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

export const trucchiSconti: Trucco[] = [
  {
    slug: 'sconti-bolletta-veri-o-finti',
    gruppo: 'sconti',
    titolo: 'Lo sconto in bolletta: come capire se è vero',
    descrizione:
      'Sconto del 30%, prezzo bloccato, bonus benvenuto: come riconoscere un’offerta civetta. Cosa dicono la scheda sintetica e la regola dei 30 giorni.',
    sommario:
      'Uno sconto vero si misura sulla spesa annua, non sulla percentuale scritta in grande. Tre documenti lo dimostrano in cinque minuti.',
    verificato: '10 dicembre 2026',
    cosa: [
      'La percentuale grande sull’annuncio non dice quanto pagherai: conta il prezzo della materia energia, la quota fissa e la durata dell’offerta.',
      'Per le offerte di energia esistono due documenti obbligatori: la scheda sintetica e la scheda di confrontabilità. Sono gli unici numeri confrontabili.',
      'Uno sconto calcolato su un prezzo che non è mai stato praticato, o un countdown che si rinnova sempre uguale, sono pratiche scorrette per il Codice del consumo.',
    ],
    regola:
      'Il prezzo «precedente» di un annuncio di riduzione è il prezzo più basso applicato alla generalità dei consumatori nei 30 giorni prima dello sconto (art. 17-bis Codice del consumo).',
    funziona: [
      'L’articolo 17-bis del Codice del consumo, in vigore dal 1° luglio 2023, fissa la regola dei 30 giorni e vale per ogni annuncio di riduzione di prezzo.',
      'Per l’energia il Codice di condotta commerciale di ARERA (delibera 366/2018/R/com) impone la scheda sintetica prima della firma, con la stima della spesa annua e le condizioni economiche. La scheda di confrontabilità confronta l’offerta con le condizioni regolate.',
      'Dal 1° luglio 2025 la delibera ARERA 156/2025/R/com obbliga i venditori a pubblicare sul proprio sito, per ogni offerta domestica, codice offerta, condizioni economiche e scheda sintetica.',
    ],
    passi: [
      'Apri la scheda sintetica dell’offerta e cerca la spesa annua stimata per il tuo consumo, non per un consumo tipo.',
      'Guarda la quota fissa annua: uno sconto sul prezzo al kWh con una quota fissa alta può costare di più.',
      'Controlla la durata: prezzo bloccato per 12 mesi o per 24? Dopo, che prezzo si applica?',
      'Cerca la scheda di confrontabilità e confronta la spesa con quella delle condizioni regolate.',
      'Se l’annuncio mostra un prezzo barrato, verifica che il prezzo attuale sia davvero sotto il minimo degli ultimi 30 giorni.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Non c’è uno sconto standard: il valore dipende dal tuo consumo annuo e da quanto dura l’offerta. Lo «sconto del 30%» su un prezzo non vincolante vale zero.',
        'Il confronto corretto è fra due spese annue stimate sugli stessi kWh. Tutto il resto è pubblicità.',
      ],
      daCosa: [
        'Dai kWh che consumi davvero in un anno.',
        'Dalla quota fissa annua, che pesa di più sui consumi bassi.',
        'Dalla durata del prezzo bloccato e dal prezzo che si applica dopo.',
        'Dai servizi aggiuntivi attivati insieme all’offerta.',
      ],
    },
    limiti: [
      'La regola dei 30 giorni riguarda gli annunci di riduzione di prezzo: non trasforma un’offerta in conveniente.',
      'Un’offerta conveniente oggi può non esserlo fra sei mesi, se il prezzo è indicizzato.',
      'La scheda sintetica è obbligatoria prima della firma, ma la stima è su un cliente tipo: va rifatta sui tuoi consumi.',
      'Le offerte riservate a chi arriva da un altro fornitore possono avere condizioni diverse: leggi il contratto, non il volantino.',
    ],
    link: [
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore',
        perche: 'Per il passaggio, una volta scelta l’offerta.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per confrontare le offerte sul costo reale.',
      },
    ],
    fonti: [
      {
        nome: 'Codice del consumo, art. 17-bis — annunci di riduzione di prezzo',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato,
      },
      {
        nome: 'ARERA — Codice di condotta commerciale, scheda sintetica e di confrontabilità',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-e-la-scheda-di-confrontabilita',
        consultato,
      },
      {
        nome: 'AGCM — pratiche commerciali scorrette, offerte civetta',
        url: 'https://www.agcm.it/competenze/tutela-del-consumatore/pratiche-commerciali-scorrette',
        consultato,
      },
    ],
  },
  {
    slug: 'canone-conto-corrente',
    gruppo: 'sconti',
    titolo: 'Canone del conto: cosa è obbligatorio e cosa no',
    descrizione:
      'Quanto costa davvero un conto corrente: il bollo da 34,20 €, il conto di base gratuito con ISEE basso, la portabilità in 12 giorni e le spese che puoi togliere.',
    sommario:
      'Una sola voce è imposta per legge: il bollo. Tutto il resto è un prezzo della banca, e si può trattare o cambiare.',
    verificato: '10 dicembre 2026',
    cosa: [
      'L’unica voce obbligatoria è l’imposta di bollo: 34,20 € all’anno per le persone fisiche, e solo se la giacenza media supera 5.000 €.',
      'Canone, prelievi, bonifici e invio dell’estratto conto sono prezzi liberi della banca. Si confrontano con il foglio informativo, non con la pubblicità.',
      'La portabilità del conto è gratuita e si chiude in 12 giorni lavorativi; il recesso è senza penalità e senza spese di chiusura.',
    ],
    regola:
      'Imposta di bollo: 34,20 € annui per le persone fisiche, non dovuta se la giacenza media annua non supera 5.000 € (art. 13, comma 2-bis, D.P.R. 642/1972).',
    funziona: [
      'L’imposta è rapportata al periodo rendicontato: con estratti trimestrali sono 8,55 € a trimestre. Colpisce le comunicazioni periodiche, non il conto in sé.',
      'Il conto di base è gratuito, ed esente dal bollo, con ISEE fino a 11.600 €; è gratuito anche per i pensionati con reddito lordo annuo fino a 18.000 €, ma in quel caso il bollo resta dovuto.',
      'La portabilità è regolata dall’articolo 126-quinquiesdecies, comma 3, TUB: trasferimento entro 12 giorni lavorativi. Le spese per il trasferimento sono vietate (art. 126-sexiesdecies, comma 2) e il ritardo costa alla banca 40 € più una maggiorazione giornaliera.',
    ],
    passi: [
      'Prendi il foglio informativo del tuo conto e segna canone, prelievi, bonifici, invio estratto conto, carta.',
      'Controlla la giacenza media: se non superi 5.000 €, il bollo da 34,20 € non è dovuto.',
      'Se hai un ISEE sotto 11.600 €, chiedi il conto di base: è gratuito per legge.',
      'Chiedi per iscritto la rimozione delle voci che non usi: invio cartaceo dell’estratto conto, servizi aggiuntivi, carte doppie.',
      'Se la banca non si muove, cambia conto con la portabilità: 12 giorni lavorativi, zero spese, saldo e addebiti trasferiti.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Il bollo vale 34,20 € all’anno per le persone fisiche, 8,55 € a trimestre con estratti trimestrali: si paga solo sopra 5.000 € di giacenza media.',
        'La spesa media annua rilevata da Banca d’Italia nel 2024 è di 101,1 € per i conti tradizionali, 30,6 € per quelli online, 71,6 € per i postali. Il conto di base è gratuito con ISEE fino a 11.600 €.',
      ],
      tabella: {
        titolo: 'Cosa è obbligatorio e cosa no',
        colonne: ['Voce', 'Obbligatoria per legge', 'Chi la decide'],
        righe: [
          ['Imposta di bollo 34,20 €', 'Sì, sopra 5.000 € di giacenza media', 'Lo Stato'],
          ['Canone di tenuta conto', 'No', 'La banca'],
          ['Spese di prelievo e bonifico', 'No', 'La banca'],
          ['Spese di chiusura', 'No, il recesso è senza spese', 'La legge lo vieta'],
          ['Spese di portabilità', 'No, sono vietate', 'La legge lo vieta'],
        ],
        nota:
          'Bollo: D.P.R. 642/1972 e DM 24 maggio 2012. Recesso e portabilità: artt. 120-bis e 126-quinquiesdecies TUB. Medie di spesa: Banca d’Italia, indagine 2024.',
      },
    },
    limiti: [
      'Il conto di base gratuito ha requisiti precisi: nessun altro conto di pagamento in Italia e ISEE sotto soglia.',
      'La chiusura è senza spese, ma la banca può chiedere il rimborso di servizi aggiuntivi attivati su richiesta al momento del recesso.',
      'Con saldo negativo il conto non si chiude: prima va riportato in pari.',
      'La portabilità trasferisce saldo e addebiti, non chiude il vecchio conto: la chiusura va chiesta a parte.',
    ],
    link: [
      {
        href: '/risparmio/costi-conto-corrente/',
        testo: 'I costi del conto corrente',
        perche: 'Per leggere il foglio informativo voce per voce.',
      },
      {
        href: '/risparmio/leggere-estratto-conto/',
        testo: 'Leggere l’estratto conto',
        perche: 'Per trovare le voci che puoi togliere.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — Il conto corrente in parole semplici',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        consultato,
      },
      {
        nome: 'Banca d’Italia — portabilità del conto corrente',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/la-portabilita-del-conto-per-i-consumatori/index.html',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — imposta di bollo sul conto corrente',
        url: 'https://agenziaentrate.gov.it/portale/documents/20143/299337/Circolare+48+imposta+bollo_cir48e+del+21+12+12.pdf/82024aae-3b12-b5e2-6800-9fc7a939dd8b',
        consultato,
      },
    ],
  },
];
