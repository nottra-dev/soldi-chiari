import type { Articolo } from './tipi';

export const guideExtra: Articolo[] = [
  {
    slug: 'volantini-e-marca-supermercato',
    sezione: 'risparmio',
    titolo: 'Volantini e marca del supermercato: come fare',
    descrizione:
      'Come leggere i volantini del supermercato, confrontare il prezzo al chilo o al litro e capire se la marca del supermercato conviene davvero.',
    sommario:
      'Il volantino non dice sempre la verità sullo sconto. La marca del supermercato non è sempre peggiore. Ecco come confrontare i prezzi in modo semplice.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a chi fa la spesa ogni settimana e vuole spendere meno senza perdere tempo.',
      'Serve a capire se uno sconto del volantino è vero e se la marca del supermercato conviene.',
    ],
    passi: [
      {
        titolo: 'Guarda il prezzo al chilo o al litro',
        testo:
          'Non guardare il prezzo grande della confezione. Guarda il prezzo per kg o per litro, scritto in piccolo sullo scaffale. È l’unico numero che permette di confrontare due prodotti.',
      },
      {
        titolo: 'Controlla lo sconto del volantino',
        testo:
          'Uno sconto si misura sul prezzo più basso dei 30 giorni prima. Se il prezzo era già basso, la percentuale grande può essere finta.',
      },
      {
        titolo: 'Prova la marca del supermercato',
        testo:
          'Leggi gli ingredienti e guarda il prezzo al chilo. La marca del supermercato può avere lo stesso stabilimento di una marca nota, ma una ricetta diversa.',
      },
      {
        titolo: 'Confronta lo scontrino con il cartellino',
        testo:
          'Alla cassa controlla il prezzo pagato. Se è diverso da quello esposto, chiedi subito la verifica.',
      },
    ],
    errori: [
      {
        titolo: 'Confronti solo il prezzo grande',
        testo:
          'Due confezioni con lo stesso prezzo possono avere pesi diversi. Guarda sempre il prezzo al chilo o al litro.',
      },
      {
        titolo: 'Compri solo perché c’è scritto “offerta”',
        testo:
          'La parola “offerta” non dice quanto risparmi. Controlla il prezzo di prima e il prezzo per unità di misura.',
      },
    ],
    controllo: [
      'Hai confrontato il prezzo al chilo o al litro.',
      'Hai controllato il prezzo del volantino con quello dei 30 giorni prima.',
      'Hai confrontato gli ingredienti della marca del supermercato con quelli della marca nota.',
      'Hai verificato lo scontrino alla cassa.',
    ],
    link: [
      {
        href: '/risparmio/risparmiare-sulla-spesa/',
        testo: 'Risparmiare sulla spesa con il prezzo unitario',
        perche: 'Per fare i conti su ogni confezione senza sbagliare.',
      },
      {
        href: '/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'Il prezzo “prima” gonfiato nei volantini',
        perche: 'Per riconoscere uno sconto che non è uno sconto.',
      },
      {
        href: '/trucchi/marca-supermercato-stabilimento/',
        testo: 'Marca del supermercato e marca nota',
        perche: 'Per capire cosa dice davvero il codice sull’etichetta.',
      },
    ],
    fonti: [
      {
        nome: 'Normattiva — Codice del consumo, articolo 14 (prezzo di vendita e prezzo per unità di misura)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art14',
        consultato: '16 dicembre 2026',
      },
      {
        nome: 'Normattiva — Codice del consumo, articolo 17-bis (annunci di riduzione di prezzo)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art17bis',
        consultato: '11 dicembre 2026',
      },
      {
        nome: 'MIMIT — Annunci di riduzione di prezzo, domande frequenti',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq',
        consultato: '11 dicembre 2026',
      },
      {
        nome: 'Reg. UE 1169/2011 — informazioni sugli alimenti, articolo 9',
        url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/2025-04-01/ita',
        consultato: '11 dicembre 2026',
      },
      {
        nome: 'D.Lgs. 145/2017 — sede dello stabilimento di produzione',
        url: 'https://www.gazzettaufficiale.it/eli/id/2017/10/07/17G00158/sg',
        consultato: '11 dicembre 2026',
      },
    ],
  },
  {
    slug: 'abbonamenti-dimenticati',
    sezione: 'risparmio',
    titolo: 'Abbonamenti dimenticati: trovarli e disdirli',
    descrizione:
      'Come trovare abbonamenti dimenticati nell’estratto conto, leggere le date di rinnovo e disdire senza errori, con esempio di spesa annua. Con esempi in euro e.',
    sommario:
      'Streaming, palestra, cloud, riviste: gli abbonamenti si rinnovano da soli. Un controllo di dieci minuti può farti risparmiare centinaia di euro all’anno.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a chi non ricorda tutti gli abbonamenti attivi e vede addebiti strani sul conto.',
      'Serve a disdire prima del rinnovo automatico e a conservare la prova della disdetta.',
    ],
    passi: [
      {
        titolo: 'Elenca gli addebiti ricorrenti',
        testo:
          'Apri l’estratto conto degli ultimi tre mesi. Segna ogni pagamento che si ripete con lo stesso importo: è un abbonamento.',
      },
      {
        titolo: 'Guarda data di rinnovo e preavviso',
        testo:
          'Per ogni abbonamento cerca quando si rinnova e quanto preavviso serve per disdire. La data è scritta nel contratto o nell’area clienti.',
      },
      {
        titolo: 'Disdici prima della scadenza',
        testo:
          'Usa il canale indicato dal fornitore e chiedi una conferma scritta. Se il contratto è stato firmato online o fuori dal negozio, di norma hai 14 giorni per recedere.',
      },
      {
        titolo: 'Controlla il mese dopo',
        testo:
          'Guarda l’estratto conto successivo. Se l’addebito arriva ancora, scrivi al fornitore con la prova della disdetta.',
      },
    ],
    errori: [
      {
        titolo: 'Dimentichi la disdetta',
        testo:
          'Molti contratti si rinnovano da soli. Se non disdici entro il preavviso, paghi un altro periodo.',
      },
      {
        titolo: 'Disdici a voce',
        testo:
          'Se non hai una conferma scritta, è difficile dimostrare la disdetta. Manda un’email o un messaggio dall’area clienti.',
      },
    ],
    controllo: [
      'Hai elencato gli addebiti che si ripetono negli ultimi tre mesi.',
      'Per ogni abbonamento hai trovato la data di rinnovo e il preavviso.',
      'Hai conservato la conferma scritta della disdetta.',
      'Hai controllato l’estratto conto del mese dopo.',
    ],
    link: [
      {
        href: '/risparmio/errori-nei-contratti/',
        testo: 'Errori nei contratti: clausole e costi nascosti',
        perche: 'Per leggere prezzo totale e durata prima di firmare.',
      },
      {
        href: '/risparmio/leggere-estratto-conto/',
        testo: 'Leggere l’estratto conto senza sbagliare',
        perche: 'Per trovare gli addebiti ricorrenti in poco tempo.',
      },
      {
        href: '/risparmio/truffe-e-costi-nascosti/',
        testo: 'Truffe e costi nascosti',
        perche: 'Per riconoscere attivazioni non richieste.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Diritto di recesso, domande frequenti (ultima modifica 11 dicembre 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato: '16 dicembre 2026',
      },
      {
        nome: 'MIMIT — Clausole vessatorie nei contratti tra professionista e consumatore, domande frequenti',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato: '16 dicembre 2026',
      },
      {
        nome: 'Normattiva — Codice civile, articolo 1341 (condizioni generali e clausole onerose)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.civile:1942-03-16;262~art1341',
        consultato: '16 dicembre 2026',
      },
    ],
  },
  {
    slug: 'trasporti-abbonamenti-e-spese',
    sezione: 'risparmio',
    titolo: 'Trasporti: abbonamenti e spese da scaricare',
    descrizione:
      'Come scegliere tra abbonamento mensile e annuale, usare i mezzi pubblici e recuperare il 19% dell’abbonamento con la dichiarazione dei redditi.',
    sommario:
      'L’abbonamento annuale di solito costa meno di dodici mensili. E dal 730 puoi recuperare il 19% del biglietto, fino a 47,50 € all’anno.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a chi usa ogni giorno bus, treno o metropolitana e vuole capire quale abbonamento conviene.',
      'Serve a chi vuole recuperare una parte della spesa con la dichiarazione dei redditi.',
    ],
    passi: [
      {
        titolo: 'Conta i giorni in cui viaggi',
        testo:
          'Segna quanti giorni alla settimana usi i mezzi. Se viaggi cinque giorni a settimana, moltiplica per quattro: sono circa 20 giorni al mese.',
      },
      {
        titolo: 'Confronta mensile e annuale',
        testo:
          'Fai il prezzo del mensile per 12 e confrontalo con l’abbonamento annuale. Se l’annuale costa meno, e sai che userai i mezzi tutto l’anno, conviene.',
      },
      {
        titolo: 'Conserva la ricevuta o la fattura',
        testo:
          'Per la detrazione serve un documento di pagamento tracciabile. Conserva la fattura o la ricevuta dell’abbonamento.',
      },
      {
        titolo: 'Aggiungi la spesa al 730',
        testo:
          'La detrazione è del 19% sulla spesa, fino a 250 €. In dichiarazione aggiungi la voce se non è già presente.',
      },
    ],
    errori: [
      {
        titolo: 'Compri l’annuale senza usarlo',
        testo:
          'Se usi i mezzi solo qualche mese, l’annuale può costare più di due mensili. Parti dai giorni reali.',
      },
      {
        titolo: 'Paghi in contanti senza ricevuta',
        testo:
          'Senza un pagamento tracciabile e un documento non puoi portare la spesa in detrazione.',
      },
    ],
    controllo: [
      'Hai contato i giorni reali di viaggio.',
      'Hai confrontato il costo annuo di mensile e annuale.',
      'Hai conservato fattura o ricevuta dell’abbonamento.',
      'Hai inserito la spesa nel 730 se non c’era.',
    ],
    link: [
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato, senza sorprese',
        perche: 'Per aggiungere le spese che non arrivano in precompilata.',
      },
      {
        href: '/trucchi/spese-detraibili-dimenticate/',
        testo: 'Spese detraibili che quasi tutti dimenticano',
        perche: 'Per vedere anche le altre spese da 19%.',
      },
      {
        href: '/risparmio/risparmiare-sulla-spesa/',
        testo: 'Risparmiare sulla spesa con il prezzo unitario',
        perche: 'Per applicare lo stesso metodo a ogni spesa fissa.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — istruzioni 730/2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato: '11 dicembre 2026',
      },
      {
        nome: 'Agenzia delle Entrate — riordino delle detrazioni',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/riordino-detrazioni3',
        consultato: '11 dicembre 2026',
      },
    ],
  },
  {
    slug: 'casa-spese-da-controllare',
    sezione: 'risparmio',
    titolo: 'Casa: affitto, bollette e spese da controllare',
    descrizione:
      'Come calcolare il costo vero di una casa, controllare le bollette intestate a te e leggere le spese prima di firmare un contratto di affitto.',
    sommario:
      'L’affitto non è l’unica spesa della casa. Bollette, condominio e internet possono aggiungere molto al conto mensile. Controlla tutto prima di firmare.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a chi cerca casa in affitto e vuole capire quanto costa davvero ogni mese.',
      'Serve a chi ha appena traslocato e vuole controllare bollette e contratto.',
    ],
    passi: [
      {
        titolo: 'Somma tutte le spese mensili',
        testo:
          'Prendi l’affitto e aggiungi bollette, spese condominiali, internet e TARI (la tassa sui rifiuti). Dividi la TARI per 12 se la paghi in più rate. Quello è il costo mensile vero.',
      },
      {
        titolo: 'Controlla chi paga ogni bolletta',
        testo:
          'Guarda se luce e gas sono intestati a te o al proprietario. Se il contratto è a nome di un altro, chiedi come vengono divisi i costi.',
      },
      {
        titolo: 'Trova POD e PDR',
        testo:
          'Sulla bolletta cerca il codice POD per la luce e il PDR per il gas. Servono per cambiare fornitore o chiudere il contratto.',
      },
      {
        titolo: 'Leggi le clausole prima di firmare',
        testo:
          'Controlla durata, preavviso, deposito cauzionale e spese a carico di chi. Le clausole che pesano di più devono essere capite prima della firma.',
      },
    ],
    errori: [
      {
        titolo: 'Guardi solo l’affitto',
        testo:
          'Un affitto da 700 € con bollette e condominio da 200 € costa 900 € al mese. Somma tutte le voci prima di decidere.',
      },
      {
        titolo: 'Non controlli l’intestatario delle bollette',
        testo:
          'Se la bolletta è intestata al proprietario, non puoi cambiare fornitore da solo. Chiarisci subito chi paga e chi firma.',
      },
    ],
    controllo: [
      'Hai sommato affitto, bollette, condominio, internet e TARI.',
      'Sai chi è l’intestatario di luce e gas.',
      'Hai trovato POD e PDR sulle bollette.',
      'Hai letto durata, preavviso e deposito prima di firmare.',
    ],
    link: [
      {
        href: '/calcolatori/bolletta/',
        testo: 'Il calcolatore della bolletta',
        perche: 'Per capire quanto pesa l’energia che consumi.',
      },
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Il bonus sociale per luce, gas e acqua',
        perche: 'Per sapere se hai diritto a uno sconto in bolletta.',
      },
      {
        href: '/risparmio/errori-nei-contratti/',
        testo: 'Errori nei contratti: clausole e costi nascosti',
        perche: 'Per leggere le clausole prima di firmare.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Clausole vessatorie nei contratti tra professionista e consumatore, domande frequenti',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato: '16 dicembre 2026',
      },
      {
        nome: 'ARERA — Atlante per il consumatore: il contratto e i servizi',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto',
        consultato: '16 dicembre 2026',
      },
      {
        nome: 'ARERA — Bonus sociale per disagio economico: requisiti',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        consultato: '16 dicembre 2026',
      },
    ],
  },
];
