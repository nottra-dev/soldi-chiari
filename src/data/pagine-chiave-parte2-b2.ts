import type { PaginaChiave } from './tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2B2: Record<string, PaginaChiave> = {
  'rinegoziare-mutuo': {
    inBreve: {
      lead:
        'Rinegoziare il mutuo vuol dire cambiare le condizioni con la tua banca. Costa poco, ma la banca deve dire sì.',
      punti: [
        'Banca e cliente possono accordarsi sulla variazione senza spese, con una scrittura privata anche non autenticata.',
        'È una facoltà della banca, non un obbligo: puoi non ottenere il sì.',
        'Non è un nuovo mutuo: non serve il notaio, l’ipoteca resta e non si paga l’imposta sostitutiva.',
      ],
    },
    aChiServe: [
      'A chi ha un mutuo e pensa di poter pagare meno interessi.',
      'A chi ha già un’offerta di un’altra banca da usare come leva.',
    ],
    aChiNo: [
      'A chi cerca una certezza: la banca può rifiutare.',
      'A chi ha bisogno di fermare le rate: la rinegoziazione non le sospende.',
    ],
    esempio: {
      titolo: 'Dal 4% al 3%: cosa chiedere',
      righe: [
        'Ti restano 120.000 € da pagare in 20 anni, al 4%.',
        'Chiedi alla tua banca di portare il tasso al 3%.',
        'Se accetta, paghi meno interessi senza andare dal notaio.',
      ],
      totale: 'Se rifiuta, puoi sentire un’altra banca per la surroga.',
      nota: 'Esempio per capire la regola. Il risparmio dipende dal tasso, dal debito residuo e dagli anni che mancano.',
    },
    dati: {
      titolo: 'Rinegoziare e surrogare: le differenze',
      colonne: ['Voce', 'Rinegoziazione', 'Surroga'],
      righe: [
        ['Chi decide', 'La tua banca: è un accordo, può dire no', 'La nuova banca valuta reddito e immobile'],
        ['Notaio e imposte', 'Nessun notaio, nessuna imposta sostitutiva', 'Zero spese per legge; imposte non dovute'],
        ['Ipoteca', 'Resta com’è', 'Si annota il cambio di creditore'],
        ['Costo per te', 'Zero solo se la banca accetta senza spese', 'Zero per legge'],
        ['Detrazione interessi', 'Resta, sulla quota residua', 'Resta, sulla quota residua'],
      ],
      nota: 'La rinegoziazione è una possibilità di accordo con la tua banca. La surroga cambia banca e ha regole proprie.',
      fonte: {
        nome: 'Banca d’Italia — Testo Unico Bancario, art. 120-quater, comma 5',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come rinegoziare il mutuo con la propria banca?',
        risposta:
          'Chiedi un appuntamento, presenta una richiesta scritta e porta un preventivo di un’altra banca. La variazione si può fare senza spese con una scrittura privata anche non autenticata (art. 120-quater, comma 5, del Testo Unico Bancario).',
      },
      {
        domanda: 'Quanto costa rinegoziare il mutuo?',
        risposta:
          'Se la banca accetta la variazione senza spese, il costo per te è zero: niente notaio, niente imposte, niente istruttoria. Chiedi comunque il conteggio completo per iscritto prima di firmare.',
      },
      {
        domanda: 'La banca può rifiutare la rinegoziazione?',
        risposta:
          'Sì. La legge prevede una possibilità di accordo, non un diritto del cliente. Se dice no, chiedi il motivo scritto e valuta la surroga con un’altra banca.',
      },
      {
        domanda: 'Rinegoziare o surrogare il mutuo: cosa cambia?',
        risposta:
          'Con la rinegoziazione resti nella tua banca e cambi le condizioni. Con la surroga cambi banca: la legge impone zero spese per te e l’ipoteca resta con un’annotazione.',
      },
      {
        domanda: 'Rinegoziare il mutuo fa perdere la detrazione degli interessi?',
        risposta:
          'No. La detrazione resta, ma è commisurata alla quota residua del mutuo. Non si perde per il solo fatto di aver cambiato le condizioni.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Calcolatore rata e costo del mutuo',
      perche: 'Prova un tasso diverso e vedi la rata e gli interessi totali prima di chiedere l’appuntamento.',
    },
  },

  'estinzione-anticipata': {
    inBreve: {
      lead:
        'Sui mutui per la casa la penale per estinzione anticipata non c’è. È nulla per legge.',
      punti: [
        'Articolo 120-ter del Testo Unico Bancario: è nullo il patto che prevede una penale per l’estinzione anticipata dei mutui per l’abitazione.',
        'La regola vale per i mutui per la casa o per l’attività di una persona fisica; quelli intestati a società seguono il contratto.',
        'Restano da chiedere due documenti: la quietanza e la cancellazione dell’ipoteca, che la banca deve fare senza oneri per te.',
      ],
    },
    aChiServe: [
      'A chi vuole chiudere il mutuo in anticipo, in tutto o in parte.',
      'A chi ha un’eredità o un capitale extra e vuole capire quanto costa chiudere.',
    ],
    aChiNo: [
      'A chi ha un mutuo intestato a una società: lì decide il contratto.',
      'A chi pensa che l’ipoteca sparisca da sola mentre resta una rata o una spesa da pagare.',
    ],
    esempio: {
      titolo: 'Un’eredità per chiudere il mutuo',
      righe: [
        'Hai un mutuo prima casa e vuoi chiuderlo con un’eredità.',
        'La banca non può chiederti una penale.',
        'Chiedi il conteggio di estinzione e il documento per cancellare l’ipoteca.',
      ],
      totale: 'Penale dovuta: zero.',
      nota: 'La clausola con la penale può essere ancora scritta nel contratto, ma sui mutui per la casa non si applica.',
    },
    dati: {
      titolo: 'Penale di estinzione anticipata',
      colonne: ['Tipo di mutuo', 'Penale', 'Regola'],
      righe: [
        ['Prima casa stipulata dal 2/2/2007', 'Nessuna: la clausola è nulla', 'Art. 120-ter del Testo Unico Bancario'],
        ['Abitazione o attività professionale dal 3/4/2007', 'Nessuna: la clausola è nulla', 'Art. 120-ter del Testo Unico Bancario'],
        ['Prima casa prima del 2/2/2007', '0,50% del capitale residuo sul variabile', 'Accordo ABI 2 maggio 2007'],
        ['Mutuo fisso prima del 2007', '1,90% o 1,50% secondo la fase del piano', 'Accordo ABI 2 maggio 2007'],
        ['Ultimi due anni di ammortamento', 'Zero', 'Accordo ABI 2 maggio 2007'],
      ],
      nota: 'Le percentuali si applicano al capitale residuo. Per i mutui per la casa firmati dal 2 febbraio 2007 la penale non è dovuta.',
      fonte: {
        nome: 'Banca d’Italia — Testo Unico Bancario, art. 120-ter (estinzione anticipata)',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quando non si paga la penale per estinzione anticipata del mutuo?',
        risposta:
          'La clausola che prevede la penale è nulla sui mutui per l’abitazione o per l’attività di una persona fisica. Vale per i mutui firmati dal 2 febbraio 2007 (prima casa) o dal 3 aprile 2007 (altri casi).',
      },
      {
        domanda: 'Penale estinzione anticipata per mutui prima del 2007: quanto si paga?',
        risposta:
          'Si applica l’accordo ABI del 2 maggio 2007. Sul tasso variabile la penale è 0,50% del capitale residuo. Sul fisso è 1,90% o 1,50% secondo la fase del piano, fino a zero negli ultimi due anni.',
      },
      {
        domanda: 'Come si calcola il conteggio estintivo?',
        risposta:
          'Lo calcola la banca: comprende rate, interessi e spese, con una data di valuta. È l’importo esatto per chiudere il mutuo in quel giorno. Se paghi giorni dopo, chiedine uno aggiornato.',
      },
      {
        domanda: 'Quanto tempo ha la banca per cancellare l’ipoteca dopo l’estinzione?',
        risposta:
          'La banca rilascia la quietanza e comunica al conservatore entro 30 giorni, senza oneri per il debitore. Se non comunica, il conservatore cancella l’ipoteca d’ufficio il giorno successivo, senza spese.',
      },
      {
        domanda: 'La cancellazione dell’ipoteca è gratuita?',
        risposta:
          'Sì. L’articolo 40-bis del Testo Unico Bancario prevede che la banca faccia la comunicazione senza oneri per il debitore. Se la banca non lo fa, la cancellazione d’ufficio non ha spese.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Calcolatore rata e costo del mutuo',
      perche: 'Guarda il debito residuo e gli interessi che restano prima di chiedere il conteggio estintivo.',
    },
  },

  'sospendere-rate-mutuo': {
    inBreve: {
      lead:
        'Se perdi il lavoro o lavori meno ore, puoi chiedere di fermare le rate con il Fondo Gasparrini.',
      punti: [
        'Dal 1° gennaio 2024 serve un ISEE (l’indicatore di reddito e patrimonio) non oltre 30.000 €.',
        'Il mutuo non deve superare 250.000 € e non devi aver già usato più di 18 mesi di sospensione.',
        'Non è un contributo a fondo perduto: le rate sospese si recuperano dopo, con un piano più lungo.',
        'La domanda si presenta alla banca che ha il mutuo, non al Fondo. La decisione arriva di norma in 15 giorni.',
      ],
    },
    aChiServe: [
      'A chi ha perso il lavoro o ha una riduzione dell’orario.',
      'A chi ha un mutuo per la prima casa e un ISEE sotto 30.000 €.',
    ],
    aChiNo: [
      'A chi ha un mutuo sopra 250.000 € o un ISEE sopra 30.000 €.',
      'A chi cerca soldi regalati: il Fondo sospende le rate, non le cancella.',
    ],
    esempio: {
      titolo: 'Rata da 600 € al mese',
      righe: [
        'Perdi il lavoro e la rata è di 600 € al mese.',
        'Chiedi la sospensione al Fondo Gasparrini: per il periodo accordato non paghi la rata.',
        'Gli interessi e la durata si spostano avanti.',
      ],
      totale: 'Durante la sospensione il Fondo rimborsa metà degli interessi maturati.',
      nota: 'Non paga una quota della rata: sospende l’intera rata e allunga il piano.',
    },
    dati: {
      titolo: 'Durata della sospensione',
      colonne: ['Durata dell’evento', 'Mesi sospendibili', 'Come funziona'],
      righe: [
        ['Da 30 a 150 giorni lavorativi', '6 mesi', 'L’evento deve essere dopo la firma del mutuo e nei 3 anni prima della domanda'],
        ['Da 151 a 302 giorni lavorativi', '12 mesi', 'La domanda si presenta alla banca'],
        ['Oltre 303 giorni lavorativi', '18 mesi', 'La banca trasmette i documenti a Consap entro 10 giorni'],
        ['Tetto massimo già usato', '18 mesi', 'Conta anche la sospensione ottenuta dalla banca in autonomia'],
      ],
      nota: 'Requisiti e durate aggiornati al 1° gennaio 2024. Il Fondo è gestito da Consap per conto del Ministero dell’Economia.',
      fonte: {
        nome: 'Consap — Fondo di sospensione mutui per l’acquisto della prima casa',
        url: 'https://www.consap.it/fondo-di-sospensione-mutui-per-l-acquisto-della-prima-casa',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come sospendere le rate del mutuo?',
        risposta:
          'Scarica il modulo dalla pagina Consap, compilalo e presentalo alla banca che ha il mutuo, con la prova dell’evento. È la banca a trasmettere la domanda a Consap.',
      },
      {
        domanda: 'Chi può chiedere il Fondo Gasparrini?',
        risposta:
          'Serve un mutuo per la prima casa non di lusso, fino a 250.000 €. L’ISEE non deve superare 30.000 €. Devi anche aver subito un evento grave, come perdita del lavoro, sospensione o riduzione dell’orario.',
      },
      {
        domanda: 'Quanto dura la sospensione del mutuo?',
        risposta:
          'Da 6 a 18 mesi secondo quanto è durato l’evento: 6 mesi per eventi di 30-150 giorni lavorativi, 12 mesi per 151-302, 18 mesi oltre 303. Il tetto complessivo è 18 mesi.',
      },
      {
        domanda: 'Il Fondo Gasparrini paga le rate al posto mio?',
        risposta:
          'No. Sospende la rata, allunga il piano di ammortamento e rimborsa il 50% degli interessi maturati sul debito residuo durante la sospensione.',
      },
      {
        domanda: 'Che ISEE serve per sospendere il mutuo?',
        risposta:
          'Dal 1° gennaio 2024 l’ISEE non deve superare 30.000 €. Servono anche un mutuo fino a 250.000 € e non più di 18 mesi di sospensione già usati.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Calcolatore rata e costo del mutuo',
      perche: 'Vedi quanto pesa la rata e come cambia il piano quando la sospensione finisce.',
    },
  },

  'surroga-gratuita': {
    inBreve: {
      lead:
        'Portare il mutuo in un’altra banca è gratis per legge. Non serve un motivo e non ci sono penali.',
      punti: [
        'Articolo 120-quater del Testo Unico Bancario: la surroga si completa entro 30 giorni lavorativi.',
        'Se la banca di partenza ritarda, deve risarcire l’1% del finanziamento per ogni mese o frazione di ritardo.',
        'La nuova banca può dire no: la surroga non è un diritto ad avere il mutuo.',
      ],
    },
    aChiServe: [
      'A chi ha un mutuo e ha trovato un’altra banca con un tasso più basso.',
      'A chi vuole cambiare banca senza notaio e senza spese.',
    ],
    aChiNo: [
      'A chi pensa che basti chiedere: la nuova banca deve approvare.',
      'A chi vuole sostituire il mutuo con uno nuovo: lì tornano notaio e imposte.',
    ],
    esempio: {
      titolo: 'Da 150.000 € al 4% a un’altra banca al 3%',
      righe: [
        'Hai un mutuo da 150.000 € al 4%.',
        'Trovi una banca al 3% e chiedi la surroga.',
        'Il mutuo passa alla nuova banca senza spese di surroga.',
        'Confronta sempre rata e TAEG (il costo totale del credito).',
      ],
      totale: 'Spese di surroga: zero per legge.',
      nota: 'Il risparmio dipende dalla differenza di tasso, dal debito residuo e dagli anni che mancano.',
    },
    dati: {
      titolo: 'Cosa non paghi con la surroga',
      colonne: ['Voce', 'Cosa succede', 'Regola'],
      righe: [
        ['Spese di istruttoria', 'Nessuna per te: sono vietate', 'Art. 120-quater, comma 4'],
        ['Perizia e notaio', 'Non si possono addebitare al cliente: in pratica li paga la banca subentrante', 'Art. 120-quater, comma 4'],
        ['Imposta sostitutiva e bollo', 'Non si pagano', 'Art. 8, comma 4-bis, D.L. 7/2007'],
        ['Ipoteca', 'Non si cancella: si annota il cambio di creditore', 'Art. 120-quater'],
        ['Ritardo della banca di partenza', 'Risarcisce l’1% del finanziamento per ogni mese o frazione', 'Art. 120-quater'],
      ],
      nota: 'La surroga non obbliga a cambiare eventuali polizze, ma leggi le condizioni.',
      fonte: {
        nome: 'Banca d’Italia — Testo Unico Bancario, art. 120-quater (surroga)',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quanto costa la surroga del mutuo?',
        risposta:
          'Zero per legge. La banca non può addebitare spese, commissioni o penali, nemmeno in forma indiretta. Perizia e notaio non si possono addebitare al cliente.',
      },
      {
        domanda: 'La surroga del mutuo è gratuita per legge?',
        risposta:
          'Sì, per le persone fisiche e le microimprese. La legge vieta di rendere onerosa la surroga e non serve una motivazione.',
      },
      {
        domanda: 'Quanto tempo ha la banca per fare la surroga?',
        risposta:
          'La surroga si completa entro 30 giorni lavorativi. Se la banca di partenza ritarda, deve risarcire l’1% del finanziamento per ogni mese o frazione di ritardo. Va chiesto: non arriva da solo.',
      },
      {
        domanda: 'La banca può rifiutare la surroga?',
        risposta:
          'Sì. La surroga non è un diritto ad ottenere il mutuo: la nuova banca valuta reddito e immobile e può rifiutare.',
      },
      {
        domanda: 'Chi paga notaio e perizia nella surroga?',
        risposta:
          'La legge vieta di addebitarli al cliente: in pratica li sostiene la banca subentrante. L’ipoteca non si cancella: si annota il cambio di creditore.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Calcolatore rata e costo del mutuo',
      perche: 'Confronta la rata con il tasso vecchio e con quello nuovo prima di firmare la richiesta.',
    },
  },

  'canone-conto-corrente': {
    inBreve: {
      lead:
        'L’unico costo imposto per legge è il bollo. Il canone e le altre voci sono prezzi della banca.',
      punti: [
        'Imposta di bollo di 34,20 € all’anno per le persone fisiche, non dovuta se la giacenza media annua non supera 5.000 €.',
        'Il conto di base gratuito ha requisiti precisi: nessun altro conto di pagamento in Italia e ISEE sotto la soglia.',
        'Portabilità gratuita in 12 giorni lavorativi. Il recesso è senza penalità e senza spese di chiusura.',
      ],
    },
    aChiServe: [
      'A chi vuole capire quali voci del conto sono davvero obbligatorie.',
      'A chi ha un ISEE fino a 11.600 € e può chiedere il conto di base gratuito.',
    ],
    aChiNo: [
      'A chi pensa che il canone sia deciso per legge: lo decide la banca.',
      'A chi vuole chiudere il conto con addebiti attivi: prima vanno spostati stipendio e bollette.',
    ],
    esempio: {
      titolo: 'Canone da 6 € al mese',
      righe: [
        'Canone 6 € al mese: 72 € all’anno.',
        'Se un altro conto costa 3 € al mese, risparmi 36 € all’anno.',
        'Confronta anche bonifici, prelievi e carta.',
      ],
      totale: '36 € all’anno di risparmio.',
      nota: 'Il conto di base è gratuito, e senza bollo, con ISEE fino a 11.600 €.',
    },
    dati: {
      titolo: 'Cosa è obbligatorio e cosa no',
      colonne: ['Voce', 'Obbligatoria per legge', 'Chi la decide'],
      righe: [
        ['Imposta di bollo 34,20 €', 'Sì, sopra 5.000 € di giacenza media', 'Lo Stato'],
        ['Canone di tenuta conto', 'No', 'La banca'],
        ['Spese di prelievo e bonifico', 'No', 'La banca'],
        ['Spese di chiusura', 'No: il recesso è senza spese', 'La legge lo vieta'],
        ['Spese di portabilità', 'No: sono vietate', 'La legge lo vieta'],
      ],
      nota: 'Spesa media annua 2024 rilevata da Banca d’Italia: 101,1 € per i conti tradizionali, 30,6 € per gli online, 71,6 € per i postali.',
      fonte: {
        nome: 'Banca d’Italia — Il conto corrente in parole semplici',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Qual è il bollo del conto corrente?',
        risposta:
          'È di 34,20 € all’anno per le persone fisiche. Con estratti trimestrali sono 8,55 € a trimestre. Si paga solo se la giacenza media annua supera 5.000 €.',
      },
      {
        domanda: 'Quando non si paga il bollo del conto corrente?',
        risposta:
          'Quando la giacenza media annua non supera 5.000 €. Il conto di base è esente dal bollo con ISEE fino a 11.600 €.',
      },
      {
        domanda: 'Cos’è il conto di base gratuito?',
        risposta:
          'È un conto gratuito per legge, esente dal bollo, per chi ha ISEE fino a 11.600 € e nessun altro conto di pagamento in Italia. È gratuito anche per i pensionati con reddito lordo annuo fino a 18.000 €, ma lì il bollo resta dovuto.',
      },
      {
        domanda: 'Quanto costa chiudere un conto corrente?',
        risposta:
          'Niente: il recesso è senza penalità e senza spese di chiusura. La banca può però chiedere il rimborso di servizi aggiuntivi attivati su richiesta.',
      },
      {
        domanda: 'Quanto tempo ha la banca per la portabilità del conto?',
        risposta:
          'La portabilità si fa in 12 giorni lavorativi ed è gratuita. Le spese per il trasferimento sono vietate. Se la banca ritarda, costa alla banca 40 € più una maggiorazione giornaliera.',
      },
    ],
    strumento: {
      href: '/risparmio/costi-conto-corrente/',
      nome: 'Quanto costa un conto corrente',
      perche: 'Leggi il foglio informativo voce per voce e confronta canone, prelievi e bonifici.',
    },
  },
};
