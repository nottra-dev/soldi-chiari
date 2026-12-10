import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

const tub = {
  nome: 'Banca d’Italia — Testo Unico Bancario, art. 120-quater (surroga) e art. 120-ter (estinzione anticipata)',
  url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
  consultato,
};

export const trucchiMutuo1: Trucco[] = [
  {
    slug: 'surroga-gratuita',
    gruppo: 'mutuo',
    titolo: 'La surroga del mutuo è gratuita per legge',
    descrizione:
      'Cambiare banca per il mutuo non costa nulla: la surroga è gratuita, non serve un motivo e la banca non può addebitare spese. Come si chiede, cosa serve, i 30 giorni.',
    sommario:
      'Non è una cortesia della banca: è l’articolo 120-quater del Testo Unico Bancario. Zero spese, zero penali, nessuna motivazione.',
    verificato: '10 dicembre 2026',
    cosa: [
      'La surroga è il trasferimento del mutuo a un’altra banca, senza chiudere il contratto: cambia il creditore, restano importo, durata e ipoteca.',
      'La legge vieta alla banca di addebitare al cliente spese, commissioni e penali, anche in forma indiretta. Non serve un motivo e non c’è un periodo minimo.',
      'Chi paga notaio e perizia? La legge vieta di addebitarli al cliente: in pratica li sostiene la banca subentrante.',
    ],
    regola:
      'La surroga si perfeziona entro 30 giorni lavorativi. Se la banca originaria ritarda, deve risarcire l’1% del finanziamento per ogni mese o frazione di ritardo.',
    funziona: [
      'L’articolo 120-quater del TUB (D.Lgs. 385/1993) dice che la facoltà di surrogazione non è preclusa dalla non esigibilità del credito. Nessun patto può impedirla o renderla onerosa: se c’è, è nullo.',
      'Il comma 4 elenca i divieti: niente spese o commissioni per la concessione del nuovo finanziamento, per l’istruttoria, per gli accertamenti catastali, né costi indiretti per le formalità.',
      'L’imposta sostitutiva e le imposte di registro, bollo, ipotecarie e catastali non si pagano: l’articolo 120-quater richiama l’articolo 8, comma 4-bis, del D.L. 7/2007. L’ipoteca non si cancella: si annota il cambio di creditore.',
    ],
    passi: [
      'Prendi la bolletta del mutuo o il contratto e segna: debito residuo, TAN, spread, durata residua, tipo di tasso.',
      'Chiedi a due o tre banche un preventivo di surroga con le stesse condizioni e fatti dire per iscritto che non ci sono spese a tuo carico.',
      'Prepara i documenti: identità, ultime buste paga o dichiarazione dei redditi, contratto di mutuo, atto di acquisto, visura dell’immobile.',
      'Firma la richiesta e chiedi la data di decorrenza. Il nuovo istituto deve chiudere entro 30 giorni lavorativi dalla richiesta del debito residuo.',
      'Controlla l’annotazione sull’ipoteca e la quietanza della banca originaria. Conserva tutto: la detrazione degli interessi resta.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Il risparmio dipende dalla differenza tra il tasso attuale e quello nuovo, dalla durata residua e dal debito. Non c’è un importo standard.',
        'Quello che è certo è il costo dell’operazione per te: zero. Se una banca chiede spese di istruttoria, perizia o commissioni sulla surroga, chiedi la norma scritta e segnala il caso.',
      ],
      daCosa: [
        'Dalla differenza di TAN e spread tra vecchio e nuovo contratto.',
        'Dal debito residuo: su 100.000 € un punto di tasso pesa molto più che su 30.000 €.',
        'Dalla durata residua: con pochi anni davanti, il risparmio è minore.',
        'Da eventuali polizze: la surroga non obbliga a cambiarle, ma leggi le condizioni.',
      ],
    },
    limiti: [
      'La surroga non è un diritto a ottenere il mutuo: la nuova banca valuta reddito e immobile e può rifiutare.',
      'Vale per persone fisiche e microimprese, non per ogni tipo di finanziamento: le locazioni finanziarie restano fuori.',
      'Non azzera i costi se decidi di sostituire il mutuo invece di surrogarlo: la sostituzione è un nuovo mutuo, con notaio e imposte.',
      'Il ritardo della banca originaria dà diritto all’1% al mese, ma va chiesto: non arriva da solo.',
    ],
    link: [
      {
        href: '/trucchi/rinegoziare-mutuo/',
        testo: 'Rinegoziare con la tua banca',
        perche: 'Per confrontare la strada senza notaio.',
      },
      {
        href: '/trucchi/interessi-mutuo-detrazione/',
        testo: 'Detrazione degli interessi',
        perche: 'Per non perdere il 19% dopo il cambio.',
      },
    ],
    fonti: [
      tub,
      {
        nome: 'Banca d’Italia — Il mutuo ipotecario in parole semplici (surroga senza spese)',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        consultato,
      },
    ],
  },
  {
    slug: 'estinzione-anticipata',
    gruppo: 'mutuo',
    titolo: 'Estinzione anticipata: quando la penale non c’è',
    descrizione:
      'Chiudere il mutuo prima della scadenza non comporta penali sui mutui per la casa. Cosa dice l’articolo 120-ter, cosa chiedere in banca e come si cancella l’ipoteca.',
    sommario:
      'Sui mutui per l’abitazione la penale per estinzione anticipata è nulla per legge. Restano da chiedere due documenti, e uno è gratis.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Molti contratti riportano ancora una penale per estinzione anticipata. Sui mutui per la casa quella clausola è nulla: non si applica.',
      'La nullità vale per estinzione totale e parziale, per i mutui per acquisto o ristrutturazione dell’abitazione e per quelli per l’attività economica o professionale di una persona fisica.',
      'C’è anche una parte che quasi nessuno chiede: la quietanza e la cancellazione dell’ipoteca, che la banca deve fare senza oneri per il debitore.',
    ],
    regola:
      'Articolo 120-ter TUB: è nullo il patto che prevede un compenso o una penale per l’estinzione anticipata dei mutui per l’abitazione. La nullità vale dal 2 febbraio 2007 per la prima casa e dal 3 aprile 2007 per gli altri casi.',
    funziona: [
      'Per i mutui firmati prima del 2 febbraio 2007 la legge rinvia all’accordo ABI-associazioni dei consumatori del 2 maggio 2007: 0,50% del capitale residuo sui mutui a tasso variabile, 1,90% o 1,50% sui fissi a seconda della metà dell’ammortamento, fino a zero negli ultimi due anni.',
      'L’articolo 40-bis TUB prevede che l’ipoteca si estingua con l’obbligazione garantita: la banca rilascia la quietanza e comunica al conservatore entro 30 giorni, senza oneri per il debitore.',
      'Se la banca non comunica, il conservatore cancella l’ipoteca d’ufficio il giorno successivo, senza spese. È un automatismo, non una richiesta da pagare.',
    ],
    passi: [
      'Chiedi alla banca il conteggio estintivo con la data di valuta: è l’importo esatto per chiudere il mutuo in quel giorno.',
      'Verifica nel contratto la data di stipula: se è dopo il 2 febbraio 2007 e il mutuo è per la casa, la penale non è dovuta.',
      'Paga l’importo e chiedi subito la quietanza con la data di estinzione.',
      'Chiedi conferma scritta dell’invio della comunicazione al conservatore per la cancellazione dell’ipoteca: 30 giorni è il termine.',
      'Controlla la visura dell’immobile dopo un mese. Se l’ipoteca c’è ancora, chiedi alla banca il motivo ostativo o segnala il ritardo.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Sui mutui per l’abitazione firmati dal 2 febbraio 2007 la penale dovuta è zero: la clausola è nulla.',
        'Sui mutui anteriori restano le percentuali dell’accordo ABI del 2 maggio 2007: 0,50% del capitale residuo per il variabile, 1,90% o 1,50% per il fisso secondo la fase dell’ammortamento.',
      ],
      tabella: {
        titolo: 'Penale di estinzione anticipata',
        colonne: ['Tipo di mutuo', 'Penale'],
        righe: [
          ['Prima casa stipulata dal 2/2/2007', 'Nessuna, clausola nulla'],
          ['Abitazione o attività professionale dal 3/4/2007', 'Nessuna, clausola nulla'],
          ['Prima casa prima del 2/2/2007', 'Accordo ABI 2 maggio 2007: 0,50% variabile, 1,90%/1,50% fisso'],
          ['Ultimi due anni di ammortamento', 'Zero secondo l’accordo ABI'],
        ],
        nota:
          'Art. 120-ter e art. 161, comma 7-ter, TUB; accordo ABI-associazioni dei consumatori del 2 maggio 2007 richiamato dalla norma.',
      },
    },
    limiti: [
      'La nullità riguarda i mutui per l’abitazione e per l’attività di una persona fisica: i mutui intestati a società seguono il contratto.',
      'L’estinzione parziale non fa ripartire il piano: la rata o la durata cambiano secondo quanto pattuito con la banca.',
      'La cancellazione dell’ipoteca richiede che il debito sia davvero estinto: se resta una rata o una spesa, l’ipoteca resta.',
      'Il conteggio estintivo ha una data di valuta: se paghi giorni dopo, gli interessi cambiano. Chiedine uno aggiornato.',
    ],
    link: [
      {
        href: '/trucchi/surroga-gratuita/',
        testo: 'La surroga gratuita',
        perche: 'Se vuoi cambiare banca invece di chiudere il mutuo.',
      },
      {
        href: '/trucchi/interessi-mutuo-detrazione/',
        testo: 'La detrazione degli interessi',
        perche: 'Per l’ultima dichiarazione prima della chiusura.',
      },
    ],
    fonti: [
      tub,
      {
        nome: 'Agenzia delle Entrate — cancellazione semplificata dell’ipoteca dopo l’estinzione',
        url: 'https://www.agenziaentrate.gov.it/portale/agenzia/amministrazione-trasparente/servizi-erogati/carta-servizi/i-nostri-servizi/area-registri-immobiliari/cancellazione-ipoteca',
        consultato,
      },
    ],
  },
  {
    slug: 'sospendere-rate-mutuo',
    gruppo: 'mutuo',
    titolo: 'Sospendere le rate del mutuo',
    descrizione:
      'Fondo di solidarietà per i mutui prima casa: requisiti ISEE, eventi che danno diritto, durata della sospensione e come si presenta la domanda alla banca.',
    sommario:
      'Se perdi il lavoro o hai una riduzione dell’orario, le rate si possono fermare. Non è una banca buona: è il Fondo Gasparrini.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Il Fondo di solidarietà per i mutui per l’acquisto della prima casa sospende le rate a chi ha un mutuo e attraversa un evento grave: perdita del lavoro, sospensione, riduzione dell’orario, invalidità, morte.',
      'Non paga la rata al posto tuo: la sospende, allunga il piano di ammortamento e rimborsa metà degli interessi maturati nel periodo.',
      'La domanda non si presenta al Fondo: si presenta alla banca, che la trasmette. La decisione arriva di norma in 15 giorni.',
    ],
    regola:
      'Requisiti dal 1° gennaio 2024: ISEE non superiore a 30.000 €, mutuo fino a 250.000 €, non più di 18 mesi complessivi di sospensione già fruiti.',
    funziona: [
      'Il Fondo è istituito dall’articolo 2, commi 475 e seguenti, della legge 244/2007 ed è gestito da Consap per conto del MEF.',
      'Gli eventi che danno diritto: sospensione dal lavoro per almeno 30 giorni lavorativi consecutivi; riduzione dell’orario per almeno 30 giorni e almeno del 20%; cessazione del lavoro subordinato a tempo indeterminato o determinato; cessazione dei rapporti di lavoro parasubordinato; morte, handicap grave o invalidità non inferiore all’80%.',
      'Gli eventi devono essere avvenuti dopo la stipula del mutuo e nei 3 anni precedenti la domanda. La durata va da 6 a 18 mesi secondo quanto è durato l’evento.',
    ],
    passi: [
      'Controlla i requisiti: ISEE sotto 30.000 €, mutuo sotto 250.000 €, immobile prima casa non di lusso, mutuo in ammortamento.',
      'Scarica dalla pagina Consap il modulo della domanda e l’elenco dei documenti da allegare per il tuo evento.',
      'Presenta la domanda alla banca dove hai il mutuo, con documento d’identità e la prova dell’evento: licenziamento, accordo di riduzione, certificato ASL.',
      'Chiedi alla banca la data di invio telematico a Consap: deve trasmettere la documentazione entro 10 giorni.',
      'Controlla l’esito e la prima rata sospesa. Conserva la comunicazione: serve se la banca addebita comunque la rata.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'La sospensione dura al massimo 18 mesi complessivi: 6 mesi se l’evento è durato 30-150 giorni lavorativi, 12 mesi se 151-302, 18 mesi se oltre 303.',
        'Il Fondo rimborsa il 50% degli interessi maturati sul debito residuo durante la sospensione. Non paga una quota della rata.',
      ],
      tabella: {
        titolo: 'Durata della sospensione',
        colonne: ['Durata dell’evento', 'Mesi sospendibili'],
        righe: [
          ['30-150 giorni lavorativi', '6 mesi'],
          ['151-302 giorni lavorativi', '12 mesi'],
          ['Oltre 303 giorni lavorativi', '18 mesi'],
        ],
        nota:
          'Fonte: Consap, Fondo di sospensione mutui prima casa; requisiti e durate aggiornati al 1° gennaio 2024.',
      },
    },
    limiti: [
      'Non è un contributo a fondo perduto: le rate sospese si recuperano dopo, con un piano più lungo.',
      'Servono i requisiti di reddito e di importo: un mutuo da 300.000 € o un ISEE sopra 30.000 € restano fuori.',
      'L’immobile non deve essere di lusso: le categorie A/1, A/8 e A/9 sono escluse.',
      'La sospensione ottenuta dalla banca in autonomia conta nel limite dei 18 mesi: va dichiarata.',
    ],
    link: [
      {
        href: '/trucchi/rinegoziare-mutuo/',
        testo: 'Rinegoziare il mutuo',
        perche: 'Se il problema è la rata e non l’evento grave.',
      },
      {
        href: '/busta-paga/come-leggerla/',
        testo: 'Come leggere la busta paga',
        perche: 'Per documentare riduzione dell’orario o sospensione.',
      },
    ],
    fonti: [
      {
        nome: 'Consap — Fondo di sospensione mutui per l’acquisto della prima casa',
        url: 'https://www.consap.it/fondo-di-sospensione-mutui-per-l-acquisto-della-prima-casa',
        consultato,
      },
      {
        nome: 'MEF — Fondo mutui prima casa',
        url: 'https://www.de.mef.gov.it/it/attivita_istituzionali/interventi_finanziari/misure_casa/fondo_mutui',
        consultato,
      },
    ],
  },
];
