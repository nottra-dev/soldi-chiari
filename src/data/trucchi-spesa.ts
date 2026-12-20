import type { Trucco } from './tipi';

const consultato = '11 dicembre 2026';

export const trucchiSpesa: Trucco[] = [
  {
    slug: 'prezzo-scaffale-e-cassa',
    gruppo: 'spesa',
    titolo: 'Prezzo di scaffale diverso dalla cassa',
    descrizione:
      'Alla cassa costa più che sullo scaffale: cosa impone la legge sul prezzo esposto, come chiedere la differenza e a chi segnalare il negozio. Con esempi in euro.',
    sommario:
      'Il cartellino non è una promessa scritta in legge: è un’offerta. Prima di pagare puoi chiedere il prezzo esposto. Dopo, la differenza si chiede indietro.',
    verificato: '11 dicembre 2026',
    cosa: [
      'La legge obbliga il negozio a esporre il prezzo in modo chiaro su ogni merce (art. 14, D.Lgs. 114/1998). Non obbliga a vendere a quel prezzo.',
      'Il prezzo esposto è un’offerta al pubblico (art. 1336 c.c.): se il negozio accetta, il contratto nasce a quel prezzo. Il prezzo battuto in più non è dovuto.',
      'Se hai già pagato, puoi chiedere il rimborso della differenza. Se il negozio rifiuta, puoi segnalare il caso all’AGCM o al Comune: nessuno dei due ti restituisce i soldi.',
    ],
    regola:
      'Il prezzo al dettaglio va esposto in modo chiaro e ben leggibile su ogni merce esposta (art. 14, D.Lgs. 114/1998). Chi non lo fa rischia da 516,46 a 3.098,74 € di sanzione (art. 22, comma 3).',
    funziona: [
      'L’obbligo vale per vetrine, banchi e merci a libero servizio. Il prezzo può stare sul cartellino, sull’etichetta o direttamente sul prodotto.',
      'La norma non scrive «il prezzo esposto è quello che paghi». La conseguenza si ricava dal codice civile: l’esposizione con il prezzo è un’offerta, e l’offerta al pubblico vale come proposta (art. 1336 c.c.).',
      'Un errore evidente, come un prezzo dieci volte più basso del normale, può rendere l’offerta non valida: il negozio può rifiutare la vendita. Non può però addebitarti in silenzio un prezzo diverso.',
      'La sanzione per il prezzo mancante o illeggibile è amministrativa e la applica il Sindaco. L’AGCM interviene quando il prezzo sbagliato diventa una pratica commerciale scorretta.',
    ],
    passi: [
      'Fotografa lo scaffale con il cartellino, il prodotto accanto e la data visibile.',
      'Alla cassa, prima di pagare, chiedi il prezzo esposto e mostra la foto. Chiedi il nome di chi decide.',
      'Se paghi comunque, conserva lo scontrino: serve per chiedere la differenza.',
      'Scrivi al punto vendita, con PEC o raccomandata, chiedendo il rimborso in denaro della differenza. Allega foto e scontrino.',
      'Se non rispondono, segnala il caso all’AGCM dal modulo online e alla Polizia locale del Comune: la sanzione sul prezzo spetta al Sindaco.',
      'Valuta il tempo: per pochi euro la via pratica è il reclamo, non il giudice.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Non esiste un rimborso standard: vale la differenza tra prezzo esposto e prezzo pagato, e spesso è piccola.',
        'Il valore vero è il tempo che non perdi: controllare alla cassa evita la trattativa dopo.',
      ],
      daCosa: [
        'Dalla differenza tra i due prezzi.',
        'Da quanto è chiaro il cartellino: un cartellino ambiguo è più difficile da contestare.',
        'Dalla disponibilità del negozio a correggere subito l’errore.',
        'Dal fatto che tu abbia già pagato o no.',
      ],
    },
    limiti: [
      'Non esiste una norma che scriva «hai diritto di pagare il prezzo esposto»: la frase è una lettura dell’art. 1336 c.c., non un articolo di legge.',
      'Il negozio può rifiutarsi di vendere. Non può obbligarti a pagare un prezzo che non hai accettato.',
      'L’errore evidente, con un prezzo palesemente sbagliato, può rendere l’offerta inefficace.',
      'AGCM e Comune sanzionano il negozio, ma non ti rimborsano: per i soldi servono il negozio o il giudice.',
      'Le differenze di pochi centesimi raramente valgono una causa: il costo del giudice è più alto.',
    ],
    link: [
      {
        href: '/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'Il prezzo «prima» gonfiato',
        perche: 'Per controllare se lo sconto del cartellino è vero.',
      },
      {
        href: '/trucchi/scadenza-o-preferibilmente-entro/',
        testo: 'Scadenza e «preferibilmente entro»',
        perche: 'Per leggere l’altra informazione obbligatoria sulla confezione.',
      },
    ],
    fonti: [
      {
        nome: 'D.Lgs. 114/1998 — pubblicità dei prezzi, art. 14',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-03-31;114!vig=',
        consultato,
      },
      {
        nome: 'D.Lgs. 114/1998 — sanzioni, art. 22',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=098G0143&art.dataPubblicazioneGazzetta=1998-04-24&art.flagTipoArticolo=0&art.idArticolo=22&art.idGruppo=7&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'Codice civile — offerta al pubblico, art. 1336',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art1336',
        consultato,
      },
      {
        nome: 'MIMIT — pratiche commerciali scorrette, domande frequenti',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/pratiche-commerciali-scorrette-risposte-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'AGCM — segnalazione online',
        url: 'https://www.agcm.it/segnala-online/index',
        consultato,
      },
    ],
  },
  {
    slug: 'scadenza-o-preferibilmente-entro',
    gruppo: 'spesa',
    titolo: 'Scadenza e «preferibilmente entro»: che cambia',
    descrizione:
      'Due diciture, due regole: dopo la scadenza un alimento è a rischio per legge, dopo il termine minimo di conservazione no. Cosa dice l’etichetta.',
    sommario:
      '«Da consumarsi entro» parla di sicurezza. «Da consumarsi preferibilmente entro» parla di qualità. La differenza decide se puoi ancora mangiarlo.',
    verificato: '11 dicembre 2026',
    cosa: [
      '«Da consumarsi entro il» è la data di scadenza: riguarda gli alimenti molto deperibili. Dopo quella data l’alimento è considerato a rischio per legge (art. 24, Reg. UE 1169/2011).',
      '«Da consumarsi preferibilmente entro» è il termine minimo di conservazione: riguarda la qualità, non la sicurezza. Dopo quella data il cibo può essere ancora buono, ma non è garantito.',
      'Vendere un alimento oltre la data di scadenza è vietato e sanzionato da 5.000 a 40.000 €. Vendere oltre il termine minimo di conservazione non è vietato da quella norma.',
    ],
    regola:
      'Per gli alimenti molto deperibili il termine minimo di conservazione è sostituito dalla data di scadenza; dopo la scadenza l’alimento è considerato a rischio (art. 24, Reg. UE 1169/2011).',
    funziona: [
      'L’etichetta deve riportare una delle due diciture (art. 9, Reg. UE 1169/2011). La formula è fissa nell’allegato X: «da consumarsi preferibilmente entro il…» oppure «da consumare entro…».',
      'La data segue il formato: giorno e mese se il prodotto dura meno di 3 mesi, mese e anno fino a 18 mesi, solo l’anno oltre. Il produttore sceglie la data in base a prove di qualità e conservazione.',
      'Dopo la data di scadenza l’alimento è «a rischio» ai sensi dell’art. 14 del Reg. CE 178/2002: non può essere venduto né usato come ingrediente. Dopo il termine minimo resta commestibile se conservato bene, ma la valutazione è tua.',
      'La norma italiana sanziona chi cede o espone un alimento oltre la scadenza (art. 12, comma 3, D.Lgs. 231/2017). Per il termine minimo di conservazione non c’è una sanzione specifica.',
    ],
    passi: [
      'Leggi quale delle due diciture c’è sulla confezione: non sono intercambiabili.',
      'Se c’è «da consumarsi entro», rispetta la data. Dopo, buttalo, anche se sembra buono.',
      'Se c’è «da consumarsi preferibilmente entro», controlla aspetto, odore e consistenza: quella data parla di qualità.',
      'Rispetta le condizioni di conservazione scritte accanto alla data: fuori o dentro il frigo cambia tutto.',
      'Dopo l’apertura, segui l’eventuale indicazione del produttore sul consumo entro pochi giorni.',
      'Al supermercato controlla la data prima di comprare: un prodotto vicino al termine minimo si può comprare, uno scaduto no.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Non c’è un risparmio garantito: c’è cibo che butti e che il termine minimo di conservazione ti permette di valutare.',
        'Nessuna norma fissa quanti giorni dura un alimento dopo il termine minimo: dipende dal prodotto e da come lo conservi.',
      ],
      tabella: {
        titolo: 'Le due diciture, a confronto',
        colonne: ['Etichetta', 'Cosa riguarda', 'Dopo la data'],
        righe: [
          ['«Da consumarsi entro il…»', 'Sicurezza: alimenti molto deperibili', 'Alimento a rischio: non va consumato né venduto'],
          [
            '«Da consumarsi preferibilmente entro il…»',
            'Qualità: alimenti stabili a temperatura ambiente',
            'Si può consumare se conservato bene, valutando aspetto e odore',
          ],
        ],
        nota:
          'Reg. UE 1169/2011, artt. 9 e 24 e allegato X; Reg. CE 178/2002, art. 14; D.Lgs. 231/2017, art. 12.',
      },
    },
    limiti: [
      'Nessuna autorità indica un numero di giorni di tolleranza dopo il termine minimo: dipende dal prodotto e dalla conservazione.',
      'Non tutti gli alimenti hanno una data: ortofrutta fresca non tagliata, vino, aceto, sale e zucchero ne sono esclusi.',
      'Se il prodotto ha odore o colore strano, la data non ti protegge: buttalo.',
      'La data di scadenza va rispettata anche se il cibo sembra integro: il rischio microbiologico non si vede.',
      'La data di scadenza non dice nulla sull’apertura: dopo l’apertura valgono le indicazioni del produttore.',
    ],
    link: [
      {
        href: '/trucchi/prezzo-scaffale-e-cassa/',
        testo: 'Prezzo di scaffale e prezzo alla cassa',
        perche: 'Per l’altra informazione che il negozio deve esporre.',
      },
      {
        href: '/trucchi/marca-supermercato-stabilimento/',
        testo: 'Marca del supermercato e stabilimento',
        perche: 'Per capire chi ha prodotto quello che compri.',
      },
    ],
    fonti: [
      {
        nome: 'Reg. UE 1169/2011 — informazioni sugli alimenti, testo consolidato',
        url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML?uri=CELEX%3A02011R1169-20250401',
        consultato,
      },
      {
        nome: 'Reg. CE 178/2002 — sicurezza alimentare, art. 14',
        url: 'https://eur-lex.europa.eu/eli/reg/2002/178/2026-01-01/ita',
        consultato,
      },
      {
        nome: 'D.Lgs. 231/2017 — sanzioni, art. 12',
        url: 'https://www.gazzettaufficiale.it/eli/id/2018/2/8/18G00023/sg',
        consultato,
      },
      {
        nome: 'EFSA — Safe2Eat, le date in etichetta',
        url: 'https://www.efsa.europa.eu/it/safe2eat/food-date-labelling',
        consultato,
      },
    ],
  },
  {
    slug: 'sconto-volantino-prezzo-gonfiato',
    gruppo: 'spesa',
    titolo: 'Il prezzo «prima» gonfiato nei volantini',
    descrizione:
      'Dal 1° luglio 2023 il prezzo barrato deve essere il più basso degli ultimi 30 giorni. Come controllarlo su volantini, cartellini e sito. Con esempi in euro e.',
    sommario:
      'Uno sconto si misura sul prezzo più basso dei 30 giorni prima, non sull’ultimo prezzo di listino. La regola esiste, e si può controllare.',
    verificato: '11 dicembre 2026',
    cosa: [
      'Il prezzo «prima» non è quello di listino: è il prezzo più basso applicato alla generalità dei clienti nei 30 giorni precedenti (art. 17-bis, Codice del consumo).',
      'La regola vale dal 1° luglio 2023 per ogni annuncio di riduzione: volantini, cartellini in negozio, sito e app.',
      'Ci sono eccezioni precise: cibi deperibili, prodotti sul mercato da meno di 30 giorni, sconti progressivi. Fuori da queste, un «prima» gonfiato è una pratica scorretta.',
    ],
    regola:
      'In ogni annuncio di riduzione il prezzo precedente è il prezzo più basso applicato dal professionista alla generalità dei consumatori nei 30 giorni prima dello sconto (art. 17-bis, comma 2, Codice del consumo).',
    funziona: [
      'La norma attua una direttiva europea e si applica alle campagne promozionali dal 1° luglio 2023. Riguarda i beni, non i servizi.',
      'La percentuale va calcolata su quel prezzo. Se il minimo dei 30 giorni era 100 €, il 50% si calcola su 100 €, anche se l’ultimo prezzo era più alto: lo chiariscono le domande frequenti del Ministero delle Imprese.',
      'Eccezioni: prodotti agricoli e alimentari deperibili, beni sul mercato da meno di 30 giorni (con il periodo indicato), riduzioni progressive nella stessa campagna, vendite sottocosto. Buoni sconto, offerte riservate ai titolari di carta fedeltà e 3x2 non sono annunci di riduzione secondo le domande frequenti del Ministero.',
      'Le sanzioni: da 516,46 a 3.098,74 € per la violazione dell’art. 17-bis (art. 22, comma 3, D.Lgs. 114/1998). L’AGCM può aggiungere da 5.000 a 10.000.000 € per pratica scorretta: nel 2025 ha sanzionato Tannico per 150.000 €.',
    ],
    passi: [
      'Guarda il cartellino: cerca il prezzo barrato e la percentuale. Se manca il prezzo precedente, l’annuncio è incompleto.',
      'Confronta il prezzo barrato con i volantini delle settimane prima: conserva i volantini o fotografa i cartellini.',
      'Se il «prima» è più alto di quello che hai visto nei 30 giorni, hai un indizio forte di prezzo gonfiato.',
      'Controlla se il prodotto è deperibile o è una novità: lì la regola dei 30 giorni non si applica.',
      'Fotografa cartellino, scaffale e data. Se compri, conserva lo scontrino.',
      'Segnala all’AGCM dal modulo online: la segnalazione è gratuita e non ti dà un rimborso.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Il valore è la differenza tra lo sconto annunciato e quello reale, calcolato sul minimo dei 30 giorni.',
        'Non c’è un importo tipico: dipende dal prezzo del prodotto e da quanto il «prima» è gonfiato.',
      ],
      daCosa: [
        'Da quanto il prezzo «prima» supera il minimo reale dei 30 giorni.',
        'Dal prezzo del prodotto.',
        'Dal fatto che tu abbia comprato o no.',
        'Dalla durata della promozione.',
      ],
    },
    limiti: [
      'La regola dei 30 giorni non dice che lo sconto è conveniente: dice solo che il «prima» è vero.',
      'Non vale per i servizi, per i buoni sconto e per le offerte riservate ai titolari di carta fedeltà.',
      'Sui prodotti deperibili il prezzo precedente può essere più alto: la norma li esclude.',
      'La sanzione amministrativa è bassa; il rischio vero per il negozio è l’intervento dell’AGCM.',
      'Non hai diritto automatico a uno sconto maggiore: puoi segnalare, non pretendere il prezzo minimo storico.',
    ],
    link: [
      {
        href: '/trucchi/prezzo-scaffale-e-cassa/',
        testo: 'Prezzo di scaffale e prezzo alla cassa',
        perche: 'Per quando il prezzo del cartellino non è quello battuto.',
      },
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore',
        perche: 'Per la stessa regola applicata alle offerte di luce e gas.',
      },
    ],
    fonti: [
      {
        nome: 'Codice del consumo — annunci di riduzione di prezzo, art. 17-bis',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato,
      },
      {
        nome: 'MIMIT — annunci di riduzione di prezzo, domande frequenti',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'D.Lgs. 114/1998 — sanzioni, art. 22',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=098G0143&art.dataPubblicazioneGazzetta=1998-04-24&art.flagTipoArticolo=0&art.idArticolo=22&art.idGruppo=7&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'AGCM — provvedimento PS12820, Tannico (2025)',
        url: 'https://www.agcm.it/media/comunicati-stampa/2025/11/PS12820',
        consultato,
      },
    ],
  },
  {
    slug: 'marca-supermercato-stabilimento',
    gruppo: 'spesa',
    titolo: 'Marca del supermercato e marca nota',
    descrizione:
      'Stesso stabilimento non vuol dire stesso prodotto. Come si legge il bollo CE, cosa dice la sede in etichetta e cosa resta scritto nella banca dati.',
    sommario:
      'Due prodotti possono uscire dalla stessa fabbrica e restare diversi. Il codice sull’etichetta dice dove è stato lavorato, non chi ha fatto la ricetta.',
    verificato: '11 dicembre 2026',
    cosa: [
      'Il bollo ovale con «IT» e un numero identifica lo stabilimento che ha manipolato l’alimento di origine animale. Non identifica la marca.',
      'La ragione sociale sull’etichetta è quella dell’operatore che commercializza il prodotto: spesso il distributore, non il fabbricante.',
      'Lo stesso stabilimento può produrre per più marche con ricette diverse. «Stessa fabbrica» non vuol dire «stesso prodotto».',
    ],
    regola:
      'Il marchio di identificazione riporta il paese e il numero di riconoscimento dello stabilimento e si applica ai prodotti di origine animale: attesta l’igiene del luogo, non la ricetta (Reg. CE 853/2004, allegato II).',
    funziona: [
      'Il bollo è un ovale con il paese (IT), il numero di riconoscimento e una sigla dell’Unione: CE, UE, EC, EU e altre forme ammesse. Compare su carne, salumi, pesce, latte e formaggi, uova e altri prodotti di origine animale lavorati in stabilimenti riconosciuti.',
      'Il numero è quello dell’ultimo stabilimento che ha manipolato il prodotto: se un salume viene affettato e confezionato altrove, il bollo è di chi ha affettato.',
      'In Italia l’etichetta deve indicare anche la sede dello stabilimento di produzione o di confezionamento (D.Lgs. 145/2017). Può mancare se coincide con l’indirizzo dell’operatore o se c’è già il bollo.',
      'Il Ministero della Salute pubblica in open data l’elenco degli stabilimenti riconosciuti, con ragione sociale, indirizzo e numero. Non c’è però il collegamento con le marche: il registro dice chi è lo stabilimento, non per chi produce.',
      'Per i prodotti vegetali non esiste un bollo né un numero di stabilimento in etichetta: c’è la registrazione presso l’ASL, che non genera un codice da stampare.',
    ],
    passi: [
      'Cerca l’ovale sul retro o sul lato della confezione: è piccolo, spesso vicino agli ingredienti o al lotto.',
      'Leggi paese e numero: per esempio IT e quattro cifre. Quello è il numero di riconoscimento.',
      'Cerca il numero nella banca dati del Ministero della Salute e leggi ragione sociale e indirizzo dello stabilimento.',
      'Leggi l’indirizzo dell’operatore in etichetta: è chi risponde delle informazioni, spesso il marchio del supermercato.',
      'Confronta le due etichette: ingredienti, percentuali e valori nutrizionali. La ricetta è lì, non nel bollo.',
      'Se il prodotto è vegetale, non cercare il bollo: non c’è.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Il risparmio è la differenza di prezzo tra le due confezioni, ma non è detto che il prodotto sia lo stesso.',
        'La marca del supermercato costa meno perché non paga la pubblicità del marchio, non perché il prodotto è per forza identico.',
      ],
      daCosa: [
        'Dalla ricetta: ingredienti e percentuali possono cambiare.',
        'Dal tipo di prodotto: su latte e pasta le differenze sono minori, sui salumi possono essere grandi.',
        'Dal prezzo delle due confezioni sullo stesso scaffale.',
        'Dai tuoi gusti: l’unica prova è assaggiare.',
      ],
    },
    limiti: [
      'Lo stesso numero di stabilimento non prova che due prodotti siano uguali: le ricette possono essere diverse.',
      'Il bollo non c’è sui prodotti compositi, come una pizza con prosciutto: vale per gli ingredienti a monte, non sulla confezione finale.',
      'Il registro pubblico non collega le marche agli stabilimenti: non puoi cercare un prodotto e trovare la fabbrica.',
      'L’assenza del bollo su un alimento vegetale non è un’irregolarità.',
      'Il numero nel bollo può cambiare nel tempo: indica l’ultimo stabilimento, non il produttore storico.',
    ],
    link: [
      {
        href: '/trucchi/scadenza-o-preferibilmente-entro/',
        testo: 'Scadenza e «preferibilmente entro»',
        perche: 'Per leggere l’altra data importante della confezione.',
      },
      {
        href: '/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'Il prezzo «prima» gonfiato',
        perche: 'Per capire se il prezzo basso è davvero uno sconto.',
      },
    ],
    fonti: [
      {
        nome: 'Reg. CE 853/2004 — igiene degli alimenti di origine animale, allegato II',
        url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML?uri=CELEX%3A02004R0853-20260127',
        consultato,
      },
      {
        nome: 'Reg. UE 1169/2011 — operatore del settore alimentare, art. 9',
        url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/2025-04-01/ita',
        consultato,
      },
      {
        nome: 'D.Lgs. 145/2017 — sede dello stabilimento di produzione',
        url: 'https://www.gazzettaufficiale.it/eli/id/2017/10/07/17G00158/sg',
        consultato,
      },
      {
        nome: 'Ministero della Salute — stabilimenti riconosciuti, dati aperti',
        url: 'https://www.dati.salute.gov.it/it/dataset/stabilimenti-italiani-gli-alimenti-di-origine-animale',
        consultato,
      },
    ],
  },
];
