import type { Articolo } from './tipi';

const consultato = '10 dicembre 2026';

const fonteAliquote = {
  nome: 'Agenzia delle Entrate — Aliquote e calcolo dell’Irpef (aggiornata al 13 gennaio 2026)',
  url: 'https://www.agenziaentrate.gov.it/portale/aliquote-e-calcolo-dell-irpef9',
  consultato,
};

export const tasse: Articolo[] = [
  {
    slug: 'come-si-calcola-irpef',
    sezione: 'tasse',
    titolo: 'Come si calcola l’IRPEF a scaglioni',
    descrizione:
      'IRPEF 2026 spiegata con gli scaglioni ufficiali: 23%, 33% e 43%. Imposta lorda, detrazione e netto, con un calcolatore passo per passo. Guida',
    sommario:
      'L’IRPEF non si calcola con un’unica aliquota. Si divide il reddito in pezzi e ogni pezzo ha la sua aliquota.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché un aumento di lordo non porta a un aumento identico di netto.',
      'Serve anche a controllare l’IRPEF trattenuta in busta paga o scritta nel 730.',
    ],
    passi: [
      {
        titolo: 'Dividi il reddito in scaglioni',
        testo:
          'Prendi il reddito imponibile, cioè il lordo meno i contributi e gli oneri deducibili. I primi 28.000 € si tassano al 23%, la parte fra 28.000 e 50.000 € al 33%, quella oltre 50.000 € al 43%.',
      },
      {
        titolo: 'Somma l’imposta di ogni scaglione',
        testo:
          'Il risultato è l’imposta lorda. Con 30.000 € di imponibile: 28.000 × 23% = 6.440 €, più 2.000 × 33% = 660 €. L’imposta lorda è 7.100 €.',
      },
      {
        titolo: 'Togli la detrazione',
        testo:
          'Dall’imposta lorda si sottraggono le detrazioni. Per un lavoratore dipendente la detrazione base vale 1.955 € fino a 15.000 € di reddito e poi diminuisce. La differenza è l’IRPEF netta.',
      },
    ],
    widget: 'irpef',
    tabella: {
      titolo: 'Scaglioni IRPEF in vigore dal 1° gennaio 2026',
      colonne: ['Scaglione di reddito', 'Aliquota', 'Imposta sul limite'],
      righe: [
        ['Fino a 28.000 €', '23%', '6.440 €'],
        ['Da 28.000 a 50.000 €', '33%', '13.700 € cumulati a 50.000 €'],
        ['Oltre 50.000 €', '43%', '13.700 € più il 43% sull’eccedenza'],
      ],
      nota: 'La seconda aliquota è scesa dal 35% al 33% con la legge di bilancio 2026 (legge n. 199/2025). Fonte: Agenzia delle Entrate, pagina aliquote e calcolo dell’Irpef, aggiornata al 13 gennaio 2026.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Applicare l’aliquota più alta a tutto il reddito',
        testo:
          'L’aliquota dello scaglione più alto vale solo sulla parte che supera la soglia. Con 30.000 € l’aliquota media è intorno al 23%, non al 33%.',
      },
      {
        titolo: 'Calcolare l’IRPEF sul lordo della busta paga',
        testo: 'La base è l’imponibile fiscale, che è più basso del lordo perché tiene conto dei contributi.',
      },
      {
        titolo: 'Dimenticare le addizionali',
        testo: 'Regione e comune aggiungono le loro aliquote. Non sono nell’IRPEF e non sono uguali in tutta Italia.',
      },
    ],
    controllo: [
      'Prendi l’imponibile fiscale dalla Certificazione Unica.',
      'Calcola l’imposta per scaglione con la tabella qui sopra.',
      'Sottrai la detrazione indicata nella CU.',
      'Confronta il risultato con l’IRPEF trattenuta: se c’è una differenza grande, chiedi il dettaglio.',
    ],
    link: [
      {
        href: '/tasse/addizionali/',
        testo: 'Le addizionali regionali e comunali',
        perche: 'Per capire l’altra parte delle imposte sul reddito.',
      },
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni',
        perche: 'Per sapere quanto si toglie dall’imposta lorda.',
      },
    ],
    fonti: [fonteAliquote],
  },
  {
    slug: 'addizionali',
    sezione: 'tasse',
    titolo: 'Addizionali regionali e comunali',
    descrizione:
      'Cosa sono le addizionali IRPEF, chi le decide, come si pagano in busta paga e come controllare le aliquote della tua regione e del tuo comune. Guida',
    sommario:
      'L’IRPEF non è l’unica imposta sul reddito. Regione e comune aggiungono una quota, con regole diverse per ognuno.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a spiegare le trattenute che compaiono in busta paga con nomi come “addizionale regionale” e “addizionale comunale”.',
      'Serve anche a capire perché due colleghi con lo stesso stipendio hanno netti diversi.',
    ],
    passi: [
      {
        titolo: 'Capisci chi decide l’aliquota',
        testo:
          'L’addizionale regionale la fissa ogni Regione. L’addizionale comunale la fissa ogni Comune, entro i limiti previsti dalla legge. Non esiste un’aliquota unica nazionale.',
      },
      {
        titolo: 'Trova la base di calcolo',
        testo:
          'Si calcolano sul reddito imponibile, come l’IRPEF, ma con soglie e scaglioni propri. Per questo l’importo non è una semplice percentuale dello stipendio.',
      },
      {
        titolo: 'Segui il pagamento',
        testo:
          'Il datore di lavoro le trattiene durante l’anno e conguaglia a fine anno. Chi non ha un sostituto d’imposta le paga con la dichiarazione, oppure con il modello F24.',
      },
    ],
    tabella: {
      titolo: 'Le due addizionali a confronto',
      colonne: ['Aspetto', 'Addizionale regionale', 'Addizionale comunale'],
      righe: [
        ['Chi decide', 'La Regione', 'Il Comune'],
        ['Base di calcolo', 'Reddito imponibile', 'Reddito imponibile'],
        ['Come si paga', 'Trattenuta in busta paga', 'Trattenuta o dichiarazione'],
        ['Dove controllare', 'Sito della Regione', 'Delibera del Comune'],
      ],
    },
    errori: [
      {
        titolo: 'Cercare un’aliquota nazionale',
        testo: 'Non esiste. La stessa persona che si trasferisce in un altro comune può avere un netto diverso.',
      },
      {
        titolo: 'Confonderle con l’IRPEF',
        testo: 'Sono imposte aggiuntive, con soglie proprie. Non si sommano all’aliquota IRPEF in modo semplice.',
      },
      {
        titolo: 'Non controllare il comune di residenza',
        testo: "L'addizionale comunale dipende dal comune in cui vivi al 1° gennaio, non da quello in cui lavori.",
      },
    ],
    controllo: [
      'Prendi una busta paga e cerca le due voci.',
      'Controlla l’aliquota della tua Regione sul sito ufficiale.',
      'Controlla la delibera del tuo Comune per l’anno in corso.',
      'Confronta il totale trattenuto con il reddito imponibile della CU.',
    ],
    link: [
      {
        href: '/tasse/come-si-calcola-irpef/',
        testo: 'Come si calcola l’IRPEF',
        perche: 'Per vedere l’imposta a cui si aggiungono le addizionali.',
      },
      {
        href: '/tasse/chi-deve-dichiarare/',
        testo: 'Chi deve dichiarare',
        perche: 'Per sapere quando le addizionali si pagano con la dichiarazione.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Come si paga l’Irpef, addizionali regionali e comunali',
        url: 'https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef15',
        consultato,
      },
    ],
  },
  {
    slug: 'chi-deve-dichiarare',
    sezione: 'tasse',
    titolo: 'Chi deve presentare la dichiarazione dei redditi',
    descrizione:
      'Quando la dichiarazione dei redditi è obbligatoria, quando puoi essere esonerato e cosa succede se hai più redditi o hai cambiato lavoro. Guida',
    sommario:
      'Un solo datore di lavoro e nessun altro reddito: spesso non devi dichiarare. Altre volte il dovere c’è, anche se il datore ha già trattenuto le imposte.',
    minuti: 3,
    verificato: '10 dicembre 2026',
    aCosaServe: [
      'Serve a capire se rientri in un caso di esonero o se devi presentare il 730 o il modello Redditi.',
      'Serve anche a sapere perché, pur avendo un solo stipendio, a volte conviene dichiarare comunque.',
    ],
    passi: [
      {
        titolo: 'Guarda quanti redditi hai',
        testo:
          'Se hai un solo reddito da lavoro dipendente o pensione e il datore ha applicato tutte le detrazioni, spesso sei esonerato. Due redditi o un reddito in più cambiano la regola.',
      },
      {
        titolo: 'Controlla i casi che obbligano',
        testo:
          'Hanno obblighi, per esempio, chi ha redditi da lavoro autonomo non soggetti a ritenuta, chi ha redditi esteri, chi deve restituire importi o chi ha avuto più certificazioni uniche non conguagliate.',
      },
      {
        titolo: 'Scegli il modello giusto',
        testo:
          'Il 730 è più semplice e si presenta anche tramite CAF o intermediario. Il modello Redditi serve per i casi che il 730 non copre, come alcune partite IVA o particolari redditi esteri.',
      },
    ],
    tabella: {
      titolo: 'Le situazioni più frequenti',
      colonne: ['Situazione', 'Cosa fare', 'Perché'],
      righe: [
        ['Un solo stipendio, detrazioni applicate', 'Spesso esonerato', 'Le imposte sono già conguagliate'],
        ['Due datori di lavoro nell’anno', 'Dichiarare', 'Ogni datore ha tassato solo la sua parte'],
        ['Redditi da affitto non tassati alla fonte', 'Dichiarare', 'Manca la ritenuta'],
        ['Lavoro autonomo con ritenuta', 'Verificare', 'Può servire il modello Redditi'],
        ['Spese da detrarre', 'Facoltativo ma utile', 'Recuperi imposta non trattenuta'],
      ],
    },
    errori: [
      {
        titolo: 'Pensare che il datore abbia fatto tutto',
        testo: 'Il datore conosce solo i redditi che gli hai comunicato. Gli altri restano fuori dal conguaglio.',
      },
      {
        titolo: 'Saltare la dichiarazione per un importo piccolo',
        testo: 'Anche un reddito basso può far scattare l’obbligo. Le soglie di esonero hanno condizioni precise.',
      },
      {
        titolo: 'Aspettare l’ultimo giorno',
        testo: 'Le scadenze cambiano ogni anno. Controlla la pagina dell’Agenzia delle Entrate prima di organizzarti.',
      },
    ],
    controllo: [
      'Elenca tutti i redditi dell’anno, compresi quelli piccoli.',
      'Verifica se hai più Certificazioni Uniche.',
      'Controlla la pagina AdE su chi è esonerato.',
      'Se hai spese detraibili, valuta comunque il 730 anche quando sei esonerato.',
    ],
    link: [
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato',
        perche: 'Per capire come funziona la dichiarazione già compilata.',
      },
      {
        href: '/tasse/come-si-calcola-irpef/',
        testo: 'Come si calcola l’IRPEF',
        perche: 'Per capire cosa succede ai redditi dichiarati in più.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Come e quando presentare la dichiarazione dei redditi',
        url: 'https://www.agenziaentrate.gov.it/portale/come-e-quando-presentare-la-dichiarazione-dei-redditi15',
        consultato,
      },
    ],
  },
  {
    slug: '730-precompilato',
    sezione: 'tasse',
    titolo: 'Il 730 precompilato, senza sorprese',
    descrizione:
      '730 precompilato 2027: come funziona, cosa contiene, cosa puoi modificare e cosa preparare in attesa del calendario ufficiale. Con esempi e fonti.',
    sommario:
      'Aggiornato per il 2027. L’Agenzia delle Entrate prepara la dichiarazione con i dati che già ha. Il tuo lavoro è controllare, non ricopiare. Il calendario 2027 non è ancora pubblicato.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a capire da dove arrivano i dati e quali devi inserire tu.',
      'Serve anche a scegliere fra accettare il modello così com’è e modificarlo.',
    ],
    passi: [
      {
        titolo: 'Controlla il calendario 2027',
        testo:
          'Al 22 dicembre 2026 l’Agenzia delle Entrate non ha ancora pubblicato il calendario della precompilata 2027. Il 30 settembre 2026 era il termine per il 2026: per il 2027 controlla la pagina ufficiale.',
      },
      {
        titolo: 'Apri il modello e leggi i dati già presenti',
        testo:
          'Il precompilato contiene redditi da lavoro, ritenute, detrazioni e molte spese. Vengono dalle Certificazioni Uniche e dalle comunicazioni di banche, farmacie e altri operatori.',
      },
      {
        titolo: 'Aggiungi solo ciò che manca',
        testo:
          'Controlla le spese non coperte dai dati automatici, per esempio alcune spese mediche pagate senza tracciamento o gli affitti. Se modifichi i dati, il modello diventa “modificato” e i controlli cambiano.',
      },
      {
        titolo: 'Accetta, poi conserva',
        testo:
          'Dopo l’invio conserva ricevuta, modello e documenti delle spese. Ti servono se l’Agenzia chiede chiarimenti nei controlli successivi.',
      },
    ],
    tabella: {
      titolo: 'Precompilato semplice e modificato',
      colonne: ['Aspetto', 'Accettato senza modifiche', 'Modificato da te'],
      righe: [
        ['Controlli sui dati', 'Più leggeri', 'Verifiche anche sui dati modificati'],
        ['Documenti da conservare', 'Sì, sempre', 'Sì, con quelli delle modifiche'],
        ['Tempi di rimborso', 'Di solito più rapidi', 'Possono richiedere verifiche'],
      ],
    },
    errori: [
      {
        titolo: 'Accettare senza leggere',
        testo: 'Il precompilato non sa tutto. Una spesa mancante o un reddito non comunicato resta fuori.',
      },
      {
        titolo: 'Modificare senza motivo',
        testo: 'Ogni modifica sposta i controlli anche sui dati che erano già corretti.',
      },
      {
        titolo: 'Cercare la data della scadenza qui',
        testo: 'Le scadenze cambiano ogni anno. Al 22 dicembre 2026 il calendario 2027 non è ancora pubblicato: controlla il sito dell’Agenzia delle Entrate.',
      },
    ],
    controllo: [
      'Confronta la Certificazione Unica con i redditi del precompilato.',
      'Controlla le spese che sai di aver fatto e non vedi.',
      'Verifica il sostituto d’imposta indicato: decide dove arriva il rimborso.',
      'Conserva ricevuta e documenti dopo l’invio.',
    ],
    link: [
      {
        href: '/tasse/chi-deve-dichiarare/',
        testo: 'Chi deve dichiarare',
        perche: 'Per capire se la dichiarazione è obbligatoria nel tuo caso.',
      },
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni',
        perche: 'Per controllare la parte che riduce l’imposta.',
      },
      {
        href: '/tasse/spese-detraibili-730/',
        testo: 'Spese detraibili nel 730',
        perche: 'Per controllare limiti, franchigie e voci da aggiungere.',
      },
      {
        href: '/tasse/agevolazioni-prima-casa/',
        testo: 'Agevolazioni prima casa',
        perche: 'Per le imposte ridotte quando compri l’abitazione.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — La dichiarazione precompilata',
        url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Info, assistenza e calendario della precompilata',
        url: 'https://www.agenziaentrate.gov.it/portale/info-assistenza-e-calendario2',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Modello 730/2026, istruzioni',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
    ],
  },
];
